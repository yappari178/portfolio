import numpy as np, cv2, json
from skimage.morphology import skeletonize
im=cv2.imread('/mnt/user-data/uploads/4339550b-image.png',0)
bw=(cv2.GaussianBlur(im,(7,7),0)<128)
sk=skeletonize(bw).astype(np.uint8)
H,W=sk.shape
def nbrs(y,x):
    out=[]
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            if (dy or dx) and 0<=y+dy<H and 0<=x+dx<W and sk[y+dy,x+dx]: out.append((y+dy,x+dx))
    return out
def build():
    pts=set(zip(*np.nonzero(sk)))
    deg={p:len(nbrs(*p)) for p in pts}
    nodes={p for p in pts if deg[p]!=2}
    # cluster junction pixels
    edges=[];seen=set()
    for n0 in nodes:
        for nb in nbrs(*n0):
            if (n0,nb) in seen: continue
            path=[n0,nb];prev=n0;cur=nb
            while cur not in nodes:
                nx=[q for q in nbrs(*cur) if q!=prev and q not in path[-3:]]
                if not nx: break
                prev,cur=cur,nx[0];path.append(cur)
            seen.add((path[0],path[1]));seen.add((path[-1],path[-2]))
            edges.append(path)
    return pts,deg,nodes,edges
# prune spurs iteratively
for it in range(3):
    pts,deg,nodes,edges=build()
    removed=0
    for e in edges:
        a,b=e[0],e[-1]
        if len(e)<25 and ((deg[a]==1 and deg[b]>2) or (deg[b]==1 and deg[a]>2)):
            for p in e:
                if deg[p]<=2: sk[p]=0
            removed+=1
    sk=skeletonize(sk.astype(bool)).astype(np.uint8)
    print('pruned',removed)
pts,deg,nodes,edges=build()
ends=[p for p in nodes if deg[p]==1]
n,lab=cv2.connectedComponents(cv2.dilate(sk,np.ones((3,3),np.uint8)),connectivity=8)
for p in sorted(ends,key=lambda p:p[1]): print('end',p[1],p[0],'comp',lab[p])
print(len(edges),'edges',len([p for p in nodes if deg[p]>2]),'junction px')
np.save('sk.npy',sk)
vis=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)//3+170
vis[sk>0]=(0,0,255)
for p in ends: cv2.circle(vis,(p[1],p[0]),8,(0,160,0),2)
for p in nodes:
    if deg[p]>2: cv2.circle(vis,(p[1],p[0]),5,(255,0,0),-1)
cv2.imwrite('skel.png',vis)
