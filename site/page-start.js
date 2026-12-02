/* Opening/reloading the homepage starts with the hero. Explicit detail-page returns keep their target. */
(() => {
  let requested;
  try { requested=sessionStorage.getItem('portfolio-entry-anchor');sessionStorage.removeItem('portfolio-entry-anchor'); } catch {}
  const navigation=performance.getEntriesByType('navigation')[0];
  if(navigation?.type==='back_forward')return;
  if(requested&&requested===location.hash){
    addEventListener('load',()=>requestAnimationFrame(()=>{
      const target=document.getElementById(requested.slice(1));
      if(target){
        const offset=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'))+20;
        scrollTo({top:target.getBoundingClientRect().top+scrollY-offset,behavior:'instant'});
      }
    }),{once:true});
    return;
  }
  history.scrollRestoration='manual';
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  let interacted=false;
  ['wheel','pointerdown','keydown','touchstart'].forEach(type=>addEventListener(type,()=>{interacted=true;},{once:true,passive:true}));
  const top=()=>{if(!interacted)scrollTo({top:0,left:0,behavior:'instant'});};
  top();addEventListener('load',top,{once:true});addEventListener('pageshow',top,{once:true});
})();
