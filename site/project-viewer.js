(() => {
  const projects = window.PORTFOLIO_PROJECTS;
  if (!projects) return;
  const original = document.querySelector('.editorial-header');
  const overlay = document.createElement('section');
  overlay.className = 'project-overlay';
  overlay.hidden = true;
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-labelledby','viewer-title');
  const nav = original.cloneNode(true);
  nav.classList.add('floating-header','project-nav');
  nav.inert = false;
  const windowEl = document.createElement('div');
  windowEl.className = 'project-window';
  windowEl.innerHTML = '<header class="project-toolbar"><div><p data-viewer-category></p><h1 id="viewer-title"></h1></div><div class="project-toolbar-actions"><span class="project-pages"></span><button type="button" class="project-close" aria-label="关闭作品"><span aria-hidden="true">×</span></button></div></header><div class="project-scroll" tabindex="0" aria-label="作品图片，可上下滚动"><div class="project-gallery"></div></div>';
  overlay.append(nav,windowEl);
  document.body.append(overlay);
  let previousFocus;
  let previousUrl;
  const inertState = new Map();
  function open(id, push = true, source = null) {
    const project = projects[id];
    if (!project) return;
    if (overlay.hidden) {
      previousFocus = source || document.activeElement;
      previousUrl = location.href;
      [...document.body.children].forEach(el=>{
        if (el === overlay || el.tagName === 'SCRIPT') return;
        inertState.set(el,el.inert);
        el.inert = true;
      });
    }
    overlay.querySelector('#viewer-title').textContent = project.title;
    overlay.querySelector('[data-viewer-category]').textContent = project.category;
    overlay.querySelector('.project-pages').textContent = project.images.length + ' PAGES';
    const gallery = overlay.querySelector('.project-gallery');
    gallery.replaceChildren(...project.images.map((item,i)=>{
      const img = new Image();
      img.src = item.src;img.alt = item.alt;img.width = item.width;img.height = item.height;
      img.loading = i ? 'lazy' : 'eager';img.decoding = 'async';
      return img;
    }));
    overlay.hidden = false;
    document.body.classList.add('project-viewer-open');
    overlay.querySelector('.project-scroll').scrollTop = 0;
    overlay.querySelector('.project-close').focus({preventScroll:true});
    if (push) history.pushState({portfolioProject:id},'', '#project/'+id);
  }
  function dismiss() {
    overlay.hidden = true;
    document.body.classList.remove('project-viewer-open');
    inertState.forEach((value,el)=>{el.inert=value;});inertState.clear();
    const returnFocus = previousFocus;
    setTimeout(()=>returnFocus?.focus({preventScroll:true}),0);
    overlay.querySelector('.project-gallery').replaceChildren();
  }
  function close() {
    if (history.state?.portfolioProject) history.back();
    else {history.replaceState(null,'',previousUrl || '#works');dismiss();}
  }
  document.addEventListener('click',event=>{
    const link = event.target.closest('a[href^="work/"]');
    if (!link || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const id = link.getAttribute('href').split('/').pop().replace('.html','');
    if (!projects[id]) return;
    event.preventDefault();open(id,true,link);
  });
  overlay.querySelector('.project-close').addEventListener('click',close);
  overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
  nav.addEventListener('click',event=>{
    if (!event.target.closest('a')) return;
    history.replaceState(null,'',previousUrl || '#works');
    dismiss();
  });
  overlay.addEventListener('keydown',event=>{
    if (event.key==='Escape') {event.preventDefault();close();}
    if (event.key!=='Tab') return;
    const focusable=[...overlay.querySelectorAll('a[href],button,[tabindex="0"]')];
    const first=focusable[0],last=focusable.at(-1);
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  addEventListener('popstate',()=>{
    const id=location.hash.match(/^#project\/(.+)$/)?.[1];
    if(id&&projects[id])open(id,false);
    else if(!overlay.hidden)dismiss();
  });
  const initial=location.hash.match(/^#project\/(.+)$/)?.[1];
  if(initial&&projects[initial])open(initial,false);
})();
