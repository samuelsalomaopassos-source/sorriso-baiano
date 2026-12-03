# Vetoriza a baiana do logo oficial (sorriso.webp) em camadas: pele, turbante (tb1), faixas douradas (tb2), faixas claras e joias.
# Uso: python3 tools/vetoriza-logo.py  (precisa de opencv-python e potracer)
import numpy as np, cv2, potrace
im=cv2.imread('/tmp/guaratiba-shopping/assets/logos/sorriso.webp')[:,:,::-1].astype(np.float32)
crop=im[50:240,88:208]
S=8
big=cv2.resize(crop,(crop.shape[1]*S,crop.shape[0]*S),interpolation=cv2.INTER_CUBIC)
big=cv2.bilateralFilter(big,9,30,9)
H,W=big.shape[:2]
C={'bg':(250,250,250),'wine':(91,21,27),'skin':(103,60,35),'gold':(204,149,71),'cream':(241,216,188)}
names=list(C); cent=np.array([C[n] for n in names],np.float32)
d=((big[:,:,None,:]-cent[None,None])**2).sum(-1)
lab=d.argmin(-1)
sat=big.max(-1)-big.min(-1)
lab[(big.min(-1)>228)&(sat<40)]=0
m={n:(lab==i).astype(np.uint8) for i,n in enumerate(names)}
fg=(1-m['bg'])
fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
# turban region: wine blob closed + filled
w0=cv2.morphologyEx(m['wine'],cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
nw,cw,st,_=cv2.connectedComponentsWithStats(w0)
w1=np.zeros_like(w0)
for k in range(1,nw):
    if st[k,4]>3000: w1[cw==k]=1
wine=cv2.morphologyEx(w1,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
fgE=cv2.erode(fg,np.ones((7,7),np.uint8),iterations=2)
raw=((m['gold']+m['cream'])>0).astype(np.uint8)
cnts,_=cv2.findContours(cv2.dilate(wine,np.ones((15,15),np.uint8)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
hull=np.zeros_like(wine); cv2.fillPoly(hull,[cv2.convexHull(np.vstack(cnts))],1)
fg1=cv2.erode(fg,np.ones((7,7),np.uint8),iterations=1)
fg4=cv2.erode(fg,np.ones((7,7),np.uint8),iterations=3)
turb_light=(raw&fg1&hull)
turb_light=cv2.morphologyEx(turb_light,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
j=(raw&fg4&(1-hull)); j=cv2.morphologyEx(j,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
n,cc,st,_=cv2.connectedComponentsWithStats(j); joia=np.zeros_like(j)
for k in range(1,n):
    if st[k,4]<=1500: continue
    cy=_[k][1] if False else np.nonzero(cc==k)[0].mean()
    if cy<0.46*H: turb_light=turb_light|(cc==k).astype(np.uint8)
    else: joia[cc==k]=1
yy=np.arange(H)[:,None]
topo=(joia>0)&(yy<0.475*H)
turb_light=(turb_light|topo).astype(np.uint8); joia=(joia&~topo).astype(np.uint8)
turbante=cv2.morphologyEx(((wine+turb_light)>0).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))
cnts,_=cv2.findContours(turbante,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
turbante=np.zeros_like(turbante); cv2.drawContours(turbante,cnts,-1,1,-1)
turbante=(cv2.dilate(turbante,np.ones((27,27),np.uint8))&fg)
gold_t=((m['gold']>0)&(turb_light>0)).astype(np.uint8)
cream_t=((m['cream']>0)&(turb_light>0)).astype(np.uint8)
def lim(x,k=5): 
    x=cv2.GaussianBlur(x.astype(np.float32),(k,k),0); return (x>0.5)
masks={'pele':lim(fg,21),'tb1':lim(turbante,21),'tb2':lim(gold_t,13),'faixa':lim(cream_t,11),'joia':lim(joia,15)}
def svgpath(mask,turd=120):
    bm=potrace.Bitmap(~mask)
    p=bm.trace(turdsize=turd,alphamax=1.25,opticurve=True,opttolerance=0.8)
    out=[]
    for c in p:
        s=c.start_point; out.append(f"M{s.x:.0f} {s.y:.0f}")
        for seg in c.segments:
            if seg.is_corner: out.append(f"L{seg.c.x:.0f} {seg.c.y:.0f}L{seg.end_point.x:.0f} {seg.end_point.y:.0f}")
            else: out.append(f"C{seg.c1.x:.0f} {seg.c1.y:.0f} {seg.c2.x:.0f} {seg.c2.y:.0f} {seg.end_point.x:.0f} {seg.end_point.y:.0f}")
        out.append("Z")
    return "".join(out)
paths={k:svgpath(v) for k,v in masks.items()}
for k,v in paths.items(): print(k,len(v))
import json; json.dump({'W':W,'H':H,'paths':paths},open('baiana_logo.json','w'))
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W//2}" height="{H//2}" style="background:#0f4c6e">
<path d="{paths['pele']}" fill="#6b3d22" fill-rule="evenodd"/>
<path d="{paths['tb1']}" fill="#7d1e2c" fill-rule="evenodd"/>
<path d="{paths['tb2']}" fill="#e2a93b" fill-rule="evenodd"/>
<path d="{paths['faixa']}" fill="#f3d9bc" fill-rule="evenodd"/>
<path d="{paths['joia']}" fill="#f1d9b2" fill-rule="evenodd"/></svg>'''
open('baiana_logo.svg','w').write(svg)
dbg=np.zeros((H,W,3),np.uint8)+30
for nm,col in [('pele',(107,62,36)),('tb1',(125,30,44)),('tb2',(226,169,59)),('faixa',(255,230,200)),('joia',(80,200,255))]:
    dbg[masks[nm]]=col
cv2.imwrite('dbg.png',cv2.resize(dbg,(W//2,H//2))[:,:,::-1])
lc=np.zeros((H,W,3),np.uint8); lc[m['gold']>0]=(0,180,255); lc[m['cream']>0]=(255,255,255); lc[m['wine']>0]=(0,0,160)
cv2.imwrite('lab.png',cv2.resize(lc,(W//2,H//2)))
