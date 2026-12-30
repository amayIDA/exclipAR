const path=require('path'),fs=require('fs');
const root=path.resolve(process.env.STUDIO_ROOT || path.join(__dirname,'../../../MEMO-mine/apps/studio'));
const holoSource=fs.readFileSync(path.join(__dirname,'hologram.ts'),'utf8');
const esbuild=require(path.join(root,'node_modules/esbuild'));
esbuild.buildSync({entryPoints:[path.join(root,'src/codec.ts')],bundle:true,platform:'node',format:'esm',outfile:path.resolve(process.argv[2],'codec.mjs')});
esbuild.build({stdin:{contents:fs.readFileSync(path.join(__dirname,'webplayer.jsx'),'utf8'),resolveDir:root,loader:'jsx'},bundle:true,
  outfile:path.resolve(process.argv[2],'viewer.js'),jsx:'automatic',format:'iife',minify:true,define:{'process.env.NODE_ENV':'"production"'},
  plugins:[{name:'manual-camera',setup(build){
    build.onLoad({filter:/MemoryViewer\.tsx$/},({path:p})=>{
      let src=fs.readFileSync(p,'utf8');
      // Ultra exports already bake each pose into world-space splats.
      // Only the viewer camera follows bookmarks in Match source / hold F.
      const motion='world.matrix.copy(captureFlip).multiply(captureMatrix)';
      if(!src.includes(motion))throw Error('Missing Studio capture transform');
      src=src.replace(motion,'world.matrix.copy(captureFlip)');
      src=src.replace('new T.WebGLRenderer({antialias:false','new T.WebGLRenderer({alpha:!!(window as any).phoneAR,antialias:false');
      const start=src.indexOf("  if(aspect>0&&!params.has('exact'))camera.zoom");
      const end=src.indexOf("  const keys=",start);
      if(start<0||end<0)throw Error('Unsupported Memofoam viewer');
      src=src.slice(0,start)+`
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=false;controls.autoRotate=false;
  controls.minDistance=.04;controls.maxDistance=95;
  (window as any).wideAt=(i:number)=>{
    const p=(window as any).bookmarks[i];
    const dir=new T.Vector3(.23,.08,1).normalize().applyQuaternion(new T.Quaternion().fromArray(p.quaternion));
    controls.target.fromArray(p.target);
    camera.position.copy(controls.target).addScaledVector(dir,p.distance*1.38);controls.update();
  };
  (window as any).focusAt=(i:number)=>{
    const pose=(window as any).bookmarks[i],q=new T.Quaternion().fromArray(pose.quaternion);
    camera.up.set(0,1,0);
    camera.position.fromArray(pose.position);
    controls.target.copy(camera.position).add(new T.Vector3(0,0,-pose.distance).applyQuaternion(q));
    controls.update();
  };
  (window as any).focusAt(0);
`+src.slice(end);
      src=src.replace("window.addEventListener('keydown',down);","const stopKeys=()=>keys.clear();window.addEventListener('blur',stopKeys);window.addEventListener('keydown',down);")
        .replace("window.removeEventListener('keydown',down);","window.removeEventListener('blur',stopKeys);window.removeEventListener('keydown',down);")
        .replace("camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();","camera.aspect=el.clientWidth/el.clientHeight;camera.zoom=Math.min(1,camera.aspect/aspect);camera.updateProjectionMatrix();");
      src=src.replace('const t=time.current,wanted=frameIndex(native.frames,t);',
         `const t=time.current,wanted=frameIndex(native.frames,t);
          const ride=window as any;
          controls.enabled=!ride.originalCamera;
          ride.walkUpdate?.(camera,controls,dt,xrOn);
          if(!xrOn && (ride.originalCamera||ride.rideKey)){
            const from=camera.position.clone(),rot=camera.quaternion.clone();
            const i=displayed<0?wanted:displayed;
            ride.focusAt(i);
            if(ride.originalCamera)camera.quaternion.fromArray(ride.bookmarks[i].quaternion);
            if(ride.livingMemory&&ride.returnAt&&ride.originalCamera){
              if(!ride.startPose)ride.startPose={from,rot};
              const a=T.MathUtils.smoothstep((performance.now()-ride.returnAt)/760,0,1);
              camera.position.lerp(ride.startPose.from,1-a);camera.quaternion.slerp(ride.startPose.rot,1-a);
              controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(new T.Vector3()),ride.bookmarks[i].distance);
              if(a>=1)ride.returnAt=0;
            }
          }`);
      if(!src.includes('ride.originalCamera'))throw Error('Missing camera playback hook');
      // A new subject has a different point ordering even when buffer capacity is identical.
      // Submit one camera/geometry pair at a time and only paint its completed sort.
      src=src.replace('renderer.setAnimationLoop(()=>{',`
        spark.autoUpdate=false;
        const sortedCamera=camera.clone();
        let lastFade=-1,lastEdge=-1;let sortingRide=false, presented=-1, lastWorld:any=null, lastMesh:any=null;
        ${holoSource}
        renderer.setAnimationLoop(()=>{`);
      src=src.replace('detail.render(scene,camera);if(xrOn)xrFlush();',`
        holo.isolate();
        if(ride.phoneAR?.session){
          controls.enabled=false;
          if(holo.phonePosition()){
            spark.autoUpdate=true;
            holo.draw(holo.eye);
            if(displayed>=0)ride.presentSource(displayed,null);
          }
        }else if(holo.ar && xrOn){
          spark.autoUpdate=false;
          if(holo.position()){
            (spark as any).updateInternal({scene,camera:holo.eye,autoUpdate:true}).catch(e=>console.warn(e));
            holo.draw(holo.eye);
          }
          xrFlush();
        }else if(xrOn){
          spark.autoUpdate=true;
          renderer.render(scene,camera);xrFlush();
        }else{
          spark.autoUpdate=false;
          if(sortingRide || spark.sorting || !mesh || displayed<0)return;
          // Detail splats are valid around their source viewpoint only.
          const pose=ride.bookmarks[displayed];
          const delta=camera.position.distanceTo(new T.Vector3().fromArray(pose.position));
          const turn=camera.quaternion.angleTo(new T.Quaternion().fromArray(pose.quaternion));
          const move=delta/(ride.livingMemory&&ride.memoryMood?.depth||pose.distance);
          const fade=holo.isolated?0:Math.round(64*T.MathUtils.smoothstep(1-Math.max(move/.29,turn/.37),0,1));
          const edge=holo.isolated?0:Math.round(16*T.MathUtils.clamp(1-delta/.06,0,1));
          const changed=lastEdge!==edge||lastFade!==fade||presented!==displayed || lastWorld!==environment || lastMesh!==mesh ||
            !sortedCamera.position.equals(camera.position) ||
            !sortedCamera.quaternion.equals(camera.quaternion) ||
            !sortedCamera.projectionMatrix.equals(camera.projectionMatrix);
          if(changed){
            sortingRide=true;
            const ext=mesh.extSplats;
            const frame=native.frames[displayed] as any;
            if(ext && frame.subjectCount!=null && (lastEdge!==edge||presented!==displayed||lastFade!==fade||lastMesh!==mesh)){
              const strength=(fade/64)**2;
              const alpha=T.DataUtils.toHalfFloat(strength);
              if(fade>0 && !frame.falloff){
                const a=ext.extArrays[0],xyz=new Float32Array(a.buffer,a.byteOffset,a.length);
                const origin=new T.Vector3().fromArray(pose.position);
                const inv=new T.Quaternion().fromArray(pose.quaternion).invert();
                const pt=new T.Vector3();
                const weights=frame.falloff=new Uint8Array(frame.count-frame.edgeEnd);
                for(let j=frame.edgeEnd;j<frame.count;j++){
                  pt.set(xyz[j*4],-xyz[j*4+1],-xyz[j*4+2]).sub(origin).applyQuaternion(inv);
                  const {width,height,focal}=ride.calibration;
                  const border=Math.min(width/2-Math.abs(focal*pt.x/pt.z),height/2-Math.abs(focal*pt.y/pt.z));
                  weights[j-frame.edgeEnd]=Math.round(255*T.MathUtils.smoothstep(border,0,Math.min(width,height)*.1));
                }
              }
              const edgeAlpha=T.DataUtils.toHalfFloat(edge/16);
              const borderMix=1-T.MathUtils.smoothstep(fade,55,64);
              const lut=Uint16Array.from({length:256},(_,k)=>T.DataUtils.toHalfFloat(strength*(1-borderMix*(1-k/255))));
              for(let j=frame.subjectCount;j<frame.edgeEnd;j++)ext.extArrays[0][j*4+3]=edgeAlpha;
              for(let j=frame.edgeEnd;j<frame.count;j++)ext.extArrays[0][j*4+3]=fade===0||fade===64?alpha:lut[frame.falloff[j-frame.edgeEnd]];
              ext.textures[0].needsUpdate=true;
              mesh.updateVersion();
            }
            sortedCamera.copy(camera);
            sortedCamera.updateMatrixWorld(true);
            scene.updateMatrixWorld(true);
            const index=displayed, world=environment, subject=mesh;
            void Promise.all([spark.update({scene,camera:sortedCamera}),ride.photoFor(index)]).then(([,img])=>{
              if(!alive || renderer.xr.isPresenting || ride.phoneAR?.session)return;
              dissolve?.update(sortedCamera,subject,world,index);holo.draw(sortedCamera);
              ride.presentSource(index,img);lastEdge=edge;lastFade=fade;presented=index;lastWorld=world;lastMesh=subject;
              renderer.domElement.dataset.frame=String(index);
            }).catch(e=>onStats('Could not render frame '+(index+1)+': '+e))
              .finally(()=>{sortingRide=false});
          }else {holo.draw(camera);}
        }`);
      if(!src.includes('holo.draw(sortedCamera)')||!src.includes('let sortingRide='))throw Error('Missing sorted presentation hook');
      src=src.replace('const data=await load(index);if(!alive)return;',`
        let data=await load(index);if(!alive)return;
        // Keep the GPU buffers between adjacent frames. Pad with transparent splats.
        const n=data.length/8,capacity=(window as any).lightPlayer?n:Math.ceil(n/65536)*65536;
        if(n!==capacity){
          const padded=new Uint32Array(capacity*8);
          padded.set(data.subarray(0,n*4));
          padded.set(data.subarray(n*4),capacity*4);
          data=padded;
        }`);
      src=src.replace('alive=false;living?.dispose()', 'alive=false;holo.dispose();living?.dispose()')
        .replace('xrMove(dt);(spark as any).updateInternal', 'if(!holo.ar)xrMove(dt);if(!holo.ar)(spark as any).updateInternal')
        .replace("params.has('detail4k')||", "params.has('detail4k')||false&&")
        .replace("const resize=()=>{if(aspect", "const resize=()=>{if(renderer.xr.isPresenting)return;if(aspect")
        .replace('controls.enabled=!ride.originalCamera;', 'controls.enabled=!xrOn&&!ride.originalCamera;');
      if(!src.includes('const holo =')||!src.includes('holo.dispose()'))throw Error('Missing hologram hooks');
      src=src.replace("quality==='Compact'?1:2","(window as any).lightPlayer?1:(quality==='Compact'?1:2)")
        .replaceAll('dissolve?.update(', 'if(!holo.wave)dissolve?.update(');
      return {contents:src,loader:'tsx'};
    })
  }}]}).catch(()=>process.exitCode=1);

esbuild.buildSync({entryPoints:[path.join(root,'src/codec.ts')],bundle:true,platform:'browser',minify:true,globalName:'studio',outfile:path.resolve(process.argv[2],'web.js')});
