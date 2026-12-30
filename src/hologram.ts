/* Injected inside MemoryViewer by build.cjs. Leave Studio and saved clips untouched. */
const holo = (() => {
  const app = window as any;
  const modes = document.getElementById('modes')!;
  const overlay = document.createElement('div');
  overlay.style.cssText='display:none;position:fixed;bottom:8%;left:0;width:100%;justify-content:center;gap:8px';
  overlay.addEventListener('beforexrselect', e=>e.preventDefault());
  document.body.append(overlay);
  const button=(parent:HTMLElement,label:string,action:()=>void)=>{
    const b=document.createElement('button');
    b.textContent=label;b.onclick=action;parent.append(b);return b;
  };
  const hint=document.createElement('div');
  hint.style.cssText='position:fixed;left:5%;bottom:20%;max-width:90%;padding:14px;background:#102129;color:white;z-index:20;border-radius:12px';
  hint.hidden=true;document.body.append(hint);
  hint.onclick=()=>hint.hidden=true;
  const notify=(message:string)=>{hint.textContent=message;hint.hidden=false;window.setTimeout(()=>hint.hidden=true,7000)};
  const style=document.createElement('style');
  style.textContent='#modes{flex-wrap:wrap} #modes #holo[aria-pressed=true]{background:#b6eaff;color:#082535} #enterAR{border-color:#8ccfe5;color:#c2efff}@media(max-width:700px){header,footer{padding:6px 9px} header strong,header #status, .pane b{display:none} #modes button,nav button{padding:6px 8px;font-size:12px} nav select{max-width:45vw} #stage{aspect-ratio:auto!important;height:100%!important;max-width:none!important}}';
  document.head.append(style);
  let active=false,ar=false,recenter=false,started=0,last=-1,previous=false;
  const toggle=button(modes,'Hologram',()=>enable(!active));toggle.id='holo';
  let cutout=false;
  const isolateButton=button(modes,'Foreground only',()=>{
    cutout=!cutout;
    isolateButton.setAttribute('aria-pressed',String(cutout));
    enable(true);
  });
  isolateButton.title='Use the motion mask, which can include smoke or miss parts of the subject';
  isolateButton.setAttribute('aria-pressed','false');
  // Reproject the recorded splats into a nearest-depth atlas. The real camera
  // provides the support boundary even when the viewer walks around the shot.
  let taper=true;
  const taperButton=button(modes,'Wave taper',()=>{
    taper=!taper;taperButton.setAttribute('aria-pressed',String(taper));
  });
  taperButton.setAttribute('aria-pressed','true');
  taperButton.title='Step sideways to reveal the particle wave on unsupported surfaces';
  const [sw,sh]=native.rasterization.reference_size;
  const reduction=app.lightPlayer?Math.min(1,480/sw,480/sh):Math.min(1,800/sw,640/sh);
  const tw=Math.ceil(sw*reduction),th=Math.ceil(sh*reduction);
  const focal=native.capture_intrinsics[0]*reduction;
  const depths=new Float32Array(tw*th),baseDepth=new Float32Array(tw*th);
  const kernel=app.depthKernel;
  const scratch=kernel?new Float32Array(kernel.memory.buffer,kernel.workspace(),16+160000+tw*th):null;
  const plane=scratch?.subarray(160016);
  const depthMap=new T.DataTexture(depths,tw,th,T.RedFormat,T.FloatType);
  depthMap.needsUpdate=true;
  let depthFrame=-1,baseNode:any;
  const report=app.manualScene.reconstruction;
  const fixed=report?.camera==='fixed';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const H={
    hDepth:{value:depthMap},hOptics:{value:new T.Vector3(tw,th,focal)},
    hPose:{value:new T.Matrix4()},hOffset:{value:new T.Vector3()},
    hTime:{value:0},hEnabled:{value:0},hRange:{value:new T.Vector4()}
  };
  Object.assign(pxMat.uniforms,H);
  const hook='vNdc = ndc;';
  if(!pxMat.vertexShader.includes(hook))throw Error('Missing Spark projection hook');
  pxMat.vertexShader=`
    uniform highp sampler2D hDepth;
    uniform mat4 hPose;
    uniform vec3 hOptics,hOffset;
    uniform vec4 hRange;
    uniform float hTime,hEnabled;
    float supportGap(vec2 p,float z){
      if(any(lessThan(p,vec2(0.)))||any(greaterThanEqual(p,hOptics.xy)))return 1.;
      float d=texelFetch(hDepth,ivec2(p),0).r;
      return d==0.?1.:smoothstep(.032,.13,d/z-1.);
    }
  `+pxMat.vertexShader.replace(hook,`
    if(hEnabled>.5){
      vec3 src=(hPose*vec4(viewCenter,1.)).xyz;
      float z=max(.001,-src.z);
      vec2 ray=src.xy/z;
      vec2 p=hOptics.xy*.5+hOptics.z*ray;
      // Apparent parallax relative to this particular source ray.
      vec2 slide=(hOffset.xy+ray*hOffset.z)/z;
      float shift=length(slide);
      vec2 dir=slide/max(.00001,shift);
      float turn=smoothstep(.008,.18,shift);
      if(turn>.001){
        float id=float(splatIndex);
        bool fg=id>=hRange.x&&id<hRange.y;
        bool guessed=id>=hRange.z&&id<hRange.w;
        float here=texelFetch(hDepth,ivec2(clamp(p,vec2(0.),hOptics.xy-1.)),0).r;
        float hidden=here>0.?smoothstep(.008,.083,z/here-1.):0.;
        float width=clamp(hOptics.y*.023,4.,14.);
        float edge=.46*supportGap(p+dir*1.6,z)
                  +.34*supportGap(p+dir*width*.48,z)
                  +.20*supportGap(p+dir*width,z);
        float uncertainty=max(edge,hidden);
        if(guessed)uncertainty=max(uncertainty,.58);
        if(!fg&&!guessed)uncertainty*=.48;
        float power=turn*uncertainty;
        vec2 overflow=max(abs(p/hOptics.xy-.5)-.5,vec2(0.));
        float outside=length(overflow);
        float borderFade=smoothstep(.0,.27+ .025*sin(ray.y*36.+hTime),outside);
        if(!fg){
          vRgba.a*=1.-smoothstep(.0,.18,turn)*borderFade;
          power*=mix(.68,.27,smoothstep(.0,.12,outside));
        }
        if(power>.002){
          // Stable source-space seeds, shared traveling crests and sparse spray.
          vec3 seed=fract(floor(vec3(p,z*170.))*vec3(.1031,.1030,.0973));
          seed+=dot(seed,seed.yzx+33.33);
          float h=fract((seed.x+seed.y)*seed.z);
          float phase=dot(ray,vec2(19.,47.))-hTime*3.1+1.4*sin(ray.x*18.+hTime)+2.*sin(z*2.+ray.y*15.);
          float crest=.5+.5*cos(phase);
          float life=fract(h+hTime*.32);
          float particle=smoothstep(.25,.87,fract(h*17.13));
          float travel=power*(.012+.019*crest+particle*life*life*.105);
          // Extrude along the original camera ray, then project into the live eye.
          vec3 along=transpose(mat3(hPose))*vec3(ray,-1.);
          vec3 rippled=viewCenter+along*z*travel;
          rippled.y+=z*power*(.004*sin(phase)+.012*(h-.5)*particle*life);
          vec4 cp=projectionMatrix*vec4(rippled,1.);
          if(cp.w>.001)ndc.xy+=cp.xy/cp.w-ndcCenter.xy;
          ndc.xy-=ndcOffset*power*(.27+.53*particle);
          float fade=smoothstep(.50,1.,life)*particle;
          vRgba.a*=1.-power*(.46+.50*fade+.19*(1.-crest));
          vec3 glow=mix(vec3(.20,.69,1.),vec3(1.,.65,.27),smoothstep(.71,.94,h));
          vRgba.rgb+=glow*power*(.16+.76*pow(crest,4.)+.48*particle)*(1.-fade)*(fg?1.:.46);
        }
      }
    }
    vNdc = ndc;`);
  pxMat.needsUpdate=true;
  function stamp(node:any,count:number,out:Float32Array,inv:T.Matrix4){
    const a=node?.extSplats?.extArrays[0];if(!a)return;
    const xyz=new Float32Array(a.buffer,a.byteOffset,a.length),m=inv.elements;
    if(scratch&&plane&&count<=40000&&out===depths){
      scratch.set(m);
      scratch.set(xyz.subarray(0,4*count),16);
      plane.set(baseDepth);
      kernel.stamp(count,tw,th,focal);
      out.set(plane);
      return;
    }
    for(let j=0;j<Math.min(a.length,4*count);j+=4){
      const x=xyz[j],y=-xyz[j+1],z=-xyz[j+2];
      const d=-(m[2]*x+m[6]*y+m[10]*z+m[14]);if(d<=0)continue;
      const u=Math.floor(tw*.5+focal*(m[0]*x+m[4]*y+m[8]*z+m[12])/d);
      const v=Math.floor(th*.5+focal*(m[1]*x+m[5]*y+m[9]*z+m[13])/d);
      if(u<0||v<0||u>=tw||v>=th)continue;
      const k=v*tw+u;
      if(!out[k]||out[k]>d)out[k]=d;
    }
  }
  function updateTaper(view:T.Camera){
    H.hEnabled.value=0;
    if(active&&taper&&pxMat.uniforms.breakMotion)pxMat.uniforms.breakMotion.value.z=0;
    if(!active||!taper||!mesh||displayed<0)return;
    const pose=app.bookmarks[displayed],row=native.frames[displayed] as any;
    if(!pose||row.subjectCount==null)return;
    const inv=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().fromArray(pose.quaternion))
      .setPosition(new T.Vector3().fromArray(pose.position)).invert();
    view.updateWorldMatrix(true,false);
    H.hPose.value.multiplyMatrices(inv,view.matrixWorld);
    H.hOffset.value.setFromMatrixPosition(H.hPose.value);
    if(H.hOffset.value.length()<.002)return;
    const mapping=spark.display.mapping;
    const a=mapping.find(m=>m.node===mesh),b=mapping.find(m=>m.node===environment);
    if(!a)return;
    const primary=fixed?report.surfaceSamples-report.estimatedFillSamples:0;
    if(baseNode!==environment){
      baseDepth.fill(0);
      if(primary)stamp(environment,primary,baseDepth,inv);
      baseNode=environment;depthFrame=-1;
    }
    if(depthFrame!==displayed){
      if(!scratch||row.count>40000)depths.set(baseDepth);
      stamp(mesh,fixed?row.subjectCount:row.count,depths,inv);
      depthMap.needsUpdate=true;depthFrame=displayed;
    }
    H.hRange.value.set(a.base,a.base+row.subjectCount,b&&primary?b.base+primary:-1,b&&primary?b.base+report.surfaceSamples:-1);
    H.hEnabled.value=1;
    H.hTime.value=reduced.matches?0:performance.now()*.001;
  }

  function enable(on:boolean){
    taperButton.hidden=!on;
    isolateButton.hidden=!on;
    document.body.classList.remove('idle');
    active=on;started=performance.now();last=-1;
    toggle.setAttribute('aria-pressed',String(on));
    lastFade=-1;presented=-1;
    try{sessionStorage.setItem('exclipHolo',on?'1':'0')}catch{}
    if(!on)target.setSize(1,1);
    const detailControls=el.querySelector('[data-memo-detail]')?.parentElement;
    if(detailControls)detailControls.style.display=on?'none':'flex';
  }
  const target=new T.WebGLRenderTarget(1,1,{depthBuffer:true});
  const uniforms={picture:{value:target.texture},px:{value:new T.Vector2()},clock:{value:0},mobileAR:{value:0}};
  const material=new T.ShaderMaterial({
    uniforms, depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D picture;
      uniform vec2 px;
      uniform float clock,mobileAR;
      float noise(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
      }
      void main(){
        float t=clock;
        float arrival=1.-smoothstep(.0,1.45,t);
        float grain=noise(floor(gl_FragCoord.xy/vec2(3.,1.6))+floor(t*14.));
        vec2 q=v;
        q.x+=arrival*px.x*19.*(grain-.5);
        vec4 s=texture2D(picture,q);
        vec2 dx=vec2(px.x*2.,0.),dy=vec2(0.,px.y*2.);
        vec4 l=texture2D(picture,q-dx),r=texture2D(picture,q+dx);
        vec4 b=texture2D(picture,q-dy),u=texture2D(picture,q+dy);
        float rim=clamp(length(vec2(l.a-r.a,b.a-u.a))+.28*length(l.rgb-r.rgb),0.,1.);
        float drift=texture2D(picture,q-dx*(2.+grain*grain*52.)*arrival).a;
        float fleck=max(0.,drift-s.a)*smoothstep(.72,1.,grain);
        vec3 light=mix(vec3(.18,.69,1.),vec3(1.,.73,.35),smoothstep(.47,.82,grain));
        float band=.97+.03*sin(q.y/px.y*1.65+t*2.);
        vec3 rgb=max(s.rgb,vec3(0.))*vec3(.98,1.01,1.05)*band+vec3(.002,.009,.019)*s.a;
        rgb+=light*(.35*rim+.54*fleck)+vec3(.05,.14,.21)*s.a*arrival;
        float reveal=smoothstep(.0,.65,t+grain*.21);
        float a=clamp(.74*s.a+.31*rim+.5*fleck,0.,.95)*reveal;
        vec3 color=linearToOutputTexel(vec4(rgb,1.)).rgb;
        gl_FragColor=vec4(color*reveal*mix(1.,.82,mobileAR),mix(1.,a,mobileAR));
      }
    `
  });
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),material);
  quad.frustumCulled=false;
  const screen=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const eye=new T.PerspectiveCamera();
  const size=new T.Vector2();
  let lastDraw=0,avg=28,changedAt=0,limit=820;
  function draw(view:T.Camera){
    updateTaper(view);
    if(!active){detail.render(scene,view);return}
    const dest=renderer.getRenderTarget(),alpha=renderer.getClearAlpha();
    const wasXR=renderer.xr.enabled;
    try{
      if(ar&&renderer.xr.isPresenting&&renderer.xr.getCamera().cameras.length>1){
        // Keep both eye projections and their XR viewports. Skip the mono screen pass.
        renderer.setClearAlpha(0);
        renderer.render(scene,camera);
        return;
      }
      renderer.xr.enabled=false;
      renderer.getDrawingBufferSize(size);
      if(app.lightPlayer){
        const now=performance.now(),dt=now-lastDraw;
        lastDraw=now;
        if(dt>0&&dt<180)avg+=.055*(dt-avg);
        if(now-changedAt>2400){
          const next=avg>39?Math.max(540,limit-140):avg<25?Math.min(820,limit+140):limit;
          if(next!==limit){changedAt=now;limit=next;avg=30}
        }
      }
      const scale=Math.min(1,(app.lightPlayer?limit:ar?1080:2160)/Math.max(size.x,size.y));
      target.setSize(Math.max(1,Math.round(size.x*scale)),Math.max(1,Math.round(size.y*scale)));
      renderer.setRenderTarget(target);renderer.setClearAlpha(0);
      renderer.render(scene,view);
      uniforms.clock.value=(performance.now()-started)*.001;
      uniforms.px.value.set(1/target.width,1/target.height);
      uniforms.mobileAR.value=ar?1:0;
      renderer.setRenderTarget(dest);
      renderer.render(quad,screen);
    }finally{
      renderer.setRenderTarget(dest);renderer.setClearAlpha(alpha);renderer.xr.enabled=wasXR;
    }
  }
  function isolate(){
    if(environment)environment.visible=!(active&&cutout);
    if(!cutout)return;
    if(!active||!mesh||displayed<0)return;
    if(imagined)imagined.visible=false;
    if(fillMesh)fillMesh.visible=false;
    const f=native.frames[displayed] as any,ext=mesh.extSplats;
    if(!ext||f.subjectCount==null||last===displayed)return;
    // Change only the live texture. The frame cache and .exclip stay intact.
    for(let i=f.subjectCount;i<f.count;i++)ext.extArrays[0][4*i+3]=0;
    ext.textures[0].needsUpdate=true;mesh.updateVersion();last=displayed;
  }
  const tracking=document.createElement('span');
  tracking.style.cssText='position:absolute;bottom:52px;color:white;background:#102129;padding:8px;border-radius:12px';
  tracking.textContent='Move your phone slowly to find tracking';
  overlay.append(tracking);
  const playButton=document.getElementById('play')!;
  const playback=button(overlay,'Pause',()=>{playButton.click();playback.textContent=playButton.textContent});
  button(overlay,'Recenter',()=>{recenter=true});
  overlay.id='phone-controls';
  button(overlay,'Exit AR',()=>app.phoneAR?.session?app.phoneAR.stop():renderer.xr.getSession()?.end());
  const anchor=new T.Vector3(),origin=new T.Vector3(),basis=new T.Quaternion();
  const human=app.human;
  const panel=document.createElement('section');
  panel.id='ar-size';panel.hidden=true;
  panel.innerHTML=`
    <strong>${human?'Estimated standing height':'Scene size'}</strong>
    <label>${human?'Height':'Scale'}<input type="range" min="40" max="300" value="170" step="1"><output></output></label>
    <label>Rotate<input type="range" min="-180" max="180" value="0"><output></output></label>`;
  const [height,angle]=panel.querySelectorAll('input'),[sizeText,angleText]=panel.querySelectorAll('output');
  const showSettings=()=>{
    (ar?overlay:document.body).append(panel);
    panel.hidden=!panel.hidden;
  };
  button(modes,'AR size',showSettings);
  button(overlay,'Adjust',showSettings);
  const updateLabels=()=>{
    sizeText.textContent=human?(height.valueAsNumber/100).toFixed(2)+' m':Math.round(height.valueAsNumber/1.7)+'%';
    angleText.textContent=angle.value+'°';
  };
  height.oninput=angle.oninput=updateLabels;updateLabels();
  button(panel,'Reset',()=>{height.value='170';angle.value='0';updateLabels()});
  button(panel,'Done',()=>panel.hidden=true);
  const up=new T.Vector3(0,1,0),initialBasis=new T.Quaternion(),pivot=new T.Vector3();
  let units=1,defaultUnits=1;
  function place(pos:T.Vector3,q:T.Quaternion){
    if(recenter){
      const pose=app.bookmarks[Math.max(0,displayed)];
      origin.copy(pos);
      const forward=new T.Vector3(0,0,-1).applyQuaternion(q);
      initialBasis.setFromAxisAngle(up,-Math.atan2(-forward.x,-forward.z));
      defaultUnits=human?human.heightUnits/1.7:T.MathUtils.clamp(pose.distance/2.2,.15,8);
      pivot.fromArray(human?.center||pose.target);
      recenter=false;started=performance.now();
    }
    // Inverse similarity transform. Rotate about the captured torso, keeping its world position.
    const yaw=-angle.valueAsNumber*Math.PI/180;
    units=defaultUnits*170/height.valueAsNumber;
    basis.setFromAxisAngle(up,yaw).multiply(initialBasis);
    anchor.set(0,.32,2.65).multiplyScalar(units).applyAxisAngle(up,yaw).add(pivot);
  }
  function phonePosition(){
    const s=app.phoneAR.session,r=s.pose;
    tracking.hidden=!!r&&performance.now()-s.stamp<650;
    if(!tracking.hidden){
      renderer.setClearAlpha(0);renderer.clear();renderer.setClearAlpha(1);return false;
    }
    const q=new T.Quaternion().copy(r.rotation).normalize();
    place(r.position,q);
    eye.position.copy(r.position).sub(origin).applyQuaternion(basis).multiplyScalar(units).add(anchor);
    eye.quaternion.multiplyQuaternions(basis,q);
    eye.projectionMatrix.fromArray(r.intrinsics);
    eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
    eye.updateMatrixWorld(true);
    return true;
  }
  const enter=button(modes,'View in AR',async()=>{
    if(app.phoneAR){
      if(!window.isSecureContext)return notify('Open this page in Safari over HTTPS.');
      if(!app.phoneAR.ready){
        enter.disabled=true;enter.textContent='Preparing AR…';
        try{await app.phoneAR.prepare();enter.textContent='Start AR';notify('Tap Start AR to allow camera and motion access.')}
        catch{enter.textContent='Retry AR';notify('Tracking did not load. Reload the page to retry.')}
        finally{enter.disabled=false}
        return;
      }
      if(ar)return;
      panel.hidden=true;previous=active;ar=true;recenter=true;enable(true);
      overlay.style.display='flex';tracking.hidden=false;
      if(playButton.textContent==='Play')playButton.click();
      playback.textContent=playButton.textContent;
      app.phoneAR.run({notify,done:()=>{
        panel.hidden=true;ar=false;overlay.style.display='none';spark.autoUpdate=false;
        enable(previous);controls.enabled=true;setTimeout(resize,0);
      }});
      return;
    }
    const xr=(navigator as any).xr;
    if(!window.isSecureContext||!xr)return notify('AR needs iPhone Safari or compatible Android Chrome over HTTPS.');
    if(ar||renderer.xr.isPresenting)return;
    enter.disabled=true;
    let session:any;
    try{
      session=await xr.requestSession('immersive-ar',{requiredFeatures:['local'],optionalFeatures:['dom-overlay'],domOverlay:{root:overlay}});
      const savedFov=camera.fov;
      panel.hidden=true;previous=active;ar=true;recenter=true;enable(true);
      session.addEventListener('end',()=>{
        camera.fov=savedFov;camera.updateProjectionMatrix();
        panel.hidden=true;ar=false;overlay.style.display='none';enable(previous);app.arPlayback(false);
        enter.disabled=false;rig.scale.setScalar(1);camera.scale.setScalar(1);
      },{once:true});
      renderer.xr.setFramebufferScaleFactor(app.lightPlayer?.72:.8);
      await renderer.xr.setSession(session);
      if(session.domOverlayState)overlay.style.display='flex';
      else session.addEventListener('select',()=>playButton.click());
      app.arPlayback(true);
      playback.textContent=playButton.textContent;
    }catch(e){
      enter.disabled=false;session?.end().catch(()=>{});
      notify('Could not start AR. Try iPhone Safari or compatible Android Chrome and allow camera access. '+(e as Error).message);
    }
  });
  enter.id='enterAR';
  function position(){
    const xrCam=renderer.xr.getCamera(),device=xrCam.cameras[0];
    if(!device)return false;
    // Wait for positional tracking instead of anchoring to an emulated origin.
    const poseXR=renderer.xr.getFrame()?.getViewerPose(renderer.xr.getReferenceSpace()!);
    tracking.hidden=!!poseXR&&!poseXR.emulatedPosition;
    if(!tracking.hidden){
      renderer.setClearAlpha(0);renderer.clear();renderer.setClearAlpha(1);return false;
    }
    const head=poseXR!.transform;
    const session=renderer.xr.getSession()!;
    if(!session.domOverlayState){
      for(const source of session.inputSources){
        const axes=source.gamepad?.axes;
        if(!axes||axes.length<2)continue;
        const x=axes[axes.length-2],y=axes[axes.length-1];
        if(Math.abs(x)>.25)angle.valueAsNumber+=Math.sign(x);
        if(Math.abs(y)>.25)height.valueAsNumber-=Math.sign(y);
        updateLabels();
      }
    }
    place(head.position as any,head.orientation as any);
    rig.scale.setScalar(units);
    rig.quaternion.copy(basis);
    rig.position.copy(origin).multiplyScalar(-units).applyQuaternion(basis).add(anchor);
    rig.updateMatrixWorld(true);renderer.xr.updateCamera(camera);
    device.matrixWorld.decompose(eye.position,eye.quaternion,eye.scale);
    eye.scale.setScalar(1);
    eye.projectionMatrix.copy(device.projectionMatrix);
    eye.projectionMatrixInverse.copy(device.projectionMatrixInverse);
    eye.updateMatrixWorld(true);
    return true;
  }
  let initial=true;
  try{initial ||= sessionStorage.getItem('exclipHolo')==='1'}catch{}
  enable(initial);
  return {phonePosition,get wave(){return active&&taper},get isolated(){return active&&cutout},get ar(){return ar},draw,isolate,eye,position,
    dispose(){app.phoneAR?.stop();depthMap.dispose();taperButton.remove();target.dispose();material.dispose();quad.geometry.dispose();[panel,overlay,toggle,enter,hint,style].forEach(n=>n.remove())}};
})();
