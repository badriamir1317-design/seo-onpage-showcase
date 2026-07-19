/* ==========================================================================
   ALEX RIVERA — SEO PORTFOLIO — main.js
   ========================================================================== */
(function(){
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- LOADER ---------------- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.classList.add('hide');
      document.body.style.overflow = '';
      initAOS();
      revealHero();
    }, 900);
  });
  document.body.style.overflow = 'hidden';

  function initAOS(){
    if(window.AOS){
      AOS.init({ duration: 700, once: true, offset: 60, disable: reduceMotion });
    }
  }

  /* ---------------- SCROLL PROGRESS + NAV ---------------- */
  const progressBar = document.getElementById('scroll-progress');
  const nav = document.querySelector('.glass-nav');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 40);
    backToTop.classList.toggle('show', h.scrollTop > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'}));

  /* ---------------- MOUSE FOLLOWER ---------------- */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if(window.matchMedia('(min-width: 992px)').matches){
    let rx=0, ry=0, mx=0, my=0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx+'px'; dot.style.top = my+'px';
    });
    (function loop(){
      rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
      ring.style.left = rx+'px'; ring.style.top = ry+'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .check-item, input, textarea, .tool-chip').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
  }

  /* ---------------- TYPED.JS HERO ---------------- */
  function revealHero(){
    if(window.Typed && document.getElementById('typedTarget')){
      new Typed('#typedTarget', {
        strings: ['engineering.', 'structure.', 'clarity.', 'measurable growth.'],
        typeSpeed: 55, backSpeed: 30, backDelay: 1600, loop: true,
        smartBackspace: true
      });
    }
    initCountUps();
  }

  /* ---------------- COUNTUP.JS ---------------- */
  function initCountUps(){
    const els = document.querySelectorAll('.countup');
    if(!window.countUp || !window.countUp.CountUp){ return; }
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting && !seen.has(entry.target)){
          seen.add(entry.target);
          const target = +entry.target.dataset.target;
          const cu = new window.countUp.CountUp(entry.target, target, { duration: 2 });
          if(!cu.error) cu.start();
        }
      });
    }, {threshold: .4});
    els.forEach(el => io.observe(el));
  }

  /* ---------------- CHECKLIST ---------------- */
  const checklistData = [
    ['Research', 'Keyword Research'], ['Research', 'Search Intent'],
    ['On-Page', 'SEO Title'], ['On-Page', 'Meta Description'], ['On-Page', 'Heading Structure'],
    ['On-Page', 'URL Optimization'], ['On-Page', 'Canonical Tags'], ['On-Page', 'Schema Markup'],
    ['Media', 'Image SEO'], ['Media', 'Alt Text'],
    ['Linking', 'Internal Links'], ['Linking', 'External Links'], ['Linking', 'Breadcrumb Navigation'],
    ['Social', 'Open Graph Tags'], ['Social', 'Twitter Cards'],
    ['Crawling', 'Robots.txt'], ['Crawling', 'XML Sitemap'], ['Crawling', 'Structured Data'],
    ['Accessibility', 'ARIA & Accessibility'], ['Accessibility', 'Semantic HTML'],
    ['Performance', 'Core Web Vitals'], ['Performance', 'PageSpeed Optimization'], ['Performance', 'Mobile Friendly'],
    ['Performance', 'HTTPS'], ['Performance', 'Lazy Loading'],
    ['Content', 'Anchor Links'], ['Content', 'Content Optimization'],
    ['Schema', 'FAQ Schema'], ['Schema', 'Article Schema'], ['Schema', 'Product Schema']
  ];

  function buildChecklist(){
    const grid = document.getElementById('checklistGrid');
    const totalEl = document.getElementById('checklistTotal');
    if(!grid) return;
    totalEl.textContent = checklistData.length;
    grid.innerHTML = checklistData.map((item, i) => `
      <div class="check-item checked" data-index="${i}" role="button" tabindex="0" aria-pressed="true">
        <span class="check-icon"><i class="fa-solid fa-check"></i></span>
        <span>
          <span class="check-group">${item[0]}</span>
          <span class="check-label">${item[1]}</span>
        </span>
      </div>
    `).join('');

    const items = grid.querySelectorAll('.check-item');
    const counter = document.getElementById('checklistCount');
    const bar = document.getElementById('checklistBar');

    function updateProgress(){
      const checked = grid.querySelectorAll('.check-item.checked').length;
      counter.textContent = checked;
      bar.style.width = (checked/items.length*100) + '%';
    }
    function toggle(el){
      el.classList.toggle('checked');
      el.setAttribute('aria-pressed', el.classList.contains('checked'));
      updateProgress();
    }
    items.forEach(el => {
      el.addEventListener('click', () => toggle(el));
      el.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggle(el); } });
    });
    updateProgress();
  }

  /* ---------------- SCORE RING + BARS + GAUGES ---------------- */
  function animateScoreVisuals(){
    const circle = document.getElementById('scoreCircle');
    const io1 = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          const circumference = 2 * Math.PI * 95;
          circle.style.strokeDasharray = circumference;
          circle.style.strokeDashoffset = circumference * (1 - 98/100);
          io1.disconnect();
        }
      });
    }, {threshold:.4});
    if(circle) io1.observe(circle);

    document.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            bar.style.width = bar.dataset.width + '%';
            io.disconnect();
          }
        });
      }, {threshold:.4});
      io.observe(bar);
    });

    document.querySelectorAll('.gauge').forEach(g => {
      const path = g.querySelector('.gauge-value');
      const val = +g.dataset.value;
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            const len = path.getTotalLength ? path.getTotalLength() : 173;
            path.style.strokeDasharray = len;
            path.style.strokeDashoffset = len * (1 - val/100);
            io.disconnect();
          }
        });
      }, {threshold:.4});
      io.observe(g);
    });
  }

  /* ---------------- BEFORE/AFTER, TOOLS animate on scroll already via AOS ---------------- */

  /* ---------------- SERP SIMULATOR ---------------- */
  function initSerp(){
    const title = document.getElementById('serpTitle');
    const url = document.getElementById('serpUrl');
    const desc = document.getElementById('serpDesc');
    if(!title) return;

    const titleOut = document.getElementById('serpTitleOut');
    const descOut = document.getElementById('serpDescOut');
    const domainOut = document.getElementById('serpDomainOut');
    const pathOut = document.getElementById('serpPathOut');
    const titleCount = document.getElementById('serpTitleCount');
    const descCount = document.getElementById('serpDescCount');

    function render(){
      titleOut.textContent = title.value || 'Untitled Page';
      descOut.textContent = desc.value || 'Add a meta description to control this snippet.';
      titleCount.textContent = title.value.length + '/60';
      descCount.textContent = desc.value.length + '/160';

      try{
        let raw = url.value.trim();
        if(!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
        const u = new URL(raw);
        domainOut.textContent = u.hostname.replace(/^www\./,'www.');
        const parts = u.pathname.split('/').filter(Boolean);
        pathOut.textContent = parts.length ? '› ' + parts.join(' › ') : '';
      }catch(e){
        domainOut.textContent = url.value;
        pathOut.textContent = '';
      }
    }
    [title, url, desc].forEach(el => el.addEventListener('input', render));
    render();
  }

  /* ---------------- KEYWORD TABLE ---------------- */
  const keywordData = [
    {kw:'trail running shoes', vol:'22,200', diff:54, intent:'Transactional'},
    {kw:'waterproof running shoes', vol:'9,900', diff:41, intent:'Transactional'},
    {kw:'best shoes for trail running', vol:'6,600', diff:38, intent:'Informational'},
    {kw:'how to choose trail shoes', vol:'2,400', diff:22, intent:'Informational'},
    {kw:'ultraboost trail', vol:'1,300', diff:19, intent:'Navigational'},
    {kw:'off-road running shoes', vol:'3,600', diff:35, intent:'Transactional'},
    {kw:'trail shoe grip comparison', vol:'880', diff:16, intent:'Informational'}
  ];
  function intentClass(i){
    return i === 'Transactional' ? 'tag-transactional' : i === 'Informational' ? 'tag-informational' : 'tag-navigational';
  }
  function buildKeywordTable(){
    const tbody = document.querySelector('#kwTable tbody');
    if(!tbody) return;
    tbody.innerHTML = keywordData.map(row => `
      <tr>
        <td>${row.kw}</td>
        <td>${row.vol}</td>
        <td><span class="diff-bar-track"><span class="diff-bar-fill" style="width:${row.diff}%"></span></span>${row.diff}</td>
        <td><span class="kw-tag ${intentClass(row.intent)}">${row.intent}</span></td>
        <td>${row.diff > 45 ? 'High' : row.diff > 25 ? 'Medium' : 'Low'}</td>
      </tr>
    `).join('');
  }

  /* ---------------- CHART.JS ---------------- */
  function initCharts(){
    if(!window.Chart) return;
    Chart.defaults.color = '#94A3B8';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.borderColor = 'rgba(148,163,184,.12)';

    const trendEl = document.getElementById('trendChart');
    if(trendEl){
      new Chart(trendEl, {
        type:'line',
        data:{
          labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
          datasets:[{
            label:'Search volume',
            data:[12000,12500,13800,15200,16900,18400,19700,20500,21200,21800,22000,22200],
            borderColor:'#06B6D4', backgroundColor:'rgba(6,182,212,.15)', fill:true, tension:.4, pointRadius:0
          }]
        },
        options:{ plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:'rgba(148,163,184,.08)'}} } }
      });
    }

    const densityEl = document.getElementById('densityChart');
    if(densityEl){
      new Chart(densityEl, {
        type:'doughnut',
        data:{
          labels:['Main Keyword','Secondary Keywords','LSI Keywords','Supporting Copy'],
          datasets:[{ data:[1.8,1.1,0.9,96.2], backgroundColor:['#2563EB','#06B6D4','#7C3AED','rgba(148,163,184,.25)'], borderWidth:0 }]
        },
        options:{ cutout:'72%', plugins:{legend:{display:false}} }
      });
    }

    const caseEl = document.getElementById('caseStudyChart');
    if(caseEl){
      new Chart(caseEl, {
        type:'bar',
        data:{
          labels:['Month 1','Month 2','Month 3','Month 4','Month 5','Month 6'],
          datasets:[{ label:'Organic sessions', data:[4200,5100,6300,7800,9600,11760], backgroundColor:'#2563EB', borderRadius:8, maxBarThickness:44 }]
        },
        options:{ plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{grid:{color:'rgba(148,163,184,.08)'}} } }
      });
    }

    const posEl = document.getElementById('positionChart');
    if(posEl){
      new Chart(posEl, {
        type:'line',
        data:{
          labels:['M1','M2','M3','M4','M5','M6'],
          datasets:[{ data:[24.6,19.3,15.8,12.1,9.7,8.2], borderColor:'#7C3AED', backgroundColor:'rgba(124,58,237,.15)', fill:true, tension:.4, pointRadius:3 }]
        },
        options:{ plugins:{legend:{display:false}}, scales:{ x:{grid:{display:false}}, y:{reverse:true, grid:{color:'rgba(148,163,184,.08)'}} } }
      });
    }
  }

  /* ---------------- SCHEMA TABS ---------------- */
  const schemaSamples = {
    article: `{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Choose Trail Running Shoes",
  "author": { "@type": "Person", "name": "Alex Rivera" },
  "datePublished": "2026-02-10",
  "image": "https://example.com/trail-shoes.webp"
}`,
    faq: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Are trail shoes waterproof?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most trail shoes use a water-resistant membrane."
      }
    }
  ]
}`,
    breadcrumb: `{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type":"ListItem","position":1,"name":"Home","item":"/"},
    {"@type":"ListItem","position":2,"name":"Running Shoes","item":"/running-shoes"},
    {"@type":"ListItem","position":3,"name":"Trail","item":"/running-shoes/trail"}
  ]
}`,
    organization: `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Ultraboost Shop",
  "url": "https://www.ultraboost-shop.com",
  "logo": "https://www.ultraboost-shop.com/logo.png",
  "sameAs": ["https://www.linkedin.com/company/ultraboost"]
}`,
    product: `{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Ultraboost Trail Running Shoe",
  "image": "ultraboost-trail-shoe-side.webp",
  "offers": { "@type": "Offer", "priceCurrency": "USD", "price": "129.00" },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "reviewCount": "312" }
}`
  };
  function initSchemaTabs(){
    const tabs = document.querySelectorAll('#schemaTabs .nav-link');
    const output = document.getElementById('schemaOutput');
    if(!tabs.length) return;
    function render(key){ output.textContent = schemaSamples[key]; }
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        render(tab.dataset.schema);
      });
    });
    render('article');

    const copyBtn = document.getElementById('copySchema');
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(output.textContent).then(() => {
        const orig = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        setTimeout(() => copyBtn.innerHTML = orig, 1500);
      });
    });
  }

  /* ---------------- CONTACT FORM ---------------- */
  function initContactForm(){
    const form = document.getElementById('contactForm');
    if(!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      if(!form.checkValidity()){ form.reportValidity(); return; }
      document.getElementById('formStatus').textContent = 'Thanks — your message has been noted. This is a demo form, so nothing was actually sent.';
      form.reset();
    });
  }

  /* ---------------- GSAP SCROLL REVEALS ---------------- */
  function initGSAP(){
    if(!window.gsap || !window.ScrollTrigger || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-head').forEach(head => {
      gsap.from(head.children, {
        y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out',
        scrollTrigger: { trigger: head, start: 'top 85%' }
      });
    });
  }

  /* ---------------- FOOTER YEAR ---------------- */
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- INIT ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildChecklist();
    buildKeywordTable();
    initSerp();
    initCharts();
    initSchemaTabs();
    initContactForm();
    animateScoreVisuals();
    initGSAP();
  });

})();
