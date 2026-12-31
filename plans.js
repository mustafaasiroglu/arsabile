(() => {
  const scene=document.querySelector('#scene'), plans=document.querySelector('#plan-view');
  const open=document.querySelector('#open-plans'), close=document.querySelector('#close-plans');
  const tabs=[...document.querySelectorAll('.plan-tabs button')];
  function showPlans(visible) {
    scene.hidden=visible;
    plans.hidden=!visible;
    if(visible) {
      window.scrollTo(0,0);
      tabs.find(button=>button.getAttribute('aria-pressed')==='true').focus();
    } else {
      document.dispatchEvent(new Event('scene-visible'));
      open.focus();
    }
  }
  open.addEventListener('click',()=>showPlans(true));
  close.addEventListener('click',()=>showPlans(false));
  for(const button of tabs) button.addEventListener('click',()=>{
    for(const item of tabs) {
      item.setAttribute('aria-pressed',String(item===button));
      document.getElementById(item.getAttribute('aria-controls')).hidden=item!==button;
    }
  });
})();
