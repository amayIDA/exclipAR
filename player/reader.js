importScripts('web.js');
let ready;
onmessage=async({data:{file,i}})=>{
  if(file){ready=studio.decode(file);return}
  try{
    const bytes=(await (await ready).scene.loadNativeFrame(i)).slice();
    postMessage({i,bytes},[bytes.buffer]);
  }catch{postMessage({i})}
};
