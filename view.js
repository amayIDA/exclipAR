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
    script.src='player/'+name+'.js';script.onload=ok;
    script.onerror=()=>no(Error('Could not load '+name));
    document.body.append(script);
  });
}
async function start(){
  const library=await (await fetch('scenes.json')).json();
  const item=library[number-1];
  $('sceneName').textContent=item.name;
  document.title=item.name+' · EXCLIP AR';
  library.forEach((it,i)=>$('parts').add(new Option(it.name,'view.html?s='+(i+1),false,i===number-1)));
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
  if(window.Worker){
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
