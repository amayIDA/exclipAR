# XM4D comparison

Open /xm/?s=1&ar=1 on the EXCLIP host. Choose clips 1–7 with the scene selector. Switch between A (original), B (hybrid) and C (XM4D) wherever C has passed verification. The unmodified main gallery remains at /.

B applies an offline depth correction to the moving foreground, keeping each splat center on its recorded viewing ray. Color, scale, orientation, the camera path and background remain unchanged. The difference is intentionally subtle near the original camera.

The Windows B experiment uses existing EXCLIP poses and MoVieS depth, forward/backward Lucas–Kanade tracks, custom graph initialization and the smooth_dynamic_tracks, build_dyn_to_edg_edges, complete and warp_dyn_output routines from [XM4D](https://github.com/ComputationalRobotics/XM4D-release/tree/0bbe9f9156a3a0ee1ad146492a19ca3169020a55). B skips the Linux solver and photometric training. These are experimental derivatives of the original demo clips. No commercial clearance is implied.

Binary layout is little-endian signed int16 in frame and foreground splat order. Multiply the vector from the capture center to each foreground point by 1 + value / 100000. Rebuild the corrections after any change to the source geometry or point order.


C runs the Linux XM4D pipeline on the source frames with existing foreground masks, DA3 depth, TAPNext++ and AllTracker tracks, XM camera solving, EDG deformation and 30,000 gsplat training steps. A depth-dependent scale allowance protects distant scenery in low-parallax shots. HQ opens by default. It retains every trained splat with a minimum projected footprint and neutral baked appearance. It corrects static color outliers at foreground boundaries and adds an estimated background layer from nearby source colors to soften disocclusion gaps. The extra layer is an approximation. Guided orbit keeps desktop drags near the recorded view. Disable it for unrestricted exploration. Mobile AR keeps the tracked pose.

Each .xhq file is a gzipped lossless transport of the HQ EXCLIP splat arrays. The XHQ1 header includes a little-endian uint32 JSON byte length followed by padded UTF-8 JSON, static extended splats, the first moving frame and the remaining float32 XYZ triplets in frame order. All other attributes are shared. Torso alignment is approximate. New viewpoints can reveal missing surfaces. Match source follows the camera estimated for the selected reconstruction.

C downloads during scene setup. The AR placement, rotation and user scale persist across switches. Use Start AR on a supported phone. This is a research comparison. The DA3 nested model has noncommercial terms.
