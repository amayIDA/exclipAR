# XM4D motion comparison

Open /xm/?s=1&ar=1 on the EXCLIP host. Choose clips 1–7 with the scene selector. Compare A and B from the same viewpoint. The unmodified main gallery remains at /.

B applies an offline depth correction to the moving foreground, keeping each splat center on its recorded viewing ray. Color, scale, orientation, the camera path and background remain unchanged. The difference is intentionally subtle near the original camera.

The Windows experiment uses existing EXCLIP poses and MoVieS depth, forward/backward Lucas–Kanade tracks, custom graph initialization and the smooth_dynamic_tracks, build_dyn_to_edg_edges, complete and warp_dyn_output routines from [XM4D](https://github.com/ComputationalRobotics/XM4D-release/tree/0bbe9f9156a3a0ee1ad146492a19ca3169020a55). The Linux XM solver and photometric training were not run. These are experimental derivatives of the original demo clips. No commercial clearance is implied.

Binary layout is little-endian signed int16 in frame and foreground splat order. Multiply the vector from the capture center to each foreground point by 1 + value / 100000. Rebuild the corrections after any change to the source geometry or point order.
