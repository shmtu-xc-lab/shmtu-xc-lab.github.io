/* Academic website v2 — no dependencies; bilingual content lives in _data/academic_v2.yml. */
(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('academic-data').textContent);
  const root = document.getElementById('academic-app');
  const base = document.body.dataset.base || '';
  const preview = document.body.dataset.preview === 'true';
  const photoPreview = document.body.dataset.photoPreview || '';
  const pages = ['home', 'research', 'publications', 'teaching', 'cv'];
  const labels = {
    en: {home:'Home', research:'Research', publications:'Publications', teaching:'Teaching', cv:'CV',
      interests:'Research Interests', selected:'Selected Publications', projects:'Research Projects', news:'News', all:'All publications',
      journal:'Journal Articles', conference:'Conference Papers', chapter:'Book Chapters', preprint:'Preprints', paper:'Paper', arxiv:'arXiv',
      bib:'BibTeX', copy:'Copy citation', copied:'Copied', figure:'Research figure', pending:'Figure to be added', related:'Related publication',
      education:'Education', awards:'Awards', experience:'Teaching & Mentoring', profile:'Academic Profile',
      skip:'Skip to content', top:'Back to top', teachingIntro:'Previous teaching and student mentoring experience.',
      publicationsIntro:'', researchIntro:'', cvIntro:''},
    zh: {home:'首页', research:'研究', publications:'论文', teaching:'教学', cv:'简历',
      interests:'研究方向', selected:'代表性论文', projects:'科研项目', news:'最新动态', all:'全部论文',
      journal:'期刊论文', conference:'会议论文', chapter:'书章', preprint:'预印本', paper:'论文', arxiv:'arXiv',
      bib:'BibTeX', copy:'复制引用', copied:'已复制', figure:'科研配图', pending:'待补充图片', related:'相关论文',
      education:'教育经历', awards:'荣誉与奖励', experience:'教学与指导', profile:'学术简介',
      skip:'跳转到正文', top:'返回顶部', teachingIntro:'既往教学与学生指导经历。', publicationsIntro:'', researchIntro:'', cvIntro:''}
  };
  let language = 'en', page = 'home', S = labels.en;
  const el = (tag, cls, txt) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = txt;
    return n;
  };
  function localized(x) { return typeof x === 'string' ? x : x?.[language] || x?.en || ''; }
  function link(label, href, cls) {
    const a = el('a',cls,label); a.href = href; return a;
  }
  function pathFor(p, l = language) {
    if (preview) return '#/' + l + '/' + p;
    const path = (l === 'zh' ? '/zh' : '') + (p === 'home' ? '/' : '/' + p + '/');
    return base + path;
  }
  function route() {
    if (preview) {
      const [, l, p] = location.hash.split('/');
      return {l: l === 'zh' ? 'zh' : 'en', p: pages.includes(p) ? p : 'home'};
    }
    return {l:document.body.dataset.language === 'zh' ? 'zh' : 'en',
      p:pages.includes(document.body.dataset.page) ? document.body.dataset.page : 'home'};
  }
  function append(parent, ...children) { children.filter(Boolean).forEach(x=>parent.append(x)); return parent; }
  function header() {
    const h = el('header','site-header'); h.id='top';
    const nav = el('div','container nav-shell');
    const name = link(language === 'zh' ? data.name_zh : data.name, pathFor('home'),'brand');
    const links = el('nav','nav-links'); links.setAttribute('aria-label',language==='zh'?'主导航':'Main navigation');
    pages.forEach(p => {
      const a=link(S[p],pathFor(p)); if(p===page) a.setAttribute('aria-current','page'); links.append(a);
    });
    const l = link(language==='zh'?'EN':'中文',pathFor(page,language==='zh'?'en':'zh'),'language');
    l.setAttribute('lang',language==='zh'?'en':'zh'); l.setAttribute('aria-label',language==='zh'?'Switch to English':'切换至中文');
    links.append(l); append(nav,name,links); h.append(nav); return h;
  }
  function section(title, id, trailing) {
    const sec=el('section','section'); sec.id=id;
    const head=el('div','section-header'); const h=el('h2','',title); h.id=id+'-heading';
    sec.setAttribute('aria-labelledby',h.id); append(head,h,trailing); sec.append(head); return sec;
  }
  function pageIntro(title,desc) {
    const area=el('div','page-intro'); area.append(el('h1','',title)); if(desc) area.append(el('p','',desc)); return area;
  }
  function profile() {
    const hero=el('section','hero');
    const img=el('img','profile-image');img.alt=localized(data.photo_alt);img.src=photoPreview || base+data.photo;
    const bio=el('div','profile-copy');
    const h=el('h1','profile-name',language==='zh'?data.name_zh:data.name);
    h.append(el('span','native-name',language==='zh'?data.name:data.name_zh));
    const links=el('div','profile-links');
    data.links.forEach(x=>links.append(link(x.label,x.url)));
    links.append(link(language==='zh'?'学术简历':'CV',pathFor('cv')));
    append(bio,h,el('p','profile-role',localized(data.role)),el('p','affiliation',localized(data.affiliation)),el('p','bio',localized(data.bio)),links);
    append(hero,img,bio);return hero;
  }
  function interestSection() {
    const sec=section(S.interests,'interests'), grid=el('div','interest-grid');
    data.interests.forEach(item=>grid.append(append(el('div','interest'),el('h3','',localized(item.title)),el('p','',localized(item.description)))));
    sec.append(grid);return sec;
  }
  function bibEntry(p) {
    // A minimal, editable citation based on the verified metadata in the website data.
    const type=p.type==='journal'?'article':p.type==='conference'?'inproceedings':p.type==='chapter'?'incollection':'misc';
    const venue=p.type==='journal'?'journal':'booktitle';
    const fields=[['title',p.title],['author',p.authors.join(' and ')],[venue,p.venue],['year',String(p.year)],['doi',p.doi],['url',p.paper]];
    return '@'+type+'{wang'+p.year+p.id.replace(/-/g,'')+',\n'+fields.filter(x=>x[1]).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
  }
  function paperItem(p, showFigure) {
    const article=el('article','publication'+(showFigure?'':' no-image'));article.id='paper-'+p.id;
    if(showFigure){
      const fig=el('div','figure-slot'+(p.image?'':' placeholder'));
      if(p.image){const img=el('img');img.alt=p.title;img.loading='lazy';img.src=p.image.startsWith('/')?base+p.image:p.image;fig.append(img);}
      else {fig.append(el('span','figure-name',S.figure),el('span','',S.pending));}
      article.append(fig);
    }
    const info=el('div','pub-info'), h=el('h3','pub-title');
    h.append(link(p.title,p.paper||p.arxiv));
    const authors=el('p','pub-authors');
    p.authors.forEach((author,i)=>{if(i)authors.append(document.createTextNode(', '));authors.append(author===data.name?el('strong','',author):document.createTextNode(author));});
    append(info,h,authors,el('p','pub-venue',p.venue+', '+p.year));
    if(p.summary && showFigure)info.append(el('p','pub-summary',localized(p.summary)));
    if(p.award)info.append(el('p','pub-award',localized(p.award)));
    const links=el('div','paper-links'); if(p.paper)links.append(link(S.paper,p.paper));if(p.arxiv)links.append(link(S.arxiv,p.arxiv));
    if(p.code)links.append(link('Code',p.code));if(p.project)links.append(link(language==='zh'?'项目':'Project',p.project));
    const bib=el('div','bibtex'); bib.hidden=true; const bibId='bib-'+p.id;bib.id=bibId;
    const toggler=el('button','',S.bib);toggler.type='button';toggler.setAttribute('aria-controls',bibId);toggler.setAttribute('aria-expanded','false');
    toggler.addEventListener('click',()=>{bib.hidden=!bib.hidden;toggler.setAttribute('aria-expanded',String(!bib.hidden));});
    const content=bibEntry(p);const copy=el('button','bib-copy',S.copy);copy.type='button';
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(content);copy.textContent=S.copied;}catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents(pre);sel.removeAllRanges();sel.addRange(range);}});
    const pre=el('pre','',content);
    append(bib,copy,pre); append(links,toggler); append(info,links,bib);article.append(info);return article;
  }
  function selectedPubs(){
    const sec=section(S.selected,'selected-publications',link(S.all+' →',pathFor('publications')));
    data.publications.filter(p=>p.selected).forEach(p=>sec.append(paperItem(p,true)));return sec;
  }
  function projectSection(){
    const sec=section(S.projects,'projects'),grid=el('div','projects-grid');
    data.projects.forEach(p=>{
      const div=el('article','project');append(div,el('h3','',localized(p.title)),el('p','',localized(p.description)));
      const related=data.publications.find(x=>x.id===p.publication);
      if(related)div.append(link(S.related+' →',related.paper));
      grid.append(div);
    });
    sec.append(grid);return sec;
  }
  function newsSection(){
    const sec=section(S.news,'news'), list=el('ul','news-list');
    data.news.forEach(n=>list.append(append(el('li'),el('time','news-date',String(n.date)),el('span','',localized(n.text)))));
    sec.append(list);return sec;
  }
  function records(title,id,items,titleKey,descriptionKey){
    const sec=section(title,id);
    items.forEach(item=>{
      const detail=el('div');detail.append(el('h3','',localized(item[titleKey])));
      if(descriptionKey && item[descriptionKey])detail.append(el('p','',localized(item[descriptionKey])));
      sec.append(append(el('article','record'),detail,el('div','record-date',item.dates)));
    });
    return sec;
  }
  function pageContent(main){
    if(page==='home'){append(main,profile(),interestSection(),selectedPubs(),projectSection(),newsSection());return;}
    if(page==='research'){append(main,pageIntro(S.research,S.researchIntro),interestSection(),projectSection());return;}
    if(page==='publications'){
      main.append(pageIntro(S.publications,S.publicationsIntro));
      ['journal','conference','chapter','preprint'].forEach(type=>{
        const papers=data.publications.filter(p=>p.type===type).sort((a,b)=>b.year-a.year);
        if(!papers.length)return;
        const sec=section(S[type],type);papers.forEach(p=>sec.append(paperItem(p,!!p.image)));main.append(sec);
      });return;
    }
    if(page==='teaching'){append(main,pageIntro(S.teaching,S.teachingIntro),records(S.experience,'experience',data.teaching,'title','description'));return;}
    append(main,pageIntro(S.cv,S.cvIntro),
      records(S.profile,'profile',[{title:data.role,description:data.affiliation,dates:'2026 – '+(language==='zh'?'至今':'present')}],'title','description'),
      records(S.education,'education',data.education,'degree','institution'),
      records(S.experience,'experience',data.teaching,'title','description'),
      records(S.awards,'awards',data.awards,'title'));
  }
  function footer(){
    const foot=el('footer','site-footer'),inner=el('div','container footer-inner');
    // Link to the top separately in preview so it does not change hash-based routing.
    const top=link(S.top,'#top');top.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});
    append(inner,el('span','', '© 2026 '+(language==='zh'?data.name_zh:data.name)),top);foot.append(inner);return foot;
  }
  function render(){
    const r=route();language=r.l;page=r.p;S=labels[language];
    document.documentElement.lang=language==='zh'?'zh-Hans':'en';
    document.title=(page==='home'?'':S[page]+' · ')+(language==='zh'?data.name_zh:data.name);
    root.replaceChildren();
    const skip=link(S.skip,'#main-content','skip-link');
    skip.addEventListener('click',e=>{e.preventDefault();document.getElementById('main-content').focus();});
    const main=el('main','container');main.id='main-content';main.tabIndex=-1;
    pageContent(main);append(root,skip,header(),main,footer());
  }
  render();
  if(preview)window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
})();
