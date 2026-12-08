const galleries = {
  creativeGallery: [[8,'1.0 对照','原始商品展示'],[9,'2.0 配方表达','明确叶黄素、花青素与鱼油卖点'],[10,'3.0 氛围渲染','加强活动利益点与视觉聚焦']],
  experimentGallery: [[11,'主图实验数据表','相对对照组变化与统计记录']],
  bundlingGallery: [[12,'购买偏好结构','2,914 名购买过至少 2 个 SPU 的用户'],[13,'商品组合 Lift 排名','1,833 笔多 SPU 订单；同时考虑关联强度与共购规模']],
  dashboardGallery: [],
  trialGallery: [[17,'价格与试用销量','左轴为价格，右轴为成交数量；仅反映阶段观察'],[18,'正装与试用装承接','双轴刻度不同，不能直接按曲线高度比较数量']]
};
Object.entries(galleries).forEach(([id,items]) => {
  document.getElementById(id).innerHTML = items.map(([n,title,caption]) => `<figure><button class="image-button" data-image="${n}" aria-label="放大：${title}"><img src="./assets/cases/${n}.png" alt="${title}" loading="lazy"></button><figcaption><b>${title}</b>${caption}</figcaption></figure>`).join('');
});
document.querySelector('#monthGrid').innerHTML = [[7,'30.15','24.90',121],[8,'26.32','25.18',105],[9,'34.80','43.92',79.3],[10,'32.9','35.46',92.7]].map(([m,a,t,p]) => `<article><span>${m} 月</span><b>${a} 万</b><p>目标 ${t} 万</p><div class="progress-track"><i style="width:${Math.min(p,100)}%"></i></div><strong>${p}%</strong></article>`).join('');
const progressBar = document.querySelector('#progressBar');
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
const nav = document.querySelector('.nav');
const menuToggle = document.querySelector('.menu-toggle');
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progressBar.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  let current = '';
  sections.forEach(section => { if (scrollY >= section.offsetTop - 160) current = section.id; });
  navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${current}`));
}
addEventListener('scroll', updateScroll, {passive:true}); addEventListener('resize', updateScroll); updateScroll();
menuToggle.addEventListener('click', () => menuToggle.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
navLinks.forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); }));
document.querySelectorAll('details').forEach(el => el.addEventListener('toggle',updateScroll));
const imageButtons = [...document.querySelectorAll('[data-image]')];
const dialog = document.querySelector('#imageDialog');
const dialogImage = document.querySelector('#dialogImage');
let currentImage = 0;
function showImage(index) {
  currentImage = (index + imageButtons.length) % imageButtons.length;
  const source = imageButtons[currentImage].querySelector('img');
  dialogImage.src = source.src; dialogImage.alt = source.alt;
  document.querySelector('#imageCaption').textContent = `${currentImage + 1} / ${imageButtons.length} · ${source.alt}`;
}
imageButtons.forEach((button,index) => button.addEventListener('click', () => { showImage(index); dialog.showModal(); document.body.style.overflow='hidden'; }));
document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
document.querySelector('#prevImage').addEventListener('click', () => showImage(currentImage-1));
document.querySelector('#nextImage').addEventListener('click', () => showImage(currentImage+1));
dialog.addEventListener('close', () => { document.body.style.overflow=''; });
dialog.addEventListener('keydown', event => { if(event.key==='ArrowLeft'){event.preventDefault();showImage(currentImage-1);} if(event.key==='ArrowRight'){event.preventDefault();showImage(currentImage+1);} });
dialog.addEventListener('click', event => { if(event.target===dialog) dialog.close(); });

// Presentation tools and dashboard views contain no original dashboard figures.
const polishStyle = document.createElement('link');
polishStyle.rel = 'stylesheet'; polishStyle.href = './refinements.css?v=next-20261208'; document.head.append(polishStyle);
document.querySelector('meta[name="theme-color"]').content = '#e1251b';
document.querySelector('.hero-visual').innerHTML = `<div class="hero-report"><span>INTERNSHIP REVIEW</span><strong>京东健康<br>实习阶段汇报</strong><div>商家运营 <i>×</i> AI 赋能 <i>×</i> 个人成长</div><a href="#ka">查看工作案例 ↗</a></div>`;
document.querySelector('.hero-kicker').textContent = '京东健康 · 营养保健';
document.querySelector('.hero-school').classList.add('school-plaque');

const caseNavigation = document.createElement('nav');
caseNavigation.className = 'case-navigation'; caseNavigation.setAttribute('aria-label','工作案例快速跳转');
caseNavigation.innerHTML = `<span>案例目录</span>${[['ka','KA 双心'],['merchants','新商引入'],['growth','AI 与拉新'],['upgrade','品牌升级'],['operations','精细运营']].map(([id,label])=>`<a href="#${id}">${label} <span>↗</span></a>`).join('')}`;
document.querySelector('.overview-grid').after(caseNavigation);

const tools = document.createElement('div'); tools.className = 'report-tools';
tools.innerHTML = '<button id="presentButton" type="button">▶ 汇报模式</button><button id="readingButton" type="button" aria-pressed="false">A+ 大字阅读</button><a href="#top" aria-label="返回顶部">↑</a>';
document.body.append(tools);
document.querySelector('#readingButton').addEventListener('click',event=>{const active=document.body.classList.toggle('large-reading');event.currentTarget.setAttribute('aria-pressed',String(active));event.currentTarget.textContent=active?'A 标准字号':'A+ 大字阅读';});

// 1.0 / 2.0 / 3.0: switch one version at a time, or compare all versions.
const creativeGallery = document.querySelector('#creativeGallery');
const versions = [...creativeGallery.querySelectorAll('figure')];
const versionControl = document.createElement('div'); versionControl.className='version-control';
versionControl.innerHTML='<span>主图迭代</span><div role="group" aria-label="主图版本">'+['1.0 原始','2.0 配方','3.0 氛围','并排对比'].map((label,index)=>`<button type="button" data-version="${index}" aria-pressed="${index===2}">${label}</button>`).join('')+'</div>';
creativeGallery.before(versionControl);
function selectVersion(index){versions.forEach((figure,n)=>figure.hidden=index!==3&&index!==n);creativeGallery.classList.toggle('single-version',index!==3);versionControl.querySelectorAll('button').forEach((button,n)=>button.setAttribute('aria-pressed',String(index===n)));}
versionControl.querySelectorAll('button').forEach((button,index)=>button.addEventListener('click',()=>selectVersion(index)));selectVersion(2);

// Recreate the supplied dashboard layouts with redacted data and surname-only names.
const dashboard = document.createElement('section'); dashboard.className='interactive-dashboard'; dashboard.setAttribute('aria-label','脱敏用户看板');
dashboard.innerHTML=`<div class="dashboard-title"><div><p>JDH / USER GROWTH</p><h4>用户增长看板</h4></div><span class="redacted-badge">业务数值已隐藏 · 姓氏保留</span></div><div class="dashboard-tabs" role="tablist" aria-label="看板视图"><button role="tab" id="tab-overview" aria-controls="panel-overview" aria-selected="true" tabindex="0" data-view="overview">用户总览</button><button role="tab" id="tab-trial" aria-controls="panel-trial" aria-selected="false" tabindex="-1" data-view="trial">试用拉新</button><button role="tab" id="tab-sku" aria-controls="panel-sku" aria-selected="false" tabindex="-1" data-view="sku">SKU 分层</button></div><div class="dashboard-panel" role="tabpanel" id="panel-overview" aria-labelledby="tab-overview" data-panel="overview"><div class="masked-kpis">${['用户规模','新用户','新用户占比'].map(x=>`<div><span>${x}</span><strong>——</strong><small>数值已隐藏</small></div>`).join('')}</div><div class="redacted-chart"><div><b>日趋势：总用户、新用户与新客占比</b><span>原始数值与曲线已隐藏</span></div><div class="empty-chart"><span>用户规模</span><span>新用户</span><span>新用户占比</span></div></div><div class="dashboard-bottom"><div><b>场景 / 成分机会</b>${['睡眠 / GABA','护眼 / 叶黄素','脑力 / DHA'].map(x=>`<p>${x}<em>——</em></p>`).join('')}</div><div><b>采销贡献</b>${['李XX','周XX','邵XX','姜XX','宗XX','张XX','徐XX','郭XX'].map(x=>`<p>${x}<em>——</em></p>`).join('')}</div><div><b>用户结构</b><div class="masked-ring">——<small>新用户占比</small></div></div></div></div><div class="dashboard-panel" role="tabpanel" id="panel-trial" aria-labelledby="tab-trial" data-panel="trial" hidden><div class="masked-kpis">${['试用成交用户','品牌新用户','一级品类新用户','一级部门新用户','复购回流金额','复购用户率'].map(x=>`<div><span>${x}</span><strong>——</strong><small>数值已隐藏</small></div>`).join('')}</div><div class="redacted-chart"><div><b>每日部门新用户趋势</b><span>原始数值与曲线已隐藏</span></div><div class="empty-chart"><span>日期维度</span><span>部门新用户</span></div></div><div class="dashboard-bottom two-columns"><div><b>新用户资产漏斗</b>${['试用成交用户','品牌新用户','一级品类新用户','一级部门新用户'].map(x=>`<p>${x}<em>——</em></p>`).join('')}</div><div><b>目标完成情况</b><p>月度目标<em>——</em></p><p>实际完成<em>——</em></p><p>目标完成率<em>——</em></p></div></div></div><div class="dashboard-panel" role="tabpanel" id="panel-sku" aria-labelledby="tab-sku" data-panel="sku" hidden><div class="sku-filters"><label>采销<select id="sellerFilter"><option value="all">全部采销</option><option>邵XX</option><option>杨XX</option><option>李XX</option><option>张XX</option></select></label><label>优先级<select id="priorityFilter"><option value="all">全部优先级</option><option>P0</option><option>P1</option></select></label><button type="button" id="resetDashboard">重置</button></div><div class="table-wrap"><table class="masked-table"><thead><tr><th>优先级</th><th>问题标签</th><th>采销</th><th>商品</th><th>曝光 / 点击 / 转化</th><th>建议动作</th></tr></thead><tbody id="maskedRows"></tbody></table></div><p class="note">商品名称、ID、全部业务数值已隐藏；筛选仅演示原看板的分层查看方式。</p></div>`;
document.querySelector('.dashboard-story').after(dashboard);
document.querySelector('.dashboard-schematic').remove();
document.querySelector('.dashboard-story').classList.add('dashboard-intro');
const dashboardEvidence=document.querySelector('#dashboardGallery').closest('details');dashboardEvidence.remove();
const maskedRows=[['P0','高曝光低转化','邵XX','复核活动匹配与承接'],['P0','曝光不点击','杨XX','复核素材与用户需求'],['P0','点击不成交','邵XX','排查成交承接'],['P1','曝光不点击','李XX','更换素材 / 利益点'],['P1','转化低于均值','张XX','检查价格与活动匹配'],['P1','点击不成交','邵XX','检查门槛与主商品匹配']];
function renderMaskedRows(){const seller=document.querySelector('#sellerFilter').value;const priority=document.querySelector('#priorityFilter').value;document.querySelector('#maskedRows').innerHTML=maskedRows.filter(row=>(seller==='all'||row[2]===seller)&&(priority==='all'||row[0]===priority)).map(([p,label,name,action])=>`<tr><td><span class="priority ${p==='P1'?'p1':''}">${p}</span></td><td>${label}</td><td>${name}</td><td>已隐藏</td><td>—— / —— / ——</td><td>${action}</td></tr>`).join('');}
document.querySelectorAll('.sku-filters select').forEach(el=>el.addEventListener('change',renderMaskedRows));
document.querySelector('#resetDashboard').addEventListener('click',()=>{document.querySelectorAll('.sku-filters select').forEach(el=>el.value='all');renderMaskedRows();});renderMaskedRows();
const dashboardTabs=[...dashboard.querySelectorAll('[role="tab"]')];
function selectDashboardView(button){dashboardTabs.forEach(tab=>{const active=tab===button;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});dashboard.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==button.dataset.view);}
dashboardTabs.forEach((button,index)=>{button.addEventListener('click',()=>selectDashboardView(button));button.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();const next=dashboardTabs[(index+(event.key==='ArrowRight'?1:2))%3];selectDashboardView(next);next.focus();}});});

// A focused presentation overlay with page controls and keyboard navigation.
const stage=document.createElement('dialog');stage.className='presentation-stage';stage.setAttribute('aria-label','汇报模式');
stage.innerHTML='<div class="stage-top"><strong>JDH · 京东健康</strong><span>ACT6290 / 实习阶段汇报</span><button type="button" id="closeStage">退出汇报 ×</button></div><div id="stageContent" class="stage-content"></div><div class="stage-controls"><button type="button" id="previousScene">← 上一页</button><span id="sceneCount" aria-live="polite"></span><button type="button" id="nextScene">下一页 →</button></div>';
document.body.append(stage);
const scenes=[['实习目标',document.querySelector('#goals .two-grid')],['实习产出概览',document.querySelector('.overview-grid')],['KA 双心 · 主图迭代',document.querySelector('#ka .story-grid')],['新商引入',document.querySelector('#merchants .two-grid')],['横向 · 新用户增长',document.querySelector('#growth .story-grid')],['品牌分层升级',document.querySelector('#upgrade .story-grid')],['精细化运营',document.querySelector('#operations .two-grid')],['阶段复盘',document.querySelector('.review-grid')],['求职进展',document.querySelector('.offers-panel')],['下一阶段安排',document.querySelector('.next-plan-panel')]];
let currentScene=0;
function renderScene(index){currentScene=Math.max(0,Math.min(scenes.length-1,index));const [title,source]=scenes[currentScene];const content=document.querySelector('#stageContent');content.replaceChildren();const titleNode=document.createElement('h2');titleNode.textContent=title;content.append(titleNode,source.cloneNode(true));document.querySelector('#sceneCount').textContent=`${currentScene+1} / ${scenes.length} · ← → 翻页，Esc 退出`;document.querySelector('#previousScene').disabled=currentScene===0;document.querySelector('#nextScene').disabled=currentScene===scenes.length-1;content.scrollTop=0;}
document.querySelector('#presentButton').addEventListener('click',()=>{renderScene(0);stage.showModal();document.body.style.overflow='hidden';});
document.querySelector('#closeStage').addEventListener('click',()=>stage.close());stage.addEventListener('close',()=>document.body.style.overflow='');
document.querySelector('#previousScene').addEventListener('click',()=>renderScene(currentScene-1));document.querySelector('#nextScene').addEventListener('click',()=>renderScene(currentScene+1));
stage.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();renderScene(currentScene+1);}if(event.key==='ArrowLeft'){event.preventDefault();renderScene(currentScene-1);}});

// Use the supplied brand images at their requested fixed positions.
const brandLink=document.querySelector('.brand-lockup');
brandLink.innerHTML='<strong class="header-report-name">ACT6290</strong><span>实习阶段汇报</span>';
const headerIdentity=document.createElement('div');headerIdentity.className='header-identity';
headerIdentity.innerHTML='<img class="header-school" src="./assets/cuhksz-logo.png" alt="香港中文大学（深圳）"><img class="header-logo" src="./assets/brand/jd-health-logo.svg" alt="京东健康 Logo">';
document.querySelector('.menu-toggle').before(headerIdentity);
document.querySelector('.hero-school').remove();
const footerArt=document.createElement('img');footerArt.className='corner-art';footerArt.src='./assets/brand/footer-signature.svg';footerArt.alt='京东健康 · 首席健康管家';document.body.append(footerArt);

// Native fullscreen keeps the original document scrollable by mouse wheel.
const speakerButton=document.createElement('button');speakerButton.type='button';speakerButton.id='speakerButton';speakerButton.textContent='⛶ 演讲者模式';
document.querySelector('.report-tools').prepend(speakerButton);
const speakerExit=document.createElement('button');speakerExit.type='button';speakerExit.className='speaker-exit';speakerExit.textContent='退出全屏 · Esc';speakerExit.hidden=true;document.body.append(speakerExit);
const speakerNotice=document.createElement('div');speakerNotice.className='speaker-notice';speakerNotice.setAttribute('role','status');speakerNotice.hidden=true;document.body.append(speakerNotice);
let speakerNoticeTimer;
function setSpeakerMode(active){document.body.classList.toggle('speaker-mode',active);speakerExit.hidden=!active;speakerButton.setAttribute('aria-pressed',String(active));}
speakerButton.setAttribute('aria-pressed','false');
speakerButton.addEventListener('click',async()=>{
  if(stage.open)stage.close();
  if(dialog.open)dialog.close();
  setSpeakerMode(true);
  try{
    if(!document.fullscreenElement){
      if(!document.documentElement.requestFullscreen)throw new Error('Fullscreen unavailable');
      await document.documentElement.requestFullscreen({navigationUI:'hide'});
    }
    speakerNotice.textContent='已进入演讲者模式 · 鼠标滚轮浏览 · Esc 退出';
  }catch{
    speakerNotice.textContent='当前浏览器未开放原生全屏，已启用演讲视图；可滚轮浏览，点击右下角退出。';
  }
  speakerNotice.hidden=false;clearTimeout(speakerNoticeTimer);speakerNoticeTimer=setTimeout(()=>speakerNotice.hidden=true,4500);
});
async function exitSpeakerMode(){if(document.fullscreenElement)await document.exitFullscreen();setSpeakerMode(false);speakerNotice.hidden=true;}
speakerExit.addEventListener('click',exitSpeakerMode);
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){setSpeakerMode(false);speakerNotice.hidden=true;}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!document.fullscreenElement&&document.body.classList.contains('speaker-mode'))exitSpeakerMode();});

// JOY rests on the hero card corner; motion can be replayed or paused.
const joy=document.createElement('div');joy.className='joy-mascot';
const joyStyle=document.createElement('link');joyStyle.rel='stylesheet';joyStyle.href='./joy.css?v=joy-20261201';document.head.append(joyStyle);
joy.innerHTML='<button class="joy-pet" type="button" aria-label="和趴在卡片上的 JOY 打招呼"><img src="./assets/brand/joy-prone.png" alt="白色京东 JOY 趴在汇报卡片右上角，前爪搭在边缘" width="1776" height="888"></button><button class="joy-toggle" type="button" aria-pressed="false" aria-label="暂停 JOY 动画">Ⅱ 暂停</button><span class="joy-hello" aria-hidden="true">Hi，准备好开讲了吗？</span>';
document.querySelector('.hero-report').append(joy);
let joyTimer;
joy.querySelector('.joy-pet').addEventListener('click',()=>{joy.classList.remove('joy-greeting');void joy.offsetWidth;joy.classList.add('joy-greeting');clearTimeout(joyTimer);joyTimer=setTimeout(()=>joy.classList.remove('joy-greeting'),2000);});
joy.querySelector('.joy-toggle').addEventListener('click',event=>{const paused=joy.classList.toggle('joy-paused');event.currentTarget.setAttribute('aria-pressed',String(paused));event.currentTarget.setAttribute('aria-label',paused?'播放 JOY 动画':'暂停 JOY 动画');event.currentTarget.textContent=paused?'▶ 播放':'Ⅱ 暂停';});
