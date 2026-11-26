import numpy as np, cv2, math, json
sk=np.load('sk.npy'); H,W=sk.shape
im=cv2.imread('/mnt/user-data/uploads/4339550b-image.png',0)
def nbrs(p):
    y,x=p;return [(y+dy,x+dx) for dy in(-1,0,1) for dx in(-1,0,1) if (dy or dx) and 0<=y+dy<H and 0<=x+dx<W and sk[y+dy,x+dx]]
pts=set(zip(*np.nonzero(sk))); deg={p:len(nbrs(p)) for p in pts}
raw={p for p in pts if deg[p]!=2}
# cluster junction pixels into nodes
nodeid={};nid=0
for p in raw:
    if p in nodeid: continue
    st=[p];nodeid[p]=nid
    while st:
        q=st.pop()
        for r in nbrs(q):
            if r in raw and r not in nodeid: nodeid[r]=nid;st.append(r)
    nid+=1
edges=[];seen=set()
for n0 in raw:
    for nb in nbrs(n0):
        if nb in raw or (n0,nb) in seen: continue
        path=[n0,nb];prev=n0;cur=nb
        while cur not in raw:
            nx=[q for q in nbrs(cur) if q!=prev and q not in path[-4:]]
            prev,cur=cur,nx[0];path.append(cur)
        seen.add((path[0],path[1]));seen.add((path[-1],path[-2]))
        edges.append(path)
# isolated cycles (no nodes) not present here
print(len(edges),'edges')
def ang(path,rev,k=30):
    p=path[::-1] if rev else path
    a=p[0];b=p[min(k,len(p)-1)];return math.atan2(b[0]-a[0],b[1]-a[1])
def nearest(x,y):
    return min(pts,key=lambda p:(p[0]-y)**2+(p[1]-x)**2)
used=[False]*len(edges)
def walk(start,heading=None):
    stroke=[];cur=nodeid[start]
    while True:
        cands=[]
        for i,e in enumerate(edges):
            if used[i]: continue
            for rev in(False,True):
                s=e[-1] if rev else e[0]
                if nodeid[s]==cur:
                    a=ang(e,rev)
                    t=0 if heading is None else abs((a-heading+math.pi)%(2*math.pi)-math.pi)
                    cands.append((t,len(e)<15,i,rev))
        if not cands: break
        t,_,i,rev=min(cands)
        used[i]=True; e=edges[i][::-1] if rev else edges[i]
        stroke+=e
        tail=stroke[-30:]
        heading=math.atan2(tail[-1][0]-tail[0][0],tail[-1][1]-tail[0][1])
        cur=nodeid[e[-1]]
        if deg[e[-1]]==1:
            # dead end: retrace if the node we came from still has open edges
            back=nodeid[e[0]]
            if any(not used[j] and (nodeid[ed[0]]==back or nodeid[ed[-1]]==back) for j,ed in enumerate(edges)):
                stroke+=e[::-1]; cur=back
                heading=math.atan2(e[0][0]-e[14][0],e[0][1]-e[14][1]) if len(e)>15 else heading+math.pi
    return stroke
lab=cv2.connectedComponents(cv2.dilate(sk,np.ones((3,3),np.uint8)))[1]
strokes=[]
for item in json.load(open('starts.json')):
    x,y=item[0],item[1]; h=math.radians(item[2]) if len(item)>2 else None
    p=nearest(x,y)
    if p not in nodeid: print('not node',item);continue
    comp=lab[p]; s=walk(p,h)
    if not s: s=sorted([q for q in nodeid if nodeid[q]==nodeid[p]],key=lambda q:q[1])
    strokes.append(s)
    while True:
        left=[i for i,u in enumerate(used) if not u and lab[edges[i][0]]==comp]
        if not left: break
        pen=strokes[-1][-1]
        best=min(((edges[i][k][0]-pen[0])**2+(edges[i][k][1]-pen[1])**2,i,k) for i in left for k in(0,-1))
        strokes.append(walk(edges[best[1]][best[2]]))
left=[i for i,u in enumerate(used) if not u]
print('leftover',len(left))
def smooth(s):
    a=np.array([(p[1],p[0]) for p in s],float)
    if len(a)>9:
        k=np.ones(7)/7; b=a.copy()
        b[3:-3,0]=np.convolve(a[:,0],k,'valid');b[3:-3,1]=np.convolve(a[:,1],k,'valid');a=b
    a=a[::4].tolist()+[a[-1].tolist()]
    return a
out=[smooth(s) for s in strokes]
json.dump(out,open('strokes.json','w'))
vis=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)//3+170
cols=[(0,0,255),(0,150,0),(255,0,0),(0,140,255),(200,0,200),(0,200,200),(120,60,0),(60,0,120)]
for i,s in enumerate(out):
    c=cols[i%len(cols)]
    for a,b in zip(s,s[1:]): cv2.line(vis,(int(a[0]),int(a[1])),(int(b[0]),int(b[1])),c,3)
    cv2.putText(vis,str(i),(int(s[0][0]),int(s[0][1])-10),0,1.2,c,3)
    m=len(s)//2;cv2.arrowedLine(vis,tuple(map(int,s[m])),tuple(map(int,s[min(m+3,len(s)-1)])),c,4,tipLength=1.5)
cv2.imwrite('order.png',vis)
print(len(out),'strokes')
vis=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)//3+170
for i,e in enumerate(edges):
    c=cols[i%len(cols)]
    for p in e: vis[p]=c
    for p in e[::3]: cv2.circle(vis,(p[1],p[0]),2,c,-1)
    m=e[len(e)//2]; cv2.putText(vis,str(i),(m[1]+5,m[0]-8),0,0.9,c,2)
    print(i,'A',(e[0][1],e[0][0]),nodeid[e[0]],'B',(e[-1][1],e[-1][0]),nodeid[e[-1]],len(e))
cv2.imwrite('edges.png',vis[150:500,450:1700])
