/* Academic website v2 — no dependencies; bilingual content lives in _data/academic_v2.yml. */
(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('academic-data').textContent);
  const root = document.getElementById('academic-app');
  const base = document.body.dataset.base || '';
  const preview = document.body.dataset.preview === 'true';
  const photoPreview = document.body.dataset.photoPreview || '';
  const pages = ['home', 'group', 'projects', 'publications', 'career', 'awards', 'patents'];
  const navPages = pages;
  const targets = {home:'home',group:'research-group',projects:'projects',publications:'selected-publications',career:'career',awards:'awards',patents:'patents'};
  const legacyRoutes = {research:'projects',cv:'career',education:'career',teaching:'home',publications:'publications'};
  const labels = {
    en: {home:'Home', group:'Group', research:'Research', publications:'Publications', teaching:'Teaching', cv:'CV',
      interests:'Research Interests', selected:'Publications', projects:'Projects', news:'News', researchGroup:'Research Group', more:'More', all:'All publications',
      ongoing:'Ongoing', completed:'Completed', projectType:'Type', projectRole:'Role', projectPeriod:'Period', projectFunding:'Funding', projectPI:'Principal Investigator', projectFunder:'Funder', projectInstitution:'Institution',
      journal:'Journal Articles', conference:'Conference Papers', chapter:'Book Chapters', preprint:'Preprints', paper:'Paper', arxiv:'arXiv',
      bib:'BibTeX', copy:'Copy citation', copied:'Copied', figure:'Research figure', pending:'Figure to be added', related:'Related publication',
      career:'Career', education:'Education', awards:'Awards', patents:'Patents', applicant:'Applicants', inventors:'Inventors', moreInfo:'More info', lessInfo:'Less info', patentNumber:'Patent No.', patentStatus:'Status', experience:'Teaching & Mentoring', profile:'Academic Profile',
      skip:'Skip to content', top:'Back to top', usefulLinks:'Useful Links', teachingIntro:'Previous teaching and student mentoring experience.',
      publicationsIntro:'', researchIntro:'', cvIntro:''},
    zh: {home:'首页', group:'科研团队', research:'研究', publications:'论文', teaching:'教学', cv:'简历',
      interests:'研究方向', selected:'论文', projects:'项目', news:'最新动态', researchGroup:'科研团队', more:'更多', all:'全部论文',
      ongoing:'正在进行', completed:'已完成', projectType:'类型', projectRole:'个人角色', projectPeriod:'时间', projectFunding:'经费', projectPI:'项目负责人', projectFunder:'资助方', projectInstitution:'机构',
      journal:'期刊论文', conference:'会议论文', chapter:'书章', preprint:'预印本', paper:'论文', arxiv:'arXiv',
      bib:'BibTeX', copy:'复制引用', copied:'已复制', figure:'科研配图', pending:'待补充图片', related:'相关论文',
      career:'职业经历', education:'教育经历', awards:'荣誉与奖励', patents:'专利', applicant:'申请人', inventors:'发明人', moreInfo:'详细信息', lessInfo:'收起详情', patentNumber:'专利号', patentStatus:'授权状态', experience:'教学与指导', profile:'学术简介',
      skip:'跳转到正文', top:'返回顶部', usefulLinks:'常用链接', teachingIntro:'既往教学与学生指导经历。', publicationsIntro:'', researchIntro:'', cvIntro:''}
  };
  let language = 'en', page = 'home', S = labels.en, navItems = {}, languageControl;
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
    return base + (l === 'zh' ? '/zh/' : '/') + '#' + targets[p];
  }
  function route() {
    if (preview) {
      const [, l, p] = location.hash.split('/');
      return {l: l === 'zh' ? 'zh' : 'en', p: pages.includes(p) ? p : legacyRoutes[p] || 'home'};
    }
    const target = location.hash.slice(1);
    const p = pages.find(key=>targets[key]===target) || legacyRoutes[target] || 'home';
    return {l:document.body.dataset.language === 'zh' ? 'zh' : 'en', p};
  }
  function updateNavigation(){
    pages.forEach(p=>{
      const a=navItems[p]; if(!a)return;
      if(p===page)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
    if(languageControl)languageControl.href=pathFor(page,language==='zh'?'en':'zh');
  }
  function scrollTarget(p){
    if(p==='home'){window.scrollTo({top:0,behavior:'smooth'});return;}
    document.getElementById(targets[p])?.scrollIntoView({block:'start',behavior:'smooth'});
  }
  function append(parent, ...children) { children.filter(Boolean).forEach(x=>parent.append(x)); return parent; }
  function header() {
    const h = el('header','site-header'); h.id='top';
    const nav = el('div','container nav-shell');
    const name = link(data.lab_logo?'':(language==='zh'?data.name_zh:data.name),pathFor('home'),'brand'+(data.lab_logo?' brand-logo':''));
    if(data.lab_logo){
      const logo=el('img','lab-logo');logo.alt=data.lab_logo_alt||'SHMTU XC Lab';logo.src=data.lab_logo.startsWith('/')?base+data.lab_logo:data.lab_logo;
      name.append(logo);
      name.setAttribute('aria-label',logo.alt+' — '+S.home);
    }
    name.addEventListener('click',()=>scrollTarget('home'));
    const links = el('nav','nav-links'); links.setAttribute('aria-label',language==='zh'?'主导航':'Main navigation');
    navPages.forEach(p => {
      const a=link(S[p],pathFor(p)); navItems[p]=a; a.addEventListener('click',()=>scrollTarget(p));links.append(a);
    });
    const l = link(language==='zh'?'EN':'中文',pathFor(page,language==='zh'?'en':'zh'),'language');
    l.setAttribute('lang',language==='zh'?'en':'zh'); l.setAttribute('aria-label',language==='zh'?'Switch to English':'切换至中文');
    languageControl=l; links.append(l); append(nav,name,links); h.append(nav); return h;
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
    const hero=el('section','hero');hero.id='home';
    const img=el('img','profile-image');img.alt=localized(data.photo_alt);img.src=photoPreview || base+data.photo;
    const portrait=el('figure','profile-portrait');
    append(portrait,img,el('figcaption','profile-motto',localized(data.photo_motto)));
    const bio=el('div','profile-copy');
    const h=el('h1','profile-name',language==='zh'?data.name_zh:data.name);
    h.append(el('span','native-name',language==='zh'?data.name:data.name_zh));
    const links=el('div','profile-links');
    data.links.forEach(x=>links.append(link(x.label,x.url)));
    const email=el('p','profile-email');if(data.email)email.append(link(data.email,'mailto:'+data.email));
    append(bio,h,el('p','profile-role',localized(data.role)),el('p','affiliation',localized(data.affiliation)),data.email?email:null,el('p','bio',localized(data.bio)),links);
    append(hero,portrait,bio);return hero;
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
    const info=el('div','pub-info'), h=el('h4','pub-title',p.title);
    const authors=el('p','pub-authors');
    p.authors.forEach((author,i)=>{if(i)authors.append(document.createTextNode(', '));authors.append(document.createTextNode(author));});
    append(info,h,authors,el('p','pub-venue',p.venue+', '+p.year));
    const description=localized(p.summary), award=localized(p.award);
    if(description){
      const summary=el('p','pub-summary');
      const awardIndex=award?description.indexOf(award):-1;
      if(awardIndex>=0){
        append(summary,document.createTextNode(description.slice(0,awardIndex)),el('strong','pub-award-inline',award),document.createTextNode(description.slice(awardIndex+award.length)));
      }else summary.textContent=description;
      info.append(summary);
    }
    if(award && !description.includes(award))info.append(el('p','pub-award',award));
    const links=el('div','paper-links'); if(p.paper)links.append(link(S.paper,p.paper));if(p.arxiv)links.append(link(S.arxiv,p.arxiv));
    if(p.code)links.append(link('Code',p.code));if(p.project)links.append(link(language==='zh'?'项目':'Project',p.project));
    if(p.bibtex===false){append(info,links);article.append(info);return article;}
    const bib=el('div','bibtex'); bib.hidden=true; const bibId='bib-'+p.id;bib.id=bibId;
    const toggler=el('button','',S.bib);toggler.type='button';toggler.setAttribute('aria-controls',bibId);toggler.setAttribute('aria-expanded','false');
    toggler.addEventListener('click',()=>{bib.hidden=!bib.hidden;toggler.setAttribute('aria-expanded',String(!bib.hidden));});
    const content=bibEntry(p);const copy=el('button','bib-copy',S.copy);copy.type='button';
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(content);copy.textContent=S.copied;}catch{const sel=window.getSelection(),range=document.createRange();range.selectNodeContents(pre);sel.removeAllRanges();sel.addRange(range);}});
    const pre=el('pre','',content);
    append(bib,copy,pre); append(links,toggler); append(info,links,bib);article.append(info);return article;
  }
  function selectedPubs(){
    const scholar=data.links.find(x=>x.label==='Google Scholar');
    const sec=section(S.selected,'selected-publications',link(S.all+' →',scholar.url));
    const years=new Map();
    data.publications.filter(p=>p.selected).sort((a,b)=>b.year-a.year).forEach(p=>{
      if(!years.has(p.year)){
        const group=el('details','pub-year');group.open=true;
        const summary=el('summary','pub-year-summary',String(p.year));
        const list=el('div','pub-year-list');years.set(p.year,list);
        append(group,summary,list);sec.append(group);
      }
      years.get(p.year).append(paperItem(p,true));
    });
    return sec;
  }
  function projectSection(){
    const sec=section(S.projects,'projects'), tabs=el('div','project-tabs');
    tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',S.projects);
    const modes=['ongoing','completed'], buttons=new Map(), panels=new Map();
    function select(mode,focus=false){
      modes.forEach(key=>{
        const active=key===mode,button=buttons.get(key),panel=panels.get(key);
        button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
        panel.hidden=!active;if(active && focus)button.focus();
      });
    }
    modes.forEach((mode,index)=>{
      const items=data.projects.filter(p=>p.status===mode);
      const button=el('button','project-tab',S[mode]+' ('+items.length+')');
      button.id='project-tab-'+mode;button.type='button';button.setAttribute('role','tab');
      button.setAttribute('aria-controls','project-panel-'+mode);
      const panel=el('div','project-panel');panel.id='project-panel-'+mode;
      panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);
      items.forEach(p=>{
        const article=el('article','project');article.append(el('h3','project-title',localized(p.title)));
        const meta=el('dl','project-meta');
        [['type','projectType'],['role','projectRole'],['period','projectPeriod'],['funding','projectFunding'],['funder','projectFunder'],['institution','projectInstitution'],['pi','projectPI']].forEach(([key,label])=>{
          const row=el('div','project-field');
          append(row,el('dt','project-label',S[label]),el('dd','project-value',localized(p[key])));meta.append(row);
        });
        article.append(meta);panel.append(article);
      });
      buttons.set(mode,button);panels.set(mode,panel);tabs.append(button);
      button.addEventListener('click',()=>select(mode));
      button.addEventListener('keydown',event=>{
        let next;
        if(event.key==='ArrowLeft')next=modes[(index+modes.length-1)%modes.length];
        else if(event.key==='ArrowRight')next=modes[(index+1)%modes.length];
        else if(event.key==='Home')next=modes[0];else if(event.key==='End')next=modes[modes.length-1];
        if(next){event.preventDefault();select(next,true);}
      });
    });
    append(sec,tabs,...modes.map(mode=>panels.get(mode)));select('ongoing');return sec;
  }
  function newsText(n){
    const span=el('span','news-text');
    if(n.parts){
      n.parts.forEach(part=>{
        const label=localized(part.text);
        span.append(part.url?link(label,part.url):document.createTextNode(label));
      });
    }else span.textContent=localized(n.text);
    return span;
  }
  function newsSection(){
    const sec=section(S.news,'news'), lists=new Map();
    const sorted=[...data.news].sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    const yearOf=n=>Number(String(n.date).slice(0,4));
    const groups=el('div','news-years');groups.id='news-years';
    groups.setAttribute('aria-live','polite');
    const more=el('button','news-more',S.more);more.type='button';
    more.setAttribute('aria-controls',groups.id);
    const now=new Date();
    const cutoff=new Date(now.getFullYear()-1,now.getMonth(),now.getDate());
    const cutoffKey=[cutoff.getFullYear(),String(cutoff.getMonth()+1).padStart(2,'0'),String(cutoff.getDate()).padStart(2,'0')].join('.');
    let maxItems=Math.min(5,sorted.filter(n=>String(n.date)>=cutoffKey).length), rendered=0;
    function appendEligible(){
      const eligible=sorted.slice(0,maxItems);
      eligible.slice(rendered).forEach(n=>{
        const year=yearOf(n);
        if(!lists.has(year)){
          const group=el('details','news-year');group.open=true;
          const summary=el('summary','news-year-summary',String(year));
          const list=el('ul','news-list');lists.set(year,list);
          append(group,summary,list);groups.append(group);
        }
        lists.get(year).append(append(el('li'),el('time','news-date',String(n.date)),newsText(n)));
      });
      rendered=eligible.length;
      more.hidden=rendered>=sorted.length;
    }
    more.addEventListener('click',()=>{
      maxItems+=5;appendEligible();
    });
    append(sec,groups,more);appendEligible();return sec;
  }
  function researchGroupSection(){
    const sec=section(S.researchGroup,'research-group'), p=el('p','research-group-intro');
    const group=data.research_group;
    append(p,document.createTextNode(localized(group.introduction)),
      data.email?link(localized(group.contact),'mailto:'+data.email):document.createTextNode(localized(group.contact)),
      document.createTextNode(localized(group.ending)));
    sec.append(p);return sec;
  }
  function careerRows(parent,items,titleKey){
    items.forEach(item=>{
      const detail=el('p','career-description');
      detail.append(document.createTextNode(localized(item[titleKey])+' · '+localized(item.institution)));
      if(item.supervisors?.length){
        const advisor=el('span','record-supervisors');
        advisor.append(document.createTextNode(language==='zh'?'；导师：':(item.supervisors.length>1?'; Supervisors: ': '; Supervisor: ')));
        item.supervisors.forEach((sup,i)=>{
          if(i)advisor.append(document.createTextNode(language==='zh'?'、':' and '));
          advisor.append(link(localized(sup.name),sup.url));
        });
        detail.append(advisor);
      }
      parent.append(append(el('article','record career-record'),el('div','record-date career-date',localized(item.dates)),detail));
    });
  }
  function careerSection(){
    const sec=section(S.career,'career');
    careerRows(sec,data.career,'title');careerRows(sec,data.education,'degree');return sec;
  }
  function awardsSection(){
    const sec=section(S.awards,'awards'), lists=new Map();
    const dateOf=a=>String(a.dates);
    const yearOf=a=>dateOf(a).slice(0,4);
    const sorted=[...data.awards].sort((a,b)=>dateOf(b).localeCompare(dateOf(a)));
    const groups=el('div','award-years');groups.id='award-years';groups.setAttribute('aria-live','polite');
    const more=el('button','award-more',S.more);more.type='button';more.setAttribute('aria-controls',groups.id);
    let maxItems=5, rendered=0;
    function appendEligible(){
      const eligible=sorted.slice(0,maxItems);
      eligible.slice(rendered).forEach(a=>{
        const year=yearOf(a);
        if(!lists.has(year)){
          const group=el('details','award-year');group.open=true;
          const summary=el('summary','award-year-summary',year);
          const list=el('div','award-year-list');lists.set(year,list);
          append(group,summary,list);groups.append(group);
        }
        const iconTypes={
          competition:{en:'Competition award',zh:'竞赛奖项',paths:['M8 3h8v7a4 4 0 0 1-8 0V3Z','M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4','M12 14v5M9 19h6M8 21h8']},
          award:{en:'Academic award',zh:'学术奖励',paths:['M7 3h4l4 7M17 3h-4l-4 7','M12 9.5a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5Z','m12 12.3.8 1.8 2 .2-1.5 1.3.5 1.9-1.8-1-1.8 1 .5-1.9-1.5-1.3 2-.2.8-1.8Z']},
          scholarship:{en:'Scholarship',zh:'奖学金',paths:['m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5-9.5-4.5Z','M6 11.2v5c3.5 3.5 8.5 3.5 12 0v-5M21.5 9.5v6.8']}
        };
        const kind=iconTypes[a.category]||iconTypes.award;
        const icon=el('span','award-icon');icon.setAttribute('role','img');
        icon.setAttribute('aria-label',kind[language]);icon.title=kind[language];
        const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
        Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.45','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}).forEach(([key,value])=>svg.setAttribute(key,value));
        kind.paths.forEach(d=>{const path=document.createElementNS(ns,'path');path.setAttribute('d',d);svg.append(path);});
        icon.append(svg);
        const detail=el('p','award-description');
        if(a.parts){a.parts.forEach(part=>{
          const value=localized(part.text);
          detail.append(part.italic?el('em','',value):document.createTextNode(value));
        });}else detail.textContent=localized(a.title);
        const record=append(el('article','record award-entry'),icon,detail,el('div','record-date award-date',dateOf(a)));
        lists.get(year).append(record);
      });
      rendered=eligible.length;more.hidden=rendered>=sorted.length;
    }
    more.addEventListener('click',()=>{maxItems+=5;appendEligible();});
    append(sec,groups,more);appendEligible();return sec;
  }
  function patentsSection(){
    const sec=section(S.patents,'patents'), list=el('div','patent-list');list.id='patent-list';
    list.setAttribute('aria-live','polite');
    const sorted=[...data.patents].sort((a,b)=>String(b.dates).localeCompare(String(a.dates)));
    const more=el('button','patent-more',S.more);more.type='button';more.setAttribute('aria-controls',list.id);
    let maxItems=5, rendered=0;
    function appendEligible(){
      const eligible=sorted.slice(0,maxItems);
      eligible.slice(rendered).forEach(p=>{
        const detail=el('div');
        const extra=el('details','patent-details');extra.open=false;
        const summary=el('summary','patent-more-info',S.moreInfo);
        extra.addEventListener('toggle',()=>{summary.textContent=extra.open?S.lessInfo:S.moreInfo;});
        const sep=language==='zh'?'：':': ';
        append(extra,summary,el('p','patent-number',S.patentNumber+sep+p.number),el('p','patent-status',S.patentStatus+sep+localized(p.status)),p.inventors?el('p','patent-inventors',S.inventors+sep+localized(p.inventors)):null,el('p','patent-applicants',S.applicant+sep+localized(p.applicants)));
        append(detail,el('h3','patent-title',localized(p.title)),extra);
        list.append(append(el('article','record patent-record'),detail,el('div','record-date patent-date',p.dates)));
      });
      rendered=eligible.length;more.hidden=rendered>=sorted.length;
    }
    more.addEventListener('click',()=>{maxItems+=5;appendEligible();});
    append(sec,list,more);appendEligible();return sec;
  }
  function pageContent(main){
    append(main,profile(),newsSection(),researchGroupSection(),projectSection(),selectedPubs(),careerSection(),awardsSection(),patentsSection());
  }
  function footer(){
    const foot=el('footer','site-footer'),inner=el('div','container footer-inner');
    const grid=el('div','footer-main'),identity=el('div','footer-identity'),links=el('div','footer-links');
    const mark=link(data.lab_logo?'':data.name,pathFor('home'),'footer-logo brand-logo');
    if(data.lab_logo){
      const logo=el('img','lab-logo');logo.alt=data.lab_logo_alt||'SHMTU XC Lab';logo.src=data.lab_logo.startsWith('/')?base+data.lab_logo:data.lab_logo;mark.append(logo);
    }
    mark.setAttribute('aria-label',(data.lab_logo_alt||data.name)+' — '+S.home);
    mark.addEventListener('click',()=>scrollTarget('home'));
    const email=el('p','footer-email');
    if(data.email)email.append(link(data.email,'mailto:'+data.email));
    append(identity,mark,data.email?email:null);
    links.append(el('h3','footer-heading',S.usefulLinks));
    const linkList=el('ul','footer-link-list');
    const homepage=link(language==='zh'?'王学超个人主页':'Homepage of Xuechao Wang',pathFor('home'));
    homepage.addEventListener('click',()=>scrollTarget('home'));
    linkList.append(append(el('li'),homepage));
    links.append(linkList);
    append(grid,identity,links);
    const bottom=el('div','footer-bottom'),top=link(S.top+' ↑',pathFor('home'),'footer-top');
    top.addEventListener('click',()=>scrollTarget('home'));
    append(bottom,el('span','footer-copyright','© '+new Date().getFullYear()+' '+data.lab_logo_alt+(language==='zh'?'，':', ')+localized(data.affiliation)),top);
    append(inner,grid,bottom);foot.append(inner);return foot;
  }
  function render(r){
    language=r.l;page=r.p;S=labels[language];navItems={};
    document.documentElement.lang=language==='zh'?'zh-Hans':'en';
    document.title=language==='zh'?data.name_zh:data.name;
    root.replaceChildren();
    const skip=link(S.skip,'#main-content','skip-link');
    skip.addEventListener('click',e=>{e.preventDefault();document.getElementById('main-content').focus();});
    const main=el('main','container');main.id='main-content';main.tabIndex=-1;
    pageContent(main);append(root,skip,header(),main,footer());updateNavigation();
  }
  const initial=route();render(initial);if(location.hash)scrollTarget(initial.p);
  window.addEventListener('hashchange',()=>{
    const r=route();if(r.l!==language)render(r);else {page=r.p;updateNavigation();}
    scrollTarget(r.p);
  });
})();
