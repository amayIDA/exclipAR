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
