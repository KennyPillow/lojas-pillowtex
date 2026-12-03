(()=>{
const root=document.getElementById('campaign-carousel'),track=root.querySelector('.campaign-track'),slides=[...root.querySelectorAll('.campaign-slide')],dots=[...root.querySelectorAll('.campaign-dot')],pause=root.querySelector('.campaign-pause');
let current=0,timer,start=null,swiped=false,userPaused=false,hover=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function stop(){clearInterval(timer)}
function play(){stop();if(!userPaused&&!hover&&!document.hidden&&!reduced.matches&&!root.contains(document.activeElement))timer=setInterval(()=>show(current+1),5000)}
function show(n){current=(n+slides.length)%slides.length;track.style.transform=`translateX(-${current*100}%)`;slides.forEach((s,i)=>{s.inert=i!==current;s.setAttribute('aria-hidden',String(i!==current))});dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===current)));play()}
dots.forEach((d,i)=>d.onclick=()=>show(i));root.querySelector('.campaign-prev').onclick=()=>show(current-1);root.querySelector('.campaign-next').onclick=()=>show(current+1);
pause.onclick=()=>{userPaused=!userPaused;pause.textContent=userPaused?'▶':'Ⅱ';pause.setAttribute('aria-label',userPaused?'Retomar banners':'Pausar banners');pause.setAttribute('aria-pressed',String(userPaused));play()};
root.addEventListener('mouseenter',()=>{hover=true;stop()});root.addEventListener('mouseleave',()=>{hover=false;play()});root.addEventListener('focusin',stop);root.addEventListener('focusout',()=>setTimeout(()=>{if(!root.contains(document.activeElement))play()},0));document.addEventListener('visibilitychange',play);reduced.addEventListener('change',play);
root.addEventListener('touchstart',e=>{if(e.touches.length===1){start={x:e.touches[0].clientX,y:e.touches[0].clientY};swiped=false;stop()}},{passive:true});root.addEventListener('touchend',e=>{if(start){const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){swiped=true;show(current+(dx<0?1:-1))}start=null}play()},{passive:true});root.addEventListener('touchcancel',()=>{start=null;play()},{passive:true});
root.addEventListener('click',e=>{if(swiped){e.preventDefault();swiped=false;return}const link=e.target.closest('[data-offer]');if(link){e.preventDefault();openOffer(link.dataset.offer)}});
function openOffer(key){
const target={promo:{group:'Colchões',id:6,width:'1,38'},travesseiro:{group:'Travesseiros',id:103},sofa:{group:'Sofás',id:301}}[key];if(!target)return;
productGroup=target.group;category=target.width||'Todos';renderGroups();renderFilters();if(target.group==='Colchões')document.querySelector('[data-mode="all"]').click();else render();
const card=grid.querySelector(`[data-product-id="${target.id}"]`);if(!card)return;
const config=card.querySelector('.catalog-config');if(config){config.value='0';config.dispatchEvent(new Event('change'))}
if(key==='sofa'){const p=accessories.find(p=>p.id===301),size=card.querySelector('.accessory-size');size.value=String(p.variants.findIndex(v=>v.measure==='Largura 2,20 m'));size.dispatchEvent(new Event('change'));const color=card.querySelector('.sofa-color');color.value='09';color.dispatchEvent(new Event('change'))}
card.id='oferta-'+key;history.replaceState(null,'','#oferta-'+key);card.classList.add('campaign-target');card.scrollIntoView({behavior:reduced.matches?'auto':'smooth',block:'start'});card.setAttribute('tabindex','-1');card.focus({preventScroll:true});setTimeout(()=>card.classList.remove('campaign-target'),2500);
}
show(0);
})();
