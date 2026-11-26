import numpy as np, cv2, json
exec(open('build.py').read().split("def ang")[0])  # reuse graph building (edges, nodeid)
seqs=[ [-14,12], [2], [8,13,16,16,3,11,11,17], 'dot1','dot2',
       [-19,18,0,18,1,20,20,9,10,7,7,15,27,26,5,5,6,21,21,24,23,25,25,4] ]
def chain(seq):
    out=[];cur=None
    for k in seq:
        e=edges[abs(k)]
        if cur is None:
            e=e[::-1] if k<0 else e
        else:
            if nodeid[e[0]]==cur: pass
            elif nodeid[e[-1]]==cur: e=e[::-1]
            else: raise Exception(f'edge {k} not connected at node {cur}')
        out+=e;cur=nodeid[e[-1]]
    return out
strokes=[]
for s in seqs:
    if s=='dot1': strokes.append([(363,766),(362,780)]); continue
    if s=='dot2': strokes.append([(367,1011),(366,1024)]); continue
    if s[0]==8:  # make 'a' loop start leftwards
        e=edges[8]
        if e[12][1]>e[0][1]: edges[8]=e[::-1]
    strokes.append(chain(s))
def smooth(s):
    a=np.array([(p[1],p[0]) for p in s],float)
    if len(a)>12:
        k=np.ones(9)/9; b=a.copy()
        for c in(0,1): b[4:-4,c]=np.convolve(a[:,c],k,'valid')
        a=b
        a=np.vstack([a[::5],a[-1:]])
    return a
def d_of(a):
    return 'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in a)
mask_paths=[d_of(smooth(s)) for s in strokes]
# filled outline
im=cv2.imread('/mnt/user-data/uploads/4339550b-image.png',0)
big=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
big=cv2.GaussianBlur(big,(5,5),0)
bw=(big<128).astype(np.uint8)
cs,_=cv2.findContours(bw,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
parts=[]
for c in cs:
    if len(c)<8: continue
    c=c[:,0,:].astype(float)/2
    # light smoothing (circular)
    k=5; cc=np.vstack([c[-k:],c,c[:k]])
    sm=np.column_stack([np.convolve(cc[:,i],np.ones(2*k+1)/(2*k+1),'valid') for i in(0,1)])
    ap=cv2.approxPolyDP(sm.astype(np.float32).reshape(-1,1,2),0.35,True)[:,0,:]
    parts.append('M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in ap)+'Z')
fill=''.join(parts)
json.dump({'fill':fill,'strokes':mask_paths,'w':int(im.shape[1]),'h':int(im.shape[0])},open('sig.json','w'))
print(len(fill),[len(m) for m in mask_paths])
