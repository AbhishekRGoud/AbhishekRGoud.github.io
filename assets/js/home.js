(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MF57F5N8');

;

(() => {
  const body=document.body;
  // Fail-safe reveal: remove the intro overlay even if another script feature fails.
  const revealPortfolio=()=>{body.classList.remove("loading");body.classList.add("ready");const preloader=document.getElementById("preloader");if(preloader){preloader.style.opacity="0";preloader.style.visibility="hidden";preloader.style.pointerEvents="none";}};
  setTimeout(revealPortfolio,1800);
  window.addEventListener("pageshow",revealPortfolio,{once:true});

  window.addEventListener("load",()=>setTimeout(()=>{body.classList.remove("loading");body.classList.add("ready");},650));
  setTimeout(()=>{body.classList.remove("loading");body.classList.add("ready");},2200);


  const contactModal=document.getElementById("contactModal");
  const contactForm=document.getElementById("portfolioContactForm");
  const contactSuccess=document.getElementById("contactSuccess");
  const submitButton=contactForm?.querySelector('button[type="submit"]');
  const formStartedAt=document.getElementById("contactFormStartedAt");
  const enquiryType=document.getElementById("modal-enquiry-type");
  const subjectInput=document.getElementById("modal-subject");
  const enquiryPrefixes={job:"[Job role] ",freelance:"[Freelance project] ",team:"[Full team project] "};
  const setEnquiryType=value=>{if(!enquiryType)return;enquiryType.value=Object.prototype.hasOwnProperty.call(enquiryPrefixes,value)?value:"job";if(subjectInput)subjectInput.maxLength=160-enquiryPrefixes[enquiryType.value].length;};
  const requestedType=new URLSearchParams(window.location.search).get("type");
  enquiryType?.addEventListener("change",()=>setEnquiryType(enquiryType.value));
  setEnquiryType(requestedType);
  const turnstileContainer=document.getElementById("portfolioTurnstile");
  const WORKER_CONTACT_URL="https://abhishek-portfolio-contact.abhigoudtesting.workers.dev/api/contact";
  let turnstileWidgetId=null;
  const renderContactTurnstile=()=>{
    if(!contactModal?.classList.contains("open")||!window.turnstile||!turnstileContainer||turnstileWidgetId!==null)return;
    turnstileWidgetId=window.turnstile.render("#portfolioTurnstile",{
      sitekey:"0x4AAAAAAGf9veYCXT49GYKl",
      action:"contact",
      theme:"dark",
      size:"flexible",
      "expired-callback":()=>{const status=document.getElementById("contactFormStatus");if(status)status.textContent="Security verification expired. Please complete the challenge again.";},
      "error-callback":()=>{const status=document.getElementById("contactFormStatus");if(status)status.textContent="Security verification could not load. Please refresh the page and try again.";}
    });
  };
  // The Turnstile script is deferred. Retry rendering after it has loaded if
  // the visitor opened the modal before the API became available.
  window.addEventListener("load",renderContactTurnstile);
  let previousFocus=null;
  const openContact=()=>{if(!contactModal)return;setEnquiryType(new URLSearchParams(window.location.search).get("type")||"job");previousFocus=document.activeElement;contactModal.classList.add("open");contactModal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");const dialog=contactModal.querySelector(".modal-dialog");if(dialog)dialog.scrollTop=0;if(formStartedAt)formStartedAt.value=String(Date.now());renderContactTurnstile();setTimeout(()=>document.getElementById("modal-name")?.focus({preventScroll:true}),120);};
  const closeContact=()=>{if(!contactModal)return;contactModal.classList.remove("open");contactModal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");if(previousFocus&&previousFocus.focus)previousFocus.focus();};
  document.querySelectorAll("[data-open-contact]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();openContact();}));
  document.querySelectorAll("[data-close-contact]").forEach(el=>el.addEventListener("click",closeContact));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&contactModal?.classList.contains("open"))closeContact();});
  if(contactForm){contactForm.addEventListener("submit",async event=>{
    event.preventDefault();
    const file=document.getElementById("modal-file")?.files?.[0];
    if(file){const allowed=/\.(pdf|doc|docx|txt)$/i.test(file.name);if(!allowed||file.size>=4*1024*1024){alert(!allowed?"Please attach a PDF, DOC, DOCX or TXT file.":"Please keep the attachment smaller than 4 MB.");return;}}
    const status=document.getElementById("contactFormStatus");
    if(!window.turnstile||turnstileWidgetId===null){if(status)status.textContent="Security verification is still loading. Please wait a moment and try again.";return;}
    if(submitButton){submitButton.disabled=true;submitButton.textContent="SENDING…";}
    if(status)status.textContent="Verifying and sending your enquiry…";
    try{
      const formData=new FormData(contactForm);
      const selectedType=enquiryType?.value||"job";
      const subject=(subjectInput?.value||"").trim();
      formData.set("subject",(enquiryPrefixes[selectedType]||enquiryPrefixes.job)+subject);
      const phoneInput=document.getElementById("modal-phone");
      const countryCode=document.getElementById("phone-country")?.value||"+91";
      const enteredPhone=(phoneInput?.value||"").trim();
      formData.set("phone",enteredPhone.startsWith("+")?enteredPhone:countryCode+" "+enteredPhone);
      const response=await fetch(WORKER_CONTACT_URL,{method:"POST",body:formData,headers:{Accept:"application/json"}});
      const result=await response.json().catch(()=>({}));
      if(!response.ok||result.ok!==true)throw new Error(result.message||"We couldn’t submit your enquiry. Please try again.");
      contactForm.hidden=true;
      contactSuccess.hidden=false;
    }catch(error){
      if(status)status.textContent=error.message||"Unable to send your enquiry. Please try again.";
      if(window.turnstile&&turnstileWidgetId!==null)window.turnstile.reset(turnstileWidgetId);
      if(formStartedAt)formStartedAt.value=String(Date.now());
      if(submitButton){submitButton.disabled=false;submitButton.textContent="➤ SEND ENQUIRY";}
    }
  });}


  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

  const canvas=document.createElement("canvas");
  canvas.id="network";
  const hero=document.querySelector(".hero-visual");
  hero.prepend(canvas);
  const ctx=canvas.getContext("2d");
  let points=[],w=0,h=0,raf=0;
  const resize=()=>{const rect=hero.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);w=rect.width;h=rect.height;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:42},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.6+.5}));};
  const draw=()=>{ctx.clearRect(0,0,w,h);for(const p of points){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(119,218,242,.55)";ctx.fill();}
    for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);if(d<105){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle="rgba(119,171,229,"+(1-d/105)*.16+")";ctx.lineWidth=.7;ctx.stroke();}}
    raf=requestAnimationFrame(draw);};
  if(ctx){resize();draw();window.addEventListener("resize",resize,{passive:true});}
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(ctx)draw();});


  const blogGrid=document.getElementById("blog-grid"),blogStatus=document.getElementById("blog-status");
  if(blogGrid&&blogStatus){
    fetch("/data/linkedin-posts.json?v="+Date.now(),{headers:{Accept:"application/json"}})
      .then(response=>{if(!response.ok)throw new Error("Blog feed "+response.status);return response.json();})
      .then(payload=>{
        const posts=Array.isArray(payload.posts)?payload.posts:[];
        blogStatus.textContent=posts.length+" PUBLISHED ENGINEERING NOTES";
        if(!posts.length){blogGrid.innerHTML='<div class="blog-empty">The next engineering note will appear here after it is published on LinkedIn.</div>';return;}
        blogGrid.innerHTML=posts.slice(0,12).map(post=>{
          const date=post.date?new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(post.date)):"";
          const tags=Array.isArray(post.tags)?post.tags:[];
          return '<article class="blog-card"><div class="blog-meta"><span>ENGINEERING JOURNAL</span><span>'+escapeHTML(date)+'</span></div><h3>'+escapeHTML(post.title||"Engineering note")+'</h3><p>'+escapeHTML(post.excerpt||post.content||"")+'</p><div class="blog-tags">'+tags.slice(0,5).map(tag=>'<span>'+escapeHTML(tag)+'</span>').join("")+'</div><div class="blog-actions"><a href="'+escapeHTML(post.linkedinUrl||"https://www.linkedin.com/in/abhishek-goud-636404135/recent-activity/all/")+'" target="_blank" rel="noreferrer">READ ORIGINAL ON LINKEDIN ↗</a><span class="blog-meta">'+escapeHTML(post.readTime||"")+'</span></div></article>';
        }).join("");
      }).catch(()=>{blogStatus.textContent="ENGINEERING JOURNAL TEMPORARILY UNAVAILABLE";blogGrid.innerHTML='<div class="blog-empty">The journal could not be loaded right now. Please visit <a href="https://www.linkedin.com/in/abhishek-goud-636404135/recent-activity/all/" target="_blank" rel="noreferrer">LinkedIn ↗</a> to read the latest posts.</div>';});
  }

  const grid=document.getElementById("repo-grid"),status=document.getElementById("repo-status");
  const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  fetch("https://api.github.com/users/AbhishekRGoud/repos?sort=updated&per_page=100",{headers:{Accept:"application/vnd.github+json"}})
    .then(response=>{if(!response.ok)throw new Error("GitHub API "+response.status);return response.json();})
    .then(repos=>{
      const list=repos.filter(r=>!r.archived&&!r.fork&&r.name.toLowerCase()!=="abhishekrgoud").sort((a,b)=>new Date(b.pushed_at||b.updated_at)-new Date(a.pushed_at||a.updated_at)).slice(0,6);
      status.textContent=list.length+" PUBLIC REPOSITORIES FOUND";
      if(!list.length){grid.innerHTML='<div class="repo-empty">No public repositories found.</div>';return;}
      grid.innerHTML=list.map((r,i)=>{
        const date=new Intl.DateTimeFormat("en",{month:"short",year:"numeric"}).format(new Date(r.pushed_at||r.updated_at));
        const label=r.fork?"FORK / UPSTREAM":"PUBLIC REPOSITORY";
        return '<a class="repo-card" href="'+escapeHTML(r.html_url)+'" target="_blank" rel="noreferrer"><div class="repo-meta-top"><span>0'+(i+1)+' / '+label+'</span><span>↗</span></div><h3>'+escapeHTML(r.name.replace(/[-_]/g," "))+'</h3><p>'+escapeHTML(r.description||"Open this repository to explore its code, documentation, and history.")+'</p><div class="repo-labels"><span>'+escapeHTML(r.language||"Source")+'</span><span>Updated '+date+'</span></div><div class="repo-bottom"><span>INSPECT REPOSITORY</span><span>↗</span></div></a>';
      }).join("");
    }).catch(()=>{status.textContent="GITHUB API TEMPORARILY UNAVAILABLE";grid.innerHTML='<div class="repo-empty">Repository data could not be loaded right now. <a href="https://github.com/AbhishekRGoud?tab=repositories">Visit GitHub directly ↗</a></div>';});
})();
