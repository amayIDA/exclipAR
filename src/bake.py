"""Bake phone LOD and stable AR placement from Ultra exports and COCO landmarks."""
import numpy as np, json,zipfile,pathlib,gzip,sys
from scipy.spatial.transform import Rotation
P=pathlib.Path
root=P(__file__).resolve().parents[1]
movies=P(sys.argv[1])
items=json.loads((root/'scenes.json').read_text())
def reduce_layer(data,groups):
    out=[]
    start=0
    for end,budget in groups:
        size=end-start
        if size and budget:
            # Sample the midpoint of each equal interval and widen the retained splats.
            m=min(size,budget)
            ids=start+np.floor((np.arange(m)+.5)*size/m).astype(int)
            a=data[:,ids].copy()
            a[1].view('<f2')[:,3:6]+=np.log(size/m)*.5
            out.append(a)
        start=end
    return np.concatenate(out,axis=1)
def raw(name):
    return np.frombuffer(gzip.decompress(z.read(name)),'u1').reshape(2,-1,16)
def save(name,a):
    dest.writestr(name,gzip.compress(a.tobytes(),compresslevel=3,mtime=0))
def measure(i,a):
    people=np.load(c/f'keypoints1-{i}.npy')
    if not len(people):return
    k=max(people,key=lambda p:np.linalg.norm(p[5,:2]-p[11,:2]))
    if min(k[[5,6,11,12],2])<1:return
    shoulders,hips=k[5:7,:2].mean(0),k[11:13,:2].mean(0)
    torso=np.linalg.norm(shoulders-hips)
    if torso<12:return
    mid=(shoulders+hips)/2
    pose=n['capture_poses'][i]
    R=Rotation.from_quat(pose['quaternion']).as_matrix()
    p=(a[0].view('<f4')[:,:3]*[1,-1,-1]-pose['position'])@R
    f,_,cx,_,fy,cy=n['capture_intrinsics'][:6]
    depth=-p[:,2]
    uv=p[:,:2]*[f,-fy]/np.maximum(depth[:,None],1e-5)+[cx,cy]
    near=depth[(depth>0)&(np.linalg.norm(uv-mid,axis=1)<.32*torso)]
    if len(near)<10:return
    d=np.median(near)
    center=R@([d*(mid[0]-cx)/f,-d*(mid[1]-cy)/fy,-d])+pose['position']
    return [torso*d/fy/.30,*center]
for item in items:
    stem=item['files'][0].split('.')[0]
    path=next((movies/'out').glob(f'Ultra-EXCLIP-{stem}-*/Part-001/{stem}.exclip'))
    c=next((movies/'temp/exclip').glob(path.parents[1].name.split('-')[-1]+'*'))
    file=stem+'-mobile.exclip'
    output=root/'clips'/file
    with zipfile.ZipFile(path) as z,zipfile.ZipFile(output,'w') as dest:
        s=json.loads(z.read('scene.json'));n=s['native'];r=s['reconstruction'];layers=n['layers']
        fixed=r['camera']=='fixed'
        primary=r['surfaceSamples']-r.get('estimatedFillSamples',0)
        env=raw(layers['environment'])
        groups=[(primary,primary if fixed else 228013),(r['surfaceSamples'],45893),(layers['count'],24239)]
        env=reduce_layer(env,groups)
        save(layers['environment'],env)
        layers['count']=r['worldSamples']=env.shape[1]
        r['surfaceSamples']=min(primary,groups[0][1])+min(r.get('estimatedFillSamples',0),45893)
        if fixed:r['estimatedFillSamples']=r['surfaceSamples']-primary
        samples=[]
        for i,row in enumerate(n['frames']):
            data=raw(row['file'])
            sub=row['subjectCount']
            result=measure(i,data[:,:sub])
            if result:samples.append(result)
            budget=30011 if fixed else 16001
            data=reduce_layer(data,[(sub,budget),(row['count'],0 if fixed else 21013)])
            row['count']=data.shape[1]
            row['subjectCount']=row['edgeEnd']=min(sub,budget)
            save(row['file'],data)
        for name in z.namelist():
            if not name.startswith(('environment/','native/')) and name!='scene.json':dest.writestr(name,z.read(name))
        dest.writestr('scene.json',json.dumps(s))
    item['mobile']=dict(files=[file],bytes=output.stat().st_size)
    item.pop('human',None)
    if len(samples)>=5:
        h,*center=np.median(samples,axis=0).round(5)
        item['human']=dict(heightUnits=h,center=center,samples=len(samples))
    print(stem,item['mobile'],item.get('human'),flush=True)
(root/'scenes.json').write_text(json.dumps(items,indent=2)+'\n')
