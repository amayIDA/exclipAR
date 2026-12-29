const names=['Wildflower Meadow','Last Light','Beneath the Falls','A Quiet Seat','By the River','The High Valley','Homeward'];
const counts=[67,49,47,50,45,51,40];
const $=id=>document.getElementById(id);
const nav=document.querySelector('nav');
const slides=names.map((name,i)=>{
 const b=document.createElement('button');
 b.title=name;b.setAttribute('aria-label',name);
 b.innerHTML='<img src="images/'+(i+1)+'.jpg" alt=""><span>0'+(i+1)+'</span>';
 b.onclick=()=>select(i);nav.append(b);return b;
});
function select(i){
 const n=i+1;
 $('land').src='images/'+n+'.jpg';
 $('number').textContent='0'+n+' / 07';
 $('title').textContent=names[i];
 $('duration').textContent=(counts[i]/30).toFixed(2)+' s  ·  30 fps';
 $('enter').href='view.html?s='+n;
 $('ar').href='view.html?s='+n+'&ar=1';
 $('download').href='clips/alpine-0'+n+'.mp4';
 slides.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 slides[i].scrollIntoView({block:'nearest',inline:'nearest'});
 history.replaceState(null,'','#'+n);
}
select(Math.max(0,Math.min(6,(parseInt(location.hash.slice(1))||1)-1)));
$('help').onclick=()=>document.querySelector('dialog').showModal();
$('close').onclick=()=>document.querySelector('dialog').close();
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog').open||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();select((Number(location.hash.slice(1))+ (e.key==='ArrowLeft'?5:7))%7);
});
