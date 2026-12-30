#![no_std]
use core::panic::PanicInfo;
#[panic_handler]
fn panic(_: &PanicInfo) -> ! { core::arch::wasm32::unreachable() }

// Fixed workspace, shared with JS. One matrix, up to 40k dynamic points, depth plane.
const POINTS: usize = 40000;
const OFFSET: usize = 16 + POINTS*4;
static mut DATA: [f32; OFFSET+512*512] = [0.; OFFSET+512*512];
#[no_mangle]
pub extern "C" fn workspace()->*mut f32 { (&raw mut DATA).cast() }

#[no_mangle]
pub extern "C" fn stamp(count:usize,w:usize,h:usize,f:f32) {
    assert!(count<=POINTS && w<=512 && h<=512);
    let a=unsafe { &mut *(&raw mut DATA) };
    let (src,plane)=a.split_at_mut(OFFSET);
    let (m,points)=src.split_at(16);
    for p in points[..count*4].chunks_exact(4) {
        let (x,y,z)=(p[0],-p[1],-p[2]);
        let d=-(m[2]*x+m[6]*y+m[10]*z+m[14]);
        if d<=0. {continue}
        let k=f/d;
        let u=w as f32*0.5+k*(m[0]*x+m[4]*y+m[8]*z+m[12]);
        let v=h as f32*0.5+k*(m[1]*x+m[5]*y+m[9]*z+m[13]);
        if u>=0. && v>=0. && u<w as f32 && v<h as f32 {
            let dst=&mut plane[v as usize*w+u as usize];
            if *dst==0. || d<*dst {*dst=d}
        }
    }
}
