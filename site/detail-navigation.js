document.addEventListener('click',event=>{
  const link=event.target.closest('a[href*="index.html#"]');
  if(!link||event.ctrlKey||event.metaKey||event.shiftKey)return;
  try{sessionStorage.setItem('portfolio-entry-anchor',link.hash);}catch{}
});
