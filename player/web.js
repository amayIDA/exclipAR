"use strict";var studio=(()=>{var Li=Object.defineProperty;var Sa=Object.getOwnPropertyDescriptor;var wa=Object.getOwnPropertyNames;var va=Object.prototype.hasOwnProperty;var GA=(i,t)=>()=>(i&&(t=i(i=0)),t);var Ti=(i,t)=>{for(var e in t)Li(i,e,{get:t[e],enumerable:!0})},Ma=(i,t,e,A)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of wa(t))!va.call(i,n)&&n!==e&&Li(i,n,{get:()=>t[n],enumerable:!(A=Sa(t,n))||A.enumerable});return i};var Da=i=>Ma(Li({},"__esModule",{value:!0}),i);var gn={};Ti(gn,{AsyncCompress:()=>Na,AsyncDecompress:()=>Ga,AsyncDeflate:()=>Js,AsyncGunzip:()=>Ws,AsyncGzip:()=>Na,AsyncInflate:()=>sn,AsyncUnzipInflate:()=>za,AsyncUnzlib:()=>zs,AsyncZipDeflate:()=>Ya,AsyncZlib:()=>La,Compress:()=>Ji,DecodeUTF8:()=>Ha,Decompress:()=>zi,Deflate:()=>qt,EncodeUTF8:()=>Ka,FlateErrorCode:()=>Ra,Gunzip:()=>qA,Gzip:()=>Ji,Inflate:()=>bt,Unzip:()=>Za,UnzipInflate:()=>Va,UnzipPassThrough:()=>ir,Unzlib:()=>WA,Zip:()=>Ja,ZipDeflate:()=>Oa,ZipPassThrough:()=>BA,Zlib:()=>Wi,compress:()=>Ua,compressSync:()=>qi,decompress:()=>ka,decompressSync:()=>Pa,deflate:()=>qs,deflateSync:()=>mA,gunzip:()=>Vs,gunzipSync:()=>Ce,gzip:()=>Ua,gzipSync:()=>qi,inflate:()=>rn,inflateSync:()=>Be,strFromU8:()=>Ee,strToU8:()=>fe,unzip:()=>Xa,unzipSync:()=>ja,unzlib:()=>Zs,unzlibSync:()=>VA,zip:()=>qa,zipSync:()=>Wa,zlib:()=>Ta,zlibSync:()=>Vi});function Ne(i,t){return typeof i=="function"&&(t=i,i={}),this.ondata=t,i}function qs(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[$e],function(A){return de(mA(A.data[0],A.data[1]))},0,e)}function mA(i,t){return Fe(i,t||{},0,0)}function rn(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[je],function(A){return de(Be(A.data[0],ji(A.data[1])))},1,e)}function Be(i,t){return pA(i,{i:2},t&&t.out,t&&t.dictionary)}function Ua(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[$e,Ps,function(){return[qi]}],function(A){return de(qi(A.data[0],A.data[1]))},2,e)}function qi(i,t){t||(t={});var e=Xe(),A=i.length;e.p(i);var n=Fe(i,t,en(t),8),s=n.length;return $i(n,t),At(n,s-8,e.d()),At(n,s-4,A),n}function Vs(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[je,Hs,function(){return[Ce]}],function(A){return de(Ce(A.data[0],A.data[1]))},3,e)}function Ce(i,t){var e=tn(i);return e+8>i.length&&k(6,"invalid gzip data"),pA(i.subarray(e,-8),{i:2},t&&t.out||new q(Ys(i)),t&&t.dictionary)}function Ta(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[$e,Ks,function(){return[Vi]}],function(A){return de(Vi(A.data[0],A.data[1]))},4,e)}function Vi(i,t){t||(t={});var e=XA();e.p(i);var A=Fe(i,t,t.dictionary?6:2,4);return An(A,t),At(A,A.length-4,e.d()),A}function Zs(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),tA(i,t,[je,Os,function(){return[VA]}],function(A){return de(VA(A.data[0],ji(A.data[1])))},5,e)}function VA(i,t){return pA(i.subarray(nn(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function ka(i,t,e){return e||(e=t,t={}),typeof e!="function"&&k(7),i[0]==31&&i[1]==139&&i[2]==8?Vs(i,t,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?rn(i,t,e):Zs(i,t,e)}function Pa(i,t){return i[0]==31&&i[1]==139&&i[2]==8?Ce(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Be(i,t):VA(i,t)}function fe(i,t){if(t){for(var e=new q(i.length),A=0;A<i.length;++A)e[A]=i.charCodeAt(A);return e}if(ws)return ws.encode(i);for(var n=i.length,s=new q(i.length+(i.length>>1)),o=0,r=function(c){s[o++]=c},A=0;A<n;++A){if(o+5>s.length){var g=new q(o+8+(n-A<<1));g.set(s),s=g}var a=i.charCodeAt(A);a<128||t?r(a):a<2048?(r(192|a>>6),r(128|a&63)):a>55295&&a<57344?(a=65536+(a&1047552)|i.charCodeAt(++A)&1023,r(240|a>>18),r(128|a>>12&63),r(128|a>>6&63),r(128|a&63)):(r(224|a>>12),r(128|a>>6&63),r(128|a&63))}return Jt(s,0,o)}function Ee(i,t){if(t){for(var e="",A=0;A<i.length;A+=16384)e+=String.fromCharCode.apply(null,i.subarray(A,A+16384));return e}else{if(Zi)return Zi.decode(i);var n=js(i),s=n.s,e=n.r;return e.length&&k(8),s}}function qa(i,t,e){e||(e=t,t={}),typeof e!="function"&&k(7);var A={};on(i,"",A,t);var n=Object.keys(A),s=n.length,o=0,r=0,g=s,a=new Array(s),c=[],l=function(){for(var d=0;d<c.length;++d)c[d]()},u=function(d,p){zA(function(){e(d,p)})};zA(function(){u=e});var C=function(){var d=new q(r+22),p=o,x=r-o;r=0;for(var Q=0;Q<g;++Q){var y=a[Q];try{var w=y.c.length;We(d,r,y,y.f,y.u,w);var v=30+y.f.length+ue(y.extra),S=r+v;d.set(y.c,S),We(d,o,y,y.f,y.u,w,r,y.m),o+=16+v+(y.m?y.m.length:0),r=S+w}catch(M){return u(M,null)}}an(d,o,a.length,x,p),u(null,d)};s||C();for(var f=function(d){var p=n[d],x=A[p],Q=x[0],y=x[1],w=Xe(),v=Q.length;w.p(Q);var S=fe(p),M=S.length,D=y.comment,L=D&&fe(D),b=L&&L.length,G=ue(y.extra),K=y.level==0?0:8,V=function(Z,T){if(Z)l(),u(Z,null);else{var O=T.length;a[d]=QA(y,{size:v,crc:w.d(),c:T,f:S,m:L,u:M!=p.length||L&&D.length!=b,compression:K}),o+=30+M+G+O,r+=76+2*(M+G)+(b||0)+O,--s||C()}};if(M>65535&&V(k(11,0,1),null),!K)V(null,Q);else if(v<16e4)try{V(null,mA(Q,y))}catch(Z){V(Z,null)}else c.push(qs(Q,y,V))},B=0;B<g;++B)f(B);return l}function Wa(i,t){t||(t={});var e={},A=[];on(i,"",e,t);var n=0,s=0;for(var o in e){var r=e[o],g=r[0],a=r[1],c=a.level==0?0:8,l=fe(o),u=l.length,C=a.comment,f=C&&fe(C),B=f&&f.length,d=ue(a.extra);u>65535&&k(11);var p=c?mA(g,a):g,x=p.length,Q=Xe();Q.p(g),A.push(QA(a,{size:g.length,crc:Q.d(),c:p,f:l,m:f,u:u!=o.length||f&&C.length!=B,o:n,compression:c})),n+=30+u+d+x,s+=76+2*(u+d)+(B||0)+x}for(var y=new q(s+22),w=n,v=s-n,S=0;S<A.length;++S){var l=A[S];We(y,l.o,l,l.f,l.u,l.c.length);var M=30+l.f.length+ue(l.extra);y.set(l.c,l.o+M),We(y,n,l,l.f,l.u,l.c.length,l.o,l.m),n+=16+M+(l.m?l.m.length:0)}return an(y,n,A.length,v,w),y}function Xa(i,t,e){e||(e=t,t={}),typeof e!="function"&&k(7);var A=[],n=function(){for(var d=0;d<A.length;++d)A[d]()},s={},o=function(d,p){zA(function(){e(d,p)})};zA(function(){o=e});for(var r=i.length-22;ht(i,r)!=101010256;--r)if(!r||i.length-r>65558)return o(k(13,0,1),null),n;var g=Dt(i,r+8);if(g){var a=g,c=ht(i,r+16),l=ht(i,r-20)==117853008;if(l){var u=ht(i,r-12);l=ht(i,u)==101075792,l&&(a=g=ht(i,u+32),c=ht(i,u+48))}for(var C=t&&t.filter,f=function(d){var p=er(i,c,l),x=p[0],Q=p[1],y=p[2],w=p[3],v=p[4],S=p[5],M=tr(i,S);c=v;var D=function(b,G){b?(n(),o(b,null)):(G&&(s[w]=G),--g||o(null,s))};if(!C||C({name:w,size:Q,originalSize:y,compression:x}))if(!x)D(null,Jt(i,M,M+Q));else if(x==8){var L=i.subarray(M,M+Q);if(y<524288||Q>.8*y)try{D(null,Be(L,{out:new q(y)}))}catch(b){D(b,null)}else A.push(rn(L,{size:y},D))}else D(k(14,"unknown compression type "+x,1),null);else D(null,null)},B=0;B<a;++B)f(B)}else o(null,{});return n}function ja(i,t){for(var e={},A=i.length-22;ht(i,A)!=101010256;--A)(!A||i.length-A>65558)&&k(13);var n=Dt(i,A+8);if(!n)return{};var s=ht(i,A+16),o=ht(i,A-20)==117853008;if(o){var r=ht(i,A-12);o=ht(i,r)==101075792,o&&(n=ht(i,r+32),s=ht(i,r+48))}for(var g=t&&t.filter,a=0;a<n;++a){var c=er(i,s,o),l=c[0],u=c[1],C=c[2],f=c[3],B=c[4],d=c[5],p=tr(i,d);s=B,(!g||g({name:f,size:u,originalSize:C,compression:l}))&&(l?l==8?e[f]=Be(i.subarray(p,p+u),{out:new q(C)}):k(14,"unknown compression type "+l):e[f]=Jt(i,p,p+u))}return e}var ys,ba,q,_t,EA,Ve,ze,fA,vs,Ms,Xi,YA,Ds,_s,Ki,dA,re,it,Yt,oe,it,it,it,it,qe,it,bs,Rs,Fs,Ns,HA,Ot,KA,Ze,Jt,Ra,Us,k,pA,te,Ye,OA,JA,Oi,Je,ZA,Yi,Ls,ee,Ts,Gs,Xe,XA,Fe,QA,Ss,PA,Fa,ks,je,$e,Ps,Hs,Ks,Os,de,ji,tA,Wt,eA,Dt,ht,Hi,At,$i,tn,Ys,en,An,nn,qt,Js,bt,sn,Ji,Na,qA,Ws,Wi,La,WA,zs,zi,Ga,on,ws,Zi,Xs,js,Ha,Ka,$s,tr,er,Ar,ue,We,an,BA,Oa,Ya,Ja,ir,Va,za,Za,zA,AA=GA(()=>{ys={},ba=(function(i,t,e,A,n){var s=new Worker(ys[t]||(ys[t]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(o){var r=o.data,g=r.$e$;if(g){var a=new Error(g[0]);a.code=g[1],a.stack=g[2],n(a,null)}else n(null,r)},s.postMessage(e,A),s}),q=Uint8Array,_t=Uint16Array,EA=Int32Array,Ve=new q([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ze=new q([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),fA=new q([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),vs=function(i,t){for(var e=new _t(31),A=0;A<31;++A)e[A]=t+=1<<i[A-1];for(var n=new EA(e[30]),A=1;A<30;++A)for(var s=e[A];s<e[A+1];++s)n[s]=s-e[A]<<5|A;return{b:e,r:n}},Ms=vs(Ve,2),Xi=Ms.b,YA=Ms.r;Xi[28]=258,YA[258]=28;Ds=vs(ze,0),_s=Ds.b,Ki=Ds.r,dA=new _t(32768);for(it=0;it<32768;++it)re=(it&43690)>>1|(it&21845)<<1,re=(re&52428)>>2|(re&13107)<<2,re=(re&61680)>>4|(re&3855)<<4,dA[it]=((re&65280)>>8|(re&255)<<8)>>1;Yt=(function(i,t,e){for(var A=i.length,n=0,s=new _t(t);n<A;++n)i[n]&&++s[i[n]-1];var o=new _t(t);for(n=1;n<t;++n)o[n]=o[n-1]+s[n-1]<<1;var r;if(e){r=new _t(1<<t);var g=15-t;for(n=0;n<A;++n)if(i[n])for(var a=n<<4|i[n],c=t-i[n],l=o[i[n]-1]++<<c,u=l|(1<<c)-1;l<=u;++l)r[dA[l]>>g]=a}else for(r=new _t(A),n=0;n<A;++n)i[n]&&(r[n]=dA[o[i[n]-1]++]>>15-i[n]);return r}),oe=new q(288);for(it=0;it<144;++it)oe[it]=8;for(it=144;it<256;++it)oe[it]=9;for(it=256;it<280;++it)oe[it]=7;for(it=280;it<288;++it)oe[it]=8;qe=new q(32);for(it=0;it<32;++it)qe[it]=5;bs=Yt(oe,9,0),Rs=Yt(oe,9,1),Fs=Yt(qe,5,0),Ns=Yt(qe,5,1),HA=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Ot=function(i,t,e){var A=t/8|0;return(i[A]|i[A+1]<<8)>>(t&7)&e},KA=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Ze=function(i){return(i+7)/8|0},Jt=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new q(i.subarray(t,e))},Ra={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14},Us=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],k=function(i,t,e){var A=new Error(t||Us[i]);if(A.code=i,Error.captureStackTrace&&Error.captureStackTrace(A,k),!e)throw A;return A},pA=function(i,t,e,A){var n=i.length,s=A?A.length:0;if(!n||t.f&&!t.l)return e||new q(0);var o=!e,r=o||t.i!=2,g=t.i;o&&(e=new q(n*3));var a=function(Qt){var nt=e.length;if(Qt>nt){var Tt=new q(Math.max(nt*2,Qt));Tt.set(e),e=Tt}},c=t.f||0,l=t.p||0,u=t.b||0,C=t.l,f=t.d,B=t.m,d=t.n,p=n*8;do{if(!C){c=Ot(i,l,1);var x=Ot(i,l+1,3);if(l+=3,x)if(x==1)C=Rs,f=Ns,B=9,d=5;else if(x==2){var v=Ot(i,l,31)+257,S=Ot(i,l+10,15)+4,M=v+Ot(i,l+5,31)+1;l+=14;for(var D=new q(M),L=new q(19),b=0;b<S;++b)L[fA[b]]=Ot(i,l+b*3,7);l+=S*3;for(var G=HA(L),K=(1<<G)-1,V=Yt(L,G,1),b=0;b<M;){var Z=V[Ot(i,l,K)];l+=Z&15;var Q=Z>>4;if(Q<16)D[b++]=Q;else{var T=0,O=0;for(Q==16?(O=3+Ot(i,l,3),l+=2,T=D[b-1]):Q==17?(O=3+Ot(i,l,7),l+=3):Q==18&&(O=11+Ot(i,l,127),l+=7);O--;)D[b++]=T}}var $=D.subarray(0,v),X=D.subarray(v);B=HA($),d=HA(X),C=Yt($,B,1),f=Yt(X,d,1)}else k(1);else{var Q=Ze(l)+4,y=i[Q-4]|i[Q-3]<<8,w=Q+y;if(w>n){g&&k(0);break}r&&a(u+y),e.set(i.subarray(Q,w),u),t.b=u+=y,t.p=l=w*8,t.f=c;continue}if(l>p){g&&k(0);break}}r&&a(u+131072);for(var j=(1<<B)-1,st=(1<<d)-1,ut=l;;ut=l){var T=C[KA(i,l)&j],ot=T>>4;if(l+=T&15,l>p){g&&k(0);break}if(T||k(2),ot<256)e[u++]=ot;else if(ot==256){ut=l,C=null;break}else{var at=ot-254;if(ot>264){var b=ot-257,tt=Ve[b];at=Ot(i,l,(1<<tt)-1)+Xi[b],l+=tt}var Ct=f[KA(i,l)&st],xt=Ct>>4;Ct||k(3),l+=Ct&15;var X=_s[xt];if(xt>3){var tt=ze[xt];X+=KA(i,l)&(1<<tt)-1,l+=tt}if(l>p){g&&k(0);break}r&&a(u+131072);var pt=u+at;if(u<X){var ct=s-X,yt=Math.min(X,pt);for(ct+u<0&&k(3);u<yt;++u)e[u]=A[ct+u]}for(;u<pt;++u)e[u]=e[u-X]}}t.l=C,t.p=ut,t.b=u,t.f=c,C&&(c=1,t.m=B,t.d=f,t.n=d)}while(!c);return u!=e.length&&o?Jt(e,0,u):e.subarray(0,u)},te=function(i,t,e){e<<=t&7;var A=t/8|0;i[A]|=e,i[A+1]|=e>>8},Ye=function(i,t,e){e<<=t&7;var A=t/8|0;i[A]|=e,i[A+1]|=e>>8,i[A+2]|=e>>16},OA=function(i,t){for(var e=[],A=0;A<i.length;++A)i[A]&&e.push({s:A,f:i[A]});var n=e.length,s=e.slice();if(!n)return{t:ee,l:0};if(n==1){var o=new q(e[0].s+1);return o[e[0].s]=1,{t:o,l:1}}e.sort(function(w,v){return w.f-v.f}),e.push({s:-1,f:25001});var r=e[0],g=e[1],a=0,c=1,l=2;for(e[0]={s:-1,f:r.f+g.f,l:r,r:g};c!=n-1;)r=e[e[a].f<e[l].f?a++:l++],g=e[a!=c&&e[a].f<e[l].f?a++:l++],e[c++]={s:-1,f:r.f+g.f,l:r,r:g};for(var u=s[0].s,A=1;A<n;++A)s[A].s>u&&(u=s[A].s);var C=new _t(u+1),f=JA(e[c-1],C,0);if(f>t){var A=0,B=0,d=f-t,p=1<<d;for(s.sort(function(v,S){return C[S.s]-C[v.s]||v.f-S.f});A<n;++A){var x=s[A].s;if(C[x]>t)B+=p-(1<<f-C[x]),C[x]=t;else break}for(B>>=d;B>0;){var Q=s[A].s;C[Q]<t?B-=1<<t-C[Q]++-1:++A}for(;A>=0&&B;--A){var y=s[A].s;C[y]==t&&(--C[y],++B)}f=t}return{t:new q(C),l:f}},JA=function(i,t,e){return i.s==-1?Math.max(JA(i.l,t,e+1),JA(i.r,t,e+1)):t[i.s]=e},Oi=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new _t(++t),A=0,n=i[0],s=1,o=function(g){e[A++]=g},r=1;r<=t;++r)if(i[r]==n&&r!=t)++s;else{if(!n&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(n),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(n);s=1,n=i[r]}return{c:e.subarray(0,A),n:t}},Je=function(i,t){for(var e=0,A=0;A<t.length;++A)e+=i[A]*t[A];return e},ZA=function(i,t,e){var A=e.length,n=Ze(t+2);i[n]=A&255,i[n+1]=A>>8,i[n+2]=i[n]^255,i[n+3]=i[n+1]^255;for(var s=0;s<A;++s)i[n+s+4]=e[s];return(n+4+A)*8},Yi=function(i,t,e,A,n,s,o,r,g,a,c){te(t,c++,e),++n[256];for(var l=OA(n,15),u=l.t,C=l.l,f=OA(s,15),B=f.t,d=f.l,p=Oi(u),x=p.c,Q=p.n,y=Oi(B),w=y.c,v=y.n,S=new _t(19),M=0;M<x.length;++M)++S[x[M]&31];for(var M=0;M<w.length;++M)++S[w[M]&31];for(var D=OA(S,7),L=D.t,b=D.l,G=19;G>4&&!L[fA[G-1]];--G);var K=a+5<<3,V=Je(n,oe)+Je(s,qe)+o,Z=Je(n,u)+Je(s,B)+o+14+3*G+Je(S,L)+2*S[16]+3*S[17]+7*S[18];if(g>=0&&K<=V&&K<=Z)return ZA(t,c,i.subarray(g,g+a));var T,O,$,X;if(te(t,c,1+(Z<V)),c+=2,Z<V){T=Yt(u,C,0),O=u,$=Yt(B,d,0),X=B;var j=Yt(L,b,0);te(t,c,Q-257),te(t,c+5,v-1),te(t,c+10,G-4),c+=14;for(var M=0;M<G;++M)te(t,c+3*M,L[fA[M]]);c+=3*G;for(var st=[x,w],ut=0;ut<2;++ut)for(var ot=st[ut],M=0;M<ot.length;++M){var at=ot[M]&31;te(t,c,j[at]),c+=L[at],at>15&&(te(t,c,ot[M]>>5&127),c+=ot[M]>>12)}}else T=bs,O=oe,$=Fs,X=qe;for(var M=0;M<r;++M){var tt=A[M];if(tt>255){var at=tt>>18&31;Ye(t,c,T[at+257]),c+=O[at+257],at>7&&(te(t,c,tt>>23&31),c+=Ve[at]);var Ct=tt&31;Ye(t,c,$[Ct]),c+=X[Ct],Ct>3&&(Ye(t,c,tt>>5&8191),c+=ze[Ct])}else Ye(t,c,T[tt]),c+=O[tt]}return Ye(t,c,T[256]),c+O[256]},Ls=new EA([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ee=new q(0),Ts=function(i,t,e,A,n,s){var o=s.z||i.length,r=new q(A+o+5*(1+Math.ceil(o/7e3))+n),g=r.subarray(A,r.length-n),a=s.l,c=(s.r||0)&7;if(t){c&&(g[0]=s.r>>3);for(var l=Ls[t-1],u=l>>13,C=l&8191,f=(1<<e)-1,B=s.p||new _t(32768),d=s.h||new _t(f+1),p=Math.ceil(e/3),x=2*p,Q=function(Y){return(i[Y]^i[Y+1]<<p^i[Y+2]<<x)&f},y=new EA(25e3),w=new _t(288),v=new _t(32),S=0,M=0,D=s.i||0,L=0,b=s.w||0,G=0;D+2<o;++D){var K=Q(D),V=D&32767,Z=d[K];if(B[V]=Z,d[K]=V,b<=D){var T=o-D;if((S>7e3||L>24576)&&(T>423||!a)){c=Yi(i,g,0,y,w,v,M,L,G,D-G,c),L=S=M=0,G=D;for(var O=0;O<286;++O)w[O]=0;for(var O=0;O<30;++O)v[O]=0}var $=2,X=0,j=C,st=V-Z&32767;if(T>2&&K==Q(D-st))for(var ut=Math.min(u,T)-1,ot=Math.min(32767,D),at=Math.min(258,T);st<=ot&&--j&&V!=Z;){if(i[D+$]==i[D+$-st]){for(var tt=0;tt<at&&i[D+tt]==i[D+tt-st];++tt);if(tt>$){if($=tt,X=st,tt>ut)break;for(var Ct=Math.min(st,tt-2),xt=0,O=0;O<Ct;++O){var pt=D-st+O&32767,ct=B[pt],yt=pt-ct&32767;yt>xt&&(xt=yt,Z=pt)}}}V=Z,Z=B[V],st+=V-Z&32767}if(X){y[L++]=268435456|YA[$]<<18|Ki[X];var Qt=YA[$]&31,nt=Ki[X]&31;M+=Ve[Qt]+ze[nt],++w[257+Qt],++v[nt],b=D+$,++S}else y[L++]=i[D],++w[i[D]]}}for(D=Math.max(D,b);D<o;++D)y[L++]=i[D],++w[i[D]];c=Yi(i,g,a,y,w,v,M,L,G,D-G,c),a||(s.r=c&7|g[c/8|0]<<3,c-=7,s.h=d,s.p=B,s.i=D,s.w=b)}else{for(var D=s.w||0;D<o+a;D+=65535){var Tt=D+65535;Tt>=o&&(g[c/8|0]=a,Tt=o),c=ZA(g,c+1,i.subarray(D,Tt))}s.i=o}return Jt(r,0,A+Ze(c)+n)},Gs=(function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,A=9;--A;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i})(),Xe=function(){var i=-1;return{p:function(t){for(var e=i,A=0;A<t.length;++A)e=Gs[e&255^t[A]]^e>>>8;i=e},d:function(){return~i}}},XA=function(){var i=1,t=0;return{p:function(e){for(var A=i,n=t,s=e.length|0,o=0;o!=s;){for(var r=Math.min(o+2655,s);o<r;++o)n+=A+=e[o];A=(A&65535)+15*(A>>16),n=(n&65535)+15*(n>>16)}i=A,t=n},d:function(){return i%=65521,t%=65521,(i&255)<<24|(i&65280)<<8|(t&255)<<8|t>>8}}},Fe=function(i,t,e,A,n){if(!n&&(n={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new q(s.length+i.length);o.set(s),o.set(i,s.length),i=o,n.w=s.length}return Ts(i,t.level==null?6:t.level,t.mem==null?n.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,A,n)},QA=function(i,t){var e={};for(var A in i)e[A]=i[A];for(var A in t)e[A]=t[A];return e},Ss=function(i,t,e){for(var A=i(),n=i.toString(),s=n.slice(n.indexOf("[")+1,n.lastIndexOf("]")).replace(/\s+/g,"").split(","),o=0;o<A.length;++o){var r=A[o],g=s[o];if(typeof r=="function"){t+=";"+g+"=";var a=r.toString();if(r.prototype)if(a.indexOf("[native code]")!=-1){var c=a.indexOf(" ",8)+1;t+=a.slice(c,a.indexOf("(",c))}else{t+=a;for(var l in r.prototype)t+=";"+g+".prototype."+l+"="+r.prototype[l].toString()}else t+=a}else e[g]=r}return t},PA=[],Fa=function(i){var t=[];for(var e in i)i[e].buffer&&t.push((i[e]=new i[e].constructor(i[e])).buffer);return t},ks=function(i,t,e,A){if(!PA[e]){for(var n="",s={},o=i.length-1,r=0;r<o;++r)n=Ss(i[r],n,s);PA[e]={c:Ss(i[o],n,s),e:s}}var g=QA({},PA[e].e);return ba(PA[e].c+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+t.toString()+"}",e,g,Fa(g),A)},je=function(){return[q,_t,EA,Ve,ze,fA,Xi,_s,Rs,Ns,dA,Us,Yt,HA,Ot,KA,Ze,Jt,k,pA,Be,de,ji]},$e=function(){return[q,_t,EA,Ve,ze,fA,YA,Ki,bs,oe,Fs,qe,dA,Ls,ee,Yt,te,Ye,OA,JA,Oi,Je,ZA,Yi,Ze,Jt,Ts,Fe,mA,de]},Ps=function(){return[$i,en,At,Xe,Gs]},Hs=function(){return[tn,Ys]},Ks=function(){return[An,At,XA]},Os=function(){return[nn]},de=function(i){return postMessage(i,[i.buffer])},ji=function(i){return i&&{out:i.size&&new q(i.size),dictionary:i.dictionary}},tA=function(i,t,e,A,n,s){var o=ks(e,A,n,function(r,g){o.terminate(),s(r,g)});return o.postMessage([i,t],t.consume?[i.buffer]:[]),function(){o.terminate()}},Wt=function(i){return i.ondata=function(t,e){return postMessage([t,e],[t.buffer])},function(t){t.data[0]?(i.push(t.data[0],t.data[1]),postMessage([t.data[0].length])):i.flush(t.data[1])}},eA=function(i,t,e,A,n,s,o){var r,g=ks(i,A,n,function(a,c){a?(g.terminate(),t.ondata.call(t,a)):Array.isArray(c)?c.length==1?(t.queuedSize-=c[0],t.ondrain&&t.ondrain(c[0])):(c[1]&&g.terminate(),t.ondata.call(t,a,c[0],c[1])):o(c)});g.postMessage(e),t.queuedSize=0,t.push=function(a,c){t.ondata||k(5),r&&t.ondata(k(4,0,1),null,!!c),t.queuedSize+=a.length,g.postMessage([a,r=c],a.buffer instanceof ArrayBuffer?[a.buffer]:[])},t.terminate=function(){g.terminate()},s&&(t.flush=function(a){g.postMessage([0,a])})},Dt=function(i,t){return i[t]|i[t+1]<<8},ht=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},Hi=function(i,t){return ht(i,t)+ht(i,t+4)*4294967296},At=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8},$i=function(i,t){var e=t.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=t.level<2?4:t.level==9?2:0,i[9]=3,t.mtime!=0&&At(i,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),e){i[3]=8;for(var A=0;A<=e.length;++A)i[A+10]=e.charCodeAt(A)}},tn=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&k(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var A=(t>>3&1)+(t>>4&1);A>0;A-=!i[e++]);return e+(t&2)},Ys=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},en=function(i){return 10+(i.filename?i.filename.length+1:0)},An=function(i,t){var e=t.level,A=e==0?0:e<6?1:e==9?3:2;if(i[0]=120,i[1]=A<<6|(t.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,t.dictionary){var n=XA();n.p(t.dictionary),At(i,2,n.d())}},nn=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&k(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&k(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};qt=(function(){function i(t,e){if(typeof t=="function"&&(e=t,t={}),this.ondata=e,this.o=t||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new q(98304),this.o.dictionary){var A=this.o.dictionary.subarray(-32768);this.b.set(A,32768-A.length),this.s.i=32768-A.length}}return i.prototype.p=function(t,e){this.ondata(Fe(t,this.o,0,0,this.s),e)},i.prototype.push=function(t,e){this.ondata||k(5),this.s.l&&k(4);var A=t.length+this.s.z;if(A>this.b.length){if(A>2*this.b.length-32768){var n=new q(A&-32768);n.set(this.b.subarray(0,this.s.z)),this.b=n}var s=this.b.length-this.s.z;this.b.set(t.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(s),32768),this.s.z=t.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=e&1,(this.s.z>this.s.w+8191||e)&&(this.p(this.b,e||!1),this.s.w=this.s.i,this.s.i-=2),e&&(this.s=this.o={},this.b=ee)},i.prototype.flush=function(t){if(this.ondata||k(5),this.s.l&&k(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var e=new q(6);e[0]=this.s.r>>3;var A=ZA(e,this.s.r,ee);this.s.r=0,this.ondata(e.subarray(0,A>>3),!1)}},i})(),Js=(function(){function i(t,e){eA([$e,function(){return[Wt,qt]}],this,Ne.call(this,t,e),function(A){var n=new qt(A.data);onmessage=Wt(n)},6,1)}return i})();bt=(function(){function i(t,e){typeof t=="function"&&(e=t,t={}),this.ondata=e;var A=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:A?A.length:0},this.o=new q(32768),this.p=new q(0),A&&this.o.set(A)}return i.prototype.e=function(t){if(this.ondata||k(5),this.d&&k(4),!this.p.length)this.p=t;else if(t.length){var e=new q(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}},i.prototype.c=function(t){this.s.i=+(this.d=t||!1);var e=this.s.b,A=pA(this.p,this.s,this.o);this.ondata(Jt(A,e,this.s.b),this.d),this.o=Jt(A,this.s.b-32768),this.s.b=this.o.length,this.p=Jt(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(t,e){this.e(t),this.c(e)},i})(),sn=(function(){function i(t,e){eA([je,function(){return[Wt,bt]}],this,Ne.call(this,t,e),function(A){var n=new bt(A.data);onmessage=Wt(n)},7,0)}return i})();Ji=(function(){function i(t,e){this.c=Xe(),this.l=0,this.v=1,qt.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),this.l+=t.length,qt.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var A=Fe(t,this.o,this.v&&en(this.o),e&&8,this.s);this.v&&($i(A,this.o),this.v=0),e&&(At(A,A.length-8,this.c.d()),At(A,A.length-4,this.l)),this.ondata(A,e)},i.prototype.flush=function(t){qt.prototype.flush.call(this,t)},i})(),Na=(function(){function i(t,e){eA([$e,Ps,function(){return[Wt,qt,Ji]}],this,Ne.call(this,t,e),function(A){var n=new Ji(A.data);onmessage=Wt(n)},8,1)}return i})();qA=(function(){function i(t,e){this.v=1,this.r=0,bt.call(this,t,e)}return i.prototype.push=function(t,e){if(bt.prototype.e.call(this,t),this.r+=t.length,this.v){var A=this.p.subarray(this.v-1),n=A.length>3?tn(A):4;if(n>A.length){if(!e)return}else this.v>1&&this.onmember&&this.onmember(this.r-A.length);this.p=A.subarray(n),this.v=0}bt.prototype.c.call(this,0),this.s.f&&!this.s.l?(this.v=Ze(this.s.p)+9,this.s={i:0},this.o=new q(0),this.push(new q(0),e)):e&&bt.prototype.c.call(this,e)},i})(),Ws=(function(){function i(t,e){var A=this;eA([je,Hs,function(){return[Wt,bt,qA]}],this,Ne.call(this,t,e),function(n){var s=new qA(n.data);s.onmember=function(o){return postMessage(o)},onmessage=Wt(s)},9,0,function(n){return A.onmember&&A.onmember(n)})}return i})();Wi=(function(){function i(t,e){this.c=XA(),this.v=1,qt.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),qt.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var A=Fe(t,this.o,this.v&&(this.o.dictionary?6:2),e&&4,this.s);this.v&&(An(A,this.o),this.v=0),e&&At(A,A.length-4,this.c.d()),this.ondata(A,e)},i.prototype.flush=function(t){qt.prototype.flush.call(this,t)},i})(),La=(function(){function i(t,e){eA([$e,Ks,function(){return[Wt,qt,Wi]}],this,Ne.call(this,t,e),function(A){var n=new Wi(A.data);onmessage=Wt(n)},10,1)}return i})();WA=(function(){function i(t,e){bt.call(this,t,e),this.v=t&&t.dictionary?2:1}return i.prototype.push=function(t,e){if(bt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!e)return;this.p=this.p.subarray(nn(this.p,this.v-1)),this.v=0}e&&(this.p.length<4&&k(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),bt.prototype.c.call(this,e)},i})(),zs=(function(){function i(t,e){eA([je,Os,function(){return[Wt,bt,WA]}],this,Ne.call(this,t,e),function(A){var n=new WA(A.data);onmessage=Wt(n)},11,0)}return i})();zi=(function(){function i(t,e){this.o=Ne.call(this,t,e)||{},this.G=qA,this.I=bt,this.Z=WA}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,A){t.ondata(e,A)}},i.prototype.push=function(t,e){if(this.ondata||k(5),this.s)this.s.push(t,e);else{if(this.p&&this.p.length){var A=new q(this.p.length+t.length);A.set(this.p),A.set(t,this.p.length)}else this.p=t;this.p.length>2&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,e),this.p=null)}},i})(),Ga=(function(){function i(t,e){zi.call(this,t,e),this.queuedSize=0,this.G=Ws,this.I=sn,this.Z=zs}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,A,n){t.ondata(e,A,n)},this.s.ondrain=function(e){t.queuedSize-=e,t.ondrain&&t.ondrain(e)}},i.prototype.push=function(t,e){this.queuedSize+=t.length,zi.prototype.push.call(this,t,e)},i})();on=function(i,t,e,A){for(var n in i){var s=i[n],o=t+n,r=A;Array.isArray(s)&&(r=QA(A,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[o]=[s,r]:(e[o+="/"]=[new q(0),r],on(s,o,e,A))}},ws=typeof TextEncoder<"u"&&new TextEncoder,Zi=typeof TextDecoder<"u"&&new TextDecoder,Xs=0;try{Zi.decode(ee,{stream:!0}),Xs=1}catch{}js=function(i){for(var t="",e=0;;){var A=i[e++],n=(A>127)+(A>223)+(A>239);if(e+n>i.length)return{s:t,r:Jt(i,e-1)};n?n==3?(A=((A&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|A>>10,56320|A&1023)):n&1?t+=String.fromCharCode((A&31)<<6|i[e++]&63):t+=String.fromCharCode((A&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(A)}},Ha=(function(){function i(t){this.ondata=t,Xs?this.t=new TextDecoder:this.p=ee}return i.prototype.push=function(t,e){if(this.ondata||k(5),e=!!e,this.t){this.ondata(this.t.decode(t,{stream:!0}),e),e&&(this.t.decode().length&&k(8),this.t=null);return}this.p||k(4);var A=new q(this.p.length+t.length);A.set(this.p),A.set(t,this.p.length);var n=js(A),s=n.s,o=n.r;e?(o.length&&k(8),this.p=null):this.p=o,this.ondata(s,e)},i})(),Ka=(function(){function i(t){this.ondata=t}return i.prototype.push=function(t,e){this.ondata||k(5),this.d&&k(4),this.ondata(fe(t),this.d=e||!1)},i})();$s=function(i){return i==1?3:i<6?2:i==9?1:0},tr=function(i,t){return t+30+Dt(i,t+26)+Dt(i,t+28)},er=function(i,t,e){var A=Dt(i,t+28),n=Dt(i,t+30),s=Ee(i.subarray(t+46,t+46+A),!(Dt(i,t+8)&2048)),o=t+46+A,r=Ar(i,o,n,e,ht(i,t+20),ht(i,t+24),ht(i,t+42)),g=r[0],a=r[1],c=r[2];return[Dt(i,t+10),g,a,s,o+n+Dt(i,t+32),c]},Ar=function(i,t,e,A,n,s,o){var r=n==4294967295,g=s==4294967295,a=o==4294967295,c=t+e,l=r+g+a;if(A&&l){for(;t+4<c;t+=4+Dt(i,t+2))if(Dt(i,t)==1)return[r?Hi(i,t+4+8*g):n,g?Hi(i,t+4):s,a?Hi(i,t+4+8*(g+r)):o,1];A<2&&k(13)}return[n,s,o,0]},ue=function(i){var t=0;if(i)for(var e in i){var A=i[e].length;A>65535&&k(9),t+=A+4}return t},We=function(i,t,e,A,n,s,o,r){var g=A.length,a=e.extra,c=r&&r.length,l=ue(a);At(i,t,o!=null?33639248:67324752),t+=4,o!=null&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(s<0&&8),i[t++]=n&&8,i[t++]=e.compression&255,i[t++]=e.compression>>8;var u=new Date(e.mtime==null?Date.now():e.mtime),C=u.getFullYear()-1980;if((C<0||C>119)&&k(10),At(i,t,C<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,s!=-1&&(At(i,t,e.crc),At(i,t+4,s<0?-s-2:s),At(i,t+8,e.size)),At(i,t+12,g),At(i,t+14,l),t+=16,o!=null&&(At(i,t,c),At(i,t+6,e.attrs),At(i,t+10,o),t+=14),i.set(A,t),t+=g,l)for(var f in a){var B=a[f],d=B.length;At(i,t,+f),At(i,t+2,d),i.set(B,t+4),t+=4+d}return c&&(i.set(r,t),t+=c),t},an=function(i,t,e,A,n){At(i,t,101010256),At(i,t+8,e),At(i,t+10,e),At(i,t+12,A),At(i,t+16,n)},BA=(function(){function i(t){this.filename=t,this.c=Xe(),this.size=0,this.compression=0}return i.prototype.process=function(t,e){this.ondata(null,t,e)},i.prototype.push=function(t,e){this.ondata||k(5),this.c.p(t),this.size+=t.length,e&&(this.crc=this.c.d()),this.process(t,e||!1)},i})(),Oa=(function(){function i(t,e){var A=this;e||(e={}),BA.call(this,t),this.d=new qt(e,function(n,s){A.ondata(null,n,s)}),this.compression=8,this.flag=$s(e.level)}return i.prototype.process=function(t,e){try{this.d.push(t,e)}catch(A){this.ondata(A,null,e)}},i.prototype.push=function(t,e){BA.prototype.push.call(this,t,e)},i})(),Ya=(function(){function i(t,e){var A=this;e||(e={}),BA.call(this,t),this.d=new Js(e,function(n,s,o){A.ondata(n,s,o)}),this.compression=8,this.flag=$s(e.level),this.terminate=this.d.terminate}return i.prototype.process=function(t,e){this.d.push(t,e)},i.prototype.push=function(t,e){BA.prototype.push.call(this,t,e)},i})(),Ja=(function(){function i(t){this.ondata=t,this.u=[],this.d=1}return i.prototype.add=function(t){var e=this;if(this.ondata||k(5),this.d&2)this.ondata(k(4+(this.d&1)*8,0,1),null,!1);else{var A=fe(t.filename),n=A.length,s=t.comment,o=s&&fe(s),r=n!=t.filename.length||o&&s.length!=o.length,g=n+ue(t.extra)+30;n>65535&&this.ondata(k(11,0,1),null,!1);var a=new q(g);We(a,0,t,A,r,-1);var c=[a],l=function(){for(var d=0,p=c;d<p.length;d++){var x=p[d];e.ondata(null,x,!1)}c=[]},u=this.d;this.d=0;var C=this.u.length,f=QA(t,{f:A,u:r,o,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),u){var d=e.u[C+1];d?d.r():e.d=1}u=1}}),B=0;t.ondata=function(d,p,x){if(d)e.ondata(d,p,x),e.terminate();else if(B+=p.length,c.push(p),x){var Q=new q(16);At(Q,0,134695760),At(Q,4,t.crc),At(Q,8,B),At(Q,12,t.size),c.push(Q),f.c=B,f.b=g+B+16,f.crc=t.crc,f.size=t.size,u&&f.r(),u=1}else u&&l()},this.u.push(f)}},i.prototype.end=function(){var t=this;if(this.d&2){this.ondata(k(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){t.d&1&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var t=0,e=0,A=0,n=0,s=this.u;n<s.length;n++){var o=s[n];A+=46+o.f.length+ue(o.extra)+(o.o?o.o.length:0)}for(var r=new q(A+22),g=0,a=this.u;g<a.length;g++){var o=a[g];We(r,t,o,o.f,o.u,-o.c-2,e,o.o),t+=46+o.f.length+ue(o.extra)+(o.o?o.o.length:0),e+=o.b}an(r,t,this.u.length,A,e),this.ondata(null,r,!0),this.d=2},i.prototype.terminate=function(){for(var t=0,e=this.u;t<e.length;t++){var A=e[t];A.t()}this.d=2},i})();ir=(function(){function i(){}return i.prototype.push=function(t,e){this.ondata(null,t,e)},i.compression=0,i})(),Va=(function(){function i(){var t=this;this.i=new bt(function(e,A){t.ondata(null,e,A)})}return i.prototype.push=function(t,e){try{this.i.push(t,e)}catch(A){this.ondata(A,null,e)}},i.compression=8,i})(),za=(function(){function i(t,e){var A=this;e<32e4?this.i=new bt(function(n,s){A.ondata(null,n,s)}):(this.i=new sn(function(n,s,o){A.ondata(n,s,o)}),this.terminate=this.i.terminate)}return i.prototype.push=function(t,e){this.i.terminate&&(t=Jt(t,0)),this.i.push(t,e)},i.compression=8,i})(),Za=(function(){function i(t){this.onfile=t,this.k=[],this.o={0:ir},this.p=ee}return i.prototype.push=function(t,e){var A=this;if(this.onfile||k(5),this.p||k(4),this.c>0){var n=Math.min(this.c,t.length),s=t.subarray(0,n);if(this.c-=n,this.d?this.d.push(s,!this.c):this.k[0].push(s),t=t.subarray(n),t.length)return this.push(t,e)}else{var o=0,r=0,g=void 0,a=void 0;this.p.length?t.length?(a=new q(this.p.length+t.length),a.set(this.p),a.set(t,this.p.length)):a=this.p:a=t;for(var c=a.length,l=this.c,u=l&&this.d,C=function(){var p=ht(a,r);if(p==67324752){o=1,g=r,f.d=null,f.c=0;var x=Dt(a,r+6),Q=Dt(a,r+8),y=x&2048,w=x&8,v=Dt(a,r+26),S=Dt(a,r+28);if(c>r+30+v+S){var M=[];f.k.unshift(M),o=2;var D=ht(a,r+18),L=ht(a,r+22),b=Ee(a.subarray(r+30,r+=30+v),!y),G=Ar(a,r,S,2,D,L,0),K=G[0],V=G[1],Z=G[3];w&&(K=-1-Z),r+=S,f.c=K;var T,O={name:b,compression:Q,start:function(){if(O.ondata||k(5),!K)O.ondata(null,ee,!0);else{var $=A.o[Q];$||O.ondata(k(14,"unknown compression type "+Q,1),null,!1),T=K<0?new $(b):new $(b,K,V),T.ondata=function(ut,ot,at){O.ondata(ut,ot,at)};for(var X=0,j=M;X<j.length;X++){var st=j[X];T.push(st,!1)}A.k[0]==M&&A.c?A.d=T:T.push(ee,!0)}},terminate:function(){T&&T.terminate&&T.terminate()}};K>=0&&(O.size=K,O.originalSize=V),f.onfile(O)}return"break"}else if(l){if(p==134695760)return g=r+=12+(l==-2&&8),o=3,f.c=0,"break";if(p==33639248)return g=r-=4,o=3,f.c=0,"break"}},f=this;r<c-4;++r){var B=C();if(B==="break")break}if(this.p=ee,l<0){var d=o?a.subarray(0,g-12-(l==-2&&8)-(ht(a,g-16)==134695760&&4)):a.subarray(0,r);u?u.push(d,!!o):this.k[+(o==2)].push(d)}if(o&2)return this.push(a.subarray(r),e);this.p=a.subarray(r)}e&&(this.c&&k(13),this.p=null)},i.prototype.register=function(t){this.o[t.compression]=t},i})(),zA=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});function xr(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Et(...i){let t="THREE."+i.shift();gi?gi("warn",t,...i):console.warn(t,...i)}function It(...i){let t="THREE."+i.shift();gi?gi("error",t,...i):console.error(t,...i)}function Fn(...i){let t=i.join(" ");t in or||(or[t]=!0,Et(...i))}function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[t&255]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[e&63|128]+St[e>>8&255]+"-"+St[e>>16&255]+St[e>>24&255]+St[A&255]+St[A>>8&255]+St[A>>16&255]+St[A>>24&255]).toLowerCase()}function gt(i,t,e){return Math.max(t,Math.min(e,i))}function sg(i,t){return(i%t+t)%t}function In(i,t,e){return(1-e)*i+e*t}function xA(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function rg(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oi&&(n.r=le(n.r),n.g=le(n.g),n.b=le(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oi&&(n.r=lA(n.r),n.g=lA(n.g),n.b=lA(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qn?Dn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Fn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Fn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],A=[.3127,.329];return i.define({[Mn]:{primaries:t,whitePoint:A,transfer:Dn,toXYZ:gr,fromXYZ:cr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:t,whitePoint:A,transfer:oi,toXYZ:gr,fromXYZ:cr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}function le(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lA(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fn(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ci.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}function Bn(i,t,e,A,n){for(let s=0,o=i.length-3;s<=o;s+=3){Le.fromArray(i,s);let r=n.x*Math.abs(Le.x)+n.y*Math.abs(Le.y)+n.z*Math.abs(Le.z),g=t.dot(Le),a=e.dot(Le),c=A.dot(Le);if(Math.max(-Math.max(g,a,c),Math.min(g,a,c))>r)return!1}return!0}function Qn(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Sr(i){let t={};for(let e in i){t[e]={};for(let A in i[e]){let n=i[e][A];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][A]=null):t[e][A]=n.clone():Array.isArray(n)?t[e][A]=n.slice():t[e][A]=n}}return t}function Nt(i){let t={};for(let e=0;e<i.length;e++){let A=Sr(i[e]);for(let n in A)t[n]=A[n]}return t}function si(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tn,Gn,kn,Pn,Hn,Kn,On,Yn,Jn,xn,MA,yn,Br,Er,pr,Qr,mr,_A,ai,ri,Sn,wn,vn,qn,Rt,Mn,Dn,oi,_n,DA,bn,or,gi,hA,St,Rh,ng,Ft,Ie,N,un,ar,W,Cn,gr,cr,zt,iA,ci,og,li,ag,dn,IA,ye,ae,jt,jA,nA,sA,rA,pe,Qe,Ue,yA,$A,ti,Le,gg,SA,En,hi,Ae,oA,$t,cg,lg,me,ei,kt,lr,hr,bA,Ii,hg,Ir,aA,ge,Ai,wA,Ig,ug,ur,Cr,fr,dr,Cg,gA,pn,Te,yr,xe,ii,Bt,wt,dt,ni,fg,he,ui,Ci,Zt,dg,Vt,mn,cA,Pt,vA,mt,RA,Ge,fi,di,Bi,Ht,Se,Ei,pi,Qi,FA,we,mi,Nn,xi,wr,ke,ce,Un,NA,Wn,Eg,Vn,pg,Qg,mg,xg,yg,Sg,wg,Ln,lt,Fh,zn=GA(()=>{Tn=0,Gn=1,kn=2,Pn=3,Hn=4,Kn=5,On=6,Yn=7,Jn=300,xn=1e3,MA=1001,yn=1002,Br=1006,Er=1008,pr=1009,Qr=1015,mr=1023,_A=2300,ai=2301,ri=2302,Sn=2400,wn=2401,vn=2402,qn="",Rt="srgb",Mn="srgb-linear",Dn="linear",oi="srgb",_n=35044,DA=2e3,bn=2001;or={},gi=null;hA=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[t]===void 0&&(A[t]=[]),A[t].indexOf(e)===-1&&A[t].push(e)}hasEventListener(t,e){let A=this._listeners;return A===void 0?!1:A[t]!==void 0&&A[t].indexOf(e)!==-1}removeEventListener(t,e){let A=this._listeners;if(A===void 0)return;let n=A[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let A=e[t.type];if(A!==void 0){t.target=this;let n=A.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,ng=180/Math.PI;Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,A=this.y,n=t.elements;return this.x=n[0]*e+n[3]*A+n[6],this.y=n[1]*e+n[4]*A+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=gt(this.x,t.x,e.x),this.y=gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=gt(this.x,t,e),this.y=gt(this.y,t,e),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(gt(A,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(gt(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y;return e*e+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let A=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*A-o*n+t.x,this.y=s*n+o*A+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,A=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=A,this._w=n}static slerpFlat(t,e,A,n,s,o,r){let g=A[n+0],a=A[n+1],c=A[n+2],l=A[n+3],u=s[o+0],C=s[o+1],f=s[o+2],B=s[o+3];if(r<=0){t[e+0]=g,t[e+1]=a,t[e+2]=c,t[e+3]=l;return}if(r>=1){t[e+0]=u,t[e+1]=C,t[e+2]=f,t[e+3]=B;return}if(l!==B||g!==u||a!==C||c!==f){let d=g*u+a*C+c*f+l*B;d<0&&(u=-u,C=-C,f=-f,B=-B,d=-d);let p=1-r;if(d<.9995){let x=Math.acos(d),Q=Math.sin(x);p=Math.sin(p*x)/Q,r=Math.sin(r*x)/Q,g=g*p+u*r,a=a*p+C*r,c=c*p+f*r,l=l*p+B*r}else{g=g*p+u*r,a=a*p+C*r,c=c*p+f*r,l=l*p+B*r;let x=1/Math.sqrt(g*g+a*a+c*c+l*l);g*=x,a*=x,c*=x,l*=x}}t[e]=g,t[e+1]=a,t[e+2]=c,t[e+3]=l}static multiplyQuaternionsFlat(t,e,A,n,s,o){let r=A[n],g=A[n+1],a=A[n+2],c=A[n+3],l=s[o],u=s[o+1],C=s[o+2],f=s[o+3];return t[e]=r*f+c*l+g*C-a*u,t[e+1]=g*f+c*u+a*l-r*C,t[e+2]=a*f+c*C+r*u-g*l,t[e+3]=c*f-r*l-g*u-a*C,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,A,n){return this._x=t,this._y=e,this._z=A,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let A=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,g=Math.sin,a=r(A/2),c=r(n/2),l=r(s/2),u=g(A/2),C=g(n/2),f=g(s/2);switch(o){case"XYZ":this._x=u*c*l+a*C*f,this._y=a*C*l-u*c*f,this._z=a*c*f+u*C*l,this._w=a*c*l-u*C*f;break;case"YXZ":this._x=u*c*l+a*C*f,this._y=a*C*l-u*c*f,this._z=a*c*f-u*C*l,this._w=a*c*l+u*C*f;break;case"ZXY":this._x=u*c*l-a*C*f,this._y=a*C*l+u*c*f,this._z=a*c*f+u*C*l,this._w=a*c*l-u*C*f;break;case"ZYX":this._x=u*c*l-a*C*f,this._y=a*C*l+u*c*f,this._z=a*c*f-u*C*l,this._w=a*c*l+u*C*f;break;case"YZX":this._x=u*c*l+a*C*f,this._y=a*C*l+u*c*f,this._z=a*c*f-u*C*l,this._w=a*c*l-u*C*f;break;case"XZY":this._x=u*c*l-a*C*f,this._y=a*C*l-u*c*f,this._z=a*c*f+u*C*l,this._w=a*c*l+u*C*f;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let A=e/2,n=Math.sin(A);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,A=e[0],n=e[4],s=e[8],o=e[1],r=e[5],g=e[9],a=e[2],c=e[6],l=e[10],u=A+r+l;if(u>0){let C=.5/Math.sqrt(u+1);this._w=.25/C,this._x=(c-g)*C,this._y=(s-a)*C,this._z=(o-n)*C}else if(A>r&&A>l){let C=2*Math.sqrt(1+A-r-l);this._w=(c-g)/C,this._x=.25*C,this._y=(n+o)/C,this._z=(s+a)/C}else if(r>l){let C=2*Math.sqrt(1+r-A-l);this._w=(s-a)/C,this._x=(n+o)/C,this._y=.25*C,this._z=(g+c)/C}else{let C=2*Math.sqrt(1+l-A-r);this._w=(o-n)/C,this._x=(s+a)/C,this._y=(g+c)/C,this._z=.25*C}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let A=t.dot(e)+1;return A<1e-8?(A=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=A):(this._x=0,this._y=-t.z,this._z=t.y,this._w=A)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=A),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gt(this.dot(t),-1,1)))}rotateTowards(t,e){let A=this.angleTo(t);if(A===0)return this;let n=Math.min(1,e/A);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let A=t._x,n=t._y,s=t._z,o=t._w,r=e._x,g=e._y,a=e._z,c=e._w;return this._x=A*c+o*r+n*a-s*g,this._y=n*c+o*g+s*r-A*a,this._z=s*c+o*a+A*g-n*r,this._w=o*c-A*r-n*g-s*a,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let A=t._x,n=t._y,s=t._z,o=t._w,r=this.dot(t);r<0&&(A=-A,n=-n,s=-s,o=-o,r=-r);let g=1-e;if(r<.9995){let a=Math.acos(r),c=Math.sin(a);g=Math.sin(g*a)/c,e=Math.sin(e*a)/c,this._x=this._x*g+A*e,this._y=this._y*g+n*e,this._z=this._z*g+s*e,this._w=this._w*g+o*e,this._onChangeCallback()}else this._x=this._x*g+A*e,this._y=this._y*g+n*e,this._z=this._z*g+s*e,this._w=this._w*g+o*e,this.normalize();return this}slerpQuaternions(t,e,A){return this.copy(t).slerp(e,A)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),A=Math.random(),n=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,A=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=A}set(t,e,A){return A===void 0&&(A=this.z),this.x=t,this.y=e,this.z=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ar.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ar.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,A=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*A+s[6]*n,this.y=s[1]*e+s[4]*A+s[7]*n,this.z=s[2]*e+s[5]*A+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,A=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*A+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*A+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*A+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*A+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,A=this.y,n=this.z,s=t.x,o=t.y,r=t.z,g=t.w,a=2*(o*n-r*A),c=2*(r*e-s*n),l=2*(s*A-o*e);return this.x=e+g*a+o*l-r*c,this.y=A+g*c+r*a-s*l,this.z=n+g*l+s*c-o*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,A=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*A+s[8]*n,this.y=s[1]*e+s[5]*A+s[9]*n,this.z=s[2]*e+s[6]*A+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=gt(this.x,t.x,e.x),this.y=gt(this.y,t.y,e.y),this.z=gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=gt(this.x,t,e),this.y=gt(this.y,t,e),this.z=gt(this.z,t,e),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(gt(A,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let A=t.x,n=t.y,s=t.z,o=e.x,r=e.y,g=e.z;return this.x=n*g-s*r,this.y=s*o-A*g,this.z=A*r-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let A=t.dot(this)/e;return this.copy(t).multiplyScalar(A)}projectOnPlane(t){return un.copy(this).projectOnVector(t),this.sub(un)}reflect(t){return this.sub(un.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(gt(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y,n=this.z-t.z;return e*e+A*A+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,A){let n=Math.sin(e)*t;return this.x=n*Math.sin(A),this.y=Math.cos(e)*t,this.z=n*Math.cos(A),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,A){return this.x=t*Math.sin(e),this.y=A,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),A=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=A,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,A=Math.sqrt(1-e*e);return this.x=A*Math.cos(t),this.y=e,this.z=A*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new N,ar=new Ie,W=class i{constructor(t,e,A,n,s,o,r,g,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,A,n,s,o,r,g,a)}set(t,e,A,n,s,o,r,g,a){let c=this.elements;return c[0]=t,c[1]=n,c[2]=r,c[3]=e,c[4]=s,c[5]=g,c[6]=A,c[7]=o,c[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],this}extractBasis(t,e,A){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,n=e.elements,s=this.elements,o=A[0],r=A[3],g=A[6],a=A[1],c=A[4],l=A[7],u=A[2],C=A[5],f=A[8],B=n[0],d=n[3],p=n[6],x=n[1],Q=n[4],y=n[7],w=n[2],v=n[5],S=n[8];return s[0]=o*B+r*x+g*w,s[3]=o*d+r*Q+g*v,s[6]=o*p+r*y+g*S,s[1]=a*B+c*x+l*w,s[4]=a*d+c*Q+l*v,s[7]=a*p+c*y+l*S,s[2]=u*B+C*x+f*w,s[5]=u*d+C*Q+f*v,s[8]=u*p+C*y+f*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],o=t[4],r=t[5],g=t[6],a=t[7],c=t[8];return e*o*c-e*r*a-A*s*c+A*r*g+n*s*a-n*o*g}invert(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],o=t[4],r=t[5],g=t[6],a=t[7],c=t[8],l=c*o-r*a,u=r*g-c*s,C=a*s-o*g,f=e*l+A*u+n*C;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/f;return t[0]=l*B,t[1]=(n*a-c*A)*B,t[2]=(r*A-n*o)*B,t[3]=u*B,t[4]=(c*e-n*g)*B,t[5]=(n*s-r*e)*B,t[6]=C*B,t[7]=(A*g-a*e)*B,t[8]=(o*e-A*s)*B,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,A,n,s,o,r){let g=Math.cos(s),a=Math.sin(s);return this.set(A*g,A*a,-A*(g*o+a*r)+o+t,-n*a,n*g,-n*(-a*o+g*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Cn.makeScale(t,e)),this}rotate(t){return this.premultiply(Cn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,A,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,A=t.elements;for(let n=0;n<9;n++)if(e[n]!==A[n])return!1;return!0}fromArray(t,e=0){for(let A=0;A<9;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new W,gr=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt=rg();ci=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let A;if(t instanceof HTMLCanvasElement)A=t;else{iA===void 0&&(iA=Rn("canvas")),iA.width=t.width,iA.height=t.height;let n=iA.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),A=iA}return A.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rn("canvas");e.width=t.width,e.height=t.height;let A=e.getContext("2d");A.drawImage(t,0,0,t.width,t.height);let n=A.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=le(s[o]/255)*255;return A.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let A=0;A<e.length;A++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[A]=Math.floor(le(e[A]/255)*255):e[A]=le(e[A]);return{data:e,width:t.width,height:t.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},og=0,li=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let A={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(fn(n[o].image)):s.push(fn(n[o]))}else s=fn(n);A.url=s}return e||(t.images[this.uuid]=A),A}};ag=0,dn=new N,IA=class i extends hA{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,A=MA,n=MA,s=Br,o=Er,r=mr,g=pr,a=i.DEFAULT_ANISOTROPY,c=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=yi(),this.name="",this.source=new li(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=A,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=a,this.format=r,this.internalFormat=null,this.type=g,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dn).x}get height(){return this.source.getSize(dn).y}get depth(){return this.source.getSize(dn).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let A=t[e];if(A===void 0){Et(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Et(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&A&&n.isVector2&&A.isVector2||n&&A&&n.isVector3&&A.isVector3||n&&A&&n.isMatrix3&&A.isMatrix3?n.copy(A):this[e]=A}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),e||(t.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jn)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case MA:t.x=t.x<0?0:1;break;case yn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case MA:t.y=t.y<0?0:1;break;case yn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};IA.DEFAULT_IMAGE=null;IA.DEFAULT_MAPPING=Jn;IA.DEFAULT_ANISOTROPY=1;ye=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e+=3)this.expandByPoint(jt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,A=t.count;e<A;e++)this.expandByPoint(jt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let A=jt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(A),this.max.copy(t).add(A),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let A=t.geometry;if(A!==void 0){let s=A.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,jt):jt.fromBufferAttribute(s,o),jt.applyMatrix4(t.matrixWorld),this.expandByPoint(jt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jA.copy(t.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),jA.copy(A.boundingBox)),jA.applyMatrix4(t.matrixWorld),this.union(jA)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jt),jt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,A;return t.normal.x>0?(e=t.normal.x*this.min.x,A=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,A=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,A+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,A+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,A+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,A+=t.normal.z*this.min.z),e<=-t.constant&&A>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yA),$A.subVectors(this.max,yA),nA.subVectors(t.a,yA),sA.subVectors(t.b,yA),rA.subVectors(t.c,yA),pe.subVectors(sA,nA),Qe.subVectors(rA,sA),Ue.subVectors(nA,rA);let e=[0,-pe.z,pe.y,0,-Qe.z,Qe.y,0,-Ue.z,Ue.y,pe.z,0,-pe.x,Qe.z,0,-Qe.x,Ue.z,0,-Ue.x,-pe.y,pe.x,0,-Qe.y,Qe.x,0,-Ue.y,Ue.x,0];return!Bn(e,nA,sA,rA,$A)||(e=[1,0,0,0,1,0,0,0,1],!Bn(e,nA,sA,rA,$A))?!1:(ti.crossVectors(pe,Qe),e=[ti.x,ti.y,ti.z],Bn(e,nA,sA,rA,$A))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ae[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ae[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ae[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ae[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ae[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ae[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ae[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ae[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ae),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ae=[new N,new N,new N,new N,new N,new N,new N,new N],jt=new N,jA=new ye,nA=new N,sA=new N,rA=new N,pe=new N,Qe=new N,Ue=new N,yA=new N,$A=new N,ti=new N,Le=new N;gg=new ye,SA=new N,En=new N,hi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let A=this.center;e!==void 0?A.copy(e):gg.setFromPoints(t).getCenter(A);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,A.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let A=this.center.distanceToSquared(t);return e.copy(t),A>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;SA.subVectors(t,this.center);let e=SA.lengthSq();if(e>this.radius*this.radius){let A=Math.sqrt(e),n=(A-this.radius)*.5;this.center.addScaledVector(SA,n/A),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(En.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(SA.copy(t.center).add(En)),this.expandByPoint(SA.copy(t.center).sub(En))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ae=class i{constructor(t,e,A,n,s,o,r,g,a,c,l,u,C,f,B,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,A,n,s,o,r,g,a,c,l,u,C,f,B,d)}set(t,e,A,n,s,o,r,g,a,c,l,u,C,f,B,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=A,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=g,p[2]=a,p[6]=c,p[10]=l,p[14]=u,p[3]=C,p[7]=f,p[11]=B,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],e[9]=A[9],e[10]=A[10],e[11]=A[11],e[12]=A[12],e[13]=A[13],e[14]=A[14],e[15]=A[15],this}copyPosition(t){let e=this.elements,A=t.elements;return e[12]=A[12],e[13]=A[13],e[14]=A[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,A){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(t,e,A){return this.set(t.x,e.x,A.x,0,t.y,e.y,A.y,0,t.z,e.z,A.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,A=t.elements,n=1/oA.setFromMatrixColumn(t,0).length(),s=1/oA.setFromMatrixColumn(t,1).length(),o=1/oA.setFromMatrixColumn(t,2).length();return e[0]=A[0]*n,e[1]=A[1]*n,e[2]=A[2]*n,e[3]=0,e[4]=A[4]*s,e[5]=A[5]*s,e[6]=A[6]*s,e[7]=0,e[8]=A[8]*o,e[9]=A[9]*o,e[10]=A[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,A=t.x,n=t.y,s=t.z,o=Math.cos(A),r=Math.sin(A),g=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){let u=o*c,C=o*l,f=r*c,B=r*l;e[0]=g*c,e[4]=-g*l,e[8]=a,e[1]=C+f*a,e[5]=u-B*a,e[9]=-r*g,e[2]=B-u*a,e[6]=f+C*a,e[10]=o*g}else if(t.order==="YXZ"){let u=g*c,C=g*l,f=a*c,B=a*l;e[0]=u+B*r,e[4]=f*r-C,e[8]=o*a,e[1]=o*l,e[5]=o*c,e[9]=-r,e[2]=C*r-f,e[6]=B+u*r,e[10]=o*g}else if(t.order==="ZXY"){let u=g*c,C=g*l,f=a*c,B=a*l;e[0]=u-B*r,e[4]=-o*l,e[8]=f+C*r,e[1]=C+f*r,e[5]=o*c,e[9]=B-u*r,e[2]=-o*a,e[6]=r,e[10]=o*g}else if(t.order==="ZYX"){let u=o*c,C=o*l,f=r*c,B=r*l;e[0]=g*c,e[4]=f*a-C,e[8]=u*a+B,e[1]=g*l,e[5]=B*a+u,e[9]=C*a-f,e[2]=-a,e[6]=r*g,e[10]=o*g}else if(t.order==="YZX"){let u=o*g,C=o*a,f=r*g,B=r*a;e[0]=g*c,e[4]=B-u*l,e[8]=f*l+C,e[1]=l,e[5]=o*c,e[9]=-r*c,e[2]=-a*c,e[6]=C*l+f,e[10]=u-B*l}else if(t.order==="XZY"){let u=o*g,C=o*a,f=r*g,B=r*a;e[0]=g*c,e[4]=-l,e[8]=a*c,e[1]=u*l+B,e[5]=o*c,e[9]=C*l-f,e[2]=f*l-C,e[6]=r*c,e[10]=B*l+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cg,t,lg)}lookAt(t,e,A){let n=this.elements;return kt.subVectors(t,e),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),me.crossVectors(A,kt),me.lengthSq()===0&&(Math.abs(A.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),me.crossVectors(A,kt)),me.normalize(),ei.crossVectors(kt,me),n[0]=me.x,n[4]=ei.x,n[8]=kt.x,n[1]=me.y,n[5]=ei.y,n[9]=kt.y,n[2]=me.z,n[6]=ei.z,n[10]=kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,n=e.elements,s=this.elements,o=A[0],r=A[4],g=A[8],a=A[12],c=A[1],l=A[5],u=A[9],C=A[13],f=A[2],B=A[6],d=A[10],p=A[14],x=A[3],Q=A[7],y=A[11],w=A[15],v=n[0],S=n[4],M=n[8],D=n[12],L=n[1],b=n[5],G=n[9],K=n[13],V=n[2],Z=n[6],T=n[10],O=n[14],$=n[3],X=n[7],j=n[11],st=n[15];return s[0]=o*v+r*L+g*V+a*$,s[4]=o*S+r*b+g*Z+a*X,s[8]=o*M+r*G+g*T+a*j,s[12]=o*D+r*K+g*O+a*st,s[1]=c*v+l*L+u*V+C*$,s[5]=c*S+l*b+u*Z+C*X,s[9]=c*M+l*G+u*T+C*j,s[13]=c*D+l*K+u*O+C*st,s[2]=f*v+B*L+d*V+p*$,s[6]=f*S+B*b+d*Z+p*X,s[10]=f*M+B*G+d*T+p*j,s[14]=f*D+B*K+d*O+p*st,s[3]=x*v+Q*L+y*V+w*$,s[7]=x*S+Q*b+y*Z+w*X,s[11]=x*M+Q*G+y*T+w*j,s[15]=x*D+Q*K+y*O+w*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[4],n=t[8],s=t[12],o=t[1],r=t[5],g=t[9],a=t[13],c=t[2],l=t[6],u=t[10],C=t[14],f=t[3],B=t[7],d=t[11],p=t[15];return f*(+s*g*l-n*a*l-s*r*u+A*a*u+n*r*C-A*g*C)+B*(+e*g*C-e*a*u+s*o*u-n*o*C+n*a*c-s*g*c)+d*(+e*a*l-e*r*C-s*o*l+A*o*C+s*r*c-A*a*c)+p*(-n*r*c-e*g*l+e*r*u+n*o*l-A*o*u+A*g*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,A){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=A),this}invert(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],o=t[4],r=t[5],g=t[6],a=t[7],c=t[8],l=t[9],u=t[10],C=t[11],f=t[12],B=t[13],d=t[14],p=t[15],x=l*d*a-B*u*a+B*g*C-r*d*C-l*g*p+r*u*p,Q=f*u*a-c*d*a-f*g*C+o*d*C+c*g*p-o*u*p,y=c*B*a-f*l*a+f*r*C-o*B*C-c*r*p+o*l*p,w=f*l*g-c*B*g-f*r*u+o*B*u+c*r*d-o*l*d,v=e*x+A*Q+n*y+s*w;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=x*S,t[1]=(B*u*s-l*d*s-B*n*C+A*d*C+l*n*p-A*u*p)*S,t[2]=(r*d*s-B*g*s+B*n*a-A*d*a-r*n*p+A*g*p)*S,t[3]=(l*g*s-r*u*s-l*n*a+A*u*a+r*n*C-A*g*C)*S,t[4]=Q*S,t[5]=(c*d*s-f*u*s+f*n*C-e*d*C-c*n*p+e*u*p)*S,t[6]=(f*g*s-o*d*s-f*n*a+e*d*a+o*n*p-e*g*p)*S,t[7]=(o*u*s-c*g*s+c*n*a-e*u*a-o*n*C+e*g*C)*S,t[8]=y*S,t[9]=(f*l*s-c*B*s-f*A*C+e*B*C+c*A*p-e*l*p)*S,t[10]=(o*B*s-f*r*s+f*A*a-e*B*a-o*A*p+e*r*p)*S,t[11]=(c*r*s-o*l*s-c*A*a+e*l*a+o*A*C-e*r*C)*S,t[12]=w*S,t[13]=(c*B*n-f*l*n+f*A*u-e*B*u-c*A*d+e*l*d)*S,t[14]=(f*r*n-o*B*n-f*A*g+e*B*g+o*A*d-e*r*d)*S,t[15]=(o*l*n-c*r*n+c*A*g-e*l*g-o*A*u+e*r*u)*S,this}scale(t){let e=this.elements,A=t.x,n=t.y,s=t.z;return e[0]*=A,e[4]*=n,e[8]*=s,e[1]*=A,e[5]*=n,e[9]*=s,e[2]*=A,e[6]*=n,e[10]*=s,e[3]*=A,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],A=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,A,n))}makeTranslation(t,e,A){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,A,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),A=Math.sin(t);return this.set(1,0,0,0,0,e,-A,0,0,A,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,0,A,0,0,1,0,0,-A,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,0,A,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let A=Math.cos(e),n=Math.sin(e),s=1-A,o=t.x,r=t.y,g=t.z,a=s*o,c=s*r;return this.set(a*o+A,a*r-n*g,a*g+n*r,0,a*r+n*g,c*r+A,c*g-n*o,0,a*g-n*r,c*g+n*o,s*g*g+A,0,0,0,0,1),this}makeScale(t,e,A){return this.set(t,0,0,0,0,e,0,0,0,0,A,0,0,0,0,1),this}makeShear(t,e,A,n,s,o){return this.set(1,A,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,A){let n=this.elements,s=e._x,o=e._y,r=e._z,g=e._w,a=s+s,c=o+o,l=r+r,u=s*a,C=s*c,f=s*l,B=o*c,d=o*l,p=r*l,x=g*a,Q=g*c,y=g*l,w=A.x,v=A.y,S=A.z;return n[0]=(1-(B+p))*w,n[1]=(C+y)*w,n[2]=(f-Q)*w,n[3]=0,n[4]=(C-y)*v,n[5]=(1-(u+p))*v,n[6]=(d+x)*v,n[7]=0,n[8]=(f+Q)*S,n[9]=(d-x)*S,n[10]=(1-(u+B))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,A){let n=this.elements,s=oA.set(n[0],n[1],n[2]).length(),o=oA.set(n[4],n[5],n[6]).length(),r=oA.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],$t.copy(this);let a=1/s,c=1/o,l=1/r;return $t.elements[0]*=a,$t.elements[1]*=a,$t.elements[2]*=a,$t.elements[4]*=c,$t.elements[5]*=c,$t.elements[6]*=c,$t.elements[8]*=l,$t.elements[9]*=l,$t.elements[10]*=l,e.setFromRotationMatrix($t),A.x=s,A.y=o,A.z=r,this}makePerspective(t,e,A,n,s,o,r=DA,g=!1){let a=this.elements,c=2*s/(e-t),l=2*s/(A-n),u=(e+t)/(e-t),C=(A+n)/(A-n),f,B;if(g)f=s/(o-s),B=o*s/(o-s);else if(r===DA)f=-(o+s)/(o-s),B=-2*o*s/(o-s);else if(r===bn)f=-o/(o-s),B=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=l,a[9]=C,a[13]=0,a[2]=0,a[6]=0,a[10]=f,a[14]=B,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,A,n,s,o,r=DA,g=!1){let a=this.elements,c=2/(e-t),l=2/(A-n),u=-(e+t)/(e-t),C=-(A+n)/(A-n),f,B;if(g)f=1/(o-s),B=o/(o-s);else if(r===DA)f=-2/(o-s),B=-(o+s)/(o-s);else if(r===bn)f=-1/(o-s),B=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=c,a[4]=0,a[8]=0,a[12]=u,a[1]=0,a[5]=l,a[9]=0,a[13]=C,a[2]=0,a[6]=0,a[10]=f,a[14]=B,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,A=t.elements;for(let n=0;n<16;n++)if(e[n]!==A[n])return!1;return!0}fromArray(t,e=0){for(let A=0;A<16;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t[e+9]=A[9],t[e+10]=A[10],t[e+11]=A[11],t[e+12]=A[12],t[e+13]=A[13],t[e+14]=A[14],t[e+15]=A[15],t}},oA=new N,$t=new Ae,cg=new N(0,0,0),lg=new N(1,1,1),me=new N,ei=new N,kt=new N,lr=new Ae,hr=new Ie,bA=class i{constructor(t=0,e=0,A=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=A,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,A,n=this._order){return this._x=t,this._y=e,this._z=A,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,A=!0){let n=t.elements,s=n[0],o=n[4],r=n[8],g=n[1],a=n[5],c=n[9],l=n[2],u=n[6],C=n[10];switch(e){case"XYZ":this._y=Math.asin(gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,C),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,a),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,C),this._z=Math.atan2(g,a)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,C),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(g,s));break;case"ZYX":this._y=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,C),this._z=Math.atan2(g,s)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(gt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-c,a),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(r,C));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,a),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-c,C),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,A===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,A){return lr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lr,e,A)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hr.setFromEuler(this),this.setFromQuaternion(hr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bA.DEFAULT_ORDER="XYZ";Ii=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hg=0,Ir=new N,aA=new Ie,ge=new Ae,Ai=new N,wA=new N,Ig=new N,ug=new Ie,ur=new N(1,0,0),Cr=new N(0,1,0),fr=new N(0,0,1),dr={type:"added"},Cg={type:"removed"},gA={type:"childadded",child:null},pn={type:"childremoved",child:null},Te=class i extends hA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new bA,A=new Ie,n=new N(1,1,1);function s(){A.setFromEuler(e,!1)}function o(){e.setFromQuaternion(A,void 0,!1)}e._onChange(s),A._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ae},normalMatrix:{value:new W}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ii,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return aA.setFromAxisAngle(t,e),this.quaternion.multiply(aA),this}rotateOnWorldAxis(t,e){return aA.setFromAxisAngle(t,e),this.quaternion.premultiply(aA),this}rotateX(t){return this.rotateOnAxis(ur,t)}rotateY(t){return this.rotateOnAxis(Cr,t)}rotateZ(t){return this.rotateOnAxis(fr,t)}translateOnAxis(t,e){return Ir.copy(t).applyQuaternion(this.quaternion),this.position.add(Ir.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ur,t)}translateY(t){return this.translateOnAxis(Cr,t)}translateZ(t){return this.translateOnAxis(fr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ge.copy(this.matrixWorld).invert())}lookAt(t,e,A){t.isVector3?Ai.copy(t):Ai.set(t,e,A);let n=this.parent;this.updateWorldMatrix(!0,!1),wA.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ge.lookAt(wA,Ai,this.up):ge.lookAt(Ai,wA,this.up),this.quaternion.setFromRotationMatrix(ge),n&&(ge.extractRotation(n.matrixWorld),aA.setFromRotationMatrix(ge),this.quaternion.premultiply(aA.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dr),gA.child=t,this.dispatchEvent(gA),gA.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cg),pn.child=t,this.dispatchEvent(pn),pn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ge.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ge.multiply(t.parent.matrixWorld)),t.applyMatrix4(ge),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dr),gA.child=t,this.dispatchEvent(gA),gA.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let A=0,n=this.children.length;A<n;A++){let o=this.children[A].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,A=[]){this[t]===e&&A.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,A);return A}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wA,t,Ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wA,ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].updateMatrixWorld(t)}updateWorldMatrix(t,e){let A=this.parent;if(t===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",A={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(r,g){return r[g.uuid]===void 0&&(r[g.uuid]=g.toJSON(t)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let g=r.shapes;if(Array.isArray(g))for(let a=0,c=g.length;a<c;a++){let l=g[a];s(t.shapes,l)}else s(t.shapes,g)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let g=0,a=this.material.length;g<a;g++)r.push(s(t.materials,this.material[g]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){let g=this.animations[r];n.animations.push(s(t.animations,g))}}if(e){let r=o(t.geometries),g=o(t.materials),a=o(t.textures),c=o(t.images),l=o(t.shapes),u=o(t.skeletons),C=o(t.animations),f=o(t.nodes);r.length>0&&(A.geometries=r),g.length>0&&(A.materials=g),a.length>0&&(A.textures=a),c.length>0&&(A.images=c),l.length>0&&(A.shapes=l),u.length>0&&(A.skeletons=u),C.length>0&&(A.animations=C),f.length>0&&(A.nodes=f)}return A.object=n,A;function o(r){let g=[];for(let a in r){let c=r[a];delete c.metadata,g.push(c)}return g}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let A=0;A<t.children.length;A++){let n=t.children[A];this.add(n.clone())}return this}};Te.DEFAULT_UP=new N(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xe={h:0,s:0,l:0},ii={h:0,s:0,l:0};Bt=class{constructor(t,e,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,A)}set(t,e,A){if(e===void 0&&A===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,A);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.colorSpaceToWorking(this,e),this}setRGB(t,e,A,n=zt.workingColorSpace){return this.r=t,this.g=e,this.b=A,zt.colorSpaceToWorking(this,n),this}setHSL(t,e,A,n=zt.workingColorSpace){if(t=sg(t,1),e=gt(e,0,1),A=gt(A,0,1),e===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+e):A+e-A*e,o=2*A-s;this.r=Qn(o,s,t+1/3),this.g=Qn(o,s,t),this.b=Qn(o,s,t-1/3)}return zt.colorSpaceToWorking(this,n),this}setStyle(t,e=Rt){function A(s){s!==void 0&&parseFloat(s)<1&&Et("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Et("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Et("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rt){let A=yr[t.toLowerCase()];return A!==void 0?this.setHex(A,e):Et("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=le(t.r),this.g=le(t.g),this.b=le(t.b),this}copyLinearToSRGB(t){return this.r=lA(t.r),this.g=lA(t.g),this.b=lA(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rt){return zt.workingToColorSpace(wt.copy(this),t),Math.round(gt(wt.r*255,0,255))*65536+Math.round(gt(wt.g*255,0,255))*256+Math.round(gt(wt.b*255,0,255))}getHexString(t=Rt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.workingToColorSpace(wt.copy(this),e);let A=wt.r,n=wt.g,s=wt.b,o=Math.max(A,n,s),r=Math.min(A,n,s),g,a,c=(r+o)/2;if(r===o)g=0,a=0;else{let l=o-r;switch(a=c<=.5?l/(o+r):l/(2-o-r),o){case A:g=(n-s)/l+(n<s?6:0);break;case n:g=(s-A)/l+2;break;case s:g=(A-n)/l+4;break}g/=6}return t.h=g,t.s=a,t.l=c,t}getRGB(t,e=zt.workingColorSpace){return zt.workingToColorSpace(wt.copy(this),e),t.r=wt.r,t.g=wt.g,t.b=wt.b,t}getStyle(t=Rt){zt.workingToColorSpace(wt.copy(this),t);let e=wt.r,A=wt.g,n=wt.b;return t!==Rt?`color(${t} ${e.toFixed(3)} ${A.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(A*255)},${Math.round(n*255)})`}offsetHSL(t,e,A){return this.getHSL(xe),this.setHSL(xe.h+t,xe.s+e,xe.l+A)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,A){return this.r=t.r+(e.r-t.r)*A,this.g=t.g+(e.g-t.g)*A,this.b=t.b+(e.b-t.b)*A,this}lerpHSL(t,e){this.getHSL(xe),t.getHSL(ii);let A=In(xe.h,ii.h,e),n=In(xe.s,ii.s,e),s=In(xe.l,ii.l,e);return this.setHSL(A,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,A=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*A+s[6]*n,this.g=s[1]*e+s[4]*A+s[7]*n,this.b=s[2]*e+s[5]*A+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Bt;Bt.NAMES=yr;dt=new N,ni=new Ft,fg=0,he=class{constructor(t,e,A=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=A,this.usage=_n,this.updateRanges=[],this.gpuType=Qr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,A){t*=this.itemSize,A*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[A+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,A=this.count;e<A;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXY(e,ni.x,ni.y);else if(this.itemSize===3)for(let e=0,A=this.count;e<A;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix3(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyMatrix4(t){for(let e=0,A=this.count;e<A;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix4(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyNormalMatrix(t){for(let e=0,A=this.count;e<A;e++)dt.fromBufferAttribute(this,e),dt.applyNormalMatrix(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}transformDirection(t){for(let e=0,A=this.count;e<A;e++)dt.fromBufferAttribute(this,e),dt.transformDirection(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let A=this.array[t*this.itemSize+e];return this.normalized&&(A=xA(A,this.array)),A}setComponent(t,e,A){return this.normalized&&(A=Ut(A,this.array)),this.array[t*this.itemSize+e]=A,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xA(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ut(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xA(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ut(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xA(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ut(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xA(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ut(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,A){return t*=this.itemSize,this.normalized&&(e=Ut(e,this.array),A=Ut(A,this.array)),this.array[t+0]=e,this.array[t+1]=A,this}setXYZ(t,e,A,n){return t*=this.itemSize,this.normalized&&(e=Ut(e,this.array),A=Ut(A,this.array),n=Ut(n,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=n,this}setXYZW(t,e,A,n,s){return t*=this.itemSize,this.normalized&&(e=Ut(e,this.array),A=Ut(A,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_n&&(t.usage=this.usage),t}},ui=class extends he{constructor(t,e,A){super(new Uint16Array(t),e,A)}},Ci=class extends he{constructor(t,e,A){super(new Uint32Array(t),e,A)}},Zt=class extends he{constructor(t,e,A){super(new Float32Array(t),e,A)}},dg=0,Vt=new Ae,mn=new Te,cA=new N,Pt=new ye,vA=new ye,mt=new N,RA=class i extends hA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xr(t)?Ci:ui)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,A=0){this.groups.push({start:t,count:e,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new W().getNormalMatrix(t);A.applyNormalMatrix(s),A.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vt.makeRotationFromQuaternion(t),this.applyMatrix4(Vt),this}rotateX(t){return Vt.makeRotationX(t),this.applyMatrix4(Vt),this}rotateY(t){return Vt.makeRotationY(t),this.applyMatrix4(Vt),this}rotateZ(t){return Vt.makeRotationZ(t),this.applyMatrix4(Vt),this}translate(t,e,A){return Vt.makeTranslation(t,e,A),this.applyMatrix4(Vt),this}scale(t,e,A){return Vt.makeScale(t,e,A),this.applyMatrix4(Vt),this}lookAt(t){return mn.lookAt(t),mn.updateMatrix(),this.applyMatrix4(mn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cA).negate(),this.translate(cA.x,cA.y,cA.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let A=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];A.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(A,3))}else{let A=Math.min(t.length,e.count);for(let n=0;n<A;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let A=0,n=e.length;A<n;A++){let s=e[A];Pt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let A=this.boundingSphere.center;if(Pt.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let r=e[s];vA.setFromBufferAttribute(r),this.morphTargetsRelative?(mt.addVectors(Pt.min,vA.min),Pt.expandByPoint(mt),mt.addVectors(Pt.max,vA.max),Pt.expandByPoint(mt)):(Pt.expandByPoint(vA.min),Pt.expandByPoint(vA.max))}Pt.getCenter(A);let n=0;for(let s=0,o=t.count;s<o;s++)mt.fromBufferAttribute(t,s),n=Math.max(n,A.distanceToSquared(mt));if(e)for(let s=0,o=e.length;s<o;s++){let r=e[s],g=this.morphTargetsRelative;for(let a=0,c=r.count;a<c;a++)mt.fromBufferAttribute(r,a),g&&(cA.fromBufferAttribute(t,a),mt.add(cA)),n=Math.max(n,A.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*A.count),4));let o=this.getAttribute("tangent"),r=[],g=[];for(let M=0;M<A.count;M++)r[M]=new N,g[M]=new N;let a=new N,c=new N,l=new N,u=new Ft,C=new Ft,f=new Ft,B=new N,d=new N;function p(M,D,L){a.fromBufferAttribute(A,M),c.fromBufferAttribute(A,D),l.fromBufferAttribute(A,L),u.fromBufferAttribute(s,M),C.fromBufferAttribute(s,D),f.fromBufferAttribute(s,L),c.sub(a),l.sub(a),C.sub(u),f.sub(u);let b=1/(C.x*f.y-f.x*C.y);isFinite(b)&&(B.copy(c).multiplyScalar(f.y).addScaledVector(l,-C.y).multiplyScalar(b),d.copy(l).multiplyScalar(C.x).addScaledVector(c,-f.x).multiplyScalar(b),r[M].add(B),r[D].add(B),r[L].add(B),g[M].add(d),g[D].add(d),g[L].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let M=0,D=x.length;M<D;++M){let L=x[M],b=L.start,G=L.count;for(let K=b,V=b+G;K<V;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let Q=new N,y=new N,w=new N,v=new N;function S(M){w.fromBufferAttribute(n,M),v.copy(w);let D=r[M];Q.copy(D),Q.sub(w.multiplyScalar(w.dot(D))).normalize(),y.crossVectors(v,D);let b=y.dot(g[M])<0?-1:1;o.setXYZW(M,Q.x,Q.y,Q.z,b)}for(let M=0,D=x.length;M<D;++M){let L=x[M],b=L.start,G=L.count;for(let K=b,V=b+G;K<V;K+=3)S(t.getX(K+0)),S(t.getX(K+1)),S(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",A);else for(let u=0,C=A.count;u<C;u++)A.setXYZ(u,0,0,0);let n=new N,s=new N,o=new N,r=new N,g=new N,a=new N,c=new N,l=new N;if(t)for(let u=0,C=t.count;u<C;u+=3){let f=t.getX(u+0),B=t.getX(u+1),d=t.getX(u+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,B),o.fromBufferAttribute(e,d),c.subVectors(o,s),l.subVectors(n,s),c.cross(l),r.fromBufferAttribute(A,f),g.fromBufferAttribute(A,B),a.fromBufferAttribute(A,d),r.add(c),g.add(c),a.add(c),A.setXYZ(f,r.x,r.y,r.z),A.setXYZ(B,g.x,g.y,g.z),A.setXYZ(d,a.x,a.y,a.z)}else for(let u=0,C=e.count;u<C;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,s),l.subVectors(n,s),c.cross(l),A.setXYZ(u+0,c.x,c.y,c.z),A.setXYZ(u+1,c.x,c.y,c.z),A.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,A=t.count;e<A;e++)mt.fromBufferAttribute(t,e),mt.normalize(),t.setXYZ(e,mt.x,mt.y,mt.z)}toNonIndexed(){function t(r,g){let a=r.array,c=r.itemSize,l=r.normalized,u=new a.constructor(g.length*c),C=0,f=0;for(let B=0,d=g.length;B<d;B++){r.isInterleavedBufferAttribute?C=g[B]*r.data.stride+r.offset:C=g[B]*c;for(let p=0;p<c;p++)u[f++]=a[C++]}return new he(u,c,l)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,A=this.index.array,n=this.attributes;for(let r in n){let g=n[r],a=t(g,A);e.setAttribute(r,a)}let s=this.morphAttributes;for(let r in s){let g=[],a=s[r];for(let c=0,l=a.length;c<l;c++){let u=a[c],C=t(u,A);g.push(C)}e.morphAttributes[r]=g}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,g=o.length;r<g;r++){let a=o[r];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let g=this.parameters;for(let a in g)g[a]!==void 0&&(t[a]=g[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let A=this.attributes;for(let g in A){let a=A[g];t.data.attributes[g]=a.toJSON(t.data)}let n={},s=!1;for(let g in this.morphAttributes){let a=this.morphAttributes[g],c=[];for(let l=0,u=a.length;l<u;l++){let C=a[l];c.push(C.toJSON(t.data))}c.length>0&&(n[g]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let A=t.index;A!==null&&this.setIndex(A.clone());let n=t.attributes;for(let a in n){let c=n[a];this.setAttribute(a,c.clone(e))}let s=t.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,C=l.length;u<C;u++)c.push(l[u].clone(e));this.morphAttributes[a]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];this.addGroup(l.start,l.count,l.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let g=t.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge=class{constructor(t,e,A,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(A),this.sampleValues=e,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,A=this._cachedIndex,n=e[A],s=e[A-1];t:{e:{let o;A:{i:if(!(t<n)){for(let r=A+2;;){if(n===void 0){if(t<s)break i;return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===r)break;if(s=n,n=e[++A],t<n)break e}o=e.length;break A}if(!(t>=s)){let r=e[1];t<r&&(A=2,s=r);for(let g=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===g)break;if(n=s,s=e[--A-1],t>=s)break e}o=A,A=0;break A}break t}for(;A<o;){let r=A+o>>>1;t<e[r]?o=r:A=r+1}if(n=e[A],s=e[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,n)}return this.interpolate_(A,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,A=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=A[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fi=class extends Ge{constructor(t,e,A,n){super(t,e,A,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sn,endingEnd:Sn}}intervalChanged_(t,e,A){let n=this.parameterPositions,s=t-2,o=t+1,r=n[s],g=n[o];if(r===void 0)switch(this.getSettings_().endingStart){case wn:s=t,r=2*e-A;break;case vn:s=n.length-2,r=e+n[s]-n[s+1];break;default:s=t,r=A}if(g===void 0)switch(this.getSettings_().endingEnd){case wn:o=t,g=2*A-e;break;case vn:o=1,g=A+n[1]-n[0];break;default:o=t-1,g=e}let a=(A-e)*.5,c=this.valueSize;this._weightPrev=a/(e-r),this._weightNext=a/(g-A),this._offsetPrev=s*c,this._offsetNext=o*c}interpolate_(t,e,A,n){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,g=t*r,a=g-r,c=this._offsetPrev,l=this._offsetNext,u=this._weightPrev,C=this._weightNext,f=(A-e)/(n-e),B=f*f,d=B*f,p=-u*d+2*u*B-u*f,x=(1+u)*d+(-1.5-2*u)*B+(-.5+u)*f+1,Q=(-1-C)*d+(1.5+C)*B+.5*f,y=C*d-C*B;for(let w=0;w!==r;++w)s[w]=p*o[c+w]+x*o[a+w]+Q*o[g+w]+y*o[l+w];return s}},di=class extends Ge{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t,e,A,n){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,g=t*r,a=g-r,c=(A-e)/(n-e),l=1-c;for(let u=0;u!==r;++u)s[u]=o[a+u]*l+o[g+u]*c;return s}},Bi=class extends Ge{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ht=class{constructor(t,e,A,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=si(e,this.TimeBufferType),this.values=si(A,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,A;if(e.toJSON!==this.toJSON)A=e.toJSON(t);else{A={name:t.name,times:si(t.times,Array),values:si(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(A.interpolation=n)}return A.type=t.ValueTypeName,A}InterpolantFactoryMethodDiscrete(t){return new Bi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _A:e=this.InterpolantFactoryMethodDiscrete;break;case ai:e=this.InterpolantFactoryMethodLinear;break;case ri:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return Et("KeyframeTrack:",A),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _A;case this.InterpolantFactoryMethodLinear:return ai;case this.InterpolantFactoryMethodSmooth:return ri}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let A=0,n=e.length;A!==n;++A)e[A]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let A=0,n=e.length;A!==n;++A)e[A]*=t}return this}trim(t,e){let A=this.times,n=A.length,s=0,o=n-1;for(;s!==n&&A[s]<t;)++s;for(;o!==-1&&A[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=A.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let A=this.times,n=this.values,s=A.length;s===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let r=0;r!==s;r++){let g=A[r];if(typeof g=="number"&&isNaN(g)){It("KeyframeTrack: Time is not a valid number.",this,r,g),t=!1;break}if(o!==null&&o>g){It("KeyframeTrack: Out of order keys.",this,r,g,o),t=!1;break}o=g}if(n!==void 0&&Bg(n))for(let r=0,g=n.length;r!==g;++r){let a=n[r];if(isNaN(a)){It("KeyframeTrack: Value is not a valid number.",this,r,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),A=this.getValueSize(),n=this.getInterpolation()===ri,s=t.length-1,o=1;for(let r=1;r<s;++r){let g=!1,a=t[r],c=t[r+1];if(a!==c&&(r!==1||a!==t[0]))if(n)g=!0;else{let l=r*A,u=l-A,C=l+A;for(let f=0;f!==A;++f){let B=e[l+f];if(B!==e[u+f]||B!==e[C+f]){g=!0;break}}}if(g){if(r!==o){t[o]=t[r];let l=r*A,u=o*A;for(let C=0;C!==A;++C)e[u+C]=e[l+C]}++o}}if(s>0){t[o]=t[s];for(let r=s*A,g=o*A,a=0;a!==A;++a)e[g+a]=e[r+a];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*A)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),A=this.constructor,n=new A(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ht.prototype.ValueTypeName="";Ht.prototype.TimeBufferType=Float32Array;Ht.prototype.ValueBufferType=Float32Array;Ht.prototype.DefaultInterpolation=ai;Se=class extends Ht{constructor(t,e,A){super(t,e,A)}};Se.prototype.ValueTypeName="bool";Se.prototype.ValueBufferType=Array;Se.prototype.DefaultInterpolation=_A;Se.prototype.InterpolantFactoryMethodLinear=void 0;Se.prototype.InterpolantFactoryMethodSmooth=void 0;Ei=class extends Ht{constructor(t,e,A,n){super(t,e,A,n)}};Ei.prototype.ValueTypeName="color";pi=class extends Ht{constructor(t,e,A,n){super(t,e,A,n)}};pi.prototype.ValueTypeName="number";Qi=class extends Ge{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t,e,A,n){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,g=(A-e)/(n-e),a=t*r;for(let c=a+r;a!==c;a+=4)Ie.slerpFlat(s,0,o,a-r,o,a,g);return s}},FA=class extends Ht{constructor(t,e,A,n){super(t,e,A,n)}InterpolantFactoryMethodLinear(t){return new Qi(this.times,this.values,this.getValueSize(),t)}};FA.prototype.ValueTypeName="quaternion";FA.prototype.InterpolantFactoryMethodSmooth=void 0;we=class extends Ht{constructor(t,e,A){super(t,e,A)}};we.prototype.ValueTypeName="string";we.prototype.ValueBufferType=Array;we.prototype.DefaultInterpolation=_A;we.prototype.InterpolantFactoryMethodLinear=void 0;we.prototype.InterpolantFactoryMethodSmooth=void 0;mi=class extends Ht{constructor(t,e,A,n){super(t,e,A,n)}};mi.prototype.ValueTypeName="vector";Nn={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xi=class{constructor(t,e,A){let n=this,s=!1,o=0,r=0,g,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=A,this._abortController=null,this.itemStart=function(c){r++,s===!1&&n.onStart!==void 0&&n.onStart(c,o,r),s=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,r),o===r&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return g?g(c):c},this.setURLModifier=function(c){return g=c,this},this.addHandler=function(c,l){return a.push(c,l),this},this.removeHandler=function(c){let l=a.indexOf(c);return l!==-1&&a.splice(l,2),this},this.getHandler=function(c){for(let l=0,u=a.length;l<u;l+=2){let C=a[l],f=a[l+1];if(C.global&&(C.lastIndex=0),C.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wr=new xi,ke=class{constructor(t){this.manager=t!==void 0?t:wr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let A=this;return new Promise(function(n,s){A.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ke.DEFAULT_MATERIAL_NAME="__DEFAULT";ce={},Un=class extends Error{constructor(t,e){super(t),this.response=e}},NA=class extends ke{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,A,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Nn.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(ce[t]!==void 0){ce[t].push({onLoad:e,onProgress:A,onError:n});return}ce[t]=[],ce[t].push({onLoad:e,onProgress:A,onError:n});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,g=this.responseType;fetch(o).then(a=>{if(a.status===200||a.status===0){if(a.status===0&&Et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||a.body===void 0||a.body.getReader===void 0)return a;let c=ce[t],l=a.body.getReader(),u=a.headers.get("X-File-Size")||a.headers.get("Content-Length"),C=u?parseInt(u):0,f=C!==0,B=0,d=new ReadableStream({start(p){x();function x(){l.read().then(({done:Q,value:y})=>{if(Q)p.close();else{B+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:f,loaded:B,total:C});for(let v=0,S=c.length;v<S;v++){let M=c[v];M.onProgress&&M.onProgress(w)}p.enqueue(y),x()}},Q=>{p.error(Q)})}}});return new Response(d)}else throw new Un(`fetch for "${a.url}" responded with ${a.status}: ${a.statusText}`,a)}).then(a=>{switch(g){case"arraybuffer":return a.arrayBuffer();case"blob":return a.blob();case"document":return a.text().then(c=>new DOMParser().parseFromString(c,r));case"json":return a.json();default:if(r==="")return a.text();{let l=/charset="?([^;"\s]*)"?/i.exec(r),u=l&&l[1]?l[1].toLowerCase():void 0,C=new TextDecoder(u);return a.arrayBuffer().then(f=>C.decode(f))}}}).then(a=>{Nn.add(`file:${t}`,a);let c=ce[t];delete ce[t];for(let l=0,u=c.length;l<u;l++){let C=c[l];C.onLoad&&C.onLoad(a)}}).catch(a=>{let c=ce[t];if(c===void 0)throw this.manager.itemError(t),a;delete ce[t];for(let l=0,u=c.length;l<u;l++){let C=c[l];C.onError&&C.onError(a)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wn="\\[\\]\\.:\\/",Eg=new RegExp("["+Wn+"]","g"),Vn="[^"+Wn+"]",pg="[^"+Wn.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Vn),mg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vn),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vn),Sg=new RegExp("^"+Qg+mg+xg+yg+"$"),wg=["material","materials","bones","map"],Ln=class{constructor(t,e,A){let n=A||lt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let A=this._targetGroup.nCachedObjects_,n=this._bindings[A];n!==void 0&&n.getValue(t,e)}setValue(t,e){let A=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=A.length;n!==s;++n)A[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].unbind()}},lt=class i{constructor(t,e,A){this.path=e,this.parsedPath=A||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,A){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,A):new i(t,e,A)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(t){let e=Sg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let A={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=A.nodeName&&A.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=A.nodeName.substring(n+1);wg.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,n),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return A}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let A=t.skeleton.getBoneByName(e);if(A!==void 0)return A}if(t.children){let A=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===e||r.uuid===e)return r;let g=A(r.children);if(g)return g}return null},n=A(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)t[e++]=A[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,A=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let a=e.objectIndex;switch(A){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===a){a=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[A]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[A]}if(a!==void 0){if(t[a]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let o=t[n];if(o===void 0){let a=e.nodeName;It("PropertyBinding: Trying to update property for track: "+a+"."+n+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let g=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}g=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(g=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(g=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[g],this.setValue=this.SetterByBindingTypeAndVersioning[g][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=Ln;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Fh=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181")});var vg,Mg,Dg,_g,bg,Rg,Fg,Ng,Ug,Lg,Tg,Gg,kg,Pg,Hg,Kg,Og,Yg,Jg,qg,Wg,Vg,zg,Zg,Xg,jg,$g,tc,ec,Ac,ic,nc,sc,rc,oc,ac,gc,cc,lc,hc,Ic,uc,Cc,fc,dc,Bc,Ec,pc,Qc,mc,xc,yc,Sc,wc,vc,Mc,Dc,_c,bc,Rc,Fc,Nc,Uc,Lc,Tc,Gc,kc,Pc,Hc,Kc,Oc,Yc,Jc,qc,Wc,Vc,zc,Zc,Xc,jc,$c,tl,el,Al,il,nl,sl,rl,ol,al,gl,cl,ll,hl,Il,ul,Cl,fl,dl,Bl,El,pl,Ql,ml,xl,yl,Sl,wl,vl,Ml,Dl,_l,bl,Rl,Fl,Nl,Ul,Ll,Tl,Gl,kl,Pl,Hl,Kl,Ol,Yl,Jl,ql,Wl,Vl,zl,Zl,Xl,jl,$l,th,eh,Ah,ih,nh,sh,z,U,vr,lE,hE,IE,uE,CE,Mr=GA(()=>{zn();zn();vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ec=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ac=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ic="gl_FragColor = linearToOutputTexel( gl_FragColor );",nc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,oc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ac=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ic=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uc=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ec=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,vc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_c=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lc=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kc=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Oc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zc=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$c=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,el=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Al=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,il=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ol=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,al=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gl=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ll=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Il=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ul=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,El=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ql=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ml=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vl=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ml=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dl=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_l=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nl=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ul=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ll=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kl=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ol=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yl=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jl=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ql=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wl=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vl=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zl=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zl=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xl=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jl=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$l=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,th=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ah=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ih=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,z={alphahash_fragment:vg,alphahash_pars_fragment:Mg,alphamap_fragment:Dg,alphamap_pars_fragment:_g,alphatest_fragment:bg,alphatest_pars_fragment:Rg,aomap_fragment:Fg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Lg,begin_vertex:Tg,beginnormal_vertex:Gg,bsdfs:kg,iridescence_fragment:Pg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Kg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:Jg,color_fragment:qg,color_pars_fragment:Wg,color_pars_vertex:Vg,color_vertex:zg,common:Zg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:jg,displacementmap_pars_vertex:$g,displacementmap_vertex:tc,emissivemap_fragment:ec,emissivemap_pars_fragment:Ac,colorspace_fragment:ic,colorspace_pars_fragment:nc,envmap_fragment:sc,envmap_common_pars_fragment:rc,envmap_pars_fragment:oc,envmap_pars_vertex:ac,envmap_physical_pars_fragment:Ec,envmap_vertex:gc,fog_vertex:cc,fog_pars_vertex:lc,fog_fragment:hc,fog_pars_fragment:Ic,gradientmap_pars_fragment:uc,lightmap_pars_fragment:Cc,lights_lambert_fragment:fc,lights_lambert_pars_fragment:dc,lights_pars_begin:Bc,lights_toon_fragment:pc,lights_toon_pars_fragment:Qc,lights_phong_fragment:mc,lights_phong_pars_fragment:xc,lights_physical_fragment:yc,lights_physical_pars_fragment:Sc,lights_fragment_begin:wc,lights_fragment_maps:vc,lights_fragment_end:Mc,logdepthbuf_fragment:Dc,logdepthbuf_pars_fragment:_c,logdepthbuf_pars_vertex:bc,logdepthbuf_vertex:Rc,map_fragment:Fc,map_pars_fragment:Nc,map_particle_fragment:Uc,map_particle_pars_fragment:Lc,metalnessmap_fragment:Tc,metalnessmap_pars_fragment:Gc,morphinstance_vertex:kc,morphcolor_vertex:Pc,morphnormal_vertex:Hc,morphtarget_pars_vertex:Kc,morphtarget_vertex:Oc,normal_fragment_begin:Yc,normal_fragment_maps:Jc,normal_pars_fragment:qc,normal_pars_vertex:Wc,normal_vertex:Vc,normalmap_pars_fragment:zc,clearcoat_normal_fragment_begin:Zc,clearcoat_normal_fragment_maps:Xc,clearcoat_pars_fragment:jc,iridescence_pars_fragment:$c,opaque_fragment:tl,packing:el,premultiplied_alpha_fragment:Al,project_vertex:il,dithering_fragment:nl,dithering_pars_fragment:sl,roughnessmap_fragment:rl,roughnessmap_pars_fragment:ol,shadowmap_pars_fragment:al,shadowmap_pars_vertex:gl,shadowmap_vertex:cl,shadowmask_pars_fragment:ll,skinbase_vertex:hl,skinning_pars_vertex:Il,skinning_vertex:ul,skinnormal_vertex:Cl,specularmap_fragment:fl,specularmap_pars_fragment:dl,tonemapping_fragment:Bl,tonemapping_pars_fragment:El,transmission_fragment:pl,transmission_pars_fragment:Ql,uv_pars_fragment:ml,uv_pars_vertex:xl,uv_vertex:yl,worldpos_vertex:Sl,background_vert:wl,background_frag:vl,backgroundCube_vert:Ml,backgroundCube_frag:Dl,cube_vert:_l,cube_frag:bl,depth_vert:Rl,depth_frag:Fl,distanceRGBA_vert:Nl,distanceRGBA_frag:Ul,equirect_vert:Ll,equirect_frag:Tl,linedashed_vert:Gl,linedashed_frag:kl,meshbasic_vert:Pl,meshbasic_frag:Hl,meshlambert_vert:Kl,meshlambert_frag:Ol,meshmatcap_vert:Yl,meshmatcap_frag:Jl,meshnormal_vert:ql,meshnormal_frag:Wl,meshphong_vert:Vl,meshphong_frag:zl,meshphysical_vert:Zl,meshphysical_frag:Xl,meshtoon_vert:jl,meshtoon_frag:$l,points_vert:th,points_frag:eh,shadow_vert:Ah,shadow_frag:ih,sprite_vert:nh,sprite_frag:sh},U={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},vr={basic:{uniforms:Nt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:z.meshbasic_vert,fragmentShader:z.meshbasic_frag},lambert:{uniforms:Nt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new Bt(0)}}]),vertexShader:z.meshlambert_vert,fragmentShader:z.meshlambert_frag},phong:{uniforms:Nt([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:z.meshphong_vert,fragmentShader:z.meshphong_frag},standard:{uniforms:Nt([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag},toon:{uniforms:Nt([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new Bt(0)}}]),vertexShader:z.meshtoon_vert,fragmentShader:z.meshtoon_frag},matcap:{uniforms:Nt([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:z.meshmatcap_vert,fragmentShader:z.meshmatcap_frag},points:{uniforms:Nt([U.points,U.fog]),vertexShader:z.points_vert,fragmentShader:z.points_frag},dashed:{uniforms:Nt([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:z.linedashed_vert,fragmentShader:z.linedashed_frag},depth:{uniforms:Nt([U.common,U.displacementmap]),vertexShader:z.depth_vert,fragmentShader:z.depth_frag},normal:{uniforms:Nt([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:z.meshnormal_vert,fragmentShader:z.meshnormal_frag},sprite:{uniforms:Nt([U.sprite,U.fog]),vertexShader:z.sprite_vert,fragmentShader:z.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:z.background_vert,fragmentShader:z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:z.backgroundCube_vert,fragmentShader:z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:z.cube_vert,fragmentShader:z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:z.equirect_vert,fragmentShader:z.equirect_frag},distanceRGBA:{uniforms:Nt([U.common,U.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:z.distanceRGBA_vert,fragmentShader:z.distanceRGBA_frag},shadow:{uniforms:Nt([U.lights,U.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:z.shadow_vert,fragmentShader:z.shadow_frag}};vr.physical={uniforms:Nt([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:z.meshphysical_vert,fragmentShader:z.meshphysical_frag};lE=new Float32Array(16),hE=new Float32Array(9),IE=new Float32Array(4),uE={[Tn]:Gn,[kn]:On,[Hn]:Yn,[Pn]:Kn,[Gn]:Tn,[On]:kn,[Yn]:Hn,[Kn]:Pn},CE=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839])});var Lr={};Ti(Lr,{PLYLoader:()=>$n});var Lt,$n,ts,Tr=GA(()=>{Mr();Lt=new Bt,$n=class extends ke{constructor(t){super(t),this.propertyNameMapping={},this.customPropertyMapping={}}load(t,e,A,n){let s=this,o=new NA(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(r){try{e(s.parse(r))}catch(g){n?n(g):console.error(g),s.manager.itemError(t)}},A,n)}setPropertyNameMapping(t){this.propertyNameMapping=t}setCustomPropertyNameMapping(t){this.customPropertyMapping=t}parse(t){function e(d,p=0){let x=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,Q="",y=x.exec(d);y!==null&&(Q=y[1]);let w={comments:[],elements:[],headerLength:p,objInfo:""},v=Q.split(/\r\n|\r|\n/),S;function M(D,L){let b={type:D[0]};return b.type==="list"?(b.name=D[3],b.countType=D[1],b.itemType=D[2]):b.name=D[1],b.name in L&&(b.name=L[b.name]),b}for(let D=0;D<v.length;D++){let L=v[D];if(L=L.trim(),L==="")continue;let b=L.split(/\s+/),G=b.shift();switch(L=b.join(" "),G){case"format":w.format=b[0],w.version=b[1];break;case"comment":w.comments.push(L);break;case"element":S!==void 0&&w.elements.push(S),S={},S.name=b[0],S.count=parseInt(b[1]),S.properties=[];break;case"property":S.properties.push(M(b,B.propertyNameMapping));break;case"obj_info":w.objInfo=L;break;default:console.log("unhandled",G,b)}}return S!==void 0&&w.elements.push(S),w}function A(d,p){switch(p){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(d);case"float":case"double":case"float32":case"float64":return parseFloat(d)}}function n(d,p){let x={};for(let Q=0;Q<d.length;Q++){if(p.empty())return null;if(d[Q].type==="list"){let y=[],w=A(p.next(),d[Q].countType);for(let v=0;v<w;v++){if(p.empty())return null;y.push(A(p.next(),d[Q].itemType))}x[d[Q].name]=y}else x[d[Q].name]=A(p.next(),d[Q].type)}return x}function s(){let d={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[]};for(let p of Object.keys(B.customPropertyMapping))d[p]=[];return d}function o(d){let p=d.map(Q=>Q.name);function x(Q){for(let y=0,w=Q.length;y<w;y++){let v=Q[y];if(p.includes(v))return v}return null}return{attrX:x(["x","px","posx"])||"x",attrY:x(["y","py","posy"])||"y",attrZ:x(["z","pz","posz"])||"z",attrNX:x(["nx","normalx"]),attrNY:x(["ny","normaly"]),attrNZ:x(["nz","normalz"]),attrS:x(["s","u","texture_u","tx"]),attrT:x(["t","v","texture_v","ty"]),attrR:x(["red","diffuse_red","r","diffuse_r"]),attrG:x(["green","diffuse_green","g","diffuse_g"]),attrB:x(["blue","diffuse_blue","b","diffuse_b"])}}function r(d,p){let x=s(),Q=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,y,w;(w=Q.exec(d))!==null?y=w[1].split(/\s+/):y=[];let v=new ts(y);t:for(let S=0;S<p.elements.length;S++){let M=p.elements[S],D=o(M.properties);for(let L=0;L<M.count;L++){let b=n(M.properties,v);if(!b)break t;a(x,M.name,b,D)}}return g(x)}function g(d){let p=new RA;d.indices.length>0&&p.setIndex(d.indices),p.setAttribute("position",new Zt(d.vertices,3)),d.normals.length>0&&p.setAttribute("normal",new Zt(d.normals,3)),d.uvs.length>0&&p.setAttribute("uv",new Zt(d.uvs,2)),d.colors.length>0&&p.setAttribute("color",new Zt(d.colors,3)),(d.faceVertexUvs.length>0||d.faceVertexColors.length>0)&&(p=p.toNonIndexed(),d.faceVertexUvs.length>0&&p.setAttribute("uv",new Zt(d.faceVertexUvs,2)),d.faceVertexColors.length>0&&p.setAttribute("color",new Zt(d.faceVertexColors,3)));for(let x of Object.keys(B.customPropertyMapping))d[x].length>0&&p.setAttribute(x,new Zt(d[x],B.customPropertyMapping[x].length));return p.computeBoundingSphere(),p}function a(d,p,x,Q){if(p==="vertex"){d.vertices.push(x[Q.attrX],x[Q.attrY],x[Q.attrZ]),Q.attrNX!==null&&Q.attrNY!==null&&Q.attrNZ!==null&&d.normals.push(x[Q.attrNX],x[Q.attrNY],x[Q.attrNZ]),Q.attrS!==null&&Q.attrT!==null&&d.uvs.push(x[Q.attrS],x[Q.attrT]),Q.attrR!==null&&Q.attrG!==null&&Q.attrB!==null&&(Lt.setRGB(x[Q.attrR]/255,x[Q.attrG]/255,x[Q.attrB]/255,Rt),d.colors.push(Lt.r,Lt.g,Lt.b));for(let y of Object.keys(B.customPropertyMapping))for(let w of B.customPropertyMapping[y])d[y].push(x[w])}else if(p==="face"){let y=x.vertex_indices||x.vertex_index,w=x.texcoord;y.length===3?(d.indices.push(y[0],y[1],y[2]),w&&w.length===6&&(d.faceVertexUvs.push(w[0],w[1]),d.faceVertexUvs.push(w[2],w[3]),d.faceVertexUvs.push(w[4],w[5]))):y.length===4&&(d.indices.push(y[0],y[1],y[3]),d.indices.push(y[1],y[2],y[3])),Q.attrR!==null&&Q.attrG!==null&&Q.attrB!==null&&(Lt.setRGB(x[Q.attrR]/255,x[Q.attrG]/255,x[Q.attrB]/255,Rt),d.faceVertexColors.push(Lt.r,Lt.g,Lt.b),d.faceVertexColors.push(Lt.r,Lt.g,Lt.b),d.faceVertexColors.push(Lt.r,Lt.g,Lt.b))}}function c(d,p){let x={},Q=0;for(let y=0;y<p.length;y++){let w=p[y],v=w.valueReader;if(w.type==="list"){let S=[],M=w.countReader.read(d+Q);Q+=w.countReader.size;for(let D=0;D<M;D++)S.push(v.read(d+Q)),Q+=v.size;x[w.name]=S}else x[w.name]=v.read(d+Q),Q+=v.size}return[x,Q]}function l(d,p,x){function Q(y,w,v){switch(w){case"int8":case"char":return{read:S=>y.getInt8(S),size:1};case"uint8":case"uchar":return{read:S=>y.getUint8(S),size:1};case"int16":case"short":return{read:S=>y.getInt16(S,v),size:2};case"uint16":case"ushort":return{read:S=>y.getUint16(S,v),size:2};case"int32":case"int":return{read:S=>y.getInt32(S,v),size:4};case"uint32":case"uint":return{read:S=>y.getUint32(S,v),size:4};case"float32":case"float":return{read:S=>y.getFloat32(S,v),size:4};case"float64":case"double":return{read:S=>y.getFloat64(S,v),size:8}}}for(let y=0,w=d.length;y<w;y++){let v=d[y];v.type==="list"?(v.countReader=Q(p,v.countType,x),v.valueReader=Q(p,v.itemType,x)):v.valueReader=Q(p,v.type,x)}}function u(d,p){let x=s(),Q=p.format==="binary_little_endian",y=new DataView(d,p.headerLength),w,v=0;for(let S=0;S<p.elements.length;S++){let M=p.elements[S],D=M.properties,L=o(D);l(D,y,Q);for(let b=0;b<M.count;b++){w=c(v,D),v+=w[1];let G=w[0];a(x,M.name,G,L)}}return g(x)}function C(d){let p=0,x=!0,Q="",y=[],w=new TextDecoder().decode(d.subarray(0,5)),v=/^ply\r\n/.test(w);do{let S=String.fromCharCode(d[p++]);S!==`
`&&S!=="\r"?Q+=S:(Q==="end_header"&&(x=!1),Q!==""&&(y.push(Q),Q=""))}while(x&&p<d.length);return v===!0&&p++,{headerText:y.join("\r")+"\r",headerLength:p}}let f,B=this;if(t instanceof ArrayBuffer){let d=new Uint8Array(t),{headerText:p,headerLength:x}=C(d),Q=e(p,x);if(Q.format==="ascii"){let y=new TextDecoder().decode(d);f=r(y,Q)}else f=u(t,Q)}else f=r(t,e(t));return f}},ts=class{constructor(t){this.arr=t,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}}});var hh={};Ti(hh,{decode:()=>gh,frameCache:()=>ve,frameIndex:()=>ch,interpolate:()=>lh,readFrame:()=>kr,readNativeFrame:()=>uA,validate:()=>es,validateAnalysis:()=>Gr});function ps(i,t,e={}){let A;return t&&(A=(n,s)=>{let o=new WebAssembly.Instance(t,n);return s(o),o.exports}),i({noInitialRun:!0,instantiateWasm:A,...e})}var kA={},_a=(()=>{var i=kA.url;return(function(t={}){var e=t,A,n,s=new Promise((h,I)=>{A=h,n=I});let r=globalThis.ServiceWorkerGlobalScope!==void 0&&typeof self<"u"&&globalThis.caches&&globalThis.caches.default!==void 0,g=typeof process=="object"&&process.release&&process.release.name==="node";(r||g)&&(globalThis.ImageData||(globalThis.ImageData=class{constructor(I,E,m){this.data=I,this.width=E,this.height=m}}),kA.url===void 0&&(kA.url="https://localhost"),typeof self<"u"&&self.location===void 0&&(self.location={href:""}));var a=Object.assign({},e),c=[],l="./this.program",u=(h,I)=>{throw I},C=typeof window=="object",f=typeof importScripts=="function",B=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string",d="";function p(h){return e.locateFile?e.locateFile(h,d):d+h}var x,Q,y;(C||f)&&(f?d=self.location.href:typeof document<"u"&&document.currentScript&&(d=document.currentScript.src),i&&(d=i),d.startsWith("blob:")?d="":d=d.substr(0,d.replace(/[?#].*/,"").lastIndexOf("/")+1),x=h=>{var I=new XMLHttpRequest;return I.open("GET",h,!1),I.send(null),I.responseText},f&&(y=h=>{var I=new XMLHttpRequest;return I.open("GET",h,!1),I.responseType="arraybuffer",I.send(null),new Uint8Array(I.response)}),Q=(h,I,E)=>{var m=new XMLHttpRequest;m.open("GET",h,!0),m.responseType="arraybuffer",m.onload=()=>{if(m.status==200||m.status==0&&m.response){I(m.response);return}E()},m.onerror=E,m.send(null)});var w=e.print||console.log.bind(console),v=e.printErr||console.error.bind(console);Object.assign(e,a),a=null,e.arguments&&(c=e.arguments),e.thisProgram&&(l=e.thisProgram),e.quit&&(u=e.quit);var S;e.wasmBinary&&(S=e.wasmBinary);var M,D=!1,L,b,G,K,V,Z,T,O,$;function X(){var h=M.buffer;e.HEAP8=b=new Int8Array(h),e.HEAP16=K=new Int16Array(h),e.HEAPU8=G=new Uint8Array(h),e.HEAPU16=V=new Uint16Array(h),e.HEAP32=Z=new Int32Array(h),e.HEAPU32=T=new Uint32Array(h),e.HEAPF32=O=new Float32Array(h),e.HEAPF64=$=new Float64Array(h)}var j=[],st=[],ut=[],ot=!1;function at(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)xt(e.preRun.shift());wi(j)}function tt(){ot=!0,wi(st)}function Ct(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)ct(e.postRun.shift());wi(ut)}function xt(h){j.unshift(h)}function pt(h){st.unshift(h)}function ct(h){ut.unshift(h)}var yt=0,Qt=null,nt=null;function Tt(h){yt++,e.monitorRunDependencies?.(yt)}function Y(h){if(yt--,e.monitorRunDependencies?.(yt),yt==0&&(Qt!==null&&(clearInterval(Qt),Qt=null),nt)){var I=nt;nt=null,I()}}function et(h){e.onAbort?.(h),h="Aborted("+h+")",v(h),D=!0,L=1,h+=". Build with -sASSERTIONS for more info.";var I=new WebAssembly.RuntimeError(h);throw n(I),I}var Me="data:application/octet-stream;base64,",As=h=>h.startsWith(Me),De;e.locateFile?(De="mozjpeg_dec.wasm",As(De)||(De=p(De))):De=new URL("mozjpeg_dec.wasm",kA.url).href;function is(h){if(h==De&&S)return new Uint8Array(S);if(y)return y(h);throw"both async and sync fetching of the wasm failed"}function Pr(h){return!S&&(C||f)&&typeof fetch=="function"?fetch(h,{credentials:"same-origin"}).then(I=>{if(!I.ok)throw`failed to load wasm binary file at '${h}'`;return I.arrayBuffer()}).catch(()=>is(h)):Promise.resolve().then(()=>is(h))}function ns(h,I,E){return Pr(h).then(m=>WebAssembly.instantiate(m,I)).then(E,m=>{v(`failed to asynchronously prepare wasm: ${m}`),et(m)})}function Hr(h,I,E,m){return!h&&typeof WebAssembly.instantiateStreaming=="function"&&!As(I)&&typeof fetch=="function"?fetch(I,{credentials:"same-origin"}).then(_=>{var R=WebAssembly.instantiateStreaming(_,E);return R.then(m,function(P){return v(`wasm streaming compile failed: ${P}`),v("falling back to ArrayBuffer instantiation"),ns(I,E,m)})}):ns(I,E,m)}function Kr(){var h={a:ua};function I(m,_){return vt=m.exports,M=vt.A,X(),ls=vt.F,pt(vt.B),Y("wasm-instantiate"),vt}Tt("wasm-instantiate");function E(m){I(m.instance)}if(e.instantiateWasm)try{return e.instantiateWasm(h,I)}catch(m){v(`Module.instantiateWasm callback failed with error: ${m}`),n(m)}return Hr(S,De,h,E).catch(n),{}}function Or(h){this.name="ExitStatus",this.message=`Program terminated with exit(${h})`,this.status=h}var wi=h=>{for(;h.length>0;)h.shift()(e)},Yr=e.noExitRuntime||!0;class Jr{constructor(I){this.excPtr=I,this.ptr=I-24}set_type(I){T[this.ptr+4>>2]=I}get_type(){return T[this.ptr+4>>2]}set_destructor(I){T[this.ptr+8>>2]=I}get_destructor(){return T[this.ptr+8>>2]}set_caught(I){I=I?1:0,b[this.ptr+12]=I}get_caught(){return b[this.ptr+12]!=0}set_rethrown(I){I=I?1:0,b[this.ptr+13]=I}get_rethrown(){return b[this.ptr+13]!=0}init(I,E){this.set_adjusted_ptr(0),this.set_type(I),this.set_destructor(E)}set_adjusted_ptr(I){T[this.ptr+16>>2]=I}get_adjusted_ptr(){return T[this.ptr+16>>2]}get_exception_ptr(){var I=Bs(this.get_type());if(I)return T[this.excPtr>>2];var E=this.get_adjusted_ptr();return E!==0?E:this.excPtr}}var ss=0,qr=0,Wr=(h,I,E)=>{var m=new Jr(h);throw m.init(I,E),ss=h,qr++,ss},Vr=(h,I,E,m,_)=>{},zr=()=>{for(var h=new Array(256),I=0;I<256;++I)h[I]=String.fromCharCode(I);rs=h},rs,Xt=h=>{for(var I="",E=h;G[E];)I+=rs[G[E++]];return I},Pe={},_e={},UA={},os,Gt=h=>{throw new os(h)},as,gs=h=>{throw new as(h)},Zr=(h,I,E)=>{h.forEach(function(F){UA[F]=I});function m(F){var H=E(F);H.length!==h.length&&gs("Mismatched type converter count");for(var J=0;J<h.length;++J)ie(h[J],H[J])}var _=new Array(I.length),R=[],P=0;I.forEach((F,H)=>{_e.hasOwnProperty(F)?_[H]=_e[F]:(R.push(F),Pe.hasOwnProperty(F)||(Pe[F]=[]),Pe[F].push(()=>{_[H]=_e[F],++P,P===R.length&&m(_)}))}),R.length===0&&m(_)};function Xr(h,I,E={}){var m=I.name;if(h||Gt(`type "${m}" must have a positive integer typeid pointer`),_e.hasOwnProperty(h)){if(E.ignoreDuplicateRegistrations)return;Gt(`Cannot register type '${m}' twice`)}if(_e[h]=I,delete UA[h],Pe.hasOwnProperty(h)){var _=Pe[h];delete Pe[h],_.forEach(R=>R())}}function ie(h,I,E={}){if(!("argPackAdvance"in I))throw new TypeError("registerType registeredInstance requires argPackAdvance");return Xr(h,I,E)}var be=8,jr=(h,I,E,m)=>{I=Xt(I),ie(h,{name:I,fromWireType:function(_){return!!_},toWireType:function(_,R){return R?E:m},argPackAdvance:be,readValueFromPointer:function(_){return this.fromWireType(G[_])},destructorFunction:null})},vi=[],ne=[],Mi=h=>{h>9&&--ne[h+1]===0&&(ne[h]=void 0,vi.push(h))},$r=()=>ne.length/2-5-vi.length,to=()=>{ne.push(0,1,void 0,1,null,1,!0,1,!1,1),e.count_emval_handles=$r},Re={toValue:h=>(h||Gt("Cannot use deleted val. handle = "+h),ne[h]),toHandle:h=>{switch(h){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let I=vi.pop()||ne.length;return ne[I]=h,ne[I+1]=1,I}}}};function Di(h){return this.fromWireType(T[h>>2])}var eo={name:"emscripten::val",fromWireType:h=>{var I=Re.toValue(h);return Mi(h),I},toWireType:(h,I)=>Re.toHandle(I),argPackAdvance:be,readValueFromPointer:Di,destructorFunction:null},Ao=h=>ie(h,eo),io=(h,I)=>{switch(I){case 4:return function(E){return this.fromWireType(O[E>>2])};case 8:return function(E){return this.fromWireType($[E>>3])};default:throw new TypeError(`invalid float width (${I}): ${h}`)}},no=(h,I,E)=>{I=Xt(I),ie(h,{name:I,fromWireType:m=>m,toWireType:(m,_)=>_,argPackAdvance:be,readValueFromPointer:io(I,E),destructorFunction:null})},_i=(h,I)=>Object.defineProperty(I,"name",{value:h}),cs=h=>{for(;h.length;){var I=h.pop(),E=h.pop();E(I)}};function so(h){for(var I=1;I<h.length;++I)if(h[I]!==null&&h[I].destructorFunction===void 0)return!0;return!1}function ro(h,I,E,m,_,R){var P=I.length;P<2&&Gt("argTypes array size mismatch! Must at least get return value and 'this' types!");var F=I[1]!==null&&E!==null,H=so(I),J=I[0].name!=="void",rt=P-2,ft=new Array(rt),Mt=[],Kt=[],He=function(...Ni){Ni.length!==rt&&Gt(`function ${h} called with ${Ni.length} arguments, expected ${rt}`),Kt.length=0;var Ui;Mt.length=F?2:1,Mt[0]=_,F&&(Ui=I[1].toWireType(Kt,this),Mt[1]=Ui);for(var Ke=0;Ke<rt;++Ke)ft[Ke]=I[Ke+2].toWireType(Kt,Ni[Ke]),Mt.push(ft[Ke]);var Qa=m(...Mt);function ma(xa){if(H)cs(Kt);else for(var Oe=F?1:2;Oe<I.length;Oe++){var ya=Oe===1?Ui:ft[Oe-2];I[Oe].destructorFunction!==null&&I[Oe].destructorFunction(ya)}if(J)return I[0].fromWireType(xa)}return ma(Qa)};return _i(h,He)}var oo=(h,I,E)=>{if(h[I].overloadTable===void 0){var m=h[I];h[I]=function(..._){return h[I].overloadTable.hasOwnProperty(_.length)||Gt(`Function '${E}' called with an invalid number of arguments (${_.length}) - expects one of (${h[I].overloadTable})!`),h[I].overloadTable[_.length].apply(this,_)},h[I].overloadTable=[],h[I].overloadTable[m.argCount]=m}},ao=(h,I,E)=>{e.hasOwnProperty(h)?((E===void 0||e[h].overloadTable!==void 0&&e[h].overloadTable[E]!==void 0)&&Gt(`Cannot register public name '${h}' twice`),oo(e,h,h),e.hasOwnProperty(E)&&Gt(`Cannot register multiple overloads of a function with the same number of arguments (${E})!`),e[h].overloadTable[E]=I):(e[h]=I,E!==void 0&&(e[h].numArguments=E))},go=(h,I)=>{for(var E=[],m=0;m<h;m++)E.push(T[I+m*4>>2]);return E},co=(h,I,E)=>{e.hasOwnProperty(h)||gs("Replacing nonexistent public symbol"),e[h].overloadTable!==void 0&&E!==void 0?e[h].overloadTable[E]=I:(e[h]=I,e[h].argCount=E)},lo=(h,I,E)=>{h=h.replace(/p/g,"i");var m=e["dynCall_"+h];return m(I,...E)},LA=[],ls,hs=h=>{var I=LA[h];return I||(h>=LA.length&&(LA.length=h+1),LA[h]=I=ls.get(h)),I},ho=(h,I,E=[])=>{if(h.includes("j"))return lo(h,I,E);var m=hs(I)(...E);return m},Io=(h,I)=>(...E)=>ho(h,I,E),uo=(h,I)=>{h=Xt(h);function E(){return h.includes("j")?Io(h,I):hs(I)}var m=E();return typeof m!="function"&&Gt(`unknown function pointer with signature ${h}: ${I}`),m},Co=(h,I)=>{var E=_i(I,function(m){this.name=I,this.message=m;var _=new Error(m).stack;_!==void 0&&(this.stack=this.toString()+`
`+_.replace(/^Error(:[^\n]*)?\n/,""))});return E.prototype=Object.create(h.prototype),E.prototype.constructor=E,E.prototype.toString=function(){return this.message===void 0?this.name:`${this.name}: ${this.message}`},E},Is,us=h=>{var I=ds(h),E=Xt(I);return se(I),E},fo=(h,I)=>{var E=[],m={};function _(R){if(!m[R]&&!_e[R]){if(UA[R]){UA[R].forEach(_);return}E.push(R),m[R]=!0}}throw I.forEach(_),new Is(`${h}: `+E.map(us).join([", "]))},Bo=h=>{h=h.trim();let I=h.indexOf("(");return I!==-1?h.substr(0,I):h},Eo=(h,I,E,m,_,R,P)=>{var F=go(I,E);h=Xt(h),h=Bo(h),_=uo(m,_),ao(h,function(){fo(`Cannot call ${h} due to unbound types`,F)},I-1),Zr([],F,H=>{var J=[H[0],null].concat(H.slice(1));return co(h,ro(h,J,null,_,R,P),I-1),[]})},po=(h,I,E)=>{switch(I){case 1:return E?m=>b[m]:m=>G[m];case 2:return E?m=>K[m>>1]:m=>V[m>>1];case 4:return E?m=>Z[m>>2]:m=>T[m>>2];default:throw new TypeError(`invalid integer width (${I}): ${h}`)}},Qo=(h,I,E,m,_)=>{I=Xt(I),_===-1&&(_=4294967295);var R=rt=>rt;if(m===0){var P=32-8*E;R=rt=>rt<<P>>>P}var F=I.includes("unsigned"),H=(rt,ft)=>{},J;F?J=function(rt,ft){return H(ft,this.name),ft>>>0}:J=function(rt,ft){return H(ft,this.name),ft},ie(h,{name:I,fromWireType:R,toWireType:J,argPackAdvance:be,readValueFromPointer:po(I,E,m!==0),destructorFunction:null})},mo=(h,I,E)=>{var m=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],_=m[I];function R(P){var F=T[P>>2],H=T[P+4>>2];return new _(b.buffer,H,F)}E=Xt(E),ie(h,{name:E,fromWireType:R,argPackAdvance:be,readValueFromPointer:R},{ignoreDuplicateRegistrations:!0})},xo=(h,I,E,m)=>{if(!(m>0))return 0;for(var _=E,R=E+m-1,P=0;P<h.length;++P){var F=h.charCodeAt(P);if(F>=55296&&F<=57343){var H=h.charCodeAt(++P);F=65536+((F&1023)<<10)|H&1023}if(F<=127){if(E>=R)break;I[E++]=F}else if(F<=2047){if(E+1>=R)break;I[E++]=192|F>>6,I[E++]=128|F&63}else if(F<=65535){if(E+2>=R)break;I[E++]=224|F>>12,I[E++]=128|F>>6&63,I[E++]=128|F&63}else{if(E+3>=R)break;I[E++]=240|F>>18,I[E++]=128|F>>12&63,I[E++]=128|F>>6&63,I[E++]=128|F&63}}return I[E]=0,E-_},yo=(h,I,E)=>xo(h,G,I,E),So=h=>{for(var I=0,E=0;E<h.length;++E){var m=h.charCodeAt(E);m<=127?I++:m<=2047?I+=2:m>=55296&&m<=57343?(I+=4,++E):I+=3}return I},Cs=(h,I,E)=>{for(var m=I+E,_="";!(I>=m);){var R=h[I++];if(!R)return _;if(!(R&128)){_+=String.fromCharCode(R);continue}var P=h[I++]&63;if((R&224)==192){_+=String.fromCharCode((R&31)<<6|P);continue}var F=h[I++]&63;if((R&240)==224?R=(R&15)<<12|P<<6|F:R=(R&7)<<18|P<<12|F<<6|h[I++]&63,R<65536)_+=String.fromCharCode(R);else{var H=R-65536;_+=String.fromCharCode(55296|H>>10,56320|H&1023)}}return _},wo=(h,I)=>h?Cs(G,h,I):"",vo=(h,I)=>{I=Xt(I);var E=I==="std::string";ie(h,{name:I,fromWireType(m){var _=T[m>>2],R=m+4,P;if(E)for(var F=R,H=0;H<=_;++H){var J=R+H;if(H==_||G[J]==0){var rt=J-F,ft=wo(F,rt);P===void 0?P=ft:(P+="\0",P+=ft),F=J+1}}else{for(var Mt=new Array(_),H=0;H<_;++H)Mt[H]=String.fromCharCode(G[R+H]);P=Mt.join("")}return se(m),P},toWireType(m,_){_ instanceof ArrayBuffer&&(_=new Uint8Array(_));var R,P=typeof _=="string";P||_ instanceof Uint8Array||_ instanceof Uint8ClampedArray||_ instanceof Int8Array||Gt("Cannot pass non-string to std::string"),E&&P?R=So(_):R=_.length;var F=Fi(4+R+1),H=F+4;if(T[F>>2]=R,E&&P)yo(_,H,R+1);else if(P)for(var J=0;J<R;++J){var rt=_.charCodeAt(J);rt>255&&(se(H),Gt("String has UTF-16 code units that do not fit in 8 bits")),G[H+J]=rt}else for(var J=0;J<R;++J)G[H+J]=_[J];return m!==null&&m.push(se,F),F},argPackAdvance:be,readValueFromPointer:Di,destructorFunction(m){se(m)}})},Mo=(h,I)=>{for(var E="",m=0;!(m>=I/2);++m){var _=K[h+m*2>>1];if(_==0)break;E+=String.fromCharCode(_)}return E},Do=(h,I,E)=>{if(E??=2147483647,E<2)return 0;E-=2;for(var m=I,_=E<h.length*2?E/2:h.length,R=0;R<_;++R){var P=h.charCodeAt(R);K[I>>1]=P,I+=2}return K[I>>1]=0,I-m},_o=h=>h.length*2,bo=(h,I)=>{for(var E=0,m="";!(E>=I/4);){var _=Z[h+E*4>>2];if(_==0)break;if(++E,_>=65536){var R=_-65536;m+=String.fromCharCode(55296|R>>10,56320|R&1023)}else m+=String.fromCharCode(_)}return m},Ro=(h,I,E)=>{if(E??=2147483647,E<4)return 0;for(var m=I,_=m+E-4,R=0;R<h.length;++R){var P=h.charCodeAt(R);if(P>=55296&&P<=57343){var F=h.charCodeAt(++R);P=65536+((P&1023)<<10)|F&1023}if(Z[I>>2]=P,I+=4,I+4>_)break}return Z[I>>2]=0,I-m},Fo=h=>{for(var I=0,E=0;E<h.length;++E){var m=h.charCodeAt(E);m>=55296&&m<=57343&&++E,I+=4}return I},No=(h,I,E)=>{E=Xt(E);var m,_,R,P;I===2?(m=Mo,_=Do,P=_o,R=F=>V[F>>1]):I===4&&(m=bo,_=Ro,P=Fo,R=F=>T[F>>2]),ie(h,{name:E,fromWireType:F=>{for(var H=T[F>>2],J,rt=F+4,ft=0;ft<=H;++ft){var Mt=F+4+ft*I;if(ft==H||R(Mt)==0){var Kt=Mt-rt,He=m(rt,Kt);J===void 0?J=He:(J+="\0",J+=He),rt=Mt+I}}return se(F),J},toWireType:(F,H)=>{typeof H!="string"&&Gt(`Cannot pass non-string to C++ string type ${E}`);var J=P(H),rt=Fi(4+J+I);return T[rt>>2]=J/I,_(H,rt+4,J+I),F!==null&&F.push(se,rt),rt},argPackAdvance:be,readValueFromPointer:Di,destructorFunction(F){se(F)}})},Uo=(h,I)=>{I=Xt(I),ie(h,{isVoid:!0,name:I,argPackAdvance:0,fromWireType:()=>{},toWireType:(E,m)=>{}})},Lo=(h,I,E)=>G.copyWithin(h,I,I+E),bi=[],To=(h,I,E,m)=>(h=bi[h],I=Re.toValue(I),h(null,I,E,m)),Go={},ko=h=>{var I=Go[h];return I===void 0?Xt(h):I},fs=()=>{if(typeof globalThis=="object")return globalThis;function h(I){I.$$$embind_global$$$=I;var E=typeof $$$embind_global$$$=="object"&&I.$$$embind_global$$$==I;return E||delete I.$$$embind_global$$$,E}if(typeof $$$embind_global$$$=="object"||(typeof global=="object"&&h(global)?$$$embind_global$$$=global:typeof self=="object"&&h(self)&&($$$embind_global$$$=self),typeof $$$embind_global$$$=="object"))return $$$embind_global$$$;throw Error("unable to get global object.")},Po=h=>h===0?Re.toHandle(fs()):(h=ko(h),Re.toHandle(fs()[h])),Ho=h=>{var I=bi.length;return bi.push(h),I},Ko=(h,I)=>{var E=_e[h];return E===void 0&&Gt(`${I} has unknown type ${us(h)}`),E},Oo=(h,I)=>{for(var E=new Array(h),m=0;m<h;++m)E[m]=Ko(T[I+m*4>>2],"parameter "+m);return E},Yo=Reflect.construct,Jo=(h,I,E)=>{var m=[],_=h.toWireType(m,E);return m.length&&(T[I>>2]=Re.toHandle(m)),_},qo=(h,I,E)=>{var m=Oo(h,I),_=m.shift();h--;var R=new Array(h),P=(H,J,rt,ft)=>{for(var Mt=0,Kt=0;Kt<h;++Kt)R[Kt]=m[Kt].readValueFromPointer(ft+Mt),Mt+=m[Kt].argPackAdvance;var He=E===1?Yo(J,R):J.apply(H,R);return Jo(_,rt,He)},F=`methodCaller<(${m.map(H=>H.name).join(", ")}) => ${_.name}>`;return Ho(_i(F,P))},Wo=h=>{h>9&&(ne[h+1]+=1)},Vo=h=>{var I=Re.toValue(h);cs(I),Mi(h)},zo=()=>{et("")},Zo=()=>2147483648,Xo=h=>{var I=M.buffer,E=(h-I.byteLength+65535)/65536;try{return M.grow(E),X(),1}catch{}},jo=h=>{var I=G.length;h>>>=0;var E=Zo();if(h>E)return!1;for(var m=(H,J)=>H+(J-H%J)%J,_=1;_<=4;_*=2){var R=I*(1+.2/_);R=Math.min(R,h+100663296);var P=Math.min(E,m(Math.max(h,R),65536)),F=Xo(P);if(F)return!0}return!1},Ri={},$o=()=>l||"./this.program",CA=()=>{if(!CA.strings){var h=(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",I={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:h,_:$o()};for(var E in Ri)Ri[E]===void 0?delete I[E]:I[E]=Ri[E];var m=[];for(var E in I)m.push(`${E}=${I[E]}`);CA.strings=m}return CA.strings},ta=(h,I)=>{for(var E=0;E<h.length;++E)b[I++]=h.charCodeAt(E);b[I]=0},ea=(h,I)=>{var E=0;return CA().forEach((m,_)=>{var R=I+E;T[h+_*4>>2]=R,ta(m,R),E+=m.length+1}),0},Aa=(h,I)=>{var E=CA();T[h>>2]=E.length;var m=0;return E.forEach(_=>m+=_.length+1),T[I>>2]=m,0},ia=0,na=()=>Yr||ia>0,sa=h=>{L=h,na()||(e.onExit?.(h),D=!0),u(h,new Or(h))},ra=(h,I)=>{L=h,sa(h)},oa=ra,aa=h=>52,ga=(h,I)=>I+2097152>>>0<4194305-!!h?(h>>>0)+I*4294967296:NaN;function ca(h,I,E,m,_){var R=ga(I,E);return 70}var la=[null,[],[]],ha=(h,I)=>{var E=la[h];I===0||I===10?((h===1?w:v)(Cs(E,0)),E.length=0):E.push(I)},Ia=(h,I,E,m)=>{for(var _=0,R=0;R<E;R++){var P=T[I>>2],F=T[I+4>>2];I+=8;for(var H=0;H<F;H++)ha(h,G[P+H]);_+=F}return T[m>>2]=_,0};zr(),os=e.BindingError=class extends Error{constructor(I){super(I),this.name="BindingError"}},as=e.InternalError=class extends Error{constructor(I){super(I),this.name="InternalError"}},to(),Is=e.UnboundTypeError=Co(Error,"UnboundTypeError");var ua={o:Wr,q:Vr,m:jr,l:Ao,j:no,f:Eo,b:Qo,a:mo,e:vo,c:No,n:Uo,v:Lo,i:To,d:Mi,k:Po,h:qo,y:Wo,g:Vo,r:zo,s:jo,t:ea,u:Aa,z:oa,w:aa,p:ca,x:Ia},vt=Kr(),Ca=()=>(Ca=vt.B)(),ds=h=>(ds=vt.C)(h),Fi=h=>(Fi=vt.D)(h),se=h=>(se=vt.E)(h),fa=h=>(fa=vt._emscripten_stack_restore)(h),da=h=>(da=vt._emscripten_stack_alloc)(h),Ba=()=>(Ba=vt.emscripten_stack_get_current)(),Ea=h=>(Ea=vt.__cxa_increment_exception_refcount)(h),Bs=h=>(Bs=vt.G)(h),pa=e.dynCall_jiji=(h,I,E,m,_)=>(pa=e.dynCall_jiji=vt.H)(h,I,E,m,_),TA;nt=function h(){TA||Es(),TA||(nt=h)};function Es(){if(yt>0||(at(),yt>0))return;function h(){TA||(TA=!0,e.calledRun=!0,!D&&(tt(),A(e),e.onRuntimeInitialized&&e.onRuntimeInitialized(),Ct()))}e.setStatus?(e.setStatus("Running..."),setTimeout(function(){setTimeout(function(){e.setStatus("")},1),h()},1)):h()}if(e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.pop()();return Es(),s})})(),Qs=_a;var ms={preserveOrientation:!1};var Gi;async function ki(i,t){let e=i,A=t;arguments.length===1&&!(i instanceof WebAssembly.Module)&&(e=void 0,A=i),Gi=ps(Qs,e,A)}async function Pi(i,t={}){Gi||ki();let e={...ms,...t},n=(await Gi).decode(i,e.preserveOrientation);if(!n)throw new Error("Decoding error");return n}var xs="AGFzbQEAAAABtwEbYAF/AGABfwF/YAN/f38Bf2ACf38AYAV/f39/fwBgBH9/f38AYAJ/fwF/YAd/f39/f39/AGAFf39/f38Bf2ADf39/AGAEf39/fwF/YAAAYAV/fn5+fgBgBn9/f39/fwBgBn9/f39/fwF/YAR/fn5/AGADf35/AX5gBH9/f38BfGACf3wAYAJ/fgBgBH5+fn4Bf2ABfwF8YAR/f35+AGAEf35+fgBgAX8BfmADf39+AGADfn5+AX8CnQEaAWEBYQAJAWEBYgAEAWEBYwAJAWEBZAAAAWEBZQADAWEBZgAHAWEBZwAAAWEBaAACAWEBaQARAWEBagAJAWEBawABAWEBbAAAAWEBbQAFAWEBbgADAWEBbwAJAWEBcAAIAWEBcQAHAWEBcgALAWEBcwABAWEBdAAGAWEBdQAGAWEBdgAJAWEBdwABAWEBeAAKAWEBeQAAAWEBegAAA9MB0QECAQIMCgEMDwAMAwISEwIEDxQAAQMJCAEABQIVAgwDAQsADAAAAAEBAwAWAAkFBgsLDxcYGQYGCQEIAQkBCwwaBQUJAQMAAAsLBgUFBQUFBQAHBAQEBAQEBAQEBAQEBAUFBwUFBQcFAAMAAwAAAAEBAwYBAAABAAEBAQoKDg4ACAgAAwADAAkCCwgBAQENBAUFBA0CAgICARACAQUFBQYGBgYGBAQEBAQEBAQEBAQEBAQEBAQEBwcHBQAFBQUFBQUFAAADAQYBBgAAAAYAAAMFBQQHAXABnAGcAQUHAQGCAoCAAgYNAn8BQcDnBAt/AUEACwckCAFBAgABQgA6AUMAtAEBRAAfAUUAIgFGAQABRwCmAQFIAKMBCYoCAQBBAQubAaIBoQGgAZ8BngGdAZwBQ5sBQpoBmQGYAZcBlgGVAZQBNiiTAZIBkQGQAY8BjgE/jQGMASwsiwGKAYkBiAGHAYYBhQEshAGDAYIBgQGAAX9+fXx7enkseHd2dXRzcnFwb25tbGtqaWhnZmVk6gHpAegB5wHmAeUB5AHjAeIB4QHgAd8B3gHdAdoB2QHYAdcB1gHVAdQBLNMB0gHRAdABzwHOAc0BzAHLAcoByQHIAccBxgHFAcQBwwHCAcEBwAG8AbsBugG5AbgBtwG2AbUB3AHbAV1XrwGxAbMBsgGwAUpWMiwsrgFFpAFFMq0BpwGoAakBMqwBqwGqAVYypQG/Ab4BvQEKwrwJ0QHyAgICfwF+AkAgAkUNACAAIAE6AAAgACACaiIDQQFrIAE6AAAgAkEDSQ0AIAAgAToAAiAAIAE6AAEgA0EDayABOgAAIANBAmsgAToAACACQQdJDQAgACABOgADIANBBGsgAToAACACQQlJDQAgAEEAIABrQQNxIgRqIgMgAUH/AXFBgYKECGwiATYCACADIAIgBGtBfHEiBGoiAkEEayABNgIAIARBCUkNACADIAE2AgggAyABNgIEIAJBCGsgATYCACACQQxrIAE2AgAgBEEZSQ0AIAMgATYCGCADIAE2AhQgAyABNgIQIAMgATYCDCACQRBrIAE2AgAgAkEUayABNgIAIAJBGGsgATYCACACQRxrIAE2AgAgBCADQQRxQRhyIgRrIgJBIEkNACABrUKBgICAEH4hBSADIARqIQEDQCABIAU3AxggASAFNwMQIAEgBTcDCCABIAU3AwAgAUEgaiEBIAJBIGsiAkEfSw0ACwsgAAuLAgIDfwJ+AkAgACkDcCIEQgBSIAQgACkDeCAAKAIEIgEgACgCLCICa6x8IgVXcUUEQCMAQRBrIgIkAEF/IQECQCAAEFQNACAAIAJBD2pBASAAKAIgEQIAQQFHDQAgAi0ADyEBCyACQRBqJAAgASIDQQBODQEgACgCBCEBIAAoAiwhAgsgAEJ/NwNwIAAgATYCaCAAIAUgAiABa6x8NwN4QX8PCyAFQgF8IQUgACgCBCEBIAAoAgghAgJAIAApA3AiBFANACAEIAV9IgQgAiABa6xZDQAgASAEp2ohAgsgACACNgJoIAAgBSAAKAIsIgAgAWusfDcDeCAAIAFPBEAgAUEBayADOgAACyADC4AEAQN/IAJBgARPBEAgACABIAIQFSAADwsgACACaiEDAkAgACABc0EDcUUEQAJAIABBA3FFBEAgACECDAELIAJFBEAgACECDAELIAAhAgNAIAIgAS0AADoAACABQQFqIQEgAkEBaiICQQNxRQ0BIAIgA0kNAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgACADQQRrIgRLBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAvDCgIFfxF+IwBB4ABrIgUkACAEQv///////z+DIQwgAiAEhUKAgICAgICAgIB/gyEKIAJC////////P4MiDUIgiCEOIARCMIinQf//AXEhBwJAAkAgAkIwiKdB//8BcSIJQf//AWtBgoB+TwRAIAdB//8Ba0GBgH5LDQELIAFQIAJC////////////AIMiC0KAgICAgIDA//8AVCALQoCAgICAgMD//wBRG0UEQCACQoCAgICAgCCEIQoMAgsgA1AgBEL///////////8AgyICQoCAgICAgMD//wBUIAJCgICAgICAwP//AFEbRQRAIARCgICAgICAIIQhCiADIQEMAgsgASALQoCAgICAgMD//wCFhFAEQCACIAOEUARAQoCAgICAgOD//wAhCkIAIQEMAwsgCkKAgICAgIDA//8AhCEKQgAhAQwCCyADIAJCgICAgICAwP//AIWEUARAIAEgC4QhGUIAIQEgGVAEQEKAgICAgIDg//8AIQoMAwsgCkKAgICAgIDA//8AhCEKDAILIAEgC4RQBEBCACEBDAILIAIgA4RQBEBCACEBDAILIAtC////////P1gEQCAFQdAAaiABIA0gASANIA1QIgYbeSAGQQZ0rXynIgZBD2sQIUEQIAZrIQYgBSkDWCINQiCIIQ4gBSkDUCEBCyACQv///////z9WDQAgBUFAayADIAwgAyAMIAxQIggbeSAIQQZ0rXynIghBD2sQISAGIAhrQRBqIQYgBSkDSCEMIAUpA0AhAwsgA0IPhiILQoCA/v8PgyICIAFCIIgiBH4iECALQiCIIhMgAUL/////D4MiAX58Ig9CIIYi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/////////wCDIgpCgICAgICAwP//AH1CgICAgICAwICAf1QgClAbRQRAIANCAFIgCUKAgICAgIDA//8AfSILQoCAgICAgMCAgH9WIAtCgICAgICAwICAf1EbDQELIAUgCkKAgICAgIDA//8AVCAKQoCAgICAgMD//wBRG0UEQCACQoCAgICAgCCEIQQgASEDDAILIANQIAlCgICAgICAwP//AFQgCUKAgICAgIDA//8AURtFBEAgBEKAgICAgIAghCEEDAILIAEgCkKAgICAgIDA//8AhYRQBEBCgICAgICA4P//ACACIAEgA4UgAiAEhUKAgICAgICAgIB/hYRQIgUbIQRCACABIAUbIQMMAgsgAyAJQoCAgICAgMD//wCFhFANASABIAqEUARAIAMgCYRCAFINAiABIAODIQMgAiAEgyEEDAILIAMgCYRCAFINACABIQMgAiEEDAELIAMgASABIANUIAkgClYgCSAKURsiCBshCiAEIAIgCBsiDEL///////8/gyEJIAIgBCAIGyILQjCIp0H//wFxIQcgDEIwiKdB//8BcSIFRQRAIAZB4ABqIAogCSAKIAkgCVAiBRt5IAVBBnStfKciBUEPaxAhIAYpA2ghCSAGKQNgIQpBECAFayEFCyABIAMgCBshAyALQv///////z+DIQEgBwR+IAEFIAZB0ABqIAMgASADIAEgAVAiBxt5IAdBBnStfKciB0EPaxAhQRAgB2shByAGKQNQIQMgBikDWAtCA4YgA0I9iIRCgICAgICAgASEIQEgCUIDhiAKQj2IhCENIAIgBIUhBAJ+IANCA4YiAiAFIAdGDQAaIAUgB2siB0H/AEsEQEIAIQFCAQwBCyAGQUBrIAIgAUGAASAHaxAhIAZBMGogAiABIAcQKiAGKQM4IQEgBikDMCAGKQNAIAYpA0iEQgBSrYQLIQkgDUKAgICAgICABIQhCyAKQgOGIQoCQCAEQgBTBEBCACEDQgAhBCAJIAqFIAEgC4WEUA0CIAogCX0hAiALIAF9IAkgClatfSIEQv////////8DVg0BIAZBIGogAiAEIAIgBCAEUCIHG3kgB0EGdK18p0EMayIHECEgBSAHayEFIAYpAyghBCAGKQMgIQIMAQsgCSAKfCICIAlUrSABIAt8fCIEQoCAgICAgIAIg1ANACAJQgGDIARCP4YgAkIBiISEIQIgBUEBaiEFIARCAYghBAsgDEKAgICAgICAgIB/gyEDIAVB//8BTgRAIANCgICAgICAwP//AIQhBEIAIQMMAQtBACEHAkAgBUEASgRAIAUhBwwBCyAGQRBqIAIgBCAFQf8AahAhIAYgAiAEQQEgBWsQKiAGKQMAIAYpAxAgBikDGIRCAFKthCECIAYpAwghBAsgBEI9hiACQgOIhCEBIARCA4hC////////P4MgB61CMIaEIAOEIQQCQAJAIAKnQQdxIgVBBEcEQCAEIAEgASAFQQRLrXwiA1atfCEEDAELIAQgASABIAFCAYN8IgNWrXwhBAwBCyAFRQ0BCwsgACADNwMAIAAgBDcDCCAGQfAAaiQAC34CAn8BfiMAQRBrIgMkACAAAn4gAUUEQEIADAELIAMgASABQR91IgJzIAJrIgKtQgAgAmciAkHRAGoQISADKQMIQoCAgICAgMAAhUGegAEgAmutQjCGfCABQYCAgIB4ca1CIIaEIQQgAykDAAs3AwAgACAENwMIIANBEGokAAt0AQF/IAJFBEAgACgCBCABKAIERg8LIAAgAUYEQEEBDwsgASgCBCICLQAAIQECQCAAKAIEIgMtAAAiAEUNACAAIAFHDQADQCACLQABIQEgAy0AASIARQ0BIAJBAWohAiADQQFqIQMgACABRg0ACwsgACABRgvjAQIEfgJ/IwBBEGsiBiQAIAG9IgVC/////////weDIQIgAAJ+IAVCNIhC/w+DIgNCAFIEQCADQv8PUgRAIAJCBIghBCADQoD4AHwhAyACQjyGDAILIAJCBIghBEL//wEhAyACQjyGDAELIAJQBEBCACEDQgAMAQsgBiACQgAgBadnQSBqIAJCIIinZyACQoCAgIAQVBsiB0ExahAhQYz4ACAHa60hAyAGKQMIQoCAgICAgMAAhSEEIAYpAwALNwMAIAAgBUKAgICAgICAgIB/gyADQjCGhCAEhDcDCCAGQRBqJAALRwECfyAAIAE3A3AgACAAKAIsIAAoAgQiA2usNwN4IAAoAgghAgJAIAFQDQAgAiADa6wgAVcNACADIAGnaiECCyAAIAI2AmgLpwMBB38gACgCBCEFIAJBgZTr3ANPBEAgACgCAEK2gICA8AA3AhQgACAAKAIAKAIAEQAACyACQQdqQXhxIgRBE2oiBkGBlOvcA08EQCAAKAIAQraAgIAQNwIUIAAgACgCACgCABEAAAsgAUECTwRAIAAoAgAiAiABNgIYIAJBDjYCFCAAIAAoAgAoAgARAAALAn8CQCAFIAFBAnRqIgdBNGooAgAiAkUEQAwBCwNAIAQgAiIDKAIIIgJLBEAgAygCACICDQEMAgsLIAMiASgCBAwBCyABQQJ0Qbw4QbQ4IAMbaigCACIBQe2T69wDIARrIgIgASACSRshAgNAIAIgBmoiCBAfIgFFBEAgAkHjAEshCSACQQF2IQIgCQ0BIAAoAgBCtoCAgCA3AhQgACAAKAIAKAIAEQAADAELCyAFIAUoAkwgCGo2AkwgASACIARqIgI2AgggAUIANwIAAkAgA0UEQCAHIAE2AjQMAQsgAyABNgIAC0EACyEAIAEgAiAEazYCCCABIAAgBGo2AgQgACABQQxqIgBBCCAAQQdxIgBrQQAgABtqagtrAQF/IwBBgAJrIgUkAAJAIAIgA0wNACAEQYDABHENACAFIAEgAiADayIDQYACIANBgAJJIgEbEBoaIAFFBEADQCAAIAVBgAIQLyADQYACayIDQf8BSw0ACwsgACAFIAMQLwsgBUGAAmokAAtQAQF+AkAgA0HAAHEEQCACIANBQGqtiCEBQgAhAgwBCyADRQ0AIAJBwAAgA2uthiABIAOtIgSIhCEBIAIgBIghAgsgACABNwMAIAAgAjcDCAvbAQIBfwJ+QQEhBAJAIABCAFIgAUL///////////8AgyIFQoCAgICAgMD//wBWIAVCgICAgICAwP//AFEbDQAgAkIAUiADQv///////////wCDIgZCgICAgICAwP//AFYgBkKAgICAgIDA//8AURsNACAAIAKEIAUgBoSEUARAQQAPCyABIAODQgBZBEBBfyEEIAAgAlQgASADUyABIANRGw0BIAAgAoUgASADhYRCAFIPC0F/IQQgACACViABIANVIAEgA1EbDQAgACAChSABIAOFhEIAUiEECyAECwIAC1IBAn9BiNsAKAIAIgEgAEEHakF4cSICaiEAAkAgAkEAIAAgAU0bRQRAIAA/AEEQdE0NASAAEBINAQtBsNwAQTA2AgBBfw8LQYjbACAANgIAIAELZgIBfwF+IwBBEGsiAiQAIAACfiABRQRAQgAMAQsgAiABrUIAQfAAIAFnIgFBH3NrECEgAikDCEKAgICAgIDAAIVBnoABIAFrrUIwhnwhAyACKQMACzcDACAAIAM3AwggAkEQaiQAC8EBAQN/IAAtAABBIHFFBEACQCACIAAoAhAiAwR/IAMFIAAQQQ0BIAAoAhALIAAoAhQiBGtLBEAgACABIAIgACgCJBECABoMAQsCQAJAIAAoAlBBAEgNACACRQ0AIAIhAwNAIAEgA2oiBUEBay0AAEEKRwRAIANBAWsiAw0BDAILCyAAIAEgAyAAKAIkEQIAIANJDQIgAiADayECIAAoAhQhBAwBCyABIQULIAQgBSACEBwaIAAgACgCFCACajYCFAsLC/ABAQF/IAIgBEgEQCAAIAEgAiAEEB5FBEBBfw8LIAAoAgwhAiAAKAIIIQELQX8gBHRBf3MgASACIARrIgJ2cSIFIAMgBEECdGooAgBKBEADQCACQQBMBEAgACABIAJBARAeRQRAQX8PCyAAKAIMIQIgACgCCCEBCyABIAJBAWsiAnZBAXEgBUEBdHIiBSADIARBAWoiBEECdGooAgBKDQALCyAAIAI2AgwgACABNgIIIARBEU4EQCAAKAIQIgAoAgAiAUH2ADYCFCAAQX8gASgCBBEDAEEADwsgAygCkAEgAyAEQQJ0aigCSCAFamotABELRwEBfwJ/QQEgACAAQQFNGyEAA0ACQCAAEB8iAQR/IAEFQajnACgCACIBDQFBAAsMAgsgARELAAwACwALIgBFBEAQSgALIAALBgAgABAiC4YhARV/IwBBoAprIgYkACACQQRPBEAgACgCACIHIAI2AhggB0EyNgIUIAAgACgCACgCABEAAAsgAEG0AUHEASABG2ogAkECdGooAgAiBUUEQCAAKAIAIgcgAjYCGCAHQTI2AhQgACAAKAIAKAIAEQAACyADKAIAIgRFBEAgAyAAQQFBlAkgACgCBCgCABECACIENgIACyAEIAU2ApABAkAgBS0AASICRQRAQQAhAgwBCyAGQZAIakEBIAIQGhoLIAIgBS0AAiIHaiIDQYECTwRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakECIAcQGhoLIAMgBS0AAyIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakEDIAcQGhoLIAIgBS0ABCIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEEIAcQGhoLIAMgBS0ABSIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakEFIAcQGhoLIAIgBS0ABiIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEGIAcQGhoLIAMgBS0AByIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakEHIAcQGhoLIAIgBS0ACCIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEIIAcQGhoLIAMgBS0ACSIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakEJIAcQGhoLIAIgBS0ACiIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEKIAcQGhoLIAMgBS0ACyIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakELIAcQGhoLIAIgBS0ADCIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEMIAcQGhoLIAMgBS0ADSIHaiICQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAMhAgwBCyAGQZAIaiADakENIAcQGhoLIAIgBS0ADiIHaiIDQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCAHRQRAIAIhAwwBCyAGQZAIaiACakEOIAcQGhoLIAMgBS0ADyICaiIHQYECTgRAIAAoAgAiCUEINgIUIAAgCSgCABEAAAsCQCACRQRAIAMhBwwBCyAGQZAIaiADakEPIAIQGhoLIAcgBS0AECICaiIJQYECTgRAIAAoAgAiA0EINgIUIAAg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NgIYIAZB9AA2AhQgACgCACAFNgIcIABBfyAAKAIAKAIEEQMAIAAoArgDQQA2AhgLIAAgBTYCoAMgASACNgIEIAEgBDYCAEEBC/UBAQN/IwBBEGsiACQAAkAgAEEMaiAAQQhqEBQNAEHc4AAgACgCDEECdEEEahAfIgE2AgAgAUUNACAAKAIIEB8iAQRAQdzgACgCACICIAAoAgxBAnRqQQA2AgAgAiABEBNFDQELQdzgAEEANgIACyAAQRBqJABBtOAAQQE2AgBBuOAAQQA2AgBB+B9BA0GANEGMNEECQQNBABAFQbjgAEHQ4AAoAgA2AgBB0OAAQbTgADYCAEHU4ABB/gA2AgBB2OAAQQA2AgAQV0HY4ABB0OAAKAIANgIAQdDgAEHU4AA2AgBB+OUAQSo2AgBBwOYAQYTnADYCAAvzAQEGfyAAKALIAyIBIABBAUGACCAAKAIEKAIAEQIANgIIIAEgAEEBQYAIIAAoAgQoAgARAgA2AgwgASAAQQFBgAggACgCBCgCABECADYCECABIABBAUGACCAAKAIEKAIAEQIAIgM2AhQgASgCECEEIAEoAgwhBSABKAIIIQZBACEBQYB/IQADQCAGIAFBAnQiAmogAEHpzQVsQYCAAmpBEHU2AgAgAiAFaiAAQaKLB2xBgIACakEQdTYCACACIARqIABBrpJ9bDYCACACIANqIABB5s9+bEGAgAJqNgIAIABBAWohACABQQFqIgFBgAJHDQALC8YGAgV/BH4jAEGAAWsiBSQAAkACQAJAIAMgBEIAQgAQK0UNAAJ/IARC////////P4MhCwJ/IARCMIinQf//AXEiBkH//wFHBEBBBCAGDQEaQQJBAyADIAuEUBsMAgsgAyALhFALCyEJIAJCMIinIghB//8BcSIHQf//AUYNACAJDQELIAVBEGogASACIAMgBBAdIAUgBSkDECICIAUpAxgiASACIAEQWCAFKQMIIQIgBSkDACEEDAELIAEgAkL///////////8AgyILIAMgBEL///////////8AgyIKECtBAEwEQCABIAsgAyAKECsEQCABIQQMAgsgBUHwAGogASACQgBCABAdIAUpA3ghAiAFKQNwIQQMAQsgBEIwiKdB//8BcSEGIAcEfiABBSAFQeAAaiABIAtCAEKAgICAgIDAu8AAEB0gBSkDaCILQjCIp0H4AGshByAFKQNgCyEEIAZFBEAgBUHQAGogAyAKQgBCgICAgICAwLvAABAdIAUpA1giCkIwiKdB+ABrIQYgBSkDUCEDCyAKQv///////z+DQoCAgICAgMAAhCEMIAtC////////P4NCgICAgICAwACEIQsgBiAHSARAA0ACfiALIAx9IAMgBFatfSIKQgBZBEAgCiAEIAN9IgSEUARAIAVBIGogASACQgBCABAdIAUpAyghAiAFKQMgIQQMBQsgCkIBhiAEQj+IhAwBCyALQgGGIARCP4iECyELIARCAYYhBCAHQQFrIgcgBkoNAAsgBiEHCwJAIAsgDH0gAyAEVq19IgpCAFMEQCALIQoMAQsgCiAEIAN9IgSEQgBSDQAgBUEwaiABIAJCAEIAEB0gBSkDOCECIAUpAzAhBAwBCyAKQv///////z9YBEADQCAEQj+IIQ0gB0EBayEHIARCAYYhBCANIApCAYaEIgpCgICAgICAwABUDQALCyAIQYCAAnEhBiAHQQBMBEAgBUFAayAEIApC////////P4MgB0H4AGogBnKtQjCGhEIAQoCAgICAgMDDPxAdIAUpA0ghAiAFKQNAIQQMAQsgCkL///////8/gyAGIAdyrUIwhoQhAgsgACAENwMAIAAgAjcDCCAFQYABaiQAC7YGAQN/IAAoAswDIABBAUH8DyAAKAIEKAIAEQIAIgBB/AdqIgE2AiggAEL/////DzcC+AcgAEKBgICAIDcCgAggAEKDgICAwAA3AogIIABC/f///283AvAHIABChYCAgOAANwKQCCAAQvv///9PNwLoByAAQoeAgICAATcCmAggAEL5////r383AuAHIABCiYCAgKABNwKgCCAAQvf///+PfzcC2AcgAEKLgICAwAE3AqgIIABC9f///+9+NwLQByAAQo2AgIDgATcCsAggAELz////z343AsgHIABCj4CAgIACNwK4CCAAQvH///+vfjcCwAcgAEFwNgK8ByAAQRA2AsAIIABCkYCAgJACNwLECCAAQu////+PfjcCtAcgAEESNgLMCCAAQu7/////fTcCrAcgAEKSgICAsAI3AtAIIABC7f///+99NwKkByAAQuz////ffTcCnAcgAEKTgICAwAI3AtgIIABClICAgNACNwLgCCAAQuv////PfTcClAcgAEKVgICA4AI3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CwsgACAAKAK8AygCABEAACAAIAAoAqwDKAIAEQAAIAAoArQDIAAoAqwDKAIENgIAC30BA38CQAJAIAAiAUEDcUUNACABLQAARQRAQQAPCwNAIAFBAWoiAUEDcUUNASABLQAADQALDAELA0AgASICQQRqIQFBgIKECCACKAIAIgNrIANyQYCBgoR4cUGAgYKEeEYNAAsDQCACIgFBAWohAiABLQAADQALCyABIABrC1kBAX8gACAAKAJIIgFBAWsgAXI2AkggACgCACIBQQhxBEAgACABQSByNgIAQX8PCyAAQgA3AgQgACAAKAIsIgE2AhwgACABNgIUIAAgASAAKAIwajYCEEEAC9ICAQZ/IAAoAgQhAwJAIAFBAk8EQCAAKAIAIgIgATYCGCACQQ42AhQgACAAKAIAKAIAEQAADAELIAFBAUcNACADKAJEIgIEQANAIAIoAigEQCACQQA2AiggACACQTBqIAIoAjgRAwALIAIoAiwiAg0ACwsgA0EANgJEIAMoAkgiAgRAA0AgAigCKARAIAJBADYCKCAAIAJBMGogAigCOBEDAAsgAigCLCICDQALCyADQQA2AkgLIAMgAUECdGoiASIAQTxqKAIAIQIgAEEANgI8IAIEQANAIAIoAgAhBiACKAIIIQQgAigCBCEFIAIQIiADIAMoAkwgBCAFamtBDGs2AkwgBiICDQALCyABKAI0IQIgAUEANgI0IAIEQANAIAIoAgAhByACKAIIIQEgAigCBCEEIAIQIiADIAMoAkwgASAEamtBDGs2AkwgByICDQALCws4AQF/IAAgACgCACgCCBEAACAAKAIEIgEEQCAAIAEoAigRAAALIABBADYCFCAAQQA2AgRBARAZAAscACAAIAFBCCACpyACQiCIpyADpyADQiCIpxAQCwgAIAAQXRAiC3YBAX8gACgCJCIDRQRAIAAgAjYCGCAAIAE2AhAgAEEBNgIkIAAgACgCODYCFA8LAkACQCAAKAIUIAAoAjhHDQAgACgCECABRw0AIAAoAhhBAkcNASAAIAI2AhgPCyAAQQE6ADYgAEECNgIYIAAgA0EBajYCJAsLmgEAIABBAToANQJAIAAoAgQgAkcNACAAQQE6ADQCQCAAKAIQIgJFBEAgAEEBNgIkIAAgAzYCGCAAIAE2AhAgA0EBRw0CIAAoAjBBAUYNAQwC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oNgAQbsSQoCAgICAgICAgH9C////////////ABBEQazYAEG6EkIAQn8QREG42ABBtBJBBBAJQcTYAEG0HkEIEAlBkMUAQaYcEARB2MUAQe4xEARBoMYAQQRBjBwQAkHsxgBBAkGyHBACQbjHAEEEQcEcEAJB1McAEAtB/McAQQBBqTEQAEGkyABBAEGPMhAAQczIAEEBQccxEABB9MgAQQJB9i0QAEGcyQBBA0GVLhAAQcTJAEEEQb0uEABB7MkAQQVB2i4QAEGUygBBBEG0MhAAQbzKAEEFQdIyEABBpMgAQQBBwC8QAEHMyABBAUGfLxAAQfTIAEECQYIwEABBnMkAQQNB4C8QAEHEyQBBBEGIMRAAQezJAEEFQeYwEABB5MoAQQhBxTAQAEGMywBBCUGjMBAAQbTLAEEGQYAvEABB3MsAQQdB+TIQAAupDwIFfw9+IwBB0AJrIgUkACAEQv///////z+DIQogAkL///////8/gyELIAIgBIVCgICAgICAgICAf4MhDCAEQjCIp0H//wFxIQgCQAJAIAJCMIinQf//AXEiCUH//wFrQYKAfk8EQCAIQf//AWtBgYB+Sw0BCyABUCACQv///////////wCDIg1CgICAgICAwP//AFQgDUKAgICAgIDA//8AURtFBEAgAkKAgICAgIAghCEMDAILIANQIARC////////////AIMiAkKAgICAgIDA//8AVCACQoCAgICAgMD//wBRG0UEQCAEQoCAgICAgCCEIQwgAyEBDAILIAEgDUKAgICAgIDA//8AhYRQBEAgAyACQoCAgICAgMD//wCFhFAEQEIAIQFCgICAgICA4P//ACEMDAMLIAxCgICAgICAwP//AIQhDEIAIQEMAgsgAyACQoCAgICAgMD//wCFhFAEQEIAIQEMAgsgASANhFAEQEKAgICAgIDg//8AIAwgAiADhFAbIQxCACEBDAILIAIgA4RQBEAgDEKAgICAgIDA//8AhCEMQgAhAQwCCyANQv///////z9YBEAgBUHAAmogASALIAEgCyALUCIGG3kgBkEGdK18pyIGQQ9rECFBECAGayEGIAUpA8gCIQsgBSkDwAIhAQsgAkL///////8/Vg0AIAVBsAJqIAMgCiADIAogClAiBxt5IAdBBnStfKciB0EPaxAhIAYgB2pBEGshBiAFKQO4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aigCACEWIAAoAogBIgUoAgghHSAFKAIEIQkgBSgCACERQf////8HIRgDQAJ/IBwgBiARai0AACIHSwRAIBYgByAQa2wiBSAFbCEVIBYgByAca2wiBSAFbAwBCyAHIBBLBEAgFiAHIBxrbCIFIAVsIRUgFiAHIBBrbCIFIAVsDAELAn8gByAXTQRAIBYgByAQa2wiBSAFbAwBCyAWIAcgHGtsIgUgBWwLIRVBAAshCgJ/IBsgBiAJai0AACIHSwRAIBQgByAba2wiBSAFbCAKaiEKIBQgByALa2wiBSAFbAwBCyAHIAtLBEAgFCAHIAtrbCIFIAVsIApqIQogFCAHIBtrbCIFIAVsDAELIAcgDk0EQCAUIAcgC2tsIgUgBWwMAQsgFCAHIBtrbCIFIAVsCyAVaiEHAn8gGiAGIB1qLQAAIg1LBEAgDyANIBprbCIFIAVsIApqIQogDyANIBNrbCIFIAVsDAELIA0gE0sEQCAPIA0gE2tsIgUgBWwgCmohCiAPIA0gGmtsIgUgBWwMAQsgDCANTwRAIA8gDSATa2wiBSAFbAwBCyAPIA0gGmtsIgUgBWwLIR8gBEGAA2ogBkECdGogCjYCACAfIAdqIgUgGCAFIBhIGyEYIAZBAWoiBiAZRw0AC0EAIQZBACEPIBlBAUcEQCAZQQFxISAgGUH+////B3EhBwNAIBggBEGAA2ogBkECdGooAgBOBEAgBEGAAWogD2ogBjoAACAPQQFqIQ8LIBggBEGAA2ogBkEBciIFQQJ0aigCAE4EQCAEQYABaiAPaiAFOgAAIA9BAWohDwsgBkECaiIGIAdHDQALICBFDQELIARBgANqIAZBAnRqKAIAIBhKDQAgBEGAAWogD2ogBjoAACAPQQFqIQ8LIARC//////f/////ADcD+AYgBEL/////9/////8ANwPwBiAEQv/////3/////wA3A+gGIARC//////f/////ADcD4AYgBEL/////9/////8ANwPYBiAEQv/////3/////wA3A9AGIARC//////f/////ADcDyAYgBEL/////9/////8ANwPABiAEQv/////3/////wA3A7gGIARC//////f/////ADcDsAYgBEL/////9/////8ANwOoBiAEQv/////3/////wA3A6AGIARC//////f/////ADcDmAYgBEL/////9/////8ANwOQBiAEQv/////3/////wA3A4gGIARC//////f/////ADcDgAYgBEL/////9/////8ANwP4BSAEQv/////3/////wA3A/AFIARC//////f/////ADcD6AUgBEL/////9/////8ANwPgBSAEQv/////3/////wA3A9gFIARC//////f/////ADcD0AUgBEL/////9/////8ANwPIBSAEQv/////3/////wA3A8AFIARC//////f/////ADcDuAUgBEL/////9/////8ANwOwBSAEQv/////3/////wA3A6gFIARC//////f/////ADcDoAUgBEL/////9/////8ANwOYBSAEQv/////3/////wA3A5AFIARC//////f/////ADcDiAUgBEL/////9/////8ANwOABSAEQv/////3/////wA3A/gEIARC//////f/////ADcD8AQgBEL/////9/////8ANwPoBCAEQv/////3/////wA3A+AEIARC//////f/////ADcD2AQgBEL/////9/////8ANwPQBCAEQv/////3/////wA3A8gEIARC//////f/////ADcDwAQgBEL/////9/////8ANwO4BCAEQv/////3/////wA3A7AEIARC//////f/////ADcDqAQgBEL/////9/////8ANwOgBCAEQv/////3/////wA3A5gEIARC//////f/////ADcDkAQgBEL/////9/////8ANwOIBCAEQv/////3/////wA3A4AEIARC//////f/////ADcD+AMgBEL/////9/////8ANwPwAyAEQv/////3/////wA3A+gDIARC//////f/////ADcD4AMgBEL/////9/////8ANwPYAyAEQv/////3/////wA3A9ADIARC//////f/////ADcDyAMgBEL/////9/////8ANwPAAyAEQv/////3/////wA3A7gDIARC//////f/////ADcDsAMgBEL/////9/////8ANwOoAyAEQv/////3/////wA3A6ADIARC//////f/////ADcDmAMgBEL/////9/////8ANwOQAyAEQv/////3/////wA3A4gDIARC//////f/////ADcDgAMgD0EASgRAIARBgARqIRcgACgCLCIVQQJ0QbA7aigCAEECdEHQOmoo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BCAHIAsgD2pBEHVqIgtqLQAAOgABIAEgBCAHIAlqIglqLQAAOgACIAEgCiACLQABIgRqLQAAOgADIAEgBCALai0AADoABCABIAQgCWotAAA6AAUgAUEGaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNBiANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAAgASAAIAcgBiAIakEQdWpqLQAAOgABIAEgACADIAdqai0AADoAAg8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0ECTwR/IANBAXYhAwNAIA0gBi0AAEECdCIEaigCACEJIAwgBS0AAEECdCIKaigCACELIAQgCGooAgAhDyABIAcgCiAOaigCAGoiCiACLQAAIgRqLQAAOgAAIAEgBCAHIAsgD2pBEHVqIgtqLQAAOgABIAQgByAJaiIJai0AACEEIAFB/wE6AAMgASAEOgACIAEgCiACLQABIgRqLQAAOgAEIAEgBCALai0AADoABSAEIAlqLQAAIQQgAUH/AToAByABIAQ6AAYgAUEIaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNBSANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAAgASAAIAcgBiAIakEQdWpqLQAAOgABIAAgAyAHamotAAAhACABQf8BOgADIAEgADoAAg8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0ECTwR/IANBAXYhAwNAIA0gBi0AAEECdCIEaigCACEJIAwgBS0AAEECdCIKaigCACELIAQgCGooAgAhDyABIAcgCiAOaigCAGoiCiACLQAAIgRqLQAAOgACIAEgBCAHIAsgD2pBEHVqIgtqLQAAOgABIAEgBCAHIAlqIglqLQAAOgAAIAEgCiACLQABIgRqLQAAOgAFIAEgBCALai0AADoABCABIAQgCWotAAA6AAMgAUEGaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNBCANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAIgASAAIAcgBiAIakEQdWpqLQAAOgABIAEgACADIAdqai0AADoAAA8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0ECTwR/IANBAXYhAwNAIA0gBi0AAEECdCIEaigCACEJIAwgBS0AAEECdCIKaigCACELIAQgCGooAgAhDyABIAcgCiAOaigCAGoiCiACLQAAIgRqLQAAOgACIAEgBCAHIAsgD2pBEHVqIgtqLQAAOgABIAQgByAJaiIJai0AACEEIAFB/wE6AAMgASAEOgAAIAEgCiACLQABIgRqLQAAOgAGIAEgBCALai0AADoABSAEIAlqLQAAIQQgAUH/AToAByABIAQ6AAQgAUEIaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNAyANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAIgASAAIAcgBiAIakEQdWpqLQAAOgABIAAgAyAHamotAAAhACABQf8BOgADIAEgADoAAA8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0ECTwR/IANBAXYhAwNAIA0gBi0AAEECdCIEaigCACEJIAwgBS0AAEECdCIKaigCACELIAQgCGooAgAhDyABIAcgCiAOaigCAGoiCiACLQAAIgRqLQAAOgADIAEgBCAHIAsgD2pBEHVqIgtqLQAAOgACIAQgByAJaiIJai0AACEEIAFB/wE6AAAgASAEOgABIAEgCiACLQABIgRqLQAAOgAHIAEgBCALai0AADoABiAEIAlqLQAAIQQgAUH/AToABCABIAQ6AAUgAUEIaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNAiANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAMgASAAIAcgBiAIakEQdWpqLQAAOgACIAAgAyAHamotAAAhACABQf8BOgAAIAEgADoAAQ8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0ECTwR/IANBAXYhAwNAIA0gBi0AAEECdCIEaigCACEJIAwgBS0AAEECdCIKaigCACELIAQgCGooAgAhDyABIAcgCiAOaigCAGoiCiACLQAAIgRqLQAAOgABIAEgBCAHIAsgD2pBEHVqIgtqLQAAOgACIAQgByAJaiIJai0AACEEIAFB/wE6AAAgASAEOgADIAEgCiACLQABIgRqLQAAOgAFIAEgBCALai0AADoABiAEIAlqLQAAIQQgAUH/AToABCABIAQ6AAcgAUEIaiEBIAJBAmohAiAFQQFqIQUgBkEBaiEGIANBAWsiAw0ACyAAKAJwBSADC0EBcUUNASANIAYtAABBAnQiAGooAgAhAyAMIAUtAABBAnQiBWooAgAhBiAAIAhqKAIAIQggASACLQAAIgAgByAFIA5qKAIAamotAAA6AAEgASAAIAcgBiAIakEQdWpqLQAAOgACIAAgAyAHamotAAAhACABQf8BOgAAIAEgADoAAw8LIAJBAnQiAiABKAIIaigCACEFIAEoAgQgAmooAgAhBiABKAIAIAJqKAIAIQIgAygCACEBIAAoAsQCIQcgACgCxAMiAygCHCEIIAMoAhghDCADKAIUIQ0gAygCECEOIAAoAnAiA0EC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CyAOIActAABBAnQiDGooAgAhESAGIA1qKAIAIRIgAyAKIAwgEGooAgBqIgYgAi0AACIEai0AADoAAiADIAQgCiARIBJqQRB1aiIMai0AADoAASADIAQgCiALaiILai0AADoAACADIAYgAi0AASIEai0AADoABSADIAQgDGotAAA6AAQgAyAEIAtqLQAAOgADIAEgBiAJLQAAIgRqLQAAOgACIAEgBCAMai0AADoAASABIAQgC2otAAA6AAAgASAGIAktAAEiBGotAAA6AAUgASAEIAxqLQAAOgAEIAEgBCALai0AADoAAyABQQZqIQEgCUECaiEJIANBBmohAyACQQJqIQIgB0EBaiEHIAhBAWohCCAFQQFrIgUNAAsgACgCcAUgBQtBAXFFDQQgDyAILQAAQQJ0IgBqKAIAIQggDiAHLQAAQQJ0IgdqKAIAIQUgACANaigCACEGIAMgCiAHIBBqKAIAaiIHIAItAAAiAGotAAA6AAIgAyAAIAogBSAGakEQdWoiAmotAAA6AAEgAyAAIAggCmoiA2otAAA6AAAgASAHIAktAAAiAGotAAA6AAIgASAAIAJqLQAAOgABIAEgACADai0AADoAAA8LIAJBAnQiCSABKAIIaigCACEHIAEoAgQgCWooAgAhCCABKAIAIAJBA3RqIgEoAgAhAiABKAIEIQkgAygCBCEBIAMoAgAhAyAAKALEAiEKIAAoAsQDIgUoAhwhDSAFKAIYIQ4gBSgCFCEPIAUoAhAhECAAKAJwIgVBAk8EfyAFQQF2IQUDQCAPIAgtAABBAnQiBmooAgAhCyAOIActAABBAnQiDGooAgAhESAGIA1qKAIAIRIgAyAKIAwgEGooAgBqIgYgAi0AACIEai0AADoAAiADIAQgCiARIBJqQRB1aiIMai0AADoAASAEIAogC2oiC2otAAAhBCADQf8BOgADIAMgBDoAACADIAYgAi0AASIEai0AADoABiADIAQgDGotAAA6AAUgBCALai0AACEEIANB/wE6AAcgAyAEOgAEIAEgBiAJLQAAIgRqLQAAOgACIAEgBCAMai0AADoAASAEIAtqLQAAIQQgAUH/AToAAyABIAQ6AAAgASAGIAktAAEiBGotAAA6AAYgASAEIAxqLQAAOgAFIAQgC2otAAAhBiABQf8BOgAHIAEgBjoABCABQQhqIQEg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D0EwRg0AIAogCigCgEZBAXI2AoBGQdyPASEXCwJ/IAcoAgQiBCAHKAJoRwRAIAcgBEEBajYCBCAELQAADAELIAcQGwsiD0EwayEIIA9BLkYiBA0AIAhBCkkNAAsLICsgKiAVGyErAkAgCUUNACAPQV9xQcUARw0AIAcQTSIsQoCAgICAgICAgH9SDQMMBQsgCUUhBCAPQQBIDQELIAcpA3BCAFMNACAHIAcoAgRBAWs2AgQLIARFDQFBsNwAQRw2AgAMAgsgKyAsfCErCyAKKAKQBiIERQRAIApEAAAAAAAAAAAgEbemECYgCikDCCEqIAopAwAMAgsCQCAqQglVDQAgKiArUg0AIBpBHkxBACAEIBp2Gw0AIApBMGogERAkIApBIGogBBAuIApBEGogCikDMCAKKQM4IAopAyAgCikDKBAdIAopAxghKiAKKQMQDAILIAtBAXatICtTBEBBsNwAQcQANgIAIApB4ABqIBEQJCAKQdAAaiAKKQNgIAopA2hCf0L///////+///8AEB0gCkFAayAKKQNQIAopA1hCf0L///////+///8AEB0gCikDSCEqIAopA0AMAgsgHkHiAWusICtVBEBBsNwAQcQANgIAIApBkAFqIBEQJCAKQYABaiAKKQOQASAKKQOYAUIAQoCAgICAgMAAEB0gCkHwAGogCikDgAEgCikDiAFCAEKAgICAgIDAABAdIAopA3ghKiAKKQNwDAILIBIEQCASQQhMBEAgCkGQBmogDUECdGoiBCgCACELA0AgC0EKbCELIBJBAWoiEkEJRw0ACyAEIAs2AgALIA1BAWohDQsgK6chEgJAIBdBCU4NACASIBdIDQAgEkERSg0AIBJBCUYEQCAKQcABaiARECQgCkGwAWogCigCkAYQLiAKQaABaiAKKQPAASAKKQPIASAKKQOwASAKKQO4ARAdIAopA6gBISogCikDoAEMAwsgEkEITARAIApBkAJqIBEQJCAKQYACaiAKKAKQBhAuIApB8AFqIAopA5ACIAopA5gCIAopA4ACIAopA4gCEB0gCkHgAWpBACASa0ECdEHw1ABqKAIAECQgCkHQAWogCikD8AEgCikD+AEgCikD4AEgCikD6AEQWCAKKQPYASEqIAopA9ABDAMLIBogEkF9bGpBG2oiBEEeTEEAIAooApAGIgggBHYbDQAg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KAKIAiIFQQBKBEBBACEWIAIhBgNAIAYiDCAHIBZBAnQiAWooAgAiDW0hBgJAIA1BAEwNACAGQQBMDQAgASAPaiEOIA1BAWsiCkEBdiESIAZB/P///wdxIRQgBkEDcSERQQAhCSAGQQRJIRcDQCACIAYgCWwiAUoEQCAJQf8BbCASaiAKbSEQA0BBACEEQQAhBSAXRQRAA0AgDigCACABaiAFaiAQOgAAIA4oAgAgAWogBWogEDoAASAOKAIAIAFqIAVqIBA6AAIgDigCACABaiAFaiAQOgADIAVBBGoiBSAURw0ACwsgEQRAA0AgDigCACABaiAFaiAQOgAAIAVBAWohBSAEQQFqIgQgEUcNAAsLIAEgDGoiASACSA0ACwsgCUEBaiIJIA1HDQALIAMoAogCIQULIBZBAWoiFiAFSA0ACwsgCyACNgIUIAsgDzYCECADQZABahA+AkAgAygC6AFBAkcNACADKAKIAkEATA0AIAMoAoACQQF0QQRqIQEgAygC3ARBxABqIQJBACEFA0AgAiAFQQJ0aiADQZABakEBIAEgAygClAEoAgQRAgA2AgAgBUEBaiIFIAMoAogCSA0ACwsgCCADKALcBDYCcAsgAygC/AEgAygC+AFyRQ0AIAMgA0GQAWoiAkEBQSwgAygClAEoAgARAgAiATYC3ARBACEFIAFBADYCKCABQQA2AiAgAUEoNgIMIAFBKTYCACADKAKIAkEDRwRAIAMoApABIgZBLzYCFCACIAYoAgARAAALIAEgA0GQAWpBAUGAASADKAKUASgCABECADYCGANAIANBkAFqQQFBgCAgAygClAEoAgQRAgAhAiAFQQJ0IgYgASgCGGogAjYCACADQZABakEBQYAgIAMoApQBKAIEEQIAIQIgASgCGCAGaiACNgIEIAVBAmoiBUEgRw0ACyABQQE2AhwCQCADKAL8AQRAQQghAkE4IQQCQCADKALwASIGQQhOBEAgBkGBAkkNAUE5IQRBgAIhAgsgAygCkAEiBSACNgIYIAUgBDYCFCADQZABaiAFKAIAEQAACyADQZABakEBIAZBAyADKAKUASgCCBEKACECIAEgBjYCFCABIAI2AhAMAQsgAUEANgIQCyADKALoAQRAIANBAjYC6AEgASADQZABaiIBQQEgAygCgAJBBmxBDGogAygClAEoAgQRAgA2AiAgARA9CyAIIAMoAtwENgJ0CwJAIAMoAtQBDQAgAygClAEoAgAhAQJAIAgoAmwEQCADIANBkAFqQQFBMCABEQIAIgI2AtQEQQAhASACQQA2AgggAkEqNgIAIAIgAygCiAIgAygCgAJsIgY2AigCQCADKALIA0ECRgRAIAJBKzYCDCACQSw2AgQgAygCvAFBEEYEQCACQS1BLiADKALoARs2AgwLIANBkAFqQQEgBiADKAKUASgCBBECACEBDAELIAJBLzYCDCACQTA2AgQgAygCvAFBEEcNACACQTFBMiADKALoARs2AgwLIAIgATYCICADKALUBCIBIANBkAFqQQFBgAggAygClAEoAgARAgA2AhAgASADQZABakEBQYAIIAMoApQBKAIAEQIANgIUIAEgA0GQAWpBAUGACCADKAKUASgCABECADYCGCABIANBkAFqQQFBgAggAygClAEoAgARAgAiAjYCHCABKAIYIQQgASgCFCEMIAEoAhAhCUEAIQZBgH8hBQNAIAkgBkECdCIBaiAFQenNBWxBgIACakEQdTYCACABIAxqIAVBoosHbEGAgAJqQRB1NgIAIAEgBGogBUGukn1sNgIAIAEgAmogBUHmz35sQYCAAmo2AgAgBUEBaiEFIAZBAWoiBkGAAkcNAAsMAQsgAyADQZABakEBQRwgARECACIBNgLYBCABQTM2AgACQAJAAkACQAJAAkAgAygCuAFBAWsOBQABAQICAwsgAygCtAFBAUcNAwwECyADKAK0AUEDRw0CDAMLIAMoArQBQQRHDQEMAgsgAygCtAFBAEoNAQsgAygCkAEiAkEKNgIUIANBkAFqIAIoAgARAAALAkACQAJAAkACQCADKAK8ASICQQZrQQpJDQACQCACQQFrDhAAAQQDBAQEBAQEBAQEBAQCBAsgA0EBNgKIAgJAAkACQCADKAK4AUEBaw4DAAEAAgsgAUE0NgIEIAMoArQBIgJBAkgNBiACQQFrIgZBB3EhBEEBIQEgAygC6AIhDCACQQJrQQdPBEAgBkF4cSEFQQAhAgNAIAwgAUHUAGxqIgZBADYCMCAGQQA2AoQBIAZBADYC2AEgBkEANgKsAiAGQQA2AoADIAZBADYC1AMgBkEANgKoBCAGQQA2AvwEIAFBCGohASACQQhqIgIgBUcNAAsLIARFDQZBACEFA0AgDCABQdQAbGpBADYCMCABQQFqIQEgBUEBaiIFIARHDQALDAYLIAFBNTYCBCADQZABaiIBKALIAyABQQFBgBggASgCBCgCABECACICNgIYQQAhAQNAIAIgAUECdCIEaiIGIAFBi5kBbDYCACAGQYAIaiABQcasAmw2AgAgBkGAEGogAUGvOmxBgIACajYCACACIAFBAXIiBkECdGogBkGLmQFsNgIAIAIgBEGECHJqIAZBxqwCbDYCACACIARBhBByaiAGQa86bEGAgAJqNgIAIAFBAmoiAUGAAkcNAAsMBQsgAygCkAEiAUEbNgIUIANBkAFqIAEoAgARAAAMBAsgAyACQQJ0QdA8aigCADYCiAICQAJAAkACQCADKAK4AUEBaw4DAQIAAwsgAUE2NgIEIAMoAtgEIgEgA0GQAWpBAUGACCADKAKUASgCABECADYCCCABIANBkAFqQQFBgAggAygClAEoAgARAgA2AgwgASADQZABakEBQYAIIAMoApQBKAIAEQIANgIQIAEgA0GQAWpBAUGACCADKAKUASgCABECACICNgIUIAEoAhAhBCABKAIMIQwgASgCCCEJQQAhBkGAfyEFA0AgCSAGQQJ0IgFqIAVB6c0FbEGAgAJqQRB1NgIAIAEgDGogBUGiiwdsQYCAAmpBEHU2AgAgASAEaiAFQa6SfWw2AgAgASACaiAFQebPfmxBgIACajYCACAFQQFqIQUgBkEBaiIGQYACRw0ACwwGCyABQTc2AgQMBQsCQEHEISACdkEBcUUNAEHE5wAgAnZBAXFFDQBBxAIgAnZBAXFFDQAgAUE4NgIEDAULIAFBOTYCBAwECyADKAKQASIBQRs2AhQgA0GQAWogASgCABEAAAwDCyADQQM2AogCIAMoArgBIQIgAygC6AFFBEACQAJAAkACQCACQQFrDgMBAgADCyABQTo2AgQgA0GQAWoQOwwGCyABQTs2AgQMBQsgAUE8NgIEDAQLIAMoApABIgFBGzYCFCADQZABaiABKAIAEQAADAMLAkACQAJAAkAgAkEBaw4DAQIAAwsgAUE9NgIEIANBkAFqEDsMBQsgAUE+NgIEDAQLIAFBPzYCBAwDCyADKAKQASIBQRs2AhQgA0GQAWogASgCABEAAAwCCyADQQQ2AogCAkACQAJAIAMoArgBQQRrDgIBAAILIAFBwAA2AgQgAygC2AQiASADQZABakEBQYAIIAMoApQBKAIAEQIANgIIIAEgA0GQAWpBAUGACCADKAKUASgCABECADYCDCABIANBkAFqQQFBgAggAygClAEoAgARAgA2AhAgASADQZABakEBQYAIIAMoApQBKAIAEQIAIgI2AhQgASgCECEEIAEoAgwhDCABKAIIIQlBACEGQYB/IQUDQCAJIAZBAnQiAWogBUHpzQVsQYCAAmpBEHU2AgAgASAMaiAFQaKLB2xBgIACakEQdTYCACABIARqIAVBrpJ9bDYCACABIAJqIAVB5s9+bEGAgAJqNgIAIAVBAWohBSAGQQFqIgZBgAJHDQALDAMLIAFBODYCBAwCCyADKAKQASIBQRs2AhQgA0GQAWogASgCABEAAAwBCyADKAK4ASACRgRAIAMgAygCtAE2AogCIAFBODYCBAwBCyADKAKQASIBQRs2AhQgA0GQAWogASgCABEAAAsgA0EBIAMoAogCIAMoAuQBGzYCjAICQCADKAK0BCgCZEUEQCADIANBkAFqQQFBoAEgAygClAEoAgARAgAiCTYC1AQgCUEANgIIIAlBwQA2AgQgCUHCADYCAAwBCyADKALUBCEJCyADKAK8AwRAIAMoApABIgFBGTYCFCADQZABaiABKAIAEQAACyADKAK0AUEATA0AQQAhASADKALcAUEARyADKALMA0EBSnEhECAJQQxqIQ0gCUGWAWohDyAJQYwBaiERIAlBNGohAiAJQeQAaiEWIAMoAugCIQUDQCAFKAIIIQwgAygCxAMhDiADKALIAyEEIBYgAUECdCIGaiAFKAIkIgsgBSgCDGwgAygCzAMiCm0iBzYCACALIAxsIAptIQsCQAJ/IAUoAjBFBEBBwwAhDCACDAELIAsgDkYEQEHEACEMIAIgBCAHRg0BGgsCQAJAIAtBAXQgDkciDA0AIAQgB0cNAAJAIBBFDQAgBSgCKEEDSQ0AIAIgBmpBxQA2AgAMAgsgAiAGakHGADYCAAwBCyAQIAsgDkYgB0EBdCIKIARGcXEEQCACIAZqQccANgIAIAlBATYCCAwBCwJAIAwNACAEIApHDQACQCAQRQ0AIAUoAihBA0kNACACIAZqQcgANgIAIAlBATYCCAwCCyACIAZqQckANgIADAELAkAgDiAOIAttIgwgC2xHDQAgBCAEIAdtIg4gB2xHDQAgAiAGakHKADYCACABIBFqIAw6AAAgASAPaiAOOgAADAELIAMoApABIgRBJjYCFCADQZABaiAEKAIAEQAACyADKAK0BCgCZA0BIANBkAFqQQEgAygCxAMiBCADKAKAAmpBAWsiDCAMIARvayADKALIAyADKAKUASgCCBEKACEMIA0LIAZqIAw2AgALIAVB1ABqIQUgAUEBaiIBIAMoArQBSA0ACwsgAygC/AEhKCADIANBkAFqIgxBAUEcIAMoApQBKAIAEQIAIgE2AsAEIAFCADcCCCABQcsANgIAIAMoAuQBRQ0AIAEgAygCyAMiAjYCECADKAKIAiADKAKAAmwhBiADKAKUASEEICgEQCABIAxBAUEAIAYgAygChAIgAmpBAWsiASABIAJvayACIAQoAhARDgA2AggMAQsgASADQZABakEBIAYgAiAEKAIIEQoANgIMCyADIANBkAFqQQFB1AAgAygClAEoAgARAgAiATYC0AQgAUHMADYCACADKAK0AUEASgRAIAFBLGohAiADKALoAiEFQQAhAQNAIAUgA0GQAWpBAUGAAiADKAKUASgCABECACIGNgJQIAZBAEGAAhAaGiACIAFBAnRqQX82AgAgBUHUAGohBSABQQFqIgEgAygCtAFIDQALCwJAIAMoAvACBEAgAygCkAEiAUEBNgIUIANBkAFqIAEoAgARAAAMAQsgAygC7AIEQCADIANBkAFqIgJBAUHAACADKAKUASgCABECACIBNgLMBCABQgA3AiwgAUHNADYCACABQgA3AjQgAyACQQEgAygCtAFBCHQgAygClAEoAgARAgAiBTYCsAIgAygCtAFBAEwNAUEAIQEDQCAFQf8BQYACEBpBgAJqIQUgAUEBaiIBIAMoArQBSA0ACwwBCyADQZABaiIGQcQBQegAIAMoAqABIgQbaiEBQbQBQdgAIAQbIAZqIgIoAgBFBEAgBkEAQZgCIAMoApQBKAIAEQIAIgZBADYClAIgAiAGNgIAIAZBwD4tAAA6ABAgBkG4PikDADcCCCAGQbA+KQMANwIAIAIoAgAiBkHhPikAADcAESAGQek+KAAANgAZIAIoAgBBHWpBAEH0ARAaGiACKAIAQQA2ApQCCyABKAIARQRAIANBkAFqQQBBmAIgAygClAEoAgARAgAiAkEANgKUAiABIAI2AgAgAkGAPy0AADoAECACQfg+KQMANwIIIAJB8D4pAwA3AgAgASgCAEERakGQP0GiARAcGiABKAIAQbMBakEAQd4AEBoaIAEoAgBBADYClAILIANBkAFqIgJBuAFB3AAgBBtqIgEoAgBFBEAgAkEAQZgCIAMoApQBKAIAEQIAIgJBADYClAIgASACNgIAIAJB4D4tAAA6ABAgAkHYPikDADcCCCACQdA+KQMANwIAIAEoAgAiAkHhPikAADcAESACQek+KAAANgAZIAEoAgBBHWpBAEH0ARAaGiABKAIAQQA2ApQCCyADQZABaiICQcgBQewAIAQbaiIBKAIARQRAIAJBAEGYAiADKAKUASgCABECACICQQA2ApQCIAEgAjYCACACQdDAAC0AADoAECACQcjAACkDADcCCCACQcDAACkDADcCACABKAIAQRFqQeDAAEGiARAcGiABKAIAQbMBakEAQd4AEBoaIAEoAgBBADYClAILIAMgA0GQAWpBAUHoASADKAKUASgCABECACIBNgLMBCABQgA3AiggAUHOADYCBCABQc8ANgIAIAFCADcCMCABQgA3AjggAUFAa0IANwIACyADKALEBCgCECEGIAMoAtABIQQgAyADQZABakEBQfgAIAMoApQBKAIAEQIAIgI2ArwEQQAhASACQQA2AnQgAkHQADYCCCACQdEANgIAAkAgBCAGcgRAIAMoArQBQQBKBEAgAkHMAGohBEEAIQYgAygC6AIhBQNAIAQgBkECdGogA0GQAWpBAUEBIAUoAggiASAFKAIcakEBayIMIAwgAW9rIAUoAgwiASAFKAIgakEBayIMIAwgAW9rIAFBA2wgASADKALsAhsgAygClAEoAhQRDgA2AgAgBUHUAGohBSAGQQFqIgYgAygCtAFIDQALCyACQdIANgIMIAJB0wA2AgQgAkHMAGohAQwBCyACIANBkAFqQQFBgAogAygClAEoAgQRAgAiBjYCICACQdQANgIMIAJB1QA2AgQgAiAGQYAJajYCRCACIAZBgAhqNgJAIAIgBkGAB2o2AjwgAiAGQYAGajYCOCACIAZBgAVqNgI0IAIgBkGABGo2AjAgAiAGQYADajYCLCACIAZBgAJqNgIoIAIgBkGAAWo2AiQLIAIgATYCECACIANBkAFqIgFBAUGAASADKAKUASgCABECADYCSAJAIAMoAtQBDQAgAyABQQFB0AAgAygClAEoAgARAgAiDDYCuAQgDEHWADYCACADKALMAyECAkAgAygC1AQoAggEQCAMIQYgAkEBTARAIAMoApABIgJBLzYCFCABIAIoAgARAAAgAygCuAQhBiADKALMAyECCyAGIANBkAFqQQEgAygCtAFBA3QgAygClAEoAgARAgAiATYCOCAGIAEgAygCtAEiBEECdGo2AjwgBEEASgRAIAJBBGohAkEAIQEgAygC6AIhBQNAIANBkAFqQQEgBSgCJCAFKAIMbCADKALMA20iBCACbCIJQQN0IAMoApQBKAIAEQIAIQ4gAUECdCIHIAYoAjhqIA4gBEECdGoiBDYCACAGKAI8IAdqIAQgCUECdGo2AgAgBUHUAGohBSABQQFqIgEgAygCtAEiBEgNAAsLIAMoAswDQQJqIQIMAQsgAygCtAEhBAsgBEEATA0AIAxBCGohBkEAIQEgAygC6AIhBQNAIAYgAUECdGogA0GQAWpBASAFKAIkIgQgBSgCHGwgBCAFKAIMbCADKALMA20gAmwgAygClAEoAggRCgA2AgAgBUHUAGohBSABQQFqIgEgAygCtAFIDQALCyADQZABaiIBIAMoApQBKAIYEQAAIAEgAygCxAQoAggRAAAgAygCtAQiAUEANgIMIAEgAygC7ANBAWs2AhAgAygC0AEhAgJAAkAgAygCmAEiAUUNACACDQAgAygCxAQoAhBFDQEgAygC7AIhBiADKAK0ASECIAFBADYCBCADKALQAyEEIAFBADYCDCABIAQgAkEDbEECaiACIAYbbDYCCCABQQNBAiADKAL8ARs2AhAgCCAIKAJoQQFqNgJoDAELQc8BIAINBBoLIANBywE2AqQBCwJAIAMoAsQEKAIQRQ0AIAMoApgBIQUDQCAFBEAgA0GQAWogBSgCABEAAAsCQCADQZABaiADKALEBCgCABEBACIBDgMGAAIACyADKAKYASEFIAFBfXFBAUcNACAFRQ0AIAUgBSgCBEEBaiIBNgIEIAEgBSgCCCICSA0AIAUgAygC0AMgAmo2AggMAAsACyADIAMoAqACNgKoAgsgAygCpAFBzAFGDQAgA0GQAWogAygCtAQoAgARAAAgA0HMATYCpAEgA0EANgKcAgsgAygCtAQoAggEQCADQZwCaiECIAMoApwCIQUDQCADKAKEAiIGIAVLBEAgAygCmAEiAQRAIAEgBjYCCCABIAU2AgQgA0GQAWogASgCABEAACADKAKcAiEFCyADQZABakEAIAJBACADKAK4BCgCBBEFACAFIAMoApwCIgVHDQEMBAsgA0GQAWoiASADKAK0BCgCBBEAACABIAMoArQEKAIAEQAAQQAhBSADQQA2ApwCIAMoArQEKAIIDQALC0HOAUHNASADKALUARsLNgKkAQsgAygChAIiBCADKAKAAiIQbCICQQJ0IQcCQAJAIAJFBEBBACELDAELIAJBAEgNASAHEDEiC0EAIAcQGhoLIBNBBWshKQJAIAQgAygCnAIiBU0EQCAEIQEMAQsgBCEBA0AgAyALIAUgAygCgAJsQQJ0ajYC5AQgAygCpAEiBkHNAUcEQCADKAKQASIBIAY2AhggAUEUNgIUIANBkAFqIAEoAgARAAAgAygCnAIhBSADKAKEAiEBCwJAIAEgBU0EQCADKAKQASIBQfsANgIUIANBkAFqQX8gASgCBBEDACADKAKcAiEFDAELIAMoApgBIgYEQCAGIAE2AgggBiAFNgIEIANBkAFqIAYoAgARAAALIANBADYC6AQgA0GQAWogA0HkBGogA0HoBGpBASADKAK4BCgCBBEFACADIAMoApwCIAMoAugEaiIFNgKcAgsgBSADKAKEAiIBSQ0ACwsgKUEESSEGAkACQCADKAKkASIMQc0Ba0EBSw0AIAMoAtABDQAgASAFSwRAIAMoApABIgFBwwA2AhQgA0GQAWogASgCABEAAAsgA0GQAWogAygCtAQoAgQRAAAgA0HSATYCpAEMAQsCQAJAIAxBzwFrDgQAAQECAQsgA0HSATYCpAEMAQsgAygCkAEiASAMNgIYIAFBFDYCFCADQZABaiABKAIAEQAACyAQIAQgBhshDyAEIBAgBhshDQJAAkADQCADKALEBCIBKAIURQRAIANBkAFqIAEoAgARAQANAQwCCwsgA0GQAWoiASADKAKoASgCGBEAACADKAKUASIGRQ0BIAFBASAGKAIkEQMAIAMoAqABBEAgA0EANgLAAyADQcgBNgKkAQwBCyADQeQANgKkAQsgAygClAEiAUUNACADQZABaiABKAIoEQAACyADQQA2AqQBIANBADYClAECQCATQQJJDQACQCACRQRAQQAhCUEAIAsgBxAcGkEAIQ4MAQsgAkEASA0CIAcQMSIJIAsgBxAcGiAHEDEiDkEAIAcQGhoLAkAgD0EATA0AIA1BAEwNAEEAIQIgE0ECayETA0AgAiANbCERIAQgAkF/cyIBaiEMIAEgEGohCEEAIQUDQCAFIQEgAiEGAkACQAJAAkACQAJAAkACQCATDgcGBQQDAgEABwsgCCEBIAUhBgwGCyAEIAVBf3NqIQYgCCEBDAULIAQgBUF/c2ohBiACIQEMBAsgAiEBIAUhBgwDCyAMIQYMAgsgECAFQX9zaiEBIAwhBgwBCyAQIAVBf3NqIQELAkAgAUEASA0AIAQgBkwNACABIBBODQAgBkEASA0AIA4gBSARakECdGogCSAGIBBsIAFqQQJ0aigAADYAAAsgBUEBaiIFIA1HDQALIAJBAWoiAiAPRw0ACwsgCyAOIAcQHBogDgRAIA4QIgsgCUUNACAJECILQczgAC0AAEUEQEHM4ABBAToAABBiEGELIAMgCzYC7AQgAyAHNgLoBCADQQA2AuQEAkBBwOAALQAAQQFxBEBBvOAAKAIAIQUMAQtBAkGUNEEBEAchBUHA4ABBAToAAEG84AAgBTYCAAsCfyAFQajgACgCACADQeQEaiADQegEahAIIjJEAAAAAAAA8EFjIDJEAAAAAAAAAABmcQRAIDKrDAELQQALIQIgAygC5AQiAQRAIAEQBgtBzOAALQAARQRAQczgAEEBOgAAEGIQYQsgAkEJTwRAIAIQGAsgAyAPNgL4BCADIA02AvAEIAMgAjYC6AQgA0EANgLkBAJAQcjgAC0AAEEBcQRAQcTgACgCACEBDAELQQRBoDRBARAHIQFByOAAQQE6AABBxOAAIAE2AgALAn8gAUGw4AAoAgAgA0HkBGogA0HoBGoQCCIyRAAAAAAAAPBBYyAyRAAAAAAAAAAAZnEEQCAyqwwBC0EACyEGIAMoAuQEIQEgACAGNgIEIABB4OUANgIAIAEEQCABEAYLIAJBCU8EQCACEAMLIAsEQCALECILIANBgAVqJAAPC0H4FxBgAAvCAQEFfyMAQSBrIgMkACABKAIAIgRB+P///wdJBEACQAJAIARBC08EQCAEQQdyQQFqIgYQMSEFIAMgBkGAgICAeHI2AhQgAyAFNgIMIAMgBDYCEAwBCyADIAQ6ABcgA0EMaiEFIARFDQELIAUgAUEEaiAEEBwaCyAEIAVqQQA6AAAgA0EYaiADQQxqIAIgABEJACADKAIcIQcgA0EANgIcIAMsABdBAEgEQCADKAIMECILIANBIGokACAHDwtBmRwQYAALFQBB+B9BA0GANEGMNEECQQNBABAFCyIBAX4gASACrSADrUIghoQgBCAAERAAIgVCIIinJAEgBacLBwAgACgCBAsFAEG6GQsWACAARQRAQQAPCyAAQbzWABBIQQBHCxoAIAAgASgCCCAFECUEQCABIAIgAyAEEEcLC6cBACAAIAEoAgggBBAlBEACQCABKAIEIAJHDQAgASgCHEEBRg0AIAEgAzYCHAsPCwJAIAAgASgCACAEECVFDQACQCACIAEoAhBHBEAgASgCFCACRw0BCyADQQFHDQEgAUEBNgIgDwsgASACNgIUIAEgAzYCICABIAEoAihBAWo2AigCQCABKAIkQQFHDQAgASgCGEECRw0AIAFBAToANgsgAUEENgIsCwsYACAAIAEoAghBABAlBEAgASACIAMQRgsLMQAgACABKAIIQQAQJQRAIAEgAiADEEYPCyAAKAIIIgAgASACIAMgACgCACgCHBEFAAuLAgAgACABKAIIIAQQJQRAAkAgASgCBCACRw0AIAEoAhxBAUYNACABIAM2AhwLDwsCQCAAIAEoAgAgBBAlBEACQCACIAEoAhBHBEAgASgCFCACRw0BCyADQQFHDQIgAUEBNgIgDwsgASADNgIgAkAgASgCLEEERg0AIAFBADsBNCAAKAIIIgAgASACIAJBASAEIAAoAgAoAhQRDQAgAS0ANUEBRgRAIAFBAzYCLCABLQA0RQ0BDAMLIAFBBDYCLAsgASACNgIUIAEgASgCKEEBajYCKCABKAIkQQFHDQEgASgCGEECRw0BIAFBAToANg8LIAAoAggiACABIAIgAyAEIAAoAgAoAhgRBAALCzcAIAAgASgCCCAFECUEQCABIAIgAyAEEEcPCyAAKAIIIgAgASACIAMgBCAFIAAoAgAoAhQRDQALpAEBAn8jAEFAaiIDJAACf0EBIAAgAUEAECUNABpBACABRQ0AGkEAIAFB3NUAEEgiAUUNABogA0EIakEAQTgQGhogA0EBOgA7IANBfzYCECADIAA2AgwgAyABNgIEIANBATYCNCABIANBBGogAigCAEEBIAEoAgAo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IAcbC0EBaw4CAQIACyABIAYgDGpBAm0iAzYCBCACDAILIAEgBSAOakECbSIDNgIMIAJBCGoMAQsgASAIIApqQQJtIgM2AhQgAkEQagsgA0EBajYCACAAIAEQOCAAIAIQOCAPQQFqIQ8gCUEBaiIJIAtHDQALIAshCQtBASAJIAlBAUwbIRVBACEMA0BBACEEQQAhBkEAIQVBACEIAkAgDSAMQQV0aiIBKAIAIg4gASgCBCIWSg0AIAEoAggiAyABKAIMIhdKDQAgASgCECIHIAEoAhQiEEoNACAAKALMAygCGCEYIAdBAWohDyAHQQN0QQRyIRkgByAQakEBcSEaA0AgDkEDdEEEciERIBggDkECdGooAgAhGyADIQsDQCAbIAtBBnRqIAdBAXRqIQIgC0ECdEECciESAn8gGgRAIAIhASAHDAELIAJBAmohASACLwEAIgIEQCACIBlsIAhqIQggAiASbCAFaiEFIAIgEWwgBmohBiACIARqIQQLIA8LIQIgByAQRwRAA0AgAS8BACIKBEAgCiASbCAFaiEFIAogEWwgBmohBiACQQN0QQRyIApsIAhqIQggBCAKaiEECyACQQFqIRQgAS8BAiIKBEAgCiASbCAFaiEFIAogEWwgBmohBiAUQQN0QQRyIApsIAhqIQggBCAKaiEECyABQQRqIQEgAkECaiECIBAgFEcNAAsLIAsgF0chHCALQQFqIQsgHA0ACyAOIBZHIR0gDkEBaiEOIB0NAAsLIAAoAogBKAIAIAxqIAYgBEEBdSIBaiAEbToAACAAKAKIASgCBCAMaiABIAVqIARtOgAAIAAoAogBKAIIIAxqIAEgCGogBG06AAAgDEEBaiIMIBVHDQALIAAgCTYChAEgACgCACIBIAk2AhggAUHgADYCFCAAQQEgACgCACgCBBEDACATQQE2AhwL6wcBI38CQCADQQBKBEAgACgCzAMhByAAKAJwIghBA2whDCAIRQ0BIAAoAsQCIRAgACgCiAEiBCgCCCEcIAQoAgQhHSAEKAIAIR4gBygCKCERIAcoAhghHyAIQQFrISAgDEEDayEhA0AgAiASQQJ0IgRqKAIAIQYgASAEaigCACEJAn8gBygCJARAIAYgIGohBiAJICFqIQlBfSELQX8hF0EAIQUgBygCICAMQQF0akEGagwBC0EDIQtBASEFQQEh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KAIAamotAAAgAC0AACAOIAogEWooAgBqai0AAGogAC0AAiAMIAogD2ooAgBqai0AAGo6AAAgB0EBaiEHIABBA2ohACAIQQFqQQ9xIQggCUEBayIJDQALIAUgBEEBakEPcSIENgIwIAZBAWoiBiADRw0ACwwBCyADQQdxIQECQCADQQhJDQAgA0EIayIAQQN2QQFqIgNBB3EhAiAAQThPBEAgA0H4////A3EhA0EAIQADQCAAQQhqIgAgA0cNAAsLIARBD3EhBCACRQ0AQQAhAANAIARBCHMhBCAAQQFqIgAgAkcNAAsLIAEEQEEAIQADQCAEQQFqQQ9xIQQgAEEBaiIAIAFHDQALCyAFIAQ2AjALC+oDAQ9/AkAgA0EATA0AIAAoAnAiBUUNACAAKAJ4IghBAEwEQCADQQFrQQNPBEAgA0H8////B3EhAANAIAIgBEECdGoiASgCAEEAIAUQGhogASgCBEEAIAUQGhogASgCCEEAIAUQGhogASgCDEEAIAUQGhogBEEEaiIEIABHDQALCyADQQNxIgFFDQFBACEAA0AgAiAEQQJ0aigCAEEAIAUQGhogBEEBaiEEIABBAWoiACABRw0ACwwBCyAAKALMAygCGCEMIAhB/P///wdxIQ0gCEEDcSEOIAhBBEkhEQNAIAIgCUECdCIAaigCACEKIAAgAWooAgAhCyAFIQ8DQEEAIRBBACEGIAshBEEAIQdBACEAIBFFBEADQCAHIAwgBkECdGoiACgCACAELQAAai0AAGogACgCBCAELQABai0AAGogACgCCCAELQACai0AAGogACgCDCAELQADai0AAGohByAEQQRqIQQgBkEEaiIGIA1HDQALIA0hAAsgDgRAA0AgAEECdCESIAQtAAAhBiAAQQFqIQAgBEEBaiEEIAcgBiAMIBJqKAIAai0AAGohByAQQQFqIhAgDkcNAAsLIAogBzoAACAKQQFqIQogCCALaiELIA9BAWsiDw0ACyAJQQFqIgkgA0cNAAsLC6ACAQl/AkAgA0EATA0AIAAoAnAiBUUNACAAKALMAygCGCIAKAIIIQYgACgCBCEHIAAoAgAhCCAFQQFrIQsgBUEBcSEMA0AgAiAJQQJ0IgBqKAIAIQQgACABaigCACEAIAwEfyAEIAYgAC0AAmotAAAgByAALQABai0AACAIIAAtAABqLQAAamo6AAAgBEEBaiEEIABBA2ohACALBSAFCyEKIAVBAUcEQANAIAQgBiAALQACai0AACAHIAAtAAFqLQAAIAggAC0AAGotAABqajoAACAEIAYgAC0ABWotAAAgByAALQAEai0AACAIIAAtAANqLQAAamo6AAEgBEECaiEEIABBBmohACAKQQJrIgoNAAsLIAlBAWoiCSADRw0ACwsLHgBBsOAAKAIAIgBBCU8EQCAAEANBsOAAQQA2AgALCx4AQajgACgCACIAQQlPBEAgABADQajgAEEANgIACwuKBwESfyAAKAKoAyEHAkACQAJAIAEOAwACAQILAkAgACgCxAMoAggEQCAHQfgANgIEIAAoAiQiD0EASgRAIAAoArwCIg1BAmshECANQQJqIREgB0EIaiESIAAoAtgBIQwDQCASIA5BAnQiAGooAgAhASAHKAI8IABqKAIAIQMgBygCOCAAaigCACEGAkAgDCgCJCAMKAIMbCANbSIFIBFsIghBAEwNAEEAIQlBACEAIAhBBE8EQCAIQfz///8HcSEKA0AgAyAAQQJ0IgJqIAEgAmooAgAiBDYCACACIAZqIAQ2AgAgAyACQQRyIgRqIAEgBGooAgAiCzYCACAEIAZqIAs2AgAgAyACQQhyIgRqIAEgBGooAgAiCzYCACAEIAZqIAs2AgAgAyACQQxyIgJqIAEgAmooAgAiBDYCACACIAZqIAQ2AgAgAEEEaiIAIApHDQALCyAIQQNxIghFDQADQCADIABBAnQiAmogASACaigCACIENgIAIAIgBmogBDYCACAAQQFqIQAgCUEBaiIJIAhHDQALCwJAIAVBAEwNACAFIBBsIQIgBSANbCEIQQAhAAJAQQEgBUEBdCIJIAlBAUwbIglBAUcEQCAJQQFxIRMgCUH+////B3EhCQNAIAMgACACakECdCIKaiABIAAgCGpBAnQiC2ooAgA2AgAgAyALaiABIApqKAIANgIAIAMgAEEBciIKIAJqQQJ0IgtqIAEgCCAKakECdCIKaigCADYCACADIApqIAEgC2ooAgA2AgAgAEECaiIAIAlHDQALIBNFDQELIAMgACACakECdCICaiABIAAgCGpBAnQiAGooAgA2AgAgACADaiABIAJqKAIANgIACyAGKAIAIQNBACEAQQAhASAFQQRPBEAgBUH8////B3EhAgNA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dSAlNHUgJTR1ICU0dSAlNHUgJTR1ICU0dQBKUEVHIHBhcmFtZXRlciBzdHJ1Y3QgbWlzbWF0Y2g6IGxpYnJhcnkgdGhpbmtzIHNpemUgaXMgJXUsIGNhbGxlciBleHBlY3RzICV1AERlZmluZSBSZXN0YXJ0IEludGVydmFsICV1AFdhcm5pbmc6IHRodW1ibmFpbCBpbWFnZSBzaXplIGRvZXMgbm90IG1hdGNoIGRhdGEgbGVuZ3RoICV1AE1pc2NlbGxhbmVvdXMgbWFya2VyIDB4JTAyeCwgbGVuZ3RoICV1AEpGSUYgZXh0ZW5zaW9uIG1hcmtlcjogdHlwZSAweCUwMngsIGxlbmd0aCAldQBKRklGIGV4dGVuc2lvbiBtYXJrZXI6IHBhbGV0dGUgdGh1bWJuYWlsIGltYWdlLCBsZW5ndGggJXUASkZJRiBleHRlbnNpb24gbWFya2VyOiBKUEVHLWNvbXByZXNzZWQgdGh1bWJuYWlsIGltYWdlLCBsZW5ndGggJXUASkZJRiBleHRlbnNpb24gbWFya2VyOiBSR0IgdGh1bWJuYWlsIGltYWdlLCBsZW5ndGggJXUAVW5rbm93biBBUFAxNCBtYXJrZXIgKG5vdCBBZG9iZSksIGxlbmd0aCAldQBVbmtub3duIEFQUDAgbWFya2VyIChub3QgSkZJRiksIGxlbmd0aCAldQBPYnRhaW5lZCBYTVMgaGFuZGxlICV1AEZyZWVkIFhNUyBoYW5kbGUgJXUAT2J0YWluZWQgRU1TIGhhbmRsZSAldQBGcmVlZCBFTVMgaGFuZGxlICV1AEludmFsaWQgY3JvcCByZXF1ZXN0AFVuc3VwcG9ydGVkIGNvbG9yIGNvbnZlcnNpb24gcmVxdWVzdAB1bnNpZ25lZCBzaG9ydAB1bnNpZ25lZCBpbnQAQ29ycnVwdCBKUEVHIGRhdGE6IHByZW1hdHVyZSBlbmQgb2YgZGF0YSBzZWdtZW50AEZyYWN0aW9uYWwgc2FtcGxpbmcgbm90IGltcGxlbWVudGVkIHlldABDQ0lSNjAxIHNhbXBsaW5nIG5vdCBpbXBsZW1lbnRlZCB5ZXQATm90IGltcGxlbWVudGVkIHlldABmbG9hdAB1aW50NjRfdABDYW5ub3QgcXVhbnRpemUgbW9yZSB0aGFuICVkIGNvbG9yIGNvbXBvbmVudHMAU3RhcnQgT2YgU2NhbjogJWQgY29tcG9uZW50cwBCb2d1cyB2aXJ0dWFsIGFycmF5IGFjY2VzcwBCb2d1cyBzYW1wbGluZyBmYWN0b3JzAFF1YW50aXppbmcgdG8gJWQgPSAlZColZColZCBjb2xvcnMAUXVhbnRpemluZyB0byAlZCBjb2xvcnMAQ2Fubm90IHF1YW50aXplIHRvIGZld2VyIHRoYW4gJWQgY29sb3JzAENhbm5vdCBxdWFudGl6ZSB0byBtb3JlIHRoYW4gJWQgY29sb3JzAEludmFsaWQgSlBFRyBmaWxlIHN0cnVjdHVyZTogdHdvIFNPSSBtYXJrZXJzAEludmFsaWQgSlBFRyBmaWxlIHN0cnVjdHVyZTogdHdvIFNPRiBtYXJrZXJzAENvcHlyaWdodCAoQykgMTk5MS0yMDE3IFRoZSBsaWJqcGVnLXR1cmJvIFByb2plY3QgYW5kIG1hbnkgb3RoZXJzAFNtb290aGluZyBub3Qgc3VwcG9ydGVkIHdpdGggbm9uc3RhbmRhcmQgc2FtcGxpbmcgcmF0aW9zAE1heGltdW0gc3VwcG9ydGVkIGltYWdlIGRpbWVuc2lvbiBpcyAldSBwaXhlbHMAQXBwbGljYXRpb24gdHJhbnNmZXJyZWQgdG9vIG1hbnkgc2NhbmxpbmVzAEFwcGxpY2F0aW9uIHRyYW5zZmVycmVkIHRvbyBmZXcgc2NhbmxpbmVzAEZhaWxlZCB0byBjcmVhdGUgdGVtcG9yYXJ5IGZpbGUgJXMAQ2xvc2VkIHRlbXBvcmFyeSBmaWxlICVzAE9wZW5lZCB0ZW1wb3JhcnkgZmlsZSAlcwB2ZWN0b3IASW5wdXQgZmlsZSByZWFkIGVycm9yAEJvZ3VzIHBhcmFtZXRlcgBJbnZhbGlkIEpQRUcgZmlsZSBzdHJ1Y3R1cmU6IG1pc3NpbmcgU09TIG1hcmtlcgB1bnNpZ25lZCBjaGFyAFVucmVjb2duaXplZCBjb21wb25lbnQgSURzICVkICVkICVkLCBhc3N1bWluZyBZQ2JDcgBWaXJ0dWFsIGFycmF5IGNvbnRyb2xsZXIgbWVzc2VkIHVwAHN0ZDo6ZXhjZXB0aW9uAEJvZ3VzIEh1ZmZtYW4gdGFibGUgZGVmaW5pdGlvbgBTZWxlY3RlZCAlZCBjb2xvcnMgZm9yIHF1YW50aXphdGlvbgBJL08gc3VzcGVuc2lvbiBub3Qgc3VwcG9ydGVkIGluIHNjYW4gb3B0aW1pemF0aW9uAEltYWdlIHRvbyB3aWRlIGZvciB0aGlzIGltcGxlbWVudGF0aW9uAG5hbgBEaWRuJ3QgZXhwZWN0IG1vcmUgdGhhbiBvbmUgc2NhbgBTYW1wbGluZyBmYWN0b3JzIHRvbyBsYXJnZSBmb3IgaW50ZXJsZWF2ZWQgc2NhbgBib29sAEJ1ZmZlciBwYXNzZWQgdG8gSlBFRyBsaWJyYXJ5IGlzIHRvbyBzbWFsbABCb2d1cyBtYXJrZXIgbGVuZ3RoAHVuc2lnbmVkIGxvbmcAc3RkOjp3c3RyaW5nAGJhc2ljX3N0cmluZwBzdGQ6OnN0cmluZwBzdGQ6OnUxNnN0cmluZwBzdGQ6OnUzMnN0cmluZwBCb2d1cyBwYXJhbWV0ZXIgdmFsdWUAU3VzcGVuc2lvbiBub3QgYWxsb3dlZCBoZXJlAFJlcXVlc3RlZCBmZWF0dXJlIHdhcyBvbWl0dGVkIGF0IGNvbXBpbGUgdGltZQBTZWVrIGZhaWxlZCBvbiB0ZW1wb3JhcnkgZmlsZQBSZWFkIGZhaWxlZCBvbiB0ZW1wb3JhcnkgZmlsZQBFbXB0eSBpbnB1dCBmaWxlAFByZW1hdHVyZSBlbmQgb2YgaW5wdXQgZmlsZQBQcmVtYXR1cmUgZW5kIG9mIEpQRUcgZmlsZQBkb3VibGUARENUIGNvZWZmaWNpZW50IG91dCBvZiByYW5nZQBJbnZhbGlkIGNvbG9yIHF1YW50aXphdGlvbiBtb2RlIGNoYW5nZQBKUEVHIGRhdGFzdHJlYW0gY29udGFpbnMgbm8gaW1hZ2UAICAgIHdpdGggJWQgeCAlZCB0aHVtYm5haWwgaW1hZ2UAU3RhcnQgb2YgSW1hZ2UARW5kIE9mIEltYWdlAEJvZ3VzIGJ1ZmZlciBjb250cm9sIG1vZGUAZGVjb2RlAENvcnJ1cHQgSlBFRyBkYXRhOiBiYWQgSHVmZm1hbiBjb2RlAEJvZ3VzIGlucHV0IGNvbG9yc3BhY2UAQm9ndXMgSlBFRyBjb2xvcnNwYWNlAHZvaWQAQmFja2luZyBzdG9yZSBub3Qgc3VwcG9ydGVkAElEQ1Qgb3V0cHV0IGJsb2NrIHNpemUgJWQgbm90IHN1cHBvcnRlZABTb3JyeSwgYXJpdGhtZXRpYyBjb2RpbmcgaXMgbm90IGltcGxlbWVudGVkAFF1YW50aXphdGlvbiB0YWJsZSAweCUwMnggd2FzIG5vdCBkZWZpbmVkAEh1ZmZtYW4gdGFibGUgMHglMDJ4IHdhcyBub3QgZGVmaW5lZABXcml0ZSB0byBYTVMgZmFpbGVkAFJlYWQgZnJvbSBYTVMgZmFpbGVkAFdyaXRlIHRvIEVNUyBmYWlsZWQAUmVhZCBmcm9tIEVNUyBmYWlsZWQAICAgICAgICAlM2QgJTNkICUzZCAlM2QgJTNkICUzZCAlM2QgJTNkAFdhcm5pbmc6IHVua25vd24gSkZJRiByZXZpc2lvbiBudW1iZXIgJWQuJTAyZABDb3JydXB0IEpQRUcgZGF0YTogZm91bmQgbWFya2VyIDB4JTAyeCBpbnN0ZWFkIG9mIFJTVCVkAFN0YXJ0IE9mIEZyYW1lIDB4JTAyeDogd2lkdGg9JXUsIGhlaWdodD0ldSwgY29tcG9uZW50cz0lZAAgICAgQ29tcG9uZW50ICVkOiAlZGh4JWR2IHE9JWQASW52YWxpZCBwcm9ncmVzc2l2ZSBwYXJhbWV0ZXJzIFNzPSVkIFNlPSVkIEFoPSVkIEFsPSVkACAgU3M9JWQsIFNlPSVkLCBBaD0lZCwgQWw9JWQAICAgIENvbXBvbmVudCAlZDogZGM9JWQgYWM9JWQASW52YWxpZCBwcm9ncmVzc2l2ZSBwYXJhbWV0ZXJzIGF0IHNjYW4gc2NyaXB0IGVudHJ5ICVkAEludmFsaWQgc2NhbiBzY3JpcHQgYXQgZW50cnkgJWQAQm9ndXMgRFFUIGluZGV4ICVkAEJvZ3VzIERIVCBpbmRleCAlZABCb2d1cyBEQUMgaW5kZXggJWQAVG9vIG1hbnkgY29sb3IgY29tcG9uZW50czogJWQsIG1heCAlZABJbmNvbnNpc3RlbnQgcHJvZ3Jlc3Npb24gc2VxdWVuY2UgZm9yIGNvbXBvbmVudCAlZCBjb2VmZmljaWVudCAlZABXcm9uZyBKUEVHIGxpYnJhcnkgdmVyc2lvbjogbGlicmFyeSBpcyAlZCwgY2FsbGVyIGV4cGVjdHMgJWQAQXQgbWFya2VyIDB4JTAyeCwgcmVjb3ZlcnkgYWN0aW9uICVkAFVuc3VwcG9ydGVkIEpQRUcgZGF0YSBwcmVjaXNpb24gJWQARGVmaW5lIFF1YW50aXphdGlvbiBUYWJsZSAlZCAgcHJlY2lzaW9uICVkAEFkb2JlIEFQUDE0IG1hcmtlcjogdmVyc2lvbiAlZCwgZmxhZ3MgMHglMDR4IDB4JTA0eCwgdHJhbnNmb3JtICVkAEltcHJvcGVyIGNhbGwgdG8gSlBFRyBsaWJyYXJ5IGluIHN0YXRlICVkAENhbm5vdCB0cmFuc2NvZGUgZHVlIHRvIG11bHRpcGxlIHVzZSBvZiBxdWFudGl6YXRpb24gdGFibGUgJWQAVW5rbm93biBBZG9iZSBjb2xvciB0cmFuc2Zvcm0gY29kZSAlZABJbnZhbGlkIG1lbW9yeSBwb29sIGNvZGUgJWQAQm9ndXMgbWVzc2FnZSBjb2RlICVkAEpGSUYgQVBQMCBtYXJrZXI6IHZlcnNpb24gJWQuJTAyZCwgZGVuc2l0eSAlZHglZCAgJWQAJWxkJWMAU2NhbiBzY3JpcHQgZG9lcyBub3QgdHJhbnNtaXQgYWxsIGRhdGEASW1hZ2VEYXRhAEludmFsaWQgY29tcG9uZW50IElEICVkIGluIFNPUwBKUEVHTUVNAEludmFsaWQgU09TIHBhcmFtZXRlcnMgZm9yIHNlcXVlbnRpYWwgSlBFRwBDYXV0aW9uOiBxdWFudGl6YXRpb24gdGFibGVzIGFyZSB0b28gY29hcnNlIGZvciBiYXNlbGluZSBKUEVHAEludmFsaWQgSlBFRyBmaWxlIHN0cnVjdHVyZTogU09TIGJlZm9yZSBTT0YAT3V0cHV0IGZpbGUgd3JpdGUgZXJyb3IgLS0tIG91dCBvZiBkaXNrIHNwYWNlPwBXcml0ZSBmYWlsZWQgb24gdGVtcG9yYXJ5IGZpbGUgLS0tIG91dCBvZiBkaXNrIHNwYWNlPwBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxzaG9ydD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgc2hvcnQ+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgaW50PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxmbG9hdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDhfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50OF90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1aW50MTZfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8aW50MTZfdD4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dWludDY0X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PGludDY0X3Q+AGVtc2NyaXB0ZW46Om1lbW9yeV92aWV3PHVpbnQzMl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxpbnQzMl90PgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzx1bnNpZ25lZCBjaGFyPgBzdGQ6OmJhc2ljX3N0cmluZzx1bnNpZ25lZCBjaGFyPgBlbXNjcmlwdGVuOjptZW1vcnlfdmlldzxzaWduZWQgY2hhcj4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8bG9uZz4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8dW5zaWduZWQgbG9uZz4AZW1zY3JpcHRlbjo6bWVtb3J5X3ZpZXc8ZG91YmxlPgA2YiAgMjctTWFyLTE5OTgAKG51bGwpAEVtcHR5IEpQRUcgaW1hZ2UgKEROTCBub3Qgc3VwcG9ydGVkKQBJbnN1ZmZpY2llbnQgbWVtb3J5IChjYXNlICVkKQAlcwoARXhpZgAAAAAA1CMAAJAiAACoKwAAcHBwaQAAAADUIwAATCQAAAAAAADUIwAA1CMAAPArAADwKwAAUxUAAJkQAABhBAAAPAQAAN4PAADVFQAAOw8AAHEQAADJDAAAIxAAADoQAADqDQAAtxMAAIoNAAA3FQAAGRQAAE0SAAC/EgAAqQkAAPYSAACpFAAA9QUAAI4JAAC/DQAAZg4AAPsIAABPEwAAYQgAADwTAACXBQAAKRMAABYTAACwGQAAUREAAD0RAABpDQAA/wsAAJEWAADTCAAArAUAAAkEAAAfCwAA7A4AAP0OAADTFAAApBUAAFgPAAAgCQAAgg4AAFUQAADvEAAAfw8AAMUQAACBBAAA1RkAAEMJAAD7CQAAIwoAAHcKAAAlDAAAIAUAAEoKAABlFgAAowsAAM4OAACwDgAAwBYAAHkLAAABBQAAlwwAAD4NAAAoEQAAFBEAAKQKAACZGQAAJxYAAGcUAADMBwAAoAcAAGYFAABKBQAAPBQAAEIGAAA4CAAAIQgAANEPAABmEQAAaRUAAF0GAADABgAAoQ8AAJkGAADoBAAAzQUAAMAJAADjCQAA6AwAAPQTAADuEQAA5goAAPQRAAAuEgAAwg8AAHEJAAChEgAAhBIAAMYLAADfCwAAKAcAAO4GAABqBwAAYwwAAA0IAAD2BwAAERUAAHUTAACsBAAAoggAAP8PAACOEQAAGQ8AALwRAAD8FQAATgsAAEwIAAAVDAAAUA4AAAwNAAAAAAAAQAYAAIA+AAAAAAAAiBMAAP/ZAEHROAvTAsAw8AzMPPwDwzPzD88//4BAsHCMTLx8g0Ozc49Pv38g4BDQLOwc3CPjE9Mv7x/foGCQUKxsnFyjY5NTr2+fXwjIOPgExDT0C8s7+wfHN/eISLh4hES0dItLu3uHR7d3KOgY2CTkFNQr6xvbJ+cX16homFikZJRUq2ubW6dnl1cCwjLyDs4+/gHBMfENzT39gkKyco5Ovn6BQbFxjU29fSLiEtIu7h7eIeER0S3tHd2iYpJSrm6eXqFhkVGtbZ1dCso6+gbGNvYJyTn5BcU19YpKunqGRrZ2iUm5eYVFtXUq6hraJuYW1inpGdkl5RXVqmqaWqZmllapaZlZpWWVVQIAAAADAAAAAQAAAAAAAAD//////////wAAAAD///////////////8AAAAAAAAAAAIAAAACAAAAAwAAAAEAAAAAAAAAAgAAAAMAAAABAAAA/////wBBsDsLRP//////////AQAAAP///////////////wEAAAABAAAAAQAAAAEAAAACAAAAAgAAAAEAAAABAAAAAgAAAAIAAAD/////AEGAPAsd//////////8CAAAA////////////////AgAAAAIAQag8CxwBAAAAAwAAAAIAAAAAAAAAAQAAAAMAAAD/////AEHQPAtE//////////8DAAAA////////////////AwAAAAQAAAADAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAP////8AQaA9C5oBCgIIAAYOBAwJAQsDBQ0HDwBAxVifU0JLAEBJMqMiqBHFWCF7/HNiaMVYv0ULMH4Yn1P8c0FtVGKfU7NBQS0SF0JLYmhUYn5YQkshO7oowxQAQMVYn1NCSwBASTKjIqgRSTK/RbNBITtJMoInNxvgDaMiCzBBLboooyI3G78SjgmoEX4YEhfDFKgR4A2OCd8EAAABBQEBAQEBAQBB0j4LLwMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKCwAAAAAAAgEDAwIEAwUFBAQAAAF9AEGQPwuiAQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gBBwsAACw8CAQIEBAMEBwUEBAABAncAQeHAAAuhAQECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6AEGUwgALzgkBAAAACAAAABAAAAAJAAAAAgAAAAMAAAAKAAAAEQAAABgAAAAgAAAAGQAAABIAAAALAAAABAAAAAUAAAAMAAAAEwAAABoAAAAhAAAAKAAAADAAAAApAAAAIgAAABsAAAAUAAAADQAAAAYAAAAHAAAADgAAABUAAAAcAAAAIwAAACoAAAAxAAAAOAAAADkAAAAyAAAAKwAAACQAAAAdAAAAFgAAAA8AAAAXAAAAHgAAACUAAAAsAAAAMwAAADoAAAA7AAAANAAAAC0AAAAmAAAAHwAAACcAAAAuAAAANQAAADwAAAA9AAAANgAAAC8AAAA3AAAAPgAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/AAAAPwAAAD8AAAA/AAAATlN0M19fMjEyYmFzaWNfc3RyaW5nSWNOU18xMWNoYXJfdHJhaXRzSWNFRU5TXzlhbGxvY2F0b3JJY0VFRUUAAPwsAABQIgAATlN0M19fMjEyYmFzaWNfc3RyaW5nSWhOU18xMWNoYXJfdHJhaXRzSWhFRU5TXzlhbGxvY2F0b3JJaEVFRUUAAPwsAACYIgAATlN0M19fMjEyYmFzaWNfc3RyaW5nSXdOU18xMWNoYXJfdHJhaXRzSXdFRU5TXzlhbGxvY2F0b3JJd0VFRUUAAPwsAADgIgAATlN0M19fMjEyYmFzaWNfc3RyaW5nSURzTlNfMTFjaGFyX3RyYWl0c0lEc0VFTlNfOWFsbG9jYXRvcklEc0VFRUUAAAD8LAAAKCMAAE5TdDNfXzIxMmJhc2ljX3N0cmluZ0lEaU5TXzExY2hhcl90cmFpdHNJRGlFRU5TXzlhbGxvY2F0b3JJRGlFRUVFAAAA/CwAAHQjAABOMTBlbXNjcmlwdGVuM3ZhbEUAAPwsAADAIwAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJY0VFAAD8LAAA3CMAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWFFRQAA/CwAAAQkAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0loRUUAAPwsAAAsJAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJc0VFAAD8LAAAVCQAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXRFRQAA/CwAAHwkAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lpRUUAAPwsAACkJAAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJakVFAAD8LAAAzCQAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SWxFRQAA/CwAAPQkAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0ltRUUAAPwsAAAcJQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJeEVFAAD8LAAARCUAAE4xMGVtc2NyaXB0ZW4xMW1lbW9yeV92aWV3SXlFRQAA/CwAAGwlAABOMTBlbXNjcmlwdGVuMTFtZW1vcnlfdmlld0lmRUUAAPwsAACUJQAATjEwZW1zY3JpcHRlbjExbWVtb3J5X3ZpZXdJZEVFAAD8LAAAvCUAQfDLAAtBGQALABkZGQAAAAAFAAAAAAAACQAAAAALAAAAAAAAAAAZAAoKGRkZAwoHAAEACQsYAAAJBgsAAAsABhkAAAAZGRkAQcHMAAshDgAAAAAAAAAAGQALDRkZGQANAAACAAkOAAAACQAOAAAOAEH7zAALAQwAQYfNAAsVEwAAAAATAAAAAAkMAAAAAAAMAAAMAEG1zQALARAAQcHNAAsVDwAAAAQPAAAAAAkQAAAAAAAQAAAQAEHvzQALARIAQfvNAAseEQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoaAEGyzgALDhoAAAAaGhoAAAAAAAAJAEHjzgALARQAQe/OAAsVFwAAAAAXAAAAAAkUAAAAAAAUAAAUAEGdzwALARYAQanPAAsnFQAAAAAVAAAAAAkWAAAAAAAWAAAWAAAwMTIzNDU2Nzg5QUJDREVGAEH0zwALAYMAQZzQAAsI//////////8AQeDQAAuhCgIAAMADAADABAAAwAUAAMAGAADABwAAwAgAAMAJAADACgAAwAsAAMAMAADADQAAwA4AAMAPAADAEAAAwBEAAMASAADAEwAAwBQAAMAVAADAFgAAwBcAAMAYAADAGQAAwBoAAMAbAADAHAAAwB0AAMAeAADAHwAAwAAAALMBAADDAgAAwwMAAMMEAADDBQAAwwYAAMMHAADDCAAAwwkAAMMKAADDCwAAwwwAAMMNAADTDgAAww8AAMMAAAy7AQAMwwIADMMDAAzDBAAM2wAAAAD/////////////////////////////////////////////////////////////////AAECAwQFBgcICf////////8KCwwNDg8QERITFBUWFxgZGhscHR4fICEiI////////woLDA0ODxAREhMUFRYXGBkaGxwdHh8gISIj/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wABAgQHAwYFAAAAAAAAANF0ngBXnb0qgHBSD///PicKAAAAZAAAAOgDAAAQJwAAoIYBAEBCDwCAlpgAAOH1BRgAAAA1AAAAcQAAAGv////O+///kr///04xMF9fY3h4YWJpdjExNl9fc2hpbV90eXBlX2luZm9FAAAAADwtAACIKgAALC0AAE4xMF9fY3h4YWJpdjExN19fY2xhc3NfdHlwZV9pbmZvRQAAADwtAAC4KgAArCoAAE4xMF9fY3h4YWJpdjExN19fcGJhc2VfdHlwZV9pbmZvRQAAADwtAADoKgAArCoAAE4xMF9fY3h4YWJpdjExOV9fcG9pbnRlcl90eXBlX2luZm9FADwtAAAYKwAADCsAAAAAAACMKwAAhQAAAIYAAACHAAAAiAAAAIkAAABOMTBfX2N4eGFiaXYxMjNfX2Z1bmRhbWVudGFsX3R5cGVfaW5mb0UAPC0AAGQrAACsKgAAdgAAAFArAACYKwAAYgAAAFArAACkKwAAYwAAAFArAACwKwAAaAAAAFArAAC8KwAAYQAAAFArAADIKwAAcwAAAFArAADUKwAAdAAAAFArAADgKwAAaQAAAFArAADsKwAAagAAAFArAAD4KwAAbAAAAFArAAAELAAAbQAAAFArAAAQLAAAeAAAAFArAAAcLAAAeQAAAFArAAAoLAAAZgAAAFArAAA0LAAAZAAAAFArAABALAAATjEwX19jeHhhYml2MTIwX19zaV9jbGFzc190eXBlX2luZm9FAAAAADwtAABMLAAA3CoAAFN0OWV4Y2VwdGlvbgAAAAAAAAAAtCwAAH0AAACKAAAAiwAAAFN0MTFsb2dpY19lcnJvcgA8LQAApCwAAFwtAAAAAAAA6CwAAH0AAACMAAAAiwAAAFN0MTJsZW5ndGhfZXJyb3IAAAAAPC0AANQsAAC0LAAAAAAAANwqAACFAAAAjQAAAIcAAACIAAAAjgAAAI8AAACQAAAAkQAAAFN0OXR5cGVfaW5mbwAAAAD8LAAAHC0AAAAAAAB0LAAAhQAAAJIAAACHAAAAiAAAAI4AAACTAAAAlAAAAJUAAAD8LAAAgCwAAAAAAABcLQAAlgAAAJcAAACYAAAAmQAAAJoAAACbAEGI2wALCcAzAQAAAAAABQBBnNsACwGAAEG02wALCoEAAACCAAAApDMAQczbAAsBAgBB3NsACwj//////////wBBoNwACwGE";AA();var nr;async function $a(i,t,e){let A=new DataView(i.buffer,i.byteOffset,i.length),n=!1;for(let r=2;r+9<i.length&&i[r]===255;){let g=i[r+1],a=A.getUint16(r+2);if(a<2||r+2+a>i.length)break;if(g===192||g===194){n=i[r+4]===8&&A.getUint16(r+5)===e&&A.getUint16(r+7)===t&&i[r+9]===3;break}if(g===218)break;r+=2+a}if(!n)throw Error("Invalid Ultra JPEG dimensions");nr??=ki({locateFile:r=>r,wasmBinary:Uint8Array.from(atob(xs),r=>r.charCodeAt(0))}),await nr;let s=await Pi(i.slice().buffer,{preserveOrientation:!0});if(s.width!==t||s.height!==e)throw Error("Invalid Ultra JPEG");let o=new Uint8Array(t*e*3);for(let r=0;r<t*e;r++)for(let g=0;g<3;g++)o[r+g*t*e]=s.data[r*4+g];return o}async function cn(i,t){if(i.length<18)throw Error("Truncated Ultra data");let e=new DataView(i.buffer,i.byteOffset+i.length-4,4).getUint32(0,!0);if(e>t)throw Error("Oversized Ultra data");let A=new Uint8Array(e);if(typeof DecompressionStream>"u"){if(Ce(i,{out:A}).length!==e)throw Error("Invalid Ultra size")}else{let n=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),s=0;for(;;){let{done:o,value:r}=await n.read();if(o)break;if(s+r.length>e)throw await n.cancel(),Error("Invalid Ultra stream");A.set(r,s),s+=r.length}if(s!==e)throw Error("Incomplete Ultra stream")}return A}function tg(i){if(i<=0)return 0;if(i>=4177920)return 15360;let t=Math.max(0,31-Math.clz32(Math.floor(i/255))),e=i*1024/(255<<t),A=Math.floor(e);return t*1024+A+ +(e-A>.5||e-A===.5&&(A&1)!==0)}function sr(i,t){for(let e=0;e<3;e++)for(let A=e*t+1;A<(e+1)*t;A++)i[A]+=i[A-1];return i}function eg(i,t,e,A,n=!1){let s=t*e;if(!n){if(A)for(let g=0;g<i.length;g++)i[g]+=A[g];else sr(i,s);for(let g=0;g<s;g++)i[g]+=i[s+g],i[2*s+g]+=i[s+g]}let o=new Int32Array(3*s),r=new Uint16Array(3*s);for(let g=0;g<o.length;g++){let a=g%t,c=a<2?g+2-2*a:g-2,l=a===0?g+1:g-1,u=a===t-1?g-1:g+1,C=a>=t-2?g+2*(t-2-a):g+2;o[g]=1935*(i[c]+i[C])+15425*(i[l]+i[u])+30816*i[g]}for(let g=0;g<e*3;g++){let a=g%e,c=(a<2?2-2*a:-2)*t,l=(a===0?1:-1)*t,u=(a===e-1?-1:1)*t,C=(a>=e-2?2*(e-2-a):2)*t;for(let f=g*t;f<(g+1)*t;f++){let B=1935*(o[f+c]+o[f+C])+15425*(o[f+l]+o[f+u])+30816*o[f];r[f]=tg(Math.floor((i[f]*38*4294967296-13*B)/6553600+.5))}}return r}function ln(i,t=0,e=!1,A,n=!1){if(!Number.isInteger(t)||t<0||t>2e6)throw Error("Invalid Ultra table size");let s,[o,r]=A??[0,0],g=o*r;if(A&&(!Number.isInteger(o)||!Number.isInteger(r)||o<3||r<3||g>1e7))throw Error("Invalid Ultra predictor size");let a=new Map;function c(l){let u=l-l%32;return a.has(u)||(a.size>=3&&a.delete(a.keys().next().value),a.set(u,i("native/ref"+u+".gz").then(C=>cn(C,g*3)).then(C=>{if(C.length!==g*3)throw Error("Invalid Ultra color table");return sr(C,g)}))),a.get(u)}return async(l,u,C=0)=>{if(!Number.isInteger(u)||u<1||u>2e6)throw Error("Invalid Ultra count");t&&!s&&(s=i("native/geometry.gz").then(ct=>cn(ct,26*t)));let f=112+u*(t?36:32)+2*Math.ceil(u/32)+(A?3*g+4*u:0),[B,d,p]=await Promise.all([i(l).then(ct=>cn(ct,f)),s,A&&t?c(C):void 0]);if(t&&d?.length!==26*t)throw Error("Incomplete Ultra table");let x=n?112:e?8:4;if(B.length<x||B[0]!==85||B[1]!==88||B[2]!==48||B[3]!==(n?52:A?51:e?50:49))throw Error("Invalid Ultra layout");let Q=e?new DataView(B.buffer).getUint32(4,!0):(B.length-x-(t?10:6)*u)/26,y=new DataView(B.buffer),w=n&&y.getUint32(12,!0)===1,v=n?new Float64Array(B.buffer,16,12):void 0,S=n?y.getUint32(8,!0):3*g;if(S>3*g||!w&&S!==3*g)throw Error("Invalid color size");let M=x+S,D=A?M+4*Q:x,L=D+(t?10:6)*u,b=L+(e&&!n?2*Math.ceil(Q/32):0);if(!Number.isInteger(Q)||Q<0||Q>u||b+26*Q!==B.length)throw Error("Invalid geometry size");let G=ct=>ct>>>1^-(ct&1),K=ct=>ct===-1073741824?-0:ct/16384,V=B.subarray(x,M),Z=A?eg(w?await $a(V,o,r):V,o,r,p,w):void 0,T=0,O=0,$=0,X=0,j=new Uint32Array(u*8),st=new Uint8Array(j.buffer),ut=new Float32Array(j.buffer),ot=new Uint16Array(j.buffer),at=0,tt=0,Ct=0,xt=0,pt=0;for(let ct=0;ct<u;ct++){let yt=ct*16,Qt=yt+16*u;if(d){let Y=D+6*u+ct;if(at=at+(B[Y]|B[Y+u]<<8|B[Y+2*u]<<16|B[Y+3*u]<<24)>>>0,at>t)throw Error("Invalid Ultra geometry reference")}if(Z){if(!at){let et=M+tt;T=T+(B[et]|B[et+Q]<<8|B[et+2*Q]<<16|B[et+3*Q]<<24)>>>0}let Y=at?at-1:T;if(Y>=g)throw Error("Invalid Ultra pixel");for(let et=0;et<3;et++){let Me=D+et*2*u+ct;ot[Qt/2+et]=Z[Y+et*g]+(B[Me]|B[Me+u]<<8)}}else if(e){let Y=x+ct;O=O+G(B[Y]|B[Y+u]<<8)&65535,$=$+G(B[Y+2*u]|B[Y+3*u]<<8)&65535,X=X+G(B[Y+4*u]|B[Y+5*u]<<8)&65535,ot[Qt/2]=O+$,ot[Qt/2+1]=$,ot[Qt/2+2]=X+$}else for(let Y=0;Y<6;Y++)st[Qt+Y]=B[4+Y*u+ct];if(d&&at){let Y=(at-1)*26;for(let et=0;et<16;et++)st[yt+et]=d[Y+et];for(let et=0;et<10;et++)st[Qt+6+et]=d[Y+16+et];continue}if(tt>=Q)throw Error("Missing Ultra geometry");for(let Y=0;Y<16;Y++)st[yt+Y]=B[b+Y*Q+tt];for(let Y=16;Y<26;Y++)st[Qt+Y-10]=B[b+Y*Q+tt];let nt=ct*4,Tt=Qt/2+3;if(v){let Y=T%o,et=Math.floor(T/o);pt=pt+G(j[nt+2])|0;let Me=(pt-v[11])/(v[6]*Y+v[7]*et+v[8]);Ct=G(j[nt])+Math.floor(v[9]+(v[0]*Y+v[1]*et+v[2])*Me+.5)|0,xt=G(j[nt+1])+Math.floor(v[10]+(v[3]*Y+v[4]*et+v[5])*Me+.5)|0,ut[nt]=K(Ct),ut[nt+1]=K(xt),ut[nt+2]=K(pt)}else if(e){let Y=L+(tt>>5)*2,et=G(j[nt+2]);Ct=Ct+G(j[nt])+Math.floor(((B[Y]<<24>>24)*et+64)/128)|0,xt=xt+G(j[nt+1])+Math.floor(((B[Y+1]<<24>>24)*et+64)/128)|0,pt=pt+et|0,ut[nt]=K(Ct),ut[nt+1]=K(xt),ut[nt+2]=K(pt)}else Ct=j[nt]=Ct+j[nt]>>>0,xt=j[nt+1]=xt+j[nt+1]>>>0,pt=j[nt+2]=pt+j[nt+2]>>>0;ot[Tt+1]+=ot[Tt],ot[Tt+2]+=ot[Tt],tt++}if(tt!==Q)throw Error("Extra Ultra geometry");return j}}AA();AA();async function rr(i){let t=Math.max(0,i.size-65557),e=new Uint8Array(await i.slice(t).arrayBuffer()),A=new DataView(e.buffer),n=-1;for(let C=e.length-22;C>=0;C--)if(A.getUint32(C,!0)===101010256&&C+22+A.getUint16(C+20,!0)===e.length){n=C;break}if(n<0)throw Error("Invalid ZIP footer");let s=A.getUint16(n+10,!0),o=A.getUint32(n+12,!0),r=A.getUint32(n+16,!0);if(s===65535||r===4294967295||o===4294967295){if(n<20||A.getUint32(n-20,!0)!==117853008)throw Error("Missing ZIP64 locator");let C=Number(A.getBigUint64(n-12,!0)),f=new DataView(await i.slice(C,C+56).arrayBuffer());if(f.byteLength!==56||f.getUint32(0,!0)!==101075792)throw Error("Invalid ZIP64 directory");s=Number(f.getBigUint64(32,!0)),o=Number(f.getBigUint64(40,!0)),r=Number(f.getBigUint64(48,!0))}if(s>1e4||o>16*1024*1024||r+o>t+n)throw Error("Invalid ZIP directory");let g=new Uint8Array(await i.slice(r,r+o).arrayBuffer()),a=new DataView(g.buffer),c=new Map,l=0,u=0;for(let C=0;C<s;C++){if(l+46>g.length||a.getUint32(l,!0)!==33639248)throw Error("Invalid ZIP entry");let f=a.getUint16(l+8,!0),B=a.getUint16(l+10,!0),d=a.getUint32(l+20,!0),p=a.getUint32(l+24,!0),x=a.getUint16(l+28,!0),Q=a.getUint16(l+30,!0),y=a.getUint16(l+32,!0),w=a.getUint32(l+42,!0);if(f&1||![0,8].includes(B)||p>256*1024*1024||d>256*1024*1024||l+46+x+Q+y>g.length)throw Error("Unsupported or oversized ZIP entry");if(w===4294967295){let S=l+46+x,M=!1,D=S+Q;for(;S+4<=D;){let L=a.getUint16(S,!0),b=a.getUint16(S+2,!0);if(S+4+b>D)throw Error("Invalid ZIP64 extra field");if(L===1&&b>=8){w=Number(a.getBigUint64(S+4,!0)),M=!0;break}S+=4+b}if(!M||!Number.isSafeInteger(w)||w>=i.size)throw Error("Invalid ZIP64 entry offset")}let v=Ee(g.subarray(l+46,l+46+x));if(c.has(v))throw Error("Duplicate ZIP entry");if(u+=p,u>4*1024*1024*1024)throw Error("Archive size limit exceeded");c.set(v,{method:B,size:p,compressed:d,offset:w}),l+=46+x+Q+y}return{has:C=>c.has(C),read:async C=>{let f=c.get(C);if(!f)throw Error("Missing archive entry "+C);let B=new DataView(await i.slice(f.offset,f.offset+30).arrayBuffer());if(B.byteLength!==30||B.getUint32(0,!0)!==67324752)throw Error("Invalid entry header");let d=f.offset+30+B.getUint16(26,!0)+B.getUint16(28,!0);if(d+f.compressed>i.size)throw Error("Invalid entry bounds");let p=new Uint8Array(await i.slice(d,d+f.compressed).arrayBuffer()),x=f.method===0?p:Be(p,{out:new Uint8Array(f.size)});if(x.length!==f.size)throw Error("Invalid entry length");return x}}}async function Ag(i,t){if(typeof DecompressionStream<"u"){let A=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return new Uint8Array(A)}let{gunzipSync:e}=await Promise.resolve().then(()=>(AA(),gn));return e(i,t?{out:new Uint8Array(t)}:void 0)}function ig(i,t=16){let e=i.length/t,A=new Uint8Array(i.length);for(let n=0;n<t;n++){let s=n*e;for(let o=0,r=n;o<e;o++,r+=t)A[r]=i[s+o]}return A}function hn(i,t,e){let A=-1,n=null,s=Promise.resolve(),o=async(r,g)=>{let a=ig(await Ag(await i(r),t*16));if(e>0&&r%e!==0){if(!g)throw Error("delta frame without its predecessor");for(let c=0;c<a.length;c++)a[c]=a[c]+g[c]}return a};return r=>{let g=s.then(async()=>{let a=e>0?r-r%e:r,c=null;if(e>0&&n&&A>=a&&A<r)a=A+1,c=n;else if(e>0&&n&&A===r)return new Uint32Array(n.slice().buffer);for(let l=a;l<=r;l++)c=await o(l,c);if(A=r,n=c,c.length!==t*16)throw Error("Invalid compact splat frame size");return new Uint32Array(c.slice().buffer)});return s=g.catch(()=>{}),g}}function _r(i,t){if(!(i&&Number.isInteger(i.cols)&&Number.isInteger(i.rows)&&i.cols>=2&&i.rows>=2&&i.cols<=2048&&i.rows<=2048&&/^[a-z0-9/._-]+$/.test(i.dir)&&/^[a-z0-9/._-]+$/.test(i.rgb?.dir||"")&&Number.isInteger(i.rgb.first)&&[...i.k,...i.log_range,...i.image,i.tau].every(A=>Number.isFinite(A))&&i.k.length===4&&i.k[0]>0&&i.k[1]>0&&Array.isArray(i.frame_scale)&&i.frame_scale.length===t&&i.frame_scale.every(A=>Number.isFinite(A)&&A>0)&&(i.skirt_fraction===void 0||Number.isFinite(i.skirt_fraction))&&(i.bits===void 0||i.bits===14||i.bits===15)&&(!i.sky||i.sky.length===3&&i.sky.every(A=>Number.isFinite(A)))&&(!i.plate||/^[a-z0-9/._-]+$/.test(i.plate.dir)&&Number.isInteger(i.plate.frames)&&i.plate.frames>=1)))throw Error("Invalid depth mesh layer");return i}var Xn=(i,t)=>`${i.dir}/${String(t).padStart(6,"0")}.u16.gz`,jn=(i,t)=>`${i.rgb.dir}/${String(t+i.rgb.first).padStart(6,"0")}.jpg`,rh=(i,t)=>i.plate&&t<i.plate.frames?[`${i.plate.dir}/${String(t).padStart(6,"0")}.u16.gz`,`${i.plate.dir}/${String(t).padStart(6,"0")}.jpg`]:void 0;async function br(i,t,e){let A=rh(i,t),[n,s,o,r,g]=await Promise.all([e(Xn(i,t)),e(jn(i,t)),A?e(A[0]):void 0,A?e(A[1]):void 0,A&&i.plate?.paint_masks?e(A[1].replace(/\.jpg$/,".mask.png")).catch(()=>{}):void 0]),[a,c,l,u]=await Promise.all([Dr(n,i),Zn(s),o&&Dr(o,i),r&&Zn(r)]);return{depth:a,rgb:c,plateDepth:l,plateRgb:u,paintMask:g&&await Zn(g)}}async function Dr(i,t){let e=typeof DecompressionStream<"u"?await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await Promise.resolve().then(()=>(AA(),gn))).gunzipSync(i).slice().buffer;if(e.byteLength!==t.cols*t.rows*2)throw Error("Invalid depth mesh frame");return new Uint16Array(e)}var Zn=i=>createImageBitmap(i instanceof Blob?i:new Blob([i],{type:"image/jpeg"}));function Rr(i){return Array.isArray(i)&&i.length===2&&i.every(t=>Number.isInteger(t)&&t>0)}function Fr(i){return Array.isArray(i)&&i.length===9&&i.every(t=>typeof t=="number"&&Number.isFinite(t))}function Si(i){return i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6])}function oh(i,t){if(!Fr(i)||!Number.isFinite(Si(i))||Si(i)===0)return!1;let[e,A]=t,n=i[6]*e/2+i[7]*A/2+i[8];return!Number.isFinite(n)||n===0?!1:[[0,0],[e,0],[0,A],[e,A]].every(([s,o])=>{let r=(i[6]*s+i[7]*o+i[8])/n;return Number.isFinite(r)&&r>0})}function ah(i){return Fr(i)&&i[6]===0&&i[7]===0&&i[8]!==0&&i[0]/i[8]>0&&i[4]/i[8]>0&&Number.isFinite(Si(i))&&Si(i)!==0}function Nr(i,t){if(i===void 0)return;if(!i||typeof i!="object")throw Error("Invalid capture image transforms");let e=i;if(e.direction!=="reconstruction_to_source"||!Rr(e.reconstruction_size)||!Rr(e.source_size)||!Number.isInteger(t)||t<1||!Array.isArray(e.homographies)||e.homographies.length!==t||!e.homographies.every(A=>oh(A,e.reconstruction_size)))throw Error("Invalid capture image transforms");return{direction:"reconstruction_to_source",reconstruction_size:[...e.reconstruction_size],source_size:[...e.source_size],homographies:e.homographies.map(A=>[...A])}}function Ur(i){if(i!==void 0){if(!ah(i))throw Error("Invalid capture intrinsics");return[...i]}}function Gr(i,t){if(!i||i.version!==1||!Array.isArray(i.objects)||i.objects.length>5e3)throw Error("Invalid analysis layer");for(let e of i.objects)if(typeof e.label!="string"||!/^#[0-9a-f]{6}$/i.test(e.color)||!Number.isInteger(e.first)||!Number.isInteger(e.last)||e.first<0||e.last<e.first||e.last>=t||!Array.isArray(e.boxes)||e.boxes.some(A=>A.length!==10||A.some(n=>!Number.isFinite(n))||A[0]<e.first||A[0]>e.last))throw Error("Invalid analysis object");return i}function es(i){if(i.fullSplat!==void 0&&!/^\/splat\/[a-z0-9-]+\/frame$/.test(i.fullSplat))throw Error("Invalid full splat source");if(i.version!==1&&i.version!==2&&i.version!==3)throw Error("Unsupported exclip version");if(!Number.isFinite(i.duration)||i.duration<=0||i.duration>3600||!Array.isArray(i.gaussians)||i.gaussians.length>1e6||!i.gaussians.length)throw Error("Invalid scene");if(i.gaussians.some(t=>t.length!==12||t.some(e=>!Number.isFinite(e))||t.slice(3,6).some(e=>e<=0)))throw Error("Invalid Gaussians");if(i.camera&&[i.camera.position,i.camera.target].some(t=>!Array.isArray(t)||t.length!==3||t.some(e=>!Number.isFinite(e))))throw Error("Invalid camera");if(i.source_gaussian_count!==void 0&&(!Number.isFinite(i.source_gaussian_count)||i.source_gaussian_count<1||i.source_gaussian_count>1e8))throw Error("Invalid source Gaussian count");for(let t of i.tracks||[])if(t.keys.length<2||t.keys.some((e,A)=>e.length!==4||e.some(n=>!Number.isFinite(n))||A>0&&e[0]<=t.keys[A-1][0]))throw Error("Invalid tracks");if(i.version===2&&(!i.frames?.length||i.frames.length>1e4||i.frames.some((t,e)=>!/^sequence\/\d{6}\.f32$/.test(t.file)||!Number.isInteger(t.count)||t.count<1||t.count>25e4||!Number.isFinite(t.timestamp)||t.timestamp<0||t.timestamp>=i.duration||e>0&&t.timestamp<=i.frames[e-1].timestamp)))throw Error("Invalid sequence frames");if(i.version===3&&(!i.native||i.native.fov<=1||i.native.fov>=179||!i.native.frames.length||i.native.frames.length>1e4||i.native.frames.some((t,e)=>!/^native\/\d{6}\.packed\.gz$/.test(t.file)||!Number.isInteger(t.count)||t.count<1||t.count>2e6||!Number.isFinite(t.timestamp)||t.timestamp<0||t.timestamp>=i.duration||e>0&&t.timestamp<=i.native.frames[e-1].timestamp)))throw Error("Invalid native sequence");if(i.native?.completion){let t=i.native.completion;if(t.file!=="completion/background.packed.gz"||t.count<1||t.count>2e6||!Number.isFinite(t.tan_x)||!Number.isFinite(t.tan_y)||t.tan_x<=0||t.tan_y<=0||!Array.isArray(t.poses)||t.poses.length>1e4||t.poses.some(e=>!Number.isFinite(e.timestamp)||e.transform.length!==7||e.transform.some(A=>!Number.isFinite(A))))throw Error("Invalid completion layer")}if(i.camera_views&&(!Array.isArray(i.camera_views)||i.camera_views.length>12||new Set(i.camera_views.map(t=>t.id)).size!==i.camera_views.length||i.camera_views.some(t=>!/^[-a-z0-9]+$/.test(t.id)||typeof t.label!="string"||[t.position,t.target].some(e=>!Array.isArray(e)||e.length!==3||e.some(A=>!Number.isFinite(A))))))throw Error("Invalid camera views");if(i.native?.capture_poses){let t=i.native.capture_poses;if(!Array.isArray(t)||t.length!==i.native.frames.length||t.some((e,A)=>e.timestamp!==i.native.frames[A].timestamp||e.position.length!==3||e.quaternion.length!==4||[...e.position,...e.quaternion].some(n=>!Number.isFinite(n))||Math.abs(Math.hypot(...e.quaternion)-1)>.01))throw Error("Invalid capture poses")}if(i.native?.splat_format!==void 0&&i.native.splat_format!=="extended"&&i.native.splat_format!=="packed")throw Error("Invalid native splat format");if(i.native?.rasterization){let t=i.native.rasterization;if(!i.native.capture_intrinsics||!Array.isArray(t.reference_size)||t.reference_size.length!==2||t.reference_size.some(e=>!Number.isInteger(e)||e<1||e>16384)||!Number.isFinite(t.covariance_floor)||t.covariance_floor<0||t.covariance_floor>16||typeof t.opacity_compensation!="boolean")throw Error("Invalid native rasterization")}if(i.native&&(i.native.capture_image_transforms=Nr(i.native.capture_image_transforms,i.native.frames.length),i.native.capture_intrinsics=Ur(i.native.capture_intrinsics),i.native.capture_image_transforms&&!i.native.capture_intrinsics))throw Error("Capture image transforms need camera intrinsics");return i}async function gh(i){if(i.size>=4*1024*1024*1024)throw Error("Stream clips above 4 GB from the local server");if(i.name.toLowerCase().endsWith(".safetensors")){let r=await fetch("/splat/import",{method:"POST",headers:{"Content-Type":"application/octet-stream","X-MEMO-Splat":"1"},body:i}),g=await r.json().catch(()=>null);if(!r.ok)throw Error(g?.error||"The local MoVieS renderer is unavailable");if(!g||!/^\/splat\/[a-f0-9]{32}\/frame$/.test(g.source)||!Number.isInteger(g.frames)||g.frames<1||!Number.isFinite(g.fps)||g.fps<1)throw Error("Invalid MoVieS playback information");return{scene:{version:1,name:i.name.replace(/\.safetensors$/i,""),duration:g.frames/g.fps,provenance:"MoVieS 4D Gaussians",gaussians:[],tracks:[],fullSplat:g.source,fullSplatTiming:{frames:g.frames,fps:g.fps}}}}if(i.name.toLowerCase().endsWith(".ply")){if(i.size>512*1024*1024)throw Error("PLY import limit is 512 MB");let r=new Uint8Array(await i.arrayBuffer()),{PLYLoader:g}=await Promise.resolve().then(()=>(Tr(),Lr)),a=new g;a.setCustomPropertyNameMapping({scale:["scale_0","scale_1","scale_2"],dc:["f_dc_0","f_dc_1","f_dc_2"],opacity:["opacity"]});let c=a.parse(r.buffer),l=c.getAttribute("position"),u=c.getAttribute("scale"),C=c.getAttribute("dc"),f=c.getAttribute("opacity");if(!u||!C||!f)throw Error("PLY must contain standard 3DGS scale, opacity and f_dc attributes");let B=[],d=Math.max(1,Math.ceil(l.count/1e5));for(let p=0;p<l.count;p+=d){let x=Math.exp(Math.min(5,Math.max(u.getX(p),u.getY(p),u.getZ(p))));B.push([l.getX(p),-l.getY(p),-l.getZ(p),x,x,x,...[C.getX(p),C.getY(p),C.getZ(p)].map(Q=>Math.max(0,Math.min(1,.5+.2820947918*Q))),1/(1+Math.exp(-f.getX(p))),0,.5])}return c.dispose(),{scene:es({version:1,name:i.name,duration:5,provenance:"3DGS PLY import: SHARP/OpenCV coordinates assumed; isotropic DC-color approximation.",gaussians:B,tracks:[],camera:{position:[0,0,0],target:[0,0,-1]}})}}let t=await rr(i),e=es(JSON.parse(Ee(await t.read("scene.json")))),A=e.native?.container;if(e.version===3&&t.has(e.native.frames[0].file))if(e.version===3&&(A?.layout==="ultra-v1"||A?.layout==="ultra-v2"||A?.layout==="ultra-v3"||A?.layout==="ultra-v4")){if(e.native.splat_format!=="extended")throw Error("Invalid Ultra format");let r=ln(g=>t.read(g),A.geometryCount,A.layout!=="ultra-v1",A.layout==="ultra-v3"||A.layout==="ultra-v4"?e.native.rasterization?.reference_size:void 0,A.layout==="ultra-v4");e.loadNativeFrame=ve(async g=>{let a=e.native.frames[g];return r(a.file,a.count,g)},16)}else if(e.version===3&&A?.shuffle){let r=e.native.frames[0].count,g=hn(a=>t.read(e.native.frames[a].file),r,Number(A.key)||0);e.loadNativeFrame=ve(g,48)}else e.version===3&&(e.loadNativeFrame=ve(async r=>{let g=e.native.frames[r];return uA(await t.read(g.file),g.count,e.native.splat_format==="extended"?8:4)},16));{let r=e.native?.layers;r?.kind==="world"&&typeof r.environment=="string"&&/^[a-z0-9/._-]+$/.test(r.environment)&&t.has(r.environment)&&(e.loadEnvironment=async()=>{if(A?.layout==="ultra-v2"||A?.layout==="ultra-v3"||A?.layout==="ultra-v4")return ln(l=>t.read(l),0,!0)(r.environment,r.count);let g=await t.read(r.environment),a=e.native.splat_format==="extended"?8:4,c=new DataView(g.buffer,g.byteOffset+g.byteLength-4,4).getUint32(0,!0);return uA(g,c/(a*4),a)})}{let r=e.native?.imagined;r?.model==="propainter"&&typeof r.file=="string"&&/^[a-z0-9/._-]+$/.test(r.file)&&t.has(r.file)&&(e.loadImagined=async()=>uA(await t.read(r.file),r.count,e.native.splat_format==="extended"?8:4))}if(e.native?.completion){let r;e.loadCompletion=()=>r??=(async()=>{let g=e.native.completion;return uA(await t.read(g.file),g.count)})()}e.version===2&&(e.loadFrame=ve(async r=>{let g=e.frames[r],a=await t.read(g.file);return kr(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength),g.count)}));{let r=e.native?.fill,g=a=>"fill/"+e.native.frames[a].file.split("/").pop();r?.dir==="fill"&&t.has(g(0))&&(e.loadFill=r.shuffle?ve(hn(a=>t.read(g(a)),r.count,0),48):ve(async a=>uA(await t.read(g(a)),r.count),16))}{let r=e.native?.mesh;if(r){let g=_r(r,e.native.frames.length);t.has(Xn(g,0))&&t.has(jn(g,0))&&(e.mesh=g,g.plate&&!t.has(`${g.plate.dir}/000000.jpg`)&&delete g.plate,e.loadMeshFrame=ve(a=>br(g,a,c=>t.read(c)),24))}}let s=e.native?.analysis;s?.file==="analysis/objects3d.json"&&t.has(s.file)&&(e.analysis=Gr(JSON.parse(Ee(await t.read(s.file))),e.native.frames.length));let o=e.audio&&t.has(e.audio)?URL.createObjectURL(new Blob([(await t.read(e.audio)).slice().buffer])):void 0;return{scene:e,audio:o}}function kr(i,t){if(i.byteLength!==t*48)throw Error("Invalid sequence frame size");let e=new Float32Array(i);if(e.some(A=>!Number.isFinite(A)))throw Error("Nonfinite sequence frame");return Array.from({length:t},(A,n)=>Array.from(e.subarray(n*12,n*12+12)))}function ve(i,t=4){let e=new Map;return A=>(e.has(A)||(e.set(A,i(A)),e.size>t&&e.delete(e.keys().next().value)),e.get(A))}async function uA(i,t,e=4){if(e!==4&&e!==8)throw Error("Invalid native splat encoding");let A=t*e,n=A*4;if(i.length<18||!Number.isInteger(t)||t<1||t>2e6)throw Error("Invalid packed splat frame");if(new DataView(i.buffer,i.byteOffset+i.length-4,4).getUint32(0,!0)!==n)throw Error("Invalid packed splat size");if(typeof DecompressionStream<"u"){let r=await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();if(r.byteLength!==n)throw Error("Invalid packed splat size");return new Uint32Array(r,0,A)}let o=Ce(i,{out:new Uint8Array(n)});return new Uint32Array(o.buffer,o.byteOffset,A)}function ch(i,t){let e=0,A=i.length;for(;e<A;){let n=e+A>>>1;i[n].timestamp<=t?e=n+1:A=n}return Math.max(0,e-1)}function lh(i,t){if(t<=i[0][0])return i[0].slice(1);for(let e=1;e<i.length;e++)if(t<=i[e][0]){let A=i[e-1],n=i[e],s=(t-A[0])/(n[0]-A[0]);return A.slice(1).map((o,r)=>o+(n[r+1]-o)*s)}return i[i.length-1].slice(1)}return Da(hh);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
