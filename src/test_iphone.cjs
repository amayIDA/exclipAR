const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs")
const source=fs.readFileSync("player/iphone.js","utf8")
const window=new EventTarget(),document=new EventTarget()
const context={window,document,navigator:{userAgent:"iPhone"},setTimeout,clearTimeout,innerWidth:390,innerHeight:844,performance}
let moduleList,done=0,warning=0,stops=0
document.createElement=()=>({remove(){}})
document.head={append(){window.dispatchEvent(new Event("xrloaded"))}}
document.body={prepend(){},classList:{add(){},remove(){}}}
window.innerWidth=390;window.innerHeight=844
window.XR8={loadChunk:async name=>assert.equal(name,"slam"),
 XrController:{configure(){},pipelineModule(){return {}},updateCameraProjectionMatrix({cam}){assert.equal(cam.pixelRectWidth,390)}},
 GlTextureRenderer:{pipelineModule:()=>({})},XrConfig:{camera:()=>({BACK:"rear"})},
 addCameraPipelineModules(m){moduleList=m},stop(){stops++},
 run({cameraConfig}){assert.equal(cameraConfig.direction,"rear");moduleList.forEach(m=>m.onStart?.())}}
vm.runInNewContext(source,context)
;(async()=>{
 const api=window.phoneAR
 await api.prepare();assert.ok(api.ready)
 const start=()=>api.run({done:()=>done++,notify:()=>warning++})
 start()
 const mod=moduleList.at(-1)
 const pose={position:{x:0,y:0,z:0},rotation:{x:0,y:0,z:0,w:1},intrinsics:new Float32Array(16),trackingStatus:"NORMAL"}
 const frame=()=>mod.onUpdate({processCpuResult:{reality:pose}})
 frame();assert.equal(api.session.pose,pose)
 pose.trackingStatus="LIMITED";frame();assert.equal(api.session.pose,null)
 pose.trackingStatus="NORMAL";frame();assert.equal(api.session.pose,pose)
 api.stop();assert.equal(api.session,null)
 start();mod.onCameraStatusChange({status:"failed"});assert.equal(warning,1)
 start();window.dispatchEvent(new Event("pagehide"));assert.equal(stops,3);assert.equal(done,3)
 const desktop={};vm.runInNewContext(source,{window:desktop,navigator:{userAgent:"Android"}});assert.equal(desktop.phoneAR,undefined)
 console.log("Passed simulated pose, tracking loss, recovery, denied access, exit, relaunch and Android bypass.")
})()
