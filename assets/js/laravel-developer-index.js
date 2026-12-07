(function(){
 const toggle=document.getElementById('menuToggle');
 const nav=document.getElementById('nav');
 if(!toggle||!nav)return;
 toggle.addEventListener('click',function(){
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'✕':'☰';
 });
 nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰';});});
})();
