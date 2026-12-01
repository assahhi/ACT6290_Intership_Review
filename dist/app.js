const galleries = {
  creativeGallery: [[8,'1.0 对照','原始商品展示'],[9,'2.0 配方表达','明确叶黄素、花青素与鱼油卖点'],[10,'3.0 氛围渲染','加强活动利益点与视觉聚焦']],
  experimentGallery: [[11,'主图实验数据表','相对对照组变化与统计记录']],
  bundlingGallery: [[12,'购买偏好结构','2,914 名购买过至少 2 个 SPU 的用户'],[13,'商品组合 Lift 排名','1,833 笔多 SPU 订单；同时考虑关联强度与共购规模']],
  dashboardGallery: [[15,'试用拉新看板','用户资产漏斗、日趋势与目标完成情况']],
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
