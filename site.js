fetch('campaign.json').then(r=>r.json()).then(d=>{
 const app=document.querySelector('#app'), photos=d.PHOTO_PRESETS;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const img=k=>esc(photos[k]||'assets/rain-story-cover.png');
 const list=a=>'<ul>'+(Array.isArray(a)?a:[]).map(x=>'<li>'+esc(Array.isArray(x)?x.join(' — '):x)+'</li>').join('')+'</ul>';
 const card=(x,kind)=>'<button data-go="'+kind+'/'+esc(x.id)+'"><img src="'+img(x.photo)+'" alt=""><div class="cardtext"><div class="eyebrow">'+esc(x.period||x.cat)+'</div><h3>'+esc(x.name||x.title)+'</h3><p class="muted">'+esc(x.desc||x.summary)+'</p></div></button>';
 const hero=(title,sub,photo)=>'<section class="panel hero" style="background-image:linear-gradient(90deg,#092b24ed,#092b2466),url('+img(photo)+')"><div class="eyebrow">Rediscover Bukit Darmo Golf 2027</div><h1>'+esc(title)+'</h1><p>'+esc(sub)+'</p></section>';
 const box=(title,body)=>'<section class="panel"><div class="eyebrow">'+esc(title)+'</div>'+body+'</section>';
 function render(){
 const [kind,id]=location.hash.slice(1).split('/');
 if(kind==='theme'){
 const t=d.SEED_THEMES.find(x=>x.id===id); if(!t){location.hash='';return}
 const b=d.SEED_BRIEFS.filter(x=>x.themeId===id).sort((a,b)=>a.order-b.order);
 app.innerHTML='<button class="back" data-go="">← Home</button>'+hero(t.name,t.tagline,t.photo)+box('Campaign overview',t.overview.map(x=>'<p>'+esc(x)+'</p>').join(''))+'<div class="eyebrow">Content summary · '+b.length+' Content</div><div class="grid">'+b.map(x=>card(x,'brief')).join('')+'</div>'+box('Production recommendations',list(t.recommendations));
 }else if(kind==='brief'){
 const b=d.SEED_BRIEFS.find(x=>x.id===id); if(!b){location.hash='';return}
 app.innerHTML='<button class="back" data-go="theme/'+esc(b.themeId)+'">← Back to theme</button>'+hero(b.title,b.concept,b.photo)+'<div class="details">'+box('Content summary','<p>'+esc(b.summary)+'</p>')+box('Objective','<p>'+esc(b.objective)+'</p>')+box('Hook & key message','<p>'+esc(b.hook)+'</p><p>'+esc(b.key)+'</p>')+box('On-screen text & CTA','<p>'+esc(b.ost)+'</p><p>'+esc(b.cta)+'</p>')+box('Focus shots',list(b.focus))+box('Visual direction',list(b.visual))+box('Production notes',list(b.safety))+'</div>';
 }else{
 app.innerHTML='<div class="eyebrow">Welcome to</div><h1>Bukit Darmo Golf</h1><p class="muted">Campaign Rediscovery · January – June 2027</p>'+box('Current campaign spotlight','<div class="grid">'+d.SEED_THEMES.map(x=>card(x,'theme')).join('')+'</div>')+box('Plan & Timeline',list(d.SEED_MILESTONES.map(x=>x.label)));
 }
 window.scrollTo(0,0);
 }
 app.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)location.hash=b.dataset.go});
 window.addEventListener('hashchange',render);render();
}).catch(()=>{document.querySelector('#app').textContent='Campaign data could not be loaded.'});
