/* ========= قائمة الهاتف ========= */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('show'));
}

/* ========= تمييز الرابط النشط + تمرير سلس ========= */
const links = document.querySelectorAll('.nav-link[href^="#"], a[href^="#"]');
const setActive = () => {
  const y = window.scrollY + 120;
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  document.querySelectorAll('section[id]').forEach(sec=>{
    const top = sec.offsetTop, bottom = top + sec.offsetHeight;
    if (y >= top && y < bottom) {
      const id = sec.id;
      const active = document.querySelector(`.nav a[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
};
window.addEventListener('scroll', setActive);
window.addEventListener('load', setActive);

links.forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      const id = href.slice(1);
      const sec = document.getElementById(id);
      if (sec) {
        e.preventDefault();
        window.scrollTo({ top: sec.offsetTop - 64, behavior:'smooth' });
        nav?.classList.remove('show');
      }
    }
  });
});

/* ========= كشف العناصر عند التمرير ========= */
const reveals = document.querySelectorAll('.reveal');
const onScrollReveal = () => {
  const h = window.innerHeight;
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < h - 80) el.classList.add('show');
  });
};
window.addEventListener('scroll', onScrollReveal);
window.addEventListener('load', onScrollReveal);

/* ========= عدادات الأرقام ========= */
const nums = document.querySelectorAll('.num');
let countersStarted = false;
const runCounters = () => {
  if (countersStarted) return;
  const trigger = document.querySelector('.metrics');
  if (!trigger) return;
  const rect = trigger.getBoundingClientRect();
  if (rect.top < window.innerHeight - 60) {
    countersStarted = true;
    nums.forEach(n => {
      const target = +n.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.round(target / 60));
      const tick = () => {
        cur += step;
        if (cur >= target) { n.textContent = target; }
        else { n.textContent = cur; requestAnimationFrame(tick); }
      };
      requestAnimationFrame(tick);
    });
  }
};
window.addEventListener('scroll', runCounters);
window.addEventListener('load', runCounters);

/* ========= خلفية جزيئات على Canvas ========= */
(() => {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    makeParticles();
  };
  const makeParticles = () => {
    const count = Math.min(140, Math.floor((w * h) / 16000));
    particles = new Array(count).fill().map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + .6,
      vx: (Math.random() - .5) * .3,
      vy: (Math.random() - .5) * .3,
      a: Math.random() * 0.4 + 0.3
    }));
  };
  const draw = () => {
    ctx.clearRect(0,0,w,h);
    const grd = ctx.createLinearGradient(0,0,w,h);
    grd.addColorStop(0,'#0b0b0c'); grd.addColorStop(1,'#121217');
    ctx.fillStyle = grd; ctx.fillRect(0,0,w,h);

    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,211,107,${p.a})`;
      ctx.fill();

      for (let j=i+1; j<particles.length; j++){
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120){
          ctx.strokeStyle = `rgba(255,211,107,${(1 - dist/120)*0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  };
  window.addEventListener('resize', resize);
  resize(); draw();
})();

/* ========= Tabs التعليم ========= */
const tabButtons = document.querySelectorAll('.edu-tabs .tab');
const panels = {
  prog: document.getElementById('tab-prog'),
  sec: document.getElementById('tab-sec'),
  net: document.getElementById('tab-net'),
  mkt: document.getElementById('tab-mkt'),
};
tabButtons.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    tabButtons.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const key = btn.dataset.tab;
    Object.values(panels).forEach(p=>p.classList.remove('show'));
    panels[key]?.classList.add('show');
  });
});

/* ========= فلترة المعرض + لايت بوكس ========= */
const chips = document.querySelectorAll('.filter-bar .chip');
const items = document.querySelectorAll('.gallery .g-item');
chips.forEach(ch=>{
  ch.addEventListener('click', ()=>{
    chips.forEach(c=>c.classList.remove('active'));
    ch.classList.add('active');
    const f = ch.dataset.filter;
    items.forEach(it=>{
      if (f==='all' || it.classList.contains(f)) it.style.display = '';
      else it.style.display = 'none';
    });
  });
});
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');
document.querySelectorAll('.g-item img').forEach(img=>{
  img.addEventListener('click', ()=>{
    lbImg.src = img.src;
    lbCap.textContent = img.closest('figure').querySelector('figcaption')?.textContent || '';
    lb.classList.add('show');
  });
});
lbClose?.addEventListener('click', ()=>lb.classList.remove('show'));
lb?.addEventListener('click', (e)=>{ if(e.target===lb) lb.classList.remove('show'); });

/* ========= المدونة: بحث + وسوم + حوار "اقرأ المزيد" ========= */
const blogSearch = document.getElementById('blogSearch');
const tagBtns = document.querySelectorAll('.tags .chip');
const blogList = document.getElementById('blogList');
const dlg = document.getElementById('postDialog');
const dlgTitle = document.getElementById('dlgTitle');
const dlgBody = document.getElementById('dlgBody');
const dlgClose = document.getElementById('dlgClose');

const filterPosts = () => {
  const q = (blogSearch?.value || '').toLowerCase();
  const activeTag = document.querySelector('.tags .chip.active')?.dataset.tag || 'all';
  blogList?.querySelectorAll('.post').forEach(p=>{
    const title = p.querySelector('h3').textContent.toLowerCase();
    const tags = p.dataset.tags || '';
    const tagOk = activeTag==='all' || tags.includes(activeTag);
    const textOk = title.includes(q);
    p.style.display = (tagOk && textOk) ? '' : 'none';
  });
};
blogSearch?.addEventListener('input', filterPosts);
tagBtns.forEach(b=>{
  b.addEventListener('click', ()=>{
    tagBtns.forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    filterPosts();
  });
});
blogList?.addEventListener('click', e=>{
  const a = e.target.closest('.read-more');
  if(!a) return;
  e.preventDefault();
  const card = a.closest('.post');
  dlgTitle.textContent = card.querySelector('h3').textContent;
  dlgBody.textContent = a.dataset.full || '';
  dlg.showModal();
});
dlgClose?.addEventListener('click', ()=>dlg.close());

/* ========= زر الرجوع للأعلى ========= */
const backTop = document.getElementById('backTop');
const toggleBackTop = () => {
  if (window.scrollY > 600) backTop?.classList.add('show');
  else backTop?.classList.remove('show');
};
window.addEventListener('scroll', toggleBackTop);
backTop?.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ========= تبديل المظهر (تخزين محلي) ========= */
const themeToggle = document.getElementById('themeToggle');
const setTheme = (mode) => {
  if (mode === 'light') {
    document.documentElement.style.setProperty('--bg','#f0f2f5');
    document.documentElement.style.setProperty('--bg-2','#ffffff');
    document.documentElement.style.setProperty('--card','#ffffff');
    document.documentElement.style.setProperty('--white','#111');
    document.body.style.background = 'linear-gradient(135deg,#f0f2f5,#ffffff)';
  } else {
    document.documentElement.style.setProperty('--bg','#0b0b0c');
    document.documentElement.style.setProperty('--bg-2','#101014');
    document.documentElement.style.setProperty('--card','#141416');
    document.documentElement.style.setProperty('--white','#fafafa');
    document.body.style.background = 'radial-gradient(1200px 600px at 10% 10%, #111 0%, #0b0b0c 40%, #050506 100%)';
  }
  localStorage.setItem('theme', mode);
};
themeToggle?.addEventListener('click', ()=>{
  const cur = localStorage.getItem('theme') || 'dark';
  setTheme(cur === 'dark' ? 'light' : 'dark');
});
window.addEventListener('load', ()=>{
  setTheme(localStorage.getItem('theme') || 'dark');
});

/* ========= نسخ البريد للحافظة ========= */
const copyEmailBtn = document.getElementById('copyEmail');
copyEmailBtn?.addEventListener('click', async ()=>{
  const email = copyEmailBtn.dataset.email || '';
  try{ await navigator.clipboard.writeText(email); copyEmailBtn.textContent='تم النسخ ✔'; }
  catch{ copyEmailBtn.textContent='انسخ يدويًا'; }
  setTimeout(()=>copyEmailBtn.textContent='نسخ بريدي', 1500);
});

/* ========= نموذج تواصل — إرسال لتيليجرام ========= */
const form = document.getElementById('contactForm');
if (form) {
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = "جاري الإرسال…";

    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    if (!name || !email || !message) {
      status.textContent = "من فضلك املأ كل الحقول.";
      return;
    }

    const token = '8024939246:AAHJBG_tRfNNdaqJqkhnq8JtgoV9fIpOSIQ';
    const chat_id = '7196415365';
    const text = `رسالة جديدة من الموقع:\nالاسم: ${name}\nالبريد: ${email}\nالرسالة: ${message}`;

    try {
      const url = `https://api.telegram.org/bot${token}/sendMessage`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ chat_id, text })
      });
      if (res.ok) {
        status.textContent = "تم الإرسال بنجاح! سأرد عليك قريبًا.";
        if (document.getElementById('copyMe')?.checked) {
          try {
            await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type':'application/json' },
              body: JSON.stringify({ chat_id, text: `نسخة للبريد (${email}):\n${message}` })
            });
          } catch {}
        }
        form.reset();
      } else {
        status.textContent = "تعذّر الإرسال، جرّب لاحقًا أو استخدم واتساب.";
      }
    } catch (err) {
      status.textContent = "خطأ في الاتصال… استخدم واتساب أو تليجرام.";
    }
  });
}
