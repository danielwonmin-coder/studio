import {writeFileSync} from 'node:fs'
import {projects} from './projects.mjs'
const site = 'https://danielwonmin-coder.github.io/studio/'
const contact = 'https://kwmin23e07.myportfolio.com/about-time#:~:text=Let%27s%20Talk'
const resume = 'https://kwmin23e07.myportfolio.com/resume'
const two = n => String(n).padStart(2,'0')
const image = key => 'media/'+key+'.webp'
const url = p => p.slug+'.html'
const videos = {'0-0':'8b.mp4','3-10':'0c.mp4'}
const paths = {
  right:'M3 12h18m-8-8 8 8-8 8',left:'M21 12H3m8-8-8 8 8 8',
  up:'M12 21V3m-8 8 8-8 8 8',out:'M4 20 20 4M5 4h15v15',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M3 5h18M3 12h18M3 19h18',plus:'M4 12h16M12 4v16',close:'M4 4l16 16M20 4 4 20',
  zoom:'M16 16l6 6M6 10h8M10 6v8M18.5 10a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
  play:'M6 3v18l14-9z',menu:'M2 8h20M2 16h20'
}
const icon = key=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`
const mark=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 38" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M0 3h13a16 16 0 1 1 0 32H0zM9 11v16h4a8 8 0 0 0 0-16z"/><path d="M30 35V3h9l9 14 9-14h9v32h-9V18l-9 13-9-13v17z"/></svg>`
writeFileSync(new URL('dm.svg',import.meta.url),mark.replace('currentColor','#ff5018'))
function page(p,main) {
  const home=p?'index.html':''
  const title=p?p.name+' — Daniel Min':'Daniel Min — Industrial Designer'
  const summary=p?p.intro:'Industrial design by Daniel Min. Wearables, consumer electronics and soft goods, from initial sketches to physical prototypes.'
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${summary}">
<meta name="theme-color" content="#ebeae8">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${summary}">
<meta property="og:image" content="${site+image(p?p.cover:'2-11')}">
<link rel="icon" href="dm.svg" type="image/svg+xml">
<link rel="preload" as="font" href="fonts/inter.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css">
<script defer src="app.js"></script>
</head>
<body id="top" class="${p?'case':'home'}">
<a class="skip" href="#main">Skip to content</a>
<header class="head">
  <a class="brand" href="./" aria-label="Daniel Min home">${mark}<span>Daniel Min<small>Industrial Designer</small></span></a>
  <button class="toggle" aria-expanded="false" aria-controls="links" aria-label="Menu">${icon('menu')}${icon('close')}</button>
  <nav id="links" aria-label="Main navigation">
    <a href="${home}#work" class="active">Work</a>
    <a href="${home}#motion">Motion</a>
    <a href="${home}#about">About</a>
    <a class="contact" href="${contact}" target="_blank" rel="noopener">Contact ${icon('out')}</a>
  </nav>
</header>
<main id="main">${main}</main>
<footer><a href="./">${mark} Daniel Min</a><a href="#top">Back to top ${icon('up')}</a></footer>
</body></html>`.replace(/[ \t]+$/gm,'')
}

const featured = projects.filter(p=>p.feature)
function slide(p,index) {
  const pins=(p.points||[]).map(([x,y,name,desc])=>`
    <button class="pin" style="left:${x}%;top:${y}%" aria-expanded="false" aria-label="${name}">
      <span class="target">${icon('plus')}</span>
      <span class="hint ${x>50?'end':''}"><strong>${name}</strong>${desc}</span>
    </button>`).join('')
  return `<article data-project="${p.slug}" class="showcase" ${index?'hidden':''}>
    <div class="stage">
      <div class="object">
        <img src="${image(p.feature)}" alt="${p.alt}" ${index?'loading="lazy"':'fetchpriority="high"'}>
        ${pins}
      </div>
    </div>
    <div class="intro">
      <div class="micro tag">${p.type}<span>/</span>${p.year}</div>
      <h2>${p.name}</h2><p>${p.short}</p>
      <a class="pill" href="${url(p)}">View project ${icon('out')}</a>
    </div>
  </article>`
}
const video=(key,label)=>`<video aria-label="${label}" muted autoplay loop playsinline controls preload="metadata" width="${key==='0-0'?974:1200}" height="${key==='0-0'?618:1240}" src="media/${videos[key]}"></video>`
const home = `
<h1 class="sr">Daniel Min, Industrial Designer</h1>
<section class="feature" aria-label="Featured projects" aria-roledescription="carousel">
  <div id="slides" aria-live="polite">${featured.map(slide).join('')}</div>
  <div class="rail">
    <div class="steer">
      <button class="circle" data-step="-1" aria-label="Previous featured project">${icon('left')}</button>
      <button class="circle" data-step="1" aria-label="Next featured project">${icon('right')}</button>
      <div class="progress micro"><span id="current">01</span><span class="track"></span>04</div>
    </div>
    <div class="thumbs">${featured.map((p,i)=>`<button aria-label="Show ${p.name}" aria-pressed="${i===0}"><img src="${image(p.slug==='xbox'?'c3':p.feature)}" alt=""></button>`).join('')}</div>
    <a href="#work" class="jump">${icon('grid')} All work</a>
  </div>
</section>
<section id="work" aria-labelledby="work-title">
  <div class="work-head">
    <h2 id="work-title">Selected work<sup>08</sup></h2>
    <div class="tools">
      <div class="filters" role="group" aria-label="Filter projects">${['All','Electronics','Soft goods','Studies'].map((cat,i)=>`<button data-group="${cat}" aria-pressed="${!i}">${cat}</button>`).join('')}</div>
      <div class="modes" role="group" aria-label="Layout"><button data-mode="grid" aria-pressed="true" aria-label="Grid view">${icon('grid')}</button><button data-mode="list" aria-pressed="false" aria-label="List view">${icon('list')}</button></div>
    </div>
  </div>
  <div id="catalog" class="grid">
    ${projects.map((p,i)=>`<a data-type="${p.group}" href="${url(p)}">
      <img loading="lazy" src="${image(p.cover)}" alt="">
      <div class="cap"><div><h3>${p.name}</h3><span>${p.type}</span></div><span class="micro">${p.year}</span>${icon('out')}</div>
    </a>`).join('')}
  </div>
</section>
<section id="motion">
  <div class="bar"><h2>Motion studies</h2><a class="line" href="${projects[0].film}" target="_blank" rel="noopener">Banji process film ${icon('out')}</a></div>
  <div class="reels">
    <figure>${video('0-0','Beohome 2 rotating camera')}<figcaption><a href="beohome.html">Beohome 2 ${icon('out')}</a><span>Housing rotation</span></figcaption></figure>
    <figure>${video('3-10','Xbox Elite studies in control movement')}<figcaption><a href="xbox.html">Xbox Elite ${icon('out')}</a><span>Physical controls</span></figcaption></figure>
  </div>
</section>
<section id="about">
  <figure><img src="media/daniel-min.png" alt="Portrait of Daniel Min" width="1200" height="1800" loading="lazy"></figure>
  <div><span class="micro tag">About the designer</span>
    <h2>Daniel Min</h2>
    <p>I’m an industrial designer drawn to the small decisions you feel in your hands.</p>
    <p>Where does your thumb land on a ring when you’re running? How do you find a paddle on the back of a controller? I use observation, sketches and working models to answer questions like these.</p>
    <div class="actions"><a class="pill" href="${contact}" target="_blank" rel="noopener">Get in touch ${icon('out')}</a><a class="line" href="${resume}" target="_blank" rel="noopener">Résumé ${icon('out')}</a></div>
  </div>
</section>`
writeFileSync(new URL('index.html',import.meta.url),page(null,home))

function detail(p,index){
  const next=projects[(index+1)%projects.length]
  const boards=p.labels.map((label,i)=>{
    const key=p.id+'-'+i
    return {label,src:videos[key]?'media/'+videos[key]:image(key),video:!!videos[key]}
  })
  const panel=i=>{
    const b=boards[i]
    if(b.video)return video(p.id+'-'+i,b.label)
    return `<button data-board="${i}" aria-label="Enlarge ${b.label}"><img loading="lazy" src="${b.src}" alt="${b.label}"><span>${icon('zoom')}</span></button>`
  }
  return `<section class="case-top">
    <a class="line return" href="index.html#work">${icon('left')} All work</a>
    <div class="overview"><div>
      <div class="micro tag">${p.type} <span>/</span> ${p.year}</div><h1>${p.name}</h1>
    </div><p>${p.intro}</p></div>
    <div class="meta">
      <div><span>${p.role}</span><span>${p.period}</span></div>
      <div>${p.film?`<a href="${p.film}" class="line" target="_blank" rel="noopener">Process film ${icon('out')}</a>`:''}
      <button class="line" data-board="0">${icon('grid')} All boards (${boards.length})</button></div>
    </div>
    ${p.credits?`<p class="credits">${p.credits}</p>`:''}
  </section>
  <div class="lead lead-${p.slug}">${p.slug==='beohome'?video('0-0','Camera rotation'):`<img src="${image(p.cover)}" fetchpriority="high" alt="${p.alt}">`}</div>
  ${p.chapters.map(([tag,heading,story,ids],n)=>`
  <section class="chapter">
    <div class="story">
      <div class="micro tag">${two(n+1)} <span>/</span> ${tag}</div>
      <h2>${heading}</h2><p>${story}</p>
    </div>
    <div class="boards ${ids.length%2?'odd':''}">${ids.map(panel).join('')}</div>
  </section>`).join('')}
  <div class="endcap"><button class="pill" data-board="0">View all ${boards.length} boards ${icon('grid')}</button></div>
  <a class="next" href="${url(next)}"><div><span class="micro">Next project</span><h2>${next.name} ${icon('right')}</h2></div><img src="${image(next.cover)}" loading="lazy" alt=""></a>
  <dialog id="viewer" aria-label="${p.name} presentation">
    <div class="viewer-controls"><div><span class="micro" id="board-index"></span><span id="board-title" aria-live="polite"></span></div>
      <button id="larger" aria-label="Zoom" aria-pressed="false">${icon('zoom')}</button>
      <button data-step="-1" aria-label="Previous board">${icon('left')}</button>
      <button data-step="1" aria-label="Next board">${icon('right')}</button>
      <button id="dismiss" aria-label="Close presentation" autofocus>${icon('close')}</button>
    </div>
    <div id="frame"></div>
  </dialog>
  <script type="application/json" id="board-data">${JSON.stringify(boards)}</script>`
}
projects.forEach((p,i)=>writeFileSync(new URL(url(p),import.meta.url),page(p,detail(p,i))))
