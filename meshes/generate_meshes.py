#!/usr/bin/env python3
"""Bloomveil world mesh generator — writes Wavefront OBJ meshes (seeded)."""
import math, random, pathlib
OUT = pathlib.Path(__file__).parent
class Mesh:
    def __init__(self, name): self.name=name; self.v=[]; self.f=[]
    def vert(self,x,y,z): self.v.append((x,y,z)); return len(self.v)
    def face(self,*idx): self.f.append(idx)
    def box(self,cx,cy,cz,sx,sy,sz):
        x0,x1,y0,y1,z0,z1=cx-sx/2,cx+sx/2,cy-sy/2,cy+sy/2,cz-sz/2,cz+sz/2
        a=[self.vert(x,y,z) for x,y,z in [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]]
        for q in [(0,1,2,3),(5,4,7,6),(4,0,3,7),(1,5,6,2),(3,2,6,7),(4,5,1,0)]: self.face(*[a[i] for i in q])
    def cone(self,cx,cy,cz,r,h,n=10):
        base=[self.vert(cx+r*math.cos(i/n*2*math.pi),cy,cz+r*math.sin(i/n*2*math.pi)) for i in range(n)]
        tip=self.vert(cx,cy+h,cz)
        for i in range(n): self.face(base[i],base[(i+1)%n],tip)
    def cyl(self,cx,cy,cz,r,h,n=12):
        b=[self.vert(cx+r*math.cos(i/n*2*math.pi),cy,cz+r*math.sin(i/n*2*math.pi)) for i in range(n)]
        t=[self.vert(cx+r*math.cos(i/n*2*math.pi),cy+h,cz+r*math.sin(i/n*2*math.pi)) for i in range(n)]
        for i in range(n): self.face(b[i],b[(i+1)%n],t[(i+1)%n],t[i])
    def sphere(self,cx,cy,cz,r,nu=10,nv=8,sy=1.0):
        grid=[]
        for j in range(nv+1):
            row=[]
            for i in range(nu):
                th=i/nu*2*math.pi; ph=j/nv*math.pi
                row.append(self.vert(cx+r*math.sin(ph)*math.cos(th),cy+r*sy*math.cos(ph),cz+r*math.sin(ph)*math.sin(th)))
            grid.append(row)
        for j in range(nv):
            for i in range(nu): self.face(grid[j][i],grid[j][(i+1)%nu],grid[j+1][(i+1)%nu],grid[j+1][i])
    def save(self):
        lines=[f"# Bloomveil mesh: {self.name}",f"o {self.name}"]
        lines+=[f"v {x:.4f} {y:.4f} {z:.4f}" for x,y,z in self.v]
        lines+=["f "+" ".join(map(str,f)) for f in self.f]
        (OUT/f"{self.name}.obj").write_text("\n".join(lines)+"\n")
        print(self.name,len(self.v),"verts",len(self.f),"faces")

def terrain(seed=90210,n=48,size=160):
    rng=random.Random(seed); m=Mesh("terrain_chunk"); grid=[]
    for j in range(n+1):
        row=[]
        for i in range(n+1):
            x=(i/n-0.5)*size; z=(j/n-0.5)*size
            y=6*math.sin(x*0.03+seed%7)*math.cos(z*0.025)+3*math.sin(x*0.09)*math.sin(z*0.07)+rng.uniform(-0.3,0.3)
            row.append(m.vert(x,y,z))
        grid.append(row)
    for j in range(n):
        for i in range(n): m.face(grid[j][i],grid[j][i+1],grid[j+1][i+1],grid[j+1][i])
    return m

def tree():
    m=Mesh("bloom_tree"); m.cyl(0,0,0,0.35,4.5); m.sphere(0,6,0,2.6,sy=0.85); m.sphere(1.4,7.2,0.4,1.6); m.sphere(-1.3,7.0,-0.3,1.4); return m
def pine():
    m=Mesh("frostbloom_pine"); m.cyl(0,0,0,0.3,2.5)
    for i,(r,y,h) in enumerate([(2.2,2,3.4),(1.7,4,3),(1.1,6,2.6)]): m.cone(0,y,0,r,h,10)
    return m
def pillar():
    m=Mesh("marble_pillar"); m.box(0,0.4,0,1.6,0.8,1.6); m.cyl(0,0.8,0,0.55,6.4,14); m.box(0,7.6,0,1.7,0.8,1.7); return m
def lantern():
    m=Mesh("bloom_lantern"); m.cyl(0,0,0,0.18,3.2,8); m.box(0,3.6,0,0.9,1.0,0.9); m.cone(0,4.1,0,0.85,0.7,4); m.sphere(0,3.6,0,0.32); return m
def flower():
    m=Mesh("giant_flower"); m.cyl(0,0,0,0.12,2.6,7)
    for i in range(6):
        a=i/6*2*math.pi; m.sphere(math.cos(a)*0.85,2.8,math.sin(a)*0.85,0.55,sy=0.35)
    m.sphere(0,2.9,0,0.45); return m
def mushroom():
    m=Mesh("glow_mushroom"); m.cyl(0,0,0,0.35,1.6,10); m.sphere(0,1.7,0,1.15,sy=0.55); return m
def crystal():
    m=Mesh("crystal_cluster")
    for x,z,h,r in [(0,0,3.2,0.6),(0.8,0.3,2.1,0.42),(-0.7,0.4,1.6,0.36),(0.2,-0.7,1.2,0.3)]: m.cone(x,0,z,r,h,6)
    return m
def house():
    m=Mesh("marble_house"); m.box(0,1.6,0,5,3.2,4.4); m.cone(0,3.2,0,3.9,2.0,4); m.box(0,1.1,2.25,1.1,2.2,0.18); m.box(-1.5,2.0,2.25,0.9,0.9,0.15); m.box(1.5,2.0,2.25,0.9,0.9,0.15); return m
def gate():
    m=Mesh("thorn_gate"); m.box(-3,3.5,0,1.4,7,1.4); m.box(3,3.5,0,1.4,7,1.4); m.box(0,7.4,0,8.4,1.4,1.6); m.cone(-3,7,0,1.1,1.8,4); m.cone(3,7,0,1.1,1.8,4); return m
def rock():
    rng=random.Random(7); m=Mesh("moss_rock"); m.sphere(0,0.6,0,1.3,nu=8,nv=6,sy=0.7); return m
def stag():
    m=Mesh("pearl_stag"); m.box(0,1.5,0,2.4,1.1,1.0)
    for x,z in [(-0.9,-0.35),(-0.9,0.35),(0.9,-0.35),(0.9,0.35)]: m.cyl(x,0,z,0.14,1.2,7)
    m.box(1.5,2.2,0,0.9,1.1,0.55); m.box(2.0,2.7,0,0.8,0.5,0.45)
    for s in (-1,1):
        m.cyl(1.9,3.0,s*0.25,0.06,1.3,6); m.cyl(2.15,3.7,s*0.45,0.05,0.8,6)
    return m
def knight():
    m=Mesh("gardener_knight"); m.box(0,1.15,0,0.85,1.15,0.5); m.sphere(0,2.05,0,0.34)
    for s in (-1,1): m.box(s*0.62,1.15,0,0.3,1.05,0.34); m.box(s*0.24,0.35,0,0.34,0.75,0.4)
    m.box(0.95,1.25,0,0.12,1.7,0.3); m.box(-0.85,1.2,0.1,0.14,1.15,0.85); m.cone(0,2.3,0,0.4,0.55,8); return m
def boss():
    m=Mesh("orchid_warden"); m.box(0,2.2,0,1.9,2.6,1.1); m.sphere(0,4.15,0,0.65)
    for i in range(8):
        a=i/8*2*math.pi; m.sphere(math.cos(a)*0.85,4.6,math.sin(a)*0.85,0.42,sy=0.4)
    for s in (-1,1): m.box(s*1.35,2.2,0,0.55,2.3,0.65); m.box(s*0.55,0.6,0,0.7,1.3,0.8)
    m.box(1.9,2.4,0,0.2,3.6,0.55); return m

if __name__=="__main__":
    for fn in [terrain,tree,pine,pillar,lantern,flower,mushroom,crystal,house,gate,rock,stag,knight,boss]:
        fn().save()
