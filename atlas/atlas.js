(()=>{"use strict";const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const parse=(s,fallback)=>{try{return JSON.parse($(s)?.textContent||'null')||fallback}catch{return fallback}},codes=['CR','NW','MV','QL','OR','FR','WS','SG','BH'],names=['奶油风','自然原木','复古中古','意式静奢','现代东方','轻法式','侘寂风','宋式美学','包豪斯｜原色几何'],seriesNames=['全部系列','京甄板','爱格板','意艾系列'],path=location.pathname,code=path.match(/\/(?:suite|poster)\/(GMD-[A-Z0-9-]+)\//)?.[1],root=new URL(code?(path.includes('/poster/')?'../../../':'../../'):'./',location.href),params=new URLSearchParams(location.search);const isHome=!!$('.atlas-shell'),isDetail=!!$('.detail-shell');const themeData=parse('#atlas-themes',{}),details=parse('#atlas-detail-index',{}),spaceData=parse('#atlas-space-data',[]);let likes={};try{likes=JSON.parse(localStorage.getItem('jd-atlas-likes-v1')||'{}')}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const consumerStyleCopy={
 CR:'奶白与浅木相映，柔和明亮，让家多一点温暖。',
 NW:'自然木纹搭配橄榄绿与暖棕，住进松弛的日常。',
 MV:'深胡桃木、复古灯具与暖色，带来沉稳的艺术感。',
 QL:'雾灰与烟熏木，搭配精致金属，呈现克制的质感。',
 OR:'深木与墨色，点缀朱红或暮蓝，东方韵味自然流露。',
 FR:'珍珠白、浅木与柔和曲线，轻盈又温柔。',
 WS:'砂灰、粗陶与自然纹理，安静简洁，舒展自在。',
 SG:'纸白和清雅木色，留出品茶、阅读的从容时光。',
 BH:'鲜明原色和几何线条，让柜体与空间更有趣。'
};
const visibleName=k=>k==='BH'?'包豪斯':names[codes.indexOf(k)]||'';
function setText(sel,t,r=document){const n=$(sel,r);if(n)n.textContent=t}
function trimEnglish(r=document){
 $$('.section-topline',r).forEach(n=>{const items=n.querySelectorAll(':scope > span');if(items.length>1)items[1].remove();if(items[0])items[0].textContent=items[0].textContent.replace(/^\d+\s*[—/-]\s*/,'')});
 $$('.eyebrow,.theatre-language,.theatre-overline,.tile-meta small,.gallery-heading-label small',r).forEach(n=>{const t=n.textContent.trim();if(/^[A-Z][A-Z0-9 /&｜·—_-]{2,}$/.test(t)||n.matches('.eyebrow,.theatre-language,.theatre-overline,.gallery-heading-label small'))n.remove()});
}
function simplifyCard(el){
 const link=$('.suite-card-link',el),copy=$('.suite-card-copy',el),row=$('.suite-like-row',el),preview=$('.material-preview',el),heart=$('.suite-like:not(.suite-share)',el);
 if(!link||!copy||!row||!preview||!heart)return;
 const note=$('p',copy);if(note&&/视觉候选|编码及规格待核/.test(note.textContent)){note.textContent='花色与规格请以门店样板确认为准';note.classList.add('consumer-pending')}else if(note)note.remove();
 const kind=$('.suite-kind',copy);if(kind)kind.textContent=kind.textContent.replace(/\s*\/\s*/g,' · ').replace(/包豪斯｜原色几何/g,'包豪斯');
 const title=$('h3',copy);if(title)copy.prepend(title);
 const k=$('small',preview);if(k){k.hidden=true;k.setAttribute('aria-hidden','true')}
 const arrow=$('.card-arrow',el);if(arrow)arrow.remove();
 heart.classList.add('atlas-heart-icon');el.append(heart);row.prepend(preview);row.classList.add('consumer-card-footer');
 const share=$('.suite-share',row);if(share)share.setAttribute('aria-label','分享'+(title?.textContent||'搭配方案'));
}

// The two style rails are native touch-scroll areas and also accept mouse dragging.
let railDrag=null,railSuppress=null;
document.addEventListener('pointerdown',e=>{
 const rail=e.target.closest?.('.theatre-style-nav,.filter-tabs');
 if(!rail||e.pointerType!=='mouse'||e.button!==0||rail.scrollWidth<=rail.clientWidth+1)return;
 railDrag={rail,id:e.pointerId,start:e.clientX,left:rail.scrollLeft,moved:false};
});
document.addEventListener('pointermove',e=>{
 const d=railDrag;if(!d||d.id!==e.pointerId)return;
 if(!(e.buttons&1)){railDrag=null;d.rail.classList.remove('rail-dragging');return}
 const dx=e.clientX-d.start;
 if(!d.moved&&Math.abs(dx)<5)return;
 if(!d.moved){d.moved=true;d.rail.classList.add('rail-dragging');try{d.rail.setPointerCapture(e.pointerId)}catch{}}
 e.preventDefault();d.rail.scrollLeft=d.left-dx;
},{passive:false});
function endRailDrag(e){
 const d=railDrag;if(!d||d.id!==e.pointerId)return;
 d.rail.classList.remove('rail-dragging');railDrag=null;
 if(d.moved){railSuppress=d.rail;setTimeout(()=>{if(railSuppress===d.rail)railSuppress=null},350)}
}
document.addEventListener('pointerup',endRailDrag);
document.addEventListener('pointercancel',endRailDrag);
document.addEventListener('click',e=>{
 if(railSuppress&&railSuppress.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();railSuppress=null}
},true);
document.addEventListener('dragstart',e=>{if(e.target.closest?.('.theatre-style-nav,.filter-tabs'))e.preventDefault()});

function simplifyTheme(k){
 const hero=$('.theatre-hero'),concept=$('.style-concept');if(!hero||!concept)return;
 trimEnglish(hero);trimEnglish(concept);
 $('.theatre-explore',hero)?.remove();
 $$('.theatre-current,.theatre-samples,.theatre-note [role=status]',hero).forEach(n=>n.remove());
 $$('.theatre-style-nav button',hero).forEach((btn,i)=>{btn.replaceChildren(document.createTextNode(visibleName(codes[i])));btn.setAttribute('aria-label','切换至'+names[i])});
 const go=$('.theatre-open',hero);if(go){let count=go.textContent.match(/(\d+)\s*套/)?.[1];const svg=$('svg',go);go.replaceChildren(document.createTextNode('查看'+visibleName(k)+(count?' · '+count+'套':'')));if(svg)go.append(svg)}
 $$('.concept-colors,.concept-note',concept).forEach(n=>n.remove());
 setText('.concept-copy h3',visibleName(k),concept);setText('.concept-copy p',consumerStyleCopy[k]||'',concept);
 const act=$('.concept-copy a',concept);if(act){const count=act.textContent.match(/(\d+)\s*套/)?.[1],svg=$('svg',act);act.replaceChildren(document.createTextNode('查看'+(count?count+'套':'更多')+'搭配'));if(svg)act.append(svg)}
}
function simplifyFooter(){
 $$('.footer-gallery-heading').forEach(n=>{const title=n.firstElementChild;if(title){title.textContent='空间灵感';title.classList.add('consumer-section-title')}const sub=$('div>span',n);if(sub)sub.remove()});
 $$('.brand-copy small').forEach(n=>n.remove());$$('.footer-bottom').forEach(n=>{const first=n.firstElementChild;if(first)first.textContent='京东全屋定制 · 空间灵感'});
}
function simplifyDetail(){
 trimEnglish();simplifyFooter();
 setText('.detail-title [role=status]','部分花色仅作搭配参考，实际颜色和纹理请以门店样板为准。');
 setText('.space-panel h2','同款搭配，两种空间');setText('.space-panel>p','切换空间，看看不同搭配效果。');
 $$('.space-material-key').forEach(n=>n.remove());
 setText('.material-heading h2','花色与材质');setText('.material-heading p','看看不同花色的搭配与用途。颜色、工艺以实物样板及最终方案为准。');
 setText('.poster-cta h2','保存喜欢的空间');setText('.poster-cta p','选择空间，查看或保存搭配图。');
 setText('.customer-share-detail .text-button span','分享搭配');
 const a=$('.customer-landing-link');if(a&&a.firstChild)a.firstChild.textContent='查看完整搭配 ';
 $$('.suite-like:not(.suite-share)').forEach(n=>n.classList.add('atlas-heart-icon'));
 const cross=$('.cross-series');if(cross){const cards=$$('.cross-series-card',cross);if(!cards.length)cross.remove();else{setText('.cross-series-header h2','同风格的其他板材搭配',cross);setText('.cross-series-header p','查看更多花色与空间。',cross)}}
 const pc=$('.photo-credit');if(pc){const name=$('.space-options button.active strong')?.textContent||'';pc.textContent=name}
}
function simplifyPoster(){
 setText('.poster-intro span','空间与花色');setText('.ep-english','空间搭配');setText('.ep-materials','花色搭配');
 const ep=$('.ep-top span');if(ep)ep.textContent=path.includes('/B/')?'空间 2 / 2':'空间 1 / 2';
}

function liked(btn,k){btn.disabled=false;const yes=!!likes[k];btn.setAttribute('aria-pressed',String(yes));if($('span',btn))$('span',btn).textContent=yes?'已收藏':'收藏';btn.setAttribute('aria-label',yes?'取消收藏':'收藏');btn.title=yes?'取消收藏':'收藏'}
function cardCode(el){return el.closest('.suite-card')?.querySelector('.material-preview small')?.textContent.trim()||code}
function refreshLikes(){for(const b of $$('.suite-like:not(.suite-share)'))liked(b,cardCode(b))}
function copyText(text){if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text).catch(()=>fallback(text));return fallback(text)}
function fallback(text){const a=document.createElement('textarea');a.value=text;a.style.cssText='position:fixed;opacity:0;pointer-events:none';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}finally{a.remove()}if(ok)return Promise.resolve();return Promise.reject(Error('clipboard'))}
function localLink(k){const u=new URL('suite/'+k+'/index.html',root);return u.href}
function shareInfo(k,b){if(details[k])return details[k];const title=$('.detail-title h1')?.textContent.trim()||k;return {title,desc:$('.detail-title p')?.textContent.trim()||'',notice:$('.detail-title [role=status]')?.textContent.trim()||'',spaces:$$('.space-options strong').map(x=>x.textContent.trim()),landing:$('.customer-landing-link')?.href||''}}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.suite-like:not(.suite-share)')){const k=cardCode(b);if(!k)return;likes[k]=!likes[k];try{localStorage.setItem('jd-atlas-likes-v1',JSON.stringify(likes))}catch{}refreshLikes();return}if(b.matches('.suite-share,.customer-share-detail .text-button')){const k=cardCode(b),x=shareInfo(k,b);let t=['🏡 给你挑了一套很有感觉的花色：'+x.title,'✨ '+x.desc+'，氛围感刚刚好～','👀 '+(x.spaces?.join(' / ')||'同一套花色，两种空间效果')+'，点开切换看看，哪一版更戳你？',x.notice?'📌 '+x.notice:'','👇 点开看看这套搭配图：'+(x.landing||localLink(k))].filter(Boolean).join('\n');const sp=$('span',b),old=sp.textContent;try{await copyText(t);sp.textContent='文案和链接已复制'}catch{sp.textContent='复制失败，请重试';window.prompt('复制完整文案和链接',t)}setTimeout(()=>sp.textContent=old,2000);return}if(b.matches('.gallery-toggle')){const g=b.closest('.footer-gallery'),pause=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(pause));g.dataset.paused=String(pause);const ix=b.querySelector('svg');if(ix){ix.innerHTML=pause?'<path d="m8 5 12 7-12 7z"/>':'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>'}Array.from(b.childNodes).filter(n=>n.nodeType===3).forEach(n=>n.textContent=pause?'继续漫游':'暂停漫游')}}
);
if(isHome){const all=$$('#atlas-cards .suite-card');const tpl=$('#atlas-cards');const allCards=Array.from(tpl.content.querySelectorAll('.suite-card')).map(el=>{let k=$('.material-preview small',el).textContent.trim(),sty=k.split('-')[1],ser=k.split('-')[2],query=[$('.suite-card-copy',el).textContent,...$$('.material-preview img',el).map(x=>x.alt)].join(' ').toLowerCase();simplifyCard(el);return {el,k,sty,ser:ser==='EG'?'爱格板':ser==='EI'?'意艾系列':'京甄板',query}});
let filter=params.get('style')||'ALL',series=params.get('series')||'ALL',q=params.get('q')||'',count=Math.max(12,Math.min(208,Number(params.get('show')||12))),theme=params.get('theme')||'CR';if(!codes.includes(filter))filter='ALL';if(!codes.includes(theme))theme='CR';if(!seriesNames.includes(series))series='ALL';
const grid=$('.suite-grid'),groups=$('.suite-groups'),res=$('.result-count'),more=$('.atlas-more'),showAll=$('.show-all'),input=$('.filter-tools .search input'),sbtns=$$('.filter-tabs button'),serBtns=$$('.series-tabs button'),empty=document.createElement('div');empty.className='empty-state';empty.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><h3>没有找到合适的搭配</h3><p>试试更换风格、板材或搜索词。</p><button type="button">清除筛选 →</button>';groups.after(empty);const clear=document.createElement('button');clear.type='button';clear.setAttribute('aria-label','清空搜索');clear.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 6-12 12M6 6l12 12"/></svg>';input.after(clear);
function remember(){const u=new URL(location.href);for(const [key,v] of Object.entries({style:filter,series:series==='ALL'?'':series,q,show:count>12?count:'',theme:theme==='CR'?'':theme}))v?u.searchParams.set(key,v):u.searchParams.delete(key);history.replaceState(null,'',u)}
function active(el,yes,c){el.classList.toggle(c,yes);el.setAttribute('aria-pressed',String(yes))}

// The separate palette control is intentionally removed; the existing style tiles and named tabs still select themes.
$$('.palette-heading,.palette-selector,.editorial-intro').forEach(n=>n.remove());
trimEnglish();simplifyFooter();
setText('.style-overview .section-topline span','选择喜欢的风格');
$$('.style-tile').forEach((tile,i)=>{const title=$('.tile-meta strong',tile);if(title)title.textContent=visibleName(codes[i]);$('.tile-number',tile)?.remove();tile.setAttribute('aria-label','选择'+names[i])});
$('.catalog-section .section-topline')?.remove();
setText('.catalog-heading h2','找到适合你的搭配');setText('.catalog-heading p','按风格或板材挑选，查看两种空间效果。');
const searchInput=$('.filter-tools input');if(searchInput){searchInput.placeholder='搜索花色、风格或板材';searchInput.setAttribute('aria-label','搜索花色、风格或板材')}
setText('.filter-tabs button:last-child','包豪斯');
setText('.show-all','查看全部');
function setTheme(next){if(!themeData[next])return;theme=next;let t=themeData[next];$('.atlas-shell').dataset.theme=next;$('.atlas-shell').setAttribute('style',t.style);$('.theatre-hero').outerHTML=t.hero;$('.style-concept').outerHTML=t.concept;simplifyTheme(next);$$('.style-tile').forEach((b,i)=>active(b,codes[i]===next,'selected'));const rail=$('.theatre-style-nav');if(rail&&innerWidth<700){const btn=$('.theatre-style-nav button.active');if(btn)rail.scrollLeft=Math.max(0,btn.offsetLeft-rail.offsetLeft-110)}}
function render(){let filtered=allCards.filter(x=>(filter==='ALL'||x.sty===filter)&&x.query.includes(q.trim().toLowerCase()));let list=filtered.filter(x=>series==='ALL'||x.ser===series);sbtns.forEach((b,i)=>active(b,i===0?filter==='ALL':filter===codes[i-1],'on'));const selected=sbtns.find(b=>b.classList.contains('on')),rail=$('.filter-tabs');if(selected&&rail){const r=rail.getBoundingClientRect(),b=selected.getBoundingClientRect();if(b.left<r.left||b.right>r.right)rail.scrollLeft+=b.left-r.left-(r.width-b.width)/2}serBtns.forEach((b,i)=>{const ser=seriesNames[i],n=i===0?filtered.length:filtered.filter(x=>x.ser===ser).length;active(b,i===0?series==='ALL':series===ser,'on');$('span',b).textContent=n});res.innerHTML=esc(filter==='ALL'?'全部风格':visibleName(filter))+' · <strong>'+list.length+'</strong> 套搭配';if(showAll)showAll.hidden=filter==='ALL'&&series==='ALL'&&!q;groups.hidden=!list.length;empty.hidden=!!list.length;grid.replaceChildren(...list.slice(0,count).map(x=>x.el.cloneNode(true)));if(more){more.hidden=list.length<=count;more.innerHTML='再看 '+Math.min(12,Math.max(0,list.length-count))+' 套 <span>已显示 '+Math.min(count,list.length)+' / '+list.length+'</span>'}clear.hidden=!q;refreshLikes();remember()}
function reset(){filter='ALL';series='ALL';q='';count=12;input.value='';render()}
function select(k,toFilter=true){setTheme(k);if(toFilter){filter=k;series='ALL';q='';count=12;input.value='';render()}}
input.value=q;input.addEventListener('input',()=>{q=input.value;count=12;render()});clear.onclick=()=>{q='';input.value='';count=12;render();input.focus()};sbtns.forEach((b,i)=>b.onclick=()=>{filter=i===0?'ALL':codes[i-1];if(i)setTheme(filter);count=12;render()});serBtns.forEach((b,i)=>b.onclick=()=>{series=i===0?'ALL':seriesNames[i];count=12;render()});if(showAll)showAll.onclick=reset;if(more)more.onclick=()=>{count+=12;render()};$('button',empty).onclick=reset;$('.atlas-search-action').onclick=()=>{reset();input.scrollIntoView({block:'center',behavior:'smooth'});input.focus({preventScroll:true})};
document.addEventListener('click',e=>{let b=e.target.closest('button'),a=e.target.closest('a');if(b?.matches('.theatre-style-nav button'))select(b.dataset.code);else if(b?.matches('.style-tile')){select(codes[$$('.style-tile').indexOf(b)]);$('#style-concept').scrollIntoView({behavior:'smooth'})}if(a?.matches('.theatre-open,.concept-copy a')){filter=theme;series='ALL';q='';input.value='';count=12;render()}if(a?.matches('.suite-card-link,.footer-gallery-frame')){try{sessionStorage.setItem('jd-atlas-return',location.href.split('#')[0]+'#explore');sessionStorage.setItem('jd-atlas-return-y',String(scrollY));if(a.matches('.suite-card-link')){sessionStorage.setItem('jd-atlas-return-card',a.closest('.suite-card').querySelector('.material-preview small').textContent.trim());sessionStorage.setItem('jd-atlas-return-offset',String(a.getBoundingClientRect().top))}else{sessionStorage.removeItem('jd-atlas-return-card');sessionStorage.removeItem('jd-atlas-return-offset')}}catch{}}});
setTheme(theme);render();if(location.hash==='#explore'){let y=null,card=null,offset=0;try{y=sessionStorage.getItem('jd-atlas-return-y');card=sessionStorage.getItem('jd-atlas-return-card');offset=Number(sessionStorage.getItem('jd-atlas-return-offset')||0);for(const k of ['jd-atlas-return-y','jd-atlas-return-card','jd-atlas-return-offset'])sessionStorage.removeItem(k)}catch{}if(y!==null){const withHash=location.href,withoutHash=withHash.split('#')[0];history.replaceState(null,'',withoutHash);history.scrollRestoration='manual';const restore=()=>{let target=Number(y);if(card){const el=$$('.suite-grid .suite-card').find(x=>$('.material-preview small',x)?.textContent.trim()===card);if(el)target=scrollY+$('.suite-card-link',el).getBoundingClientRect().top-offset}window.scrollTo({top:target,left:0,behavior:'instant'});history.replaceState(null,'',withHash)};const afterLoad=()=>{Promise.resolve(document.fonts?.ready).then(()=>requestAnimationFrame(()=>requestAnimationFrame(restore)))};if(document.readyState==='complete')afterLoad();else window.addEventListener('load',afterLoad,{once:true});}}
}
if(isDetail){const opt=$$('.space-options button');const update=i=>{if(!spaceData[i])return;const row=spaceData[i],name=$('strong',opt[i])?.textContent||row.name;opt.forEach((b,k)=>{b.classList.toggle('active',i===k);b.setAttribute('aria-pressed',String(i===k))});$$('.main-photo img').forEach(img=>{img.src=new URL(row.photo,root).href;if(img.classList.contains('picture-active'))img.alt=($('.detail-title h1').textContent+' · '+name+' · 空间创意示意')});$('.photo-credit').textContent=name;for(const a of $$('.detail-actions .solid-button,.detail-bottom a:last-child'))a.href=new URL('poster/'+code+'/'+(i?'B':'A')+'/index.html',root).href;const u=new URL(location.href);u.searchParams.set('space',i?'B':'A');history.replaceState(null,'',u)};
opt.forEach((b,i)=>b.onclick=()=>update(i));if(params.get('space')==='B')update(1);const back=$('.detail-bottom a:first-child');let returnHref=new URL('index.html?style='+code.split('-')[1]+'&theme='+code.split('-')[1]+'#explore',root).href;try{let v=sessionStorage.getItem('jd-atlas-return');if(v){const u=new URL(v);if(u.origin===location.origin&&u.pathname===new URL('index.html',root).pathname)returnHref=u.href}}catch{}if(back)back.href=returnHref;const topBack=document.createElement('a');topBack.className='atlas-detail-back';topBack.href=returnHref;topBack.setAttribute('aria-label','返回定制花色套系列表');topBack.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg><span>返回</span>';const header=$('.detail-shell .site-header');header.classList.add('has-detail-back');header.prepend(topBack);const headerList=$('.header-actions>a:nth-child(2)',header);if(headerList)headerList.href=returnHref;}
if(isDetail)simplifyDetail();if($('.poster-page'))simplifyPoster();refreshLikes();if($('.poster-page')){const poster=$('.export-poster'),viewport=$('.poster-viewport');const fit=()=>{poster.style.transform='scale('+viewport.clientWidth/1440+')'};new ResizeObserver(fit).observe(viewport);fit();const print=$('.poster-toolbar-actions button:not(.download-button)');if(print)print.onclick=()=>window.print();
const download=$('.download-button');const dataURL=async u=>{const b=await(await fetch(u)).blob();return await new Promise((res,rej)=>{let r=new FileReader;r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)})};
async function exportPoster(){await document.fonts.ready;const c=poster.cloneNode(true);c.style.transform='none';c.style.margin='0';for(const img of $$('img',c)){img.src=await dataURL(new URL(img.getAttribute('src'),location.href));img.removeAttribute('loading')}let css=await(await fetch(new URL('atlas.css',root))).text();let fontUrls=[...new Set([...css.matchAll(/url\((fonts\/[^)]+)\)/g)].map(m=>m[1]))];for(const u of fontUrls)css=css.split(u).join(await dataURL(new URL(u,root)));for(const el of $$('[style]',c)){let s=el.getAttribute('style');for(const match of [...s.matchAll(/url\(["']?([^"')]+)["']?\)/g)]){let url=match[1];if(!url.startsWith('data:'))s=s.replace(match[0],'url("'+await dataURL(new URL(url,location.href))+'")')}el.setAttribute('style',s)}const div=document.createElement('div');div.setAttribute('xmlns','http://www.w3.org/1999/xhtml');div.style.cssText='width:1440px;height:960px;display:block;margin:0;padding:0';const style=document.createElement('style');style.textContent=css;div.append(style,c);const xml=new XMLSerializer().serializeToString(div);const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="960"><foreignObject width="100%" height="100%">'+xml+'</foreignObject></svg>';const uri='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);const image=new Image;image.src=uri;await image.decode();const canvas=document.createElement('canvas');canvas.width=2880;canvas.height=1920;canvas.getContext('2d').drawImage(image,0,0,2880,1920);const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('PNG export')),'image/png'));const a=document.createElement('a');a.download=code+'-'+(path.includes('/B/')?'B':'A')+'.png';a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
if(download)download.onclick=async()=>{download.disabled=true;const old=download.innerHTML;download.textContent='正在生成 PNG…';try{await exportPoster();download.textContent='已导出 PNG'}catch(e){console.error(e);download.textContent='导出失败，请重试'}setTimeout(()=>{download.innerHTML=old;download.disabled=false},1800)}}
})();
