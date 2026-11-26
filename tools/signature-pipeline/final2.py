import numpy as np, cv2, json, math
from scipy import ndimage
exec(open('final.py').read().split("def smooth")[0])   # -> strokes (pixel paths in order)
import os; im=cv2.imread(os.environ.get('SRC','/mnt/user-data/uploads/4339550b-image.png'),0)
bw1=(cv2.GaussianBlur(im,(7,7),0)<128).astype(np.uint8)
dt=cv2.distanceTransform(bw1,cv2.DIST_L2,5)
S=2
big=cv2.GaussianBlur(cv2.resize(im,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC),(5,5),0)
ink=(big<128)

JW=14
def straighten(s):
    a=np.array([(p[1],p[0]) for p in s],float)
    if len(a)<3*JW: return a
    j=np.array([p in nodeid and deg[p]>2 for p in s])
    m=np.zeros(len(a),bool)
    for i in np.where(j)[0]: m[max(1,i-JW):min(len(a)-1,i+JW+1)]=True
    i=0
    while i<len(a):
        if m[i]:
            k=i
            while k<len(a) and m[k]: k+=1
            p0,p1=a[i-1],a[min(k,len(a)-1)]
            n=k-i+1
            for t,idx in enumerate(range(i,k),1): a[idx]=p0+(p1-p0)*t/n
            i=k
        else: i+=1
    return a
def dense_smooth(s):
    a=straighten(s)
    if len(a)>12:
        k=np.ones(9)/9; b=a.copy()
        for c in(0,1): b[4:-4,c]=np.convolve(a[:,c],k,'valid')
        a=b
    # resample at 1px spacing
    seg=np.hypot(*np.diff(a,axis=0).T); cum=np.concatenate([[0],np.cumsum(seg)])
    L=cum[-1]
    if L<1: return a[:1].repeat(2,0),np.array([0,0.])
    t=np.arange(0,L,1.0); t=np.append(t,L)
    return np.column_stack([np.interp(t,cum,a[:,0]),np.interp(t,cum,a[:,1])]),t

if os.environ.get('STROKE0'):
    strokes[0]=[tuple(p) for p in json.load(open(os.environ['STROKE0']))]
if os.environ.get('STROKELAST'):
    strokes[-1]=[tuple(p) for p in json.load(open(os.environ['STROKELAST']))]
CH=60
# let the stem's pen start a little to the right, under the crossbar, where the stem merges in
ext=[(y+8,x) for (y,x) in edges[14][:50]][::-1]
strokes[1]=ext+strokes[1]
chunks=[]   # dict(stroke, pts)
samples=[]  # (x,y,r,chunk_id) in time order
for si,s in enumerate(strokes):
    pts,t=dense_smooth(s)
    n=max(1,int(round(t[-1]/CH)))
    rraw=np.array([dt[min(H-1,int(round(y))),min(W-1,int(round(x)))] for x,y in pts])
    # junctions inflate the distance transform: use a running minimum so crossings don't bleed
    w=30; pad=np.pad(rraw,w,mode='edge')
    rr=np.maximum(np.array([pad[i:i+2*w+1].min() for i in range(len(rraw))]),6.0)
    edges_t=np.linspace(0,t[-1],n+1)
    for k in range(n):
        idx=np.where((t>=edges_t[k]-1e-6)&(t<=edges_t[k+1]+1e-6))[0]
        cid=len(chunks)
        chunks.append({'stroke':si,'pts':pts[idx]})
        for i in idx[:-1] if k<n-1 else idx:
            x,y=pts[i]; samples.append((x,y,rr[i],cid))
# paint latest first so earliest wins
lab=np.zeros(ink.shape,np.int32)
for x,y,r,cid in reversed(samples):
    cv2.circle(lab,(int(round(x*S)),int(round(y*S))),int(round(r*S)),cid+1,-1)
lab[~ink]=0
# ink pixels not covered -> nearest labelled
miss=ink&(lab==0)
if miss.any():
    # uncovered ink -> chunk of the nearest centerline (not nearest coloured pixel)
    cl=np.zeros(ink.shape,np.int32)
    for (x0,y0,r0,c0),(x1,y1,r1,c1) in zip(samples,samples[1:]):
        if chunks[c0]['stroke']!=chunks[c1]['stroke']: continue
        cv2.line(cl,(int(x0*S),int(y0*S)),(int(x1*S),int(y1*S)),c0+1,1)
    for x,y,r,c in samples: cl[min(cl.shape[0]-1,int(y*S)),min(cl.shape[1]-1,int(x*S))]=c+1
    _,(iy,ix)=ndimage.distance_transform_edt(cl==0,return_indices=True)
    lab[miss]=cl[iy[miss],ix[miss]]

# --- T junction fix: crossbar (stroke 0) pixels lying outside the crossbar's own line width
# (the wedge where the stem merges in) are handed to the stem (stroke 1).
sm0=[(x,y,r) for x,y,r,cid in samples if chunks[cid]['stroke']==0]
img=np.zeros(ink.shape,np.int32)
for i,(x,y,r) in enumerate(sm0): img[min(ink.shape[0]-1,int(y*S)),min(ink.shape[1]-1,int(x*S))]=i+1
d0,(iy,ix)=ndimage.distance_transform_edt(img==0,return_indices=True)
r0=np.array([0]+[r for x,y,r in sm0])[img[iy,ix]]*S
sm1=[(x,y,cid) for x,y,r,cid in samples if chunks[cid]['stroke']==1]
img1=np.zeros(ink.shape,np.int32)
for x,y,cid in sm1: img1[min(ink.shape[0]-1,int(y*S)),min(ink.shape[1]-1,int(x*S))]=cid+1
d1,(iy1,ix1)=ndimage.distance_transform_edt(img1==0,return_indices=True)
l1=img1[iy1,ix1]
own0=np.isin(lab,[cid+1 for cid,c in enumerate(chunks) if c['stroke']==0])
take=own0 & ink & (d0>r0+2*S) & (d1<60*S)
# column-wise cleanup: where the stem merges, the crossbar keeps only its own thickness
# (measured just left of the junction), counted down from its untouched upper edge
if not os.environ.get('STROKE0'):
    def top_run(X,y0=290*S,y1=365*S):
        col=ink[y0:y1,X]; idx=np.where(col)[0]
        if len(idx)==0: return None,0
        t=idx[0]; e=t
        while e+1<len(col) and col[e+1]: e+=1
        return y0+t,e-t+1
    T=np.median([top_run(X)[1] for X in range(480*S,540*S)])
    for X in range(545*S,656*S):
        yt,_=top_run(X)
        if yt is None: continue
        take[yt+int(T)+1:, X] |= own0[yt+int(T)+1:, X] & ink[yt+int(T)+1:, X] & (d1[yt+int(T)+1:, X]<60*S)
    print('crossbar thickness (2x px)',T)
lab[take]=l1[take]
print('reassigned to stem',int(take.sum()))
np.savez_compressed(os.environ.get('LABOUT','lab.npz'),lab=lab,st=np.array([c['stroke'] for c in chunks]))
print('chunks',len(chunks),'uncovered',int(miss.sum()))

def contour_path(mask):
    cs,_=cv2.findContours(mask.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    out=[]
    for c in cs:
        if len(c)<4: continue
        c=c[:,0,:].astype(float)
        if len(c)>12:
            k=3; cc=np.vstack([c[-k:],c,c[:k]])
            c=np.column_stack([np.convolve(cc[:,i],np.ones(2*k+1)/(2*k+1),'valid') for i in(0,1)])
        ap=cv2.approxPolyDP(c.astype(np.float32).reshape(-1,1,2),0.7,True)[:,0,:]/S
        out.append('M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in ap)+'Z')
    return ''.join(out)
ker=np.ones((3,3),np.uint8)
res=[]
for cid,c in enumerate(chunks):
    reg=(lab==cid+1).astype(np.uint8)
    if not reg.any(): continue
    reg=cv2.dilate(reg,ker,iterations=3)   # clip region (only its inside-the-ink edges matter)
    d=contour_path(reg)
    penpts=c['pts'][::4].tolist()+[c['pts'][-1].tolist()]
    pen='M'+' L'.join(f'{x:.1f},{y:.1f}' for x,y in penpts)
    # pen width must reach every ink pixel this piece shows (cusps stick out past the centerline)
    shown=(reg>0)&ink
    ys,xs=np.nonzero(shown)
    y0,y1,x0,x1=max(0,ys.min()-2),ys.max()+3,max(0,xs.min()-2),xs.max()+3
    line=np.ones((y1-y0,x1-x0),np.uint8)
    pp=np.array(penpts)*S-[x0,y0]
    if len(pp)==1: pp=np.vstack([pp,pp])
    cv2.polylines(line,[pp.astype(np.int32).reshape(-1,1,2)],False,0,1)
    dist=cv2.distanceTransform(line,cv2.DIST_L2,5)
    need=dist[shown[y0:y1,x0:x1]].max()/S
    w=max(50,int(np.ceil(2*need+5)))
    res.append({'s':c['stroke'],'ink':d,'pen':pen,'w':w})
json.dump(res,open('sig2.json','w'))
print(len(res),'pieces', sum(len(r['ink'])+len(r['pen']) for r in res)//1024,'KB')
# debug view of time assignment
vis=np.full(ink.shape+(3,),250,np.uint8)
rng=np.random.default_rng(1);col=rng.integers(40,220,(len(chunks)+1,3)).astype(np.uint8)
vis[ink]=col[lab[ink]]
st=np.array([c['stroke'] for c in chunks]+[0])
pal=np.array([[200,200,200],[0,0,255],[0,160,0],[255,0,0],[255,0,255],[0,140,255]],np.uint8)
vis2=np.full(ink.shape+(3,),250,np.uint8)
L=np.zeros(ink.shape,int)-1; L[lab>0]=st[lab[lab>0]-1]
vis2[L>=0]=pal[L[L>=0]]
cv2.imwrite('tjunc.png',vis2[560:760,1000:1450])
cv2.imwrite('timemap.png',cv2.resize(vis[500:1000,1000:3300],None,fx=0.5,fy=0.5))
