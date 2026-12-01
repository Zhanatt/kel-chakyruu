(function(){
const I=window.INV,D=new Date(I.date),M=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'],W=['жекшемби','дүйшөмбү','шейшемби','шаршемби','бейшемби','жума','ишемби'],p=n=>String(n).padStart(2,'0');
const off2=()=>(D.getDay()+6)%7;const $=s=>document.querySelector(s);
// кочкор мүйүз
window.hornD=(function(){let d='';for(const m of[-1,1]){let q='M50 84 L50 46';for(let i=0;i<=70;i++){const t=i/70,a=(m>0?Math.PI:0)+m*t*1.3*2*Math.PI,r=23*(1-t*.78);q+=' L'+(50+m*23+Math.cos(a)*r).toFixed(1)+' '+(46+Math.sin(a)*r).toFixed(1)}d+=q}return d})();
window.horn=sw=>`<svg class="horn" viewBox="0 12 100 80"><path d="${hornD}" fill="none" stroke="currentColor" stroke-width="${sw||6}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const off=(new Date(D.getFullYear(),D.getMonth(),1).getDay()+6)%7,n=new Date(D.getFullYear(),D.getMonth()+1,0).getDate();
let cal=['Дш','Шш','Шр','Бш','Жм','Иш','Жк'].map(x=>`<b>${x}</b>`).join('')+'<i></i>'.repeat(off);for(let i=1;i<=n;i++)cal+=`<span${i==D.getDate()?' class="on"':''}>${i}</span>`;
window.HEART='<svg class="hrt" viewBox="0 0 60 54"><path d="M30 51C10 36 3 26 4 15 5 5 20-1 30 13 38 0 55 4 56 16c1 12-9 22-27 35" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const WD=['Жк','Дш','Шш','Шр','Бш','Жм','Иш'],dd=(k)=>new Date(D.getFullYear(),D.getMonth(),D.getDate()+k);
const S={
week:()=>`<section class="week rv"><h2>${I.dateTitle||'Той күнү'}</h2><div class="wk">${[...Array(7)].map((_,i)=>{const x=dd(i-off2());return `<div class="${x.getDate()==D.getDate()?'on':''}"><b>${WD[x.getDay()]}</b><span>${x.getDate()}</span></div>`}).join('')}</div><div class="mon">${M[D.getMonth()]} ${D.getFullYear()}</div><div class="wd">саат ${p(D.getHours())}:${p(D.getMinutes())}</div></section>`,
three:()=>`<section class="three rv"><div class="th"><b>${M[D.getMonth()]}</b><b>${D.getFullYear()}</b></div><div class="td">${[-1,0,1].map(k=>{const x=dd(k);return `<div class="${k?'':'on'}"><i>${W[x.getDay()]}</i><span>${k?'':HEART}${x.getDate()}</span></div>`}).join('')}</div><div class="wd">саат ${p(D.getHours())}:${p(D.getMinutes())}</div></section>`,
hello:()=>`<section class="hello rv">${horn()}<h2>${I.helloTitle}</h2><p>${I.hello}</p>${I.host?`<div class="host"><small>${I.hostLabel||'Той ээлери'}</small><strong>${I.host}</strong></div>`:''}</section>`,
date:()=>`<section class="date rv"><h2>${I.dateTitle||'Той күнү'}</h2><div class="big"><span>${p(D.getDate())}</span><span>${p(D.getMonth()+1)}</span><span>${D.getFullYear()}</span></div><div class="mon">${M[D.getMonth()]}</div><div class="cal">${cal}</div><div class="wd">${W[D.getDay()]}, саат ${p(D.getHours())}:${p(D.getMinutes())}</div></section>`,
timer:()=>`<section class="timer rv"><h2>${I.timerTitle||'Тойго чейин'}</h2><div class="cd"><div><b data-d>0</b><i>күн</i></div><div><b data-h>0</b><i>саат</i></div><div><b data-m>0</b><i>мүнөт</i></div><div><b data-s>0</b><i>секунд</i></div></div></section>`,
prog:()=>`<section class="prog rv"><h2>${I.progTitle||'Тойдун тартиби'}</h2><ol>${I.prog.map(x=>`<li><time>${x[0]}</time><span>${x[1]}</span></li>`).join('')}</ol></section>`,
place:()=>`<section class="place rv"><h2>${I.placeTitle||'Дарек'}</h2><h3>${I.place}</h3><p>${I.addr}</p><a class="btn" href="https://2gis.kg/bishkek" target="_blank" rel="noopener">Картадан көрүү</a></section>`,
dress:()=>`<section class="dress rv"><h2>Кийим</h2><p>${I.dress.t}</p><div>${I.dress.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div></section>`,
rsvp:()=>`<section class="rsvp rv"><h2>${I.rsvpTitle||'Келесизби?'}</h2><form><input placeholder="Аты-жөнүңүз" required><label><input type="radio" name="a" checked><span>Келем</span></label><label><input type="radio" name="a"><span>Жубайым менен келем</span></label><label><input type="radio" name="a"><span>Келе албайм</span></label><button class="btn">Жөнөтүү</button></form><div class="ok">Рахмат!<small>Бул үлгү, жооп эч жакка жөнөтүлгөн жок</small></div></section>`,
end:()=>`<footer class="rv"><p class="demo">Бул үлгү. Аты-жөндөр ойдон чыгарылган</p><a href="https://wa.me/996703170304">Ушундай чакыруу керекпи? WhatsApp 0703 170 304</a></footer>`};
$('#app').innerHTML=I.order.map(k=>k[0]=='<'?k:S[k]()).join('');
document.querySelectorAll('[data-horn]').forEach(e=>e.innerHTML=horn(e.dataset.horn));
function t(){let x=Math.max(0,(D-Date.now())/1000|0);const q=(k,v)=>{const e=$('[data-'+k+']');if(e)e.textContent=p(v)};q('d',x/86400|0);q('h',(x%86400)/3600|0);q('m',(x%3600)/60|0);q('s',x%60)}t();setInterval(t,1000);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.06});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const f=$('.rsvp form');if(f)f.onsubmit=e=>{e.preventDefault();$('.rsvp').classList.add('done')};
const c=$('.cover');document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{if(c.classList.contains('open'))return;c.classList.add('open');setTimeout(()=>{document.body.classList.remove('lock');c.classList.add('gone')},I.openMs||1400)}));
if(location.hash=='#open'){c.style.display='none';document.body.classList.remove('lock');document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))}
})();
