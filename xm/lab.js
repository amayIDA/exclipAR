// EXCLIP XM4D transport version 1. Use one resident attribute buffer per scene.
async function unpackHQ(buf,rows,manifest){
  const stream=new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
  const raw=await new Response(stream).arrayBuffer();
  const view=new DataView(raw);
  if(view.getUint32(0,true)!==0x31514858)throw Error("Invalid XM4D file");
  const length=view.getUint32(4,true),offset=8+length;
  const header=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,8,length)));
  const {frames,world,poses}=header,n=manifest.moving;
  if(frames.length!==rows.length || poses.length!==rows.length || world!==manifest.world ||
     frames.some((f,k)=>f.timestamp!==rows[k].timestamp||f.count!==n) ||
     raw.byteLength!==offset+(world+n)*32+(rows.length-1)*n*12)throw Error('XM4D timeline or size mismatch');
  const environment=new Uint32Array(raw,offset,world*8);
  const first=new Uint32Array(raw,offset+world*32,n*8);
  const track=new Uint32Array(raw,offset+(world+n)*32);
  const slot=first.slice();
  function frame(k){
    if(!k)slot.set(first.subarray(0,n*4));
    else for(let i=0,p=(k-1)*n*3;i<n*4;i+=4){
      slot[i]=track[p++];slot[i+1]=track[p++];slot[i+2]=track[p++];
    }
    return slot;
  }
  return {...header,environment,load:async k=>frame(k)};
}

const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const number=Math.max(1,Math.min(7,parseInt(query.get('s'))||1));
const wantAR=query.has('ar');
document.documentElement.style.setProperty('--poster','url(images/'+number+'.jpg)');
$('back').href='./#'+number;
const message=text=>$('message').textContent=text;
const meter=document.querySelector('progress');
async function loadScript(name){
  return new Promise((ok,no)=>{
    const script=document.createElement('script');
    script.src=name==='viewer'?'xm/viewer.js':'player/'+name+'.js';script.onload=ok;
    script.onerror=()=>no(Error('Could not load '+name));
    document.body.append(script);
  });
}
async function start(){
  const library=await (await fetch('scenes.json')).json();
  const entry=library[number-1];
  window.lightPlayer=true;
  const changes=fetch('xm/alpine-0'+number+'.bin').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
  const item=window.lightPlayer?{...entry,...entry.mobile}:entry;
  window.human=item.human;
  if(window.lightPlayer){
    fetch('player/depth.wasm').then(r=>r.arrayBuffer()).then(b=>WebAssembly.instantiate(b))
      .then(({instance})=>window.depthKernel=instance.exports).catch(()=>{});
  }
  $('sceneName').textContent=item.name;
  document.title=item.name+' · XM4D motion test';
  library.forEach((it,i)=>$('parts').add(new Option(it.name+(it.xm4d?.verified?' · C ready':' · C pending'),'xm/?s='+(i+1)+(wantAR?'&ar=1':''),false,i===number-1)));
  const pieces=[];
  let received=0;
  for(const file of item.files){
    const response=await fetch('clips/'+file);
    if(!response.ok)throw Error('Scene download failed. Check your connection and reload.');
    const stream=response.body.getReader();
    while(true){
      const {done,value}=await stream.read();
      if(done)break;
      pieces.push(value);received+=value.byteLength;
      meter.value=received/item.bytes;
      message('Loading '+(received/1e6).toFixed(1)+' of '+(item.bytes/1e6).toFixed(1)+' MB');
    }
  }
  if(received!==item.bytes)throw Error('Incomplete download. Please reload.');
  message('Preparing the first 3D frame…');
  const file=new File(pieces,[number,'.exclip'].join(''));pieces.length=0;
  const {scene,audio}=await studio.decode(file);
  const native=scene.native;
  const [width,height]=native.rasterization.reference_size;
  $('scrub').max=native.frames.length-1;
  Object.assign(window,{manualScene:scene,bookmarks:native.capture_poses,audioURL:audio,
    calibration:{width,height,focal:native.capture_intrinsics[0]},livingDefault:true,localExclip:true});
  // Keep compressed-frame expansion off the animation thread.
  if(window.lightPlayer){
    // One contiguous loop with a constant stride. No frame inflation or padding during playback.
    const frames=native.frames, capacity=Math.max(...frames.map(f=>f.count));
    const loop=new Uint32Array(capacity*8*frames.length);
    const delta=new Int16Array(await changes);
    if(delta.length!==frames.reduce((n,f)=>n+f.subjectCount,0))throw Error('Motion file missing or mismatched. Reload this test.');
    const corrected=new Float32Array(delta.length*3);
    const offsets=[];
    let offset=0;
    const cached=[];
    for(let i=0;i<frames.length;i++){
      const data=await scene.loadNativeFrame(i);
      const slot=loop.subarray(i*capacity*8,(i+1)*capacity*8);
      slot.set(data.subarray(0,data.length/2));
      slot.set(data.subarray(data.length/2),capacity*4);
      offsets.push(offset);
      const xyz=new Float32Array(slot.buffer,slot.byteOffset,slot.length);
      const [x,y,z]=native.capture_poses[i].position;
      for(let j=0;j<frames[i].subjectCount;j++,offset++){
        const a=delta[offset]/100000,k=j*4,b=offset*3;
        corrected[b]=xyz[k]+a*(xyz[k]-x);
        corrected[b+1]=xyz[k+1]+a*(xyz[k+1]+y);
        corrected[b+2]=xyz[k+2]+a*(xyz[k+2]+z);
      }
      cached.push(slot);
      if(i%5===0){
        message('Preparing motion · '+Math.round(100*(i+1)/frames.length)+'%');
        await new Promise(requestAnimationFrame);
      }
    }
    let hybrid=true;
    const working=new Uint32Array(capacity*8),xyz=new Float32Array(working.buffer);
    scene.loadNativeFrame=async i=>{
      if(!hybrid)return cached[i];
      working.set(cached[i]);
      for(let j=0,b=3*offsets[i];j<frames[i].subjectCount;j++,b+=3){
        const a=j*4;
        xyz[a]=corrected[b];xyz[a+1]=corrected[b+1];xyz[a+2]=corrected[b+2];
      }
      return working;
    };
    const panel=document.createElement('div');panel.id='labSwitch';
    panel.setAttribute('role','group');panel.setAttribute('aria-label','Motion comparison');
    panel.innerHTML='<button aria-pressed="false">A · Original</button><button aria-pressed="true">B · XM4D hybrid</button>';
    panel.addEventListener('beforexrselect',e=>e.preventDefault());
    panel.addEventListener('pointerdown',e=>e.stopPropagation());
    document.body.append(panel);
    // The exporter aligns the trained scene to the original AR pivot and units.
    function buttonsCompact(){
      const [a,b,c]=panel.children;
      b.textContent='B · Hybrid';
      c.title='30,000 training steps · '+(entry.xm4d.bytes/1e6).toFixed(0)+' MB';
    }
    const manifest=entry.xm4d;
    if(manifest?.hq&&manifest.verified===true && manifest.frames===frames.length && manifest.steps===30000){
      const c=document.createElement('button');c.textContent='C · XM4D HQ';
      c.setAttribute('aria-pressed','false');panel.appendChild(c);buttonsCompact();
    }
    const buttons=[...panel.children],baseLoader=scene.loadNativeFrame;
    if(buttons.length===2){
      buttons[1].textContent='B · Hybrid';
      const pending=document.createElement('button');
      pending.disabled=true;pending.textContent='C · Pending';
      pending.style.color='#b2bfba';
      pending.title='XM4D processing pending. Choose a scene marked C ready.';
      panel.appendChild(pending);
    }
    const rows=frames.map(f=>({...f})),poses=window.bookmarks;
    let full,mode=1;
    async function fetchC(){
      const res=await fetch('xm/'+manifest.file);
      if(!res.ok)throw Error('C download unavailable');
      const buf=new ArrayBuffer(manifest.bytes),view=new Uint8Array(buf);
      const reader=res.body.getReader();
      let received=0;
      for(;;){
        const chunk=await reader.read();
        if(chunk.done)break;
        view.set(chunk.value,received);received+=chunk.value.length;
        buttons[2].textContent='C · '+Math.floor(100*received/manifest.bytes)+'%';
        if($('loading')){meter.value=received/manifest.bytes;message('XM4D HQ · '+Math.floor(100*meter.value)+'%')}
      }
      if(received!==manifest.bytes)throw Error('Incomplete C file');
      buttons[2].textContent='C · Opening';

      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buf)),b=>b.toString(16).padStart(2,'0')).join('');
      if(hash!==manifest.sha256)throw Error('C checksum mismatch');
      const pack=await unpackHQ(buf,rows,manifest);
      const start=performance.now();
      while(!window.worldReady?.()){
        if(performance.now()-start>25000)throw Error('Environment still loading. Retry C.');
        await new Promise(requestAnimationFrame);
      }
      await window.installWorld(pack.environment);
      return pack;
    }
    buttons.forEach((b,i)=>b.onclick=async()=>{
      if(i===mode)return;
      const label=b.textContent;
      buttons.forEach(v=>v.disabled=true);
      try{
        if(i===2&&!full){b.textContent='Loading C…';full=await fetchC()}
        const c=i===2;
        window.useWorld(c,c?full.meta:scene.reconstruction,c?full.focal:native.capture_intrinsics[0],c?full.poses:poses);
        hybrid=i===1;
        selectedLoader=c?full.load:baseLoader;
        for(let k=0;k<frames.length;k++)frames[k]={...(c?full.frames:rows)[k]};
        mode=i;
        buttons.forEach((v,k)=>v.setAttribute('aria-pressed',String(i===k)));
        window.refreshMotion();
      }catch(error){console.error(error);window.alert(error.message)}
      finally{b.textContent=label;buttons.forEach(v=>v.disabled=false)}
    });
    let selectedLoader=baseLoader;
    scene.loadNativeFrame=i=>selectedLoader(i);
  }else if(window.Worker){
    const fallback=scene.loadNativeFrame;
    const reader=new Worker('player/reader.js');
    const pending=new Map();
    let failed=false;
    reader.onerror=()=>{
      failed=true;reader.terminate();
      for(const [i,done] of pending)done(fallback(i));
      pending.clear();
    };
    reader.onmessage=({data:{i,bytes}})=>{
      pending.get(i)?.(bytes||fallback(i));pending.delete(i);
    };
    reader.postMessage({file});
    scene.loadNativeFrame=studio.frameCache(i=>failed?fallback(i):new Promise(resolve=>{
      pending.set(i,resolve);reader.postMessage({i});
    }),window.phoneAR?4:10);
  }
  await loadScript('viewer');
  await loadScript('universal');
  const start=performance.now();
  while(!$('stage').querySelector('canvas')?.dataset.frame){
    if(performance.now()-start>45000)throw Error('Could not display this scene. Try a WebGL 2 browser with hardware acceleration.');
    await new Promise(requestAnimationFrame);
  }
  $('manual').click();
  const quality=$('labSwitch')?.children[2];
  if(quality&&!quality.disabled&&entry.xm4d?.hq){
    message('Opening XM4D HQ…');
    await quality.onclick();
  }
  if(wantAR||window.phoneAR){
    if(wantAR)document.body.classList.add('waitAR');
    const enter=$('enterAR');
    enter.textContent='Start AR';
    if(window.phoneAR&&wantAR){
      enter.disabled=true;
      enter.textContent='Preparing AR…';
      window.phoneAR.prepare().then(()=>{
        enter.textContent='Start AR';enter.disabled=false;
      }).catch(()=>{enter.textContent='AR unavailable · Reload';enter.disabled=false;enter.onclick=()=>location.reload()});
    }
    enter.addEventListener('click',()=>document.body.classList.remove('waitAR'),{once:true});
    if(wantAR)enter.focus();
  }
  await loadScript('living');
  $('loading').remove();
}
start().catch(e=>{message(e.message);meter.hidden=true;console.error(e)});
