# Alpine Light · EXCLIP AR

This is a standalone static site with seven scenes. Each scene has a cut MP4 and a Compact 4 EXCLIP under `clips/`. The gallery loads only still previews until a scene is selected. The player runs in the browser with Orbit / fly, Living Memory, Hologram and Wave taper enabled. Playback loops with sound muted initially.

## Hosting

Import `amayIDA/exclipAR` in Vercel with the repository root as the project directory, the Other preset and no build command. The player and archives are included. No inference service, API key, or install step is needed. For local testing serve the repository over HTTP on localhost.

## Viewing

Select a thumbnail and choose Explore in 3D. Drag to orbit, use the wheel to zoom and WASD to move. Reset returns to the capture pose. Each scene has a direct URL such as `view.html?s=2`. The How to view panel on the gallery also offers the selected video cut.

For AR, use HTTPS and Safari on iPhone or Chrome on an ARCore-compatible Android device. Choose View in AR and tap Start AR after loading. The second tap starts a browser-authorized WebXR session. Move slowly in a clear area and use Recenter to place the subject ahead of you again. Exit AR to switch scenes. Browsers without immersive AR can use the 3D viewer. iPhone Safari runs the [8th Wall world tracker](https://8thwall.org/docs/engine/license) in the browser, loading @8thwall/engine-binary 1.0.0 from jsDelivr only when preparing AR. Allow camera and motion permissions. Use a well-lit area with textured surfaces. If tracking stops, return to 3D or recenter. The distributed binary is governed by Niantic Spatial's separate XR Engine License Agreement, including restrictions on paid offerings deriving substantial value from the engine. Review those terms before monetization.

The scene scale and surfaces outside the original camera view are estimates. The AR origin is local to the session. No persistent anchors or real-world occlusion are used.

## Media and software

The seven cuts span source frames 0–66, 67–115, 116–162, 163–212, 213–257, 258–308 and 309–348 at 30 fps. The scene manifest records the file sizes and verification checksums. Original media rights remain with their owners. See THIRD_PARTY.txt for bundled software notices.

## Mobile AR

Use AR size before entry or Adjust in AR. The range is 0.40–3.00 m and ±180°. Reset restores 1.70 m and 0°. The whole scene scales around the main person's torso. Recenter places that point 2.65 m ahead and 0.32 m below the device. This is an estimated adult stature, without floor detection. For immersive AR headsets without a DOM overlay, use the controller stick horizontally to rotate and vertically to resize. Stereo rendering retains wave taper and skips the single-view screen filter.

The offline exporter projects foreground points into each capture, estimates torso depth around confident COCO shoulder and hip landmarks and takes the median across frames. It assumes shoulder-to-hip length is 30% of standing height. Foreshortening, occlusion, incorrect depth or changing main subjects can affect the result. Clips with fewer than five reliable frames use camera-distance scaling.

Phones and AR links use lower-density assets and cache the complete motion loop. Use &full=1 on a scene URL for original quality or &mobile=1 to preview the mobile version on desktop. The depth pass uses WebAssembly with a JavaScript fallback. The static site needs no build on Vercel.

To regenerate from the original local Ultra exports and landmark cache, run these commands in this repository. Set STUDIO_ROOT to the existing Memofoam studio package directory with its dependencies installed. Use Python with NumPy and SciPy, and Rust with the wasm32-unknown-unknown target.

```
python src/bake.py ../MoVieS
rustc --crate-type cdylib --target wasm32-unknown-unknown -C opt-level=3 -C panic=abort -C strip=symbols src/depth.rs -o player/depth.wasm
node src/build.cjs ../MoVieS/temp/alpine-web
node src/test_iphone.cjs
```

Copy the generated viewer.js and web.js into player after checking the build.
