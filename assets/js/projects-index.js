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

;

(function(){const b=document.getElementById('menuToggle'),n=document.getElementById('nav');if(!b||!n)return;b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o));b.textContent=o?'✕':'☰'});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰'}))})();
