const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const grid=document.getElementById("post-grid"),status=document.getElementById("post-status");
fetch("/data/linkedin-posts.json",{headers:{Accept:"application/json"}}).then(r=>{if(!r.ok)throw new Error("Feed unavailable");return r.json()}).then(data=>{
 const posts=Array.isArray(data.posts)?data.posts:[];
 status.textContent=posts.length+" PUBLISHED LINKEDIN POSTS";
 if(!posts.length){grid.innerHTML='<div class="empty">No LinkedIn posts have been mirrored yet.</div>';return}
 grid.innerHTML=posts.map(post=>{
  const date=post.date?new Intl.DateTimeFormat("en-IN",{day:"2-digit",month:"long",year:"numeric"}).format(new Date(post.date)):"";
  const tags=Array.isArray(post.tags)?post.tags:[];
  const body=post.content||post.excerpt||"";
  const url=post.linkedinUrl||"https://www.linkedin.com/in/abhishek-goud-636404135/recent-activity/all/";
  return '<article class="post"><div class="post-meta"><span>LINKEDIN UPDATE</span><span>'+escapeHTML(date)+'</span></div><h2>'+escapeHTML(post.title||"Engineering update")+'</h2><p class="post-excerpt">'+escapeHTML(post.excerpt||"")+'</p><div class="post-content">'+escapeHTML(body)+'</div><div class="tags">'+tags.map(t=>'<span>'+escapeHTML(t)+'</span>').join("")+'</div><div class="post-actions"><a href="'+escapeHTML(url)+'" target="_blank" rel="noopener noreferrer">VIEW ORIGINAL ON LINKEDIN ↗</a></div></article>';
 }).join("");
}).catch(()=>{status.textContent="LINKEDIN FEED UNAVAILABLE";grid.innerHTML='<div class="empty">The feed could not be loaded. Please try again later or visit the LinkedIn profile directly.</div>'});
