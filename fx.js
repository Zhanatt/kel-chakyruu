// движение при прокрутке: data-p параллакс, data-r вращение, data-sw покачивание
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const A=[...document.querySelectorAll('[data-p]')],R=[...document.querySelectorAll('[data-r]')],W=[...document.querySelectorAll('[data-sw]')];
let y=scrollY,ang=0,v=0;
function f(){const dy=scrollY-y;y=scrollY;v+=-dy*.045-ang*.035;v*=.93;ang=Math.max(-14,Math.min(14,ang+v));
for(const e of A){const r=e.parentElement.getBoundingClientRect();if(r.bottom<-300||r.top>innerHeight+300)continue;e.style.translate='0 '+((r.top+r.height/2-innerHeight/2)*-e.dataset.p).toFixed(1)+'px'}
for(const e of R)e.style.rotate=(y*e.dataset.r).toFixed(2)+'deg';
for(const e of W)e.style.rotate=(ang*e.dataset.sw+Math.sin(performance.now()/1400+(e.offsetLeft||0))*1.3).toFixed(2)+'deg';
requestAnimationFrame(f)}f()})();
