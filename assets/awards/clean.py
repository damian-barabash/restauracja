import numpy as np
from PIL import Image
SRC="/Users/dmytrii/Downloads/Zrzut ekranu 2026-12-7 o 11.07.46.png"
src=np.array(Image.open(SRC).convert('RGB')).astype(np.float32)
SS=8
def red_mask(a): return (a[...,0]-np.maximum(a[...,1],a[...,2])>45)&(a[...,0]>110)
def circle_alpha(h,w,cx,cy,r):
    ys=(np.arange(h*SS)+0.5)/SS; xs=(np.arange(w*SS)+0.5)/SS
    m=((xs[None,:]-cx)**2+(ys[:,None]-cy)**2<=r*r).astype(np.float32)
    return m.reshape(h,SS,w,SS).mean(axis=(1,3))
def rect_alpha(h,w,x0,y0,x1,y1):
    def cov(n,a,b):
        p=np.arange(n,dtype=np.float32); return np.clip(np.minimum(p+1,b)-np.maximum(p,a),0,1)
    return cov(h,y0,y1)[:,None]*cov(w,x0,x1)[None,:]
def solid_fill(rgb, alpha):
    # krawędź: kolor brzegowych pikseli zastąp kolorem najbliższego pełnego wnętrza (bez różowej/białej otoczki)
    out=rgb.copy(); inner=alpha>=0.999
    # erozja wnętrza o 2px, żeby brać kolor z czystej czerwieni
    core=inner.copy()
    for _ in range(2):
        c=core.copy(); c[1:]&=core[:-1]; c[:-1]&=core[1:]; c[:,1:]&=core[:,:-1]; c[:,:-1]&=core[:,1:]; core=c
    known=core.copy(); cur=np.where(known[...,None],rgb,0)
    edge=(alpha>0)&~core
    for _ in range(8):
        acc=np.zeros_like(rgb); n=np.zeros(alpha.shape,np.float32)
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
            k=np.roll(known,(dy,dx),(0,1)); v=np.roll(cur,(dy,dx),(0,1))
            acc+=v*k[...,None]; n+=k
        new=(~known)&(n>0)
        cur[new]=acc[new]/n[new][:,None]; known|=new
    out[edge]=cur[edge]
    return out
def save(name, rgb, a):
    Image.fromarray(np.dstack([np.clip(rgb,0,255), np.clip(a*255,0,255)]).astype(np.uint8),'RGBA').save(f'aw2/{name}.png')
import os; os.makedirs('aw2',exist_ok=True)

def disc(name, x0, x1, shrink):
    reg=src[:, x0:x1]; m=red_mask(reg)
    ys,xs=np.where(m)
    cy=(ys.min()+ys.max()+1)/2; cx=(xs.min()+xs.max()+1)/2
    r=((ys.max()+1-ys.min())+(xs.max()+1-xs.min()))/4
    # promień czerwonej tarczy: od zewnątrz do środka szukamy, gdzie zaczyna się pełna czerwień (pomija biały pierścień)
    rs=[]
    for t in np.linspace(0,2*np.pi,72,endpoint=False):
        for d in np.arange(r+2, r*0.6, -0.25):
            x=cx+d*np.cos(t); y=cy+d*np.sin(t)
            px=reg[int(y),int(x)]
            if px[0]-max(px[1],px[2])>90 and px.mean()<140: rs.append(d); break
    r=float(np.median(rs)) - shrink
    pad=2; X0=int(cx-r)-pad; Y0=int(cy-r)-pad; X1=int(np.ceil(cx+r))+pad; Y1=int(np.ceil(cy+r))+pad
    rgb=reg[Y0:Y1, X0:X1]; h,w=rgb.shape[:2]
    a=circle_alpha(h,w,cx-X0,cy-Y0,r)
    rgb=solid_fill(rgb,a); save(name,rgb,a); print(name,'r',r,(w,h))

disc('michelin-sommelier-2025',40,260,1.0)   # tylko czerwona tarcza, bez białego pierścienia
disc('michelin-guide-2026',530,740,0.6)

# Star Wine List: czerwony prostokąt + rok 2026 przemalowany na wapień
reg=src[:,320:470]; m=red_mask(reg)
ys,xs=np.where(m); # najliczniejsze wiersze/kolumny = prostokąt
rows=np.where(m.sum(1)>m.sum(1).max()*0.5)[0]; cols=np.where(m.sum(0)>m.sum(0).max()*0.5)[0]
ry0,ry1,rx0,rx1=rows.min(),rows.max()+1,cols.min(),cols.max()+1
ink=(reg.mean(axis=2)<140)&~m; iy,ix=np.where(ink[ry1:]); 
yb=ry1+iy.max()+3
X0,X1=rx0-2,rx1+2; Y0=ry0-2; Y1=yb
rgb=reg[Y0:Y1,X0:X1].copy(); h,w=rgb.shape[:2]
inset=0.4
a=rect_alpha(h,w,rx0-X0+inset,ry0-Y0+inset,rx1-X0-inset,ry1-Y0-inset)
rgb=solid_fill(rgb,a)
lower=slice(ry1-Y0+1,None)
lum=reg[Y0:Y1,X0:X1][lower].mean(axis=2)
a[lower]=np.clip((1-lum/255)*1.2,0,1)
rgb[lower]=(232,228,217)
save('star-wine-list-2026',rgb,a); print('swl',(w,h))

# 50 Best: czarny na białym → wapień, alfa z ilości tuszu
reg=src[:,780:1040]; lum=reg.mean(axis=2); a=np.clip((1-lum/255)*1.15,0,1); a[a<0.04]=0
ys,xs=np.where(a>0.05); rgb=np.zeros_like(reg); rgb[:]=(232,228,217)
sl=(slice(ys.min()-1,ys.max()+2),slice(xs.min()-1,xs.max()+2))
save('50best-discovery',rgb[sl],a[sl]); print('50',a[sl].shape)
