/* iPhone Safari world tracking. Load the engine only when preparing AR on iOS.
   The first tap after preparation calls XR8.run synchronously for iOS permissions. */
(() => {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (!ios) return
  let ready = false, started = false, session, pending
  const src = 'https://cdn.jsdelivr.net/npm/@8thwall/engine-binary@1.0.0/dist/xr.js'
  const prepare = () => {
    if (pending) return pending
    pending = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      const timeout = setTimeout(() => reject(Error('Tracking download timed out')), 45000)
      const loaded = async () => {
        try {
          await window.XR8.loadChunk('slam')
          ready = true
          resolve()
        } catch (e) { reject(e) }
        finally { clearTimeout(timeout) }
      }
      if(window.XR8){loaded();return}
      window.addEventListener('xrloaded', loaded, {once:true})
      script.src = src
      script.crossOrigin = 'anonymous'
      script.onerror = () => {
        window.removeEventListener('xrloaded', loaded)
        clearTimeout(timeout)
        reject(Error('Tracking could not load'))
      }
      document.head.append(script)
    })
    pending.catch(()=>{pending=null})
    return pending
  }

  function stop() {
    const s = session
    if (!s) return
    session = null
    clearTimeout(s.timer)
    window.removeEventListener('pagehide',stop)
    document.removeEventListener('visibilitychange',hide)
    window.removeEventListener('resize',resize)
    try { window.XR8.stop() } catch {}
    s.canvas.remove()
    document.body.classList.remove('phone-ar')
    s.done()
  }
  function hide() { if (document.hidden) stop() }
  function run(s) {
    const xr = window.XR8
    session = s
    s.canvas = document.createElement('canvas')
    s.canvas.id = 'iphone-feed'
    s.canvas.width=innerWidth; s.canvas.height=innerHeight
    document.body.prepend(s.canvas)
    document.body.classList.add('phone-ar')
    const failed = () => {
      if (session !== s) return
      stop()
      s.notify('Open in Safari over HTTPS and allow Camera and Motion access. Reload to retry.')
    }
    window.addEventListener('pagehide',stop)
    document.addEventListener('visibilitychange',hide)
    window.addEventListener('resize',resize)
    try {
      if (!started) {
        xr.XrController.configure({scale:'absolute',disableWorldTracking:false})
        xr.addCameraPipelineModules([
          xr.GlTextureRenderer.pipelineModule(),

          xr.XrController.pipelineModule(),
          {
            name:'exclip-camera',
            onStart: () => {
              if(!session)return
              xr.XrController.updateCameraProjectionMatrix({
                cam:{pixelRectWidth:session.canvas.width,pixelRectHeight:session.canvas.height,nearClipPlane:.01,farClipPlane:2000},
                origin:{x:0,y:0,z:0},facing:{x:0,y:0,z:0,w:1}
              })
            },
            onUpdate: ({processCpuResult}) => {
              if (!session) return
              const r = processCpuResult?.reality
              if (!r?.intrinsics || !r.position || !r.rotation || r.trackingStatus==='LIMITED') {
                session.pose=null
                return
              }
              clearTimeout(session.timer)
              session.pose=r
              session.stamp=performance.now()
            },
            onException: () => session?.error(),
            onCameraStatusChange: e => { if (e.status==='failed') session?.error() }
          }
        ])
        started=true
      }
      s.error=failed
      s.timer=setTimeout(failed,60000)
      Promise.resolve(xr.run({canvas:s.canvas,webgl2:true,cameraConfig:{direction:xr.XrConfig.camera().BACK}})).catch(failed)
    } catch { failed() }
  }
  function resize(){
    if(!session)return
    const canvas=session.canvas
    canvas.width=window.innerWidth
    canvas.height=window.innerHeight
    window.XR8.XrController.updateCameraProjectionMatrix({
      cam:{pixelRectWidth:canvas.width,pixelRectHeight:canvas.height,nearClipPlane:.01,farClipPlane:2000}
    })
  }
  window.phoneAR={prepare,run,stop,get ready(){return ready},get session(){return session}}
})()
