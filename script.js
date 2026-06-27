// ============================================
// TREND HAVEN — Main Script
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- NAVBAR SCROLL STATE ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  });

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.querySelector('.hamburger');
  const hamIcon = document.getElementById('ham-icon');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    hamIcon.classList.toggle('fa-bars');
    hamIcon.classList.toggle('fa-times');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamIcon.classList.add('fa-bars');
      hamIcon.classList.remove('fa-times');
    });
  });

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- IMAGE REVEAL (scale-in on scroll) ---------- */
  const imgRevealEls = document.querySelectorAll('.img-reveal');
  const imgRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        imgRevealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  imgRevealEls.forEach(el => imgRevealObserver.observe(el));

  /* ---------- HERO STAT COUNT-UP ---------- */
  const countEls = document.querySelectorAll('.num[data-count]');
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (countEls.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    countEls.forEach(el => countObserver.observe(el));
  }

  /* ---------- CURSOR AMBIENT GLOW (desktop) ---------- */
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.matchMedia('(min-width: 901px)').matches && cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- HERO NETWORK BACKGROUND (signature element) ---------- */
  const heroNet = document.getElementById('heroNet');
  if (heroNet) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.display = 'block';

    const w = heroNet.clientWidth || 1400;
    const h = heroNet.clientHeight || 800;
    const count = window.innerWidth < 700 ? 18 : 34;
    const points = [];

    for (let i = 0; i < count; i++) {
      points.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 2
      });
    }

    // connect nearby points
    const maxDist = w / 6;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const line = document.createElementNS(svgNS, 'line');
          line.setAttribute('x1', points[i].x);
          line.setAttribute('y1', points[i].y);
          line.setAttribute('x2', points[j].x);
          line.setAttribute('y2', points[j].y);
          line.setAttribute('stroke', '#2E6FF2');
          line.setAttribute('stroke-opacity', (0.12 * (1 - dist / maxDist)).toFixed(2));
          line.setAttribute('stroke-width', '1');
          svg.appendChild(line);
        }
      }
    }

    points.forEach(p => {
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', p.x);
      circle.setAttribute('cy', p.y);
      circle.setAttribute('r', p.r);
      circle.setAttribute('fill', '#0B3D91');
      circle.setAttribute('fill-opacity', '0.25');
      svg.appendChild(circle);
    });

    heroNet.appendChild(svg);
  }

  /* ---------- PORTFOLIO FILTER TABS ---------- */
  const tabs = document.querySelectorAll('.portfolio-tab');
  const items = document.querySelectorAll('.portfolio-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.classList.add('show');
        } else {
          item.classList.remove('show');
        }
      });
    });
  });

  /* ---------- FAQ ACCORDION ---------- */
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const body = item.querySelector('.accordion-body');

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      accordionItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.accordion-body').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- SERVICE CONFIGURATOR / ESTIMATOR ---------- */
  const budgetSlider = document.getElementById('budgetSlider');
  const budgetValue = document.getElementById('budgetValue');
  const estTimeline = document.getElementById('estTimeline');
  const estCost = document.getElementById('estCost');
  const estRecommendation = document.getElementById('estRecommendation');
  const checkboxes = document.querySelectorAll('.config-checkbox-label input[type="checkbox"]');
  const applyConfigBtn = document.getElementById('applyConfigBtn');

  function formatMoney(val) {
    return '$' + Number(val).toLocaleString('en-US');
  }

  function updateEstimate() {
    const budget = parseInt(budgetSlider.value, 10);
    const selectedCount = document.querySelectorAll('.config-checkbox-label input:checked').length;

    budgetValue.textContent = formatMoney(budget);
    estCost.textContent = formatMoney(budget);

    let timeline, recommendation;

    if (budget < 8000) {
      timeline = '2 to 3 Weeks';
      recommendation = 'Lean & focused build. We recommend prioritizing one core module — likely your Next.js web app or branding foundation — to keep quality high within this range.';
    } else if (budget < 20000) {
      timeline = '4 to 6 Weeks';
      recommendation = 'Optimal allocation! This budget allows our Karachi lab to architect a fully bespoke solution including custom integrations and premium design workflows.';
    } else if (budget < 35000) {
      timeline = '6 to 9 Weeks';
      recommendation = 'Growth-stage package. Enough room to combine web architecture with a full-funnel marketing rollout and ongoing optimization sprints.';
    } else {
      timeline = '9 to 14 Weeks';
      recommendation = 'Enterprise-grade engagement. We can run parallel workstreams — design, development, and marketing — with a dedicated account team and weekly reporting.';
    }

    if (selectedCount >= 3) {
      recommendation += ' With ' + selectedCount + ' modules selected, we will stagger delivery in sprints so each module launches polished rather than rushed.';
    }

    estTimeline.textContent = timeline;
    estRecommendation.textContent = recommendation;
  }

  if (budgetSlider) {
    budgetSlider.addEventListener('input', updateEstimate);
    checkboxes.forEach(cb => cb.addEventListener('change', updateEstimate));
    updateEstimate();
  }

  if (applyConfigBtn) {
    applyConfigBtn.addEventListener('click', () => {
      const selectedServices = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);

      const subjectField = document.getElementById('formSubject');
      const messageField = document.getElementById('formMessage');

      if (subjectField) {
        subjectField.value = 'Project Inquiry: ' + (selectedServices.join(', ') || 'Custom Build');
        subjectField.dispatchEvent(new Event('input'));
      }
      if (messageField) {
        messageField.value =
          'Hi Trend Haven,\n\nI would like a quote for: ' + (selectedServices.join(', ') || 'a custom project') +
          '.\nPlanned budget: ' + formatMoney(budgetSlider.value) +
          '\nEstimated timeline: ' + estTimeline.textContent +
          '\n\nPlease get in touch to discuss next steps.';
        messageField.dispatchEvent(new Event('input'));
      }

      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- TESTIMONIALS CAROUSEL ---------- */
  const carousel = document.querySelector('.testimonials-carousel');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentSlide = 0;
  let autoSlideTimer;

  function renderDots() {
    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('carousel-dot');
      if (i === currentSlide) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });
  }

  function goToSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    renderDots();
    resetAutoSlide();
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  }

  if (carousel && slides.length) {
    renderDots();
    nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    resetAutoSlide();
  }

  /* ---------- CONTACT FORM SUBMIT ---------- */
  const contactForm = document.getElementById('contactForm');
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      successModal.classList.add('active');
      contactForm.reset();
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.remove('active');
    });
  }

  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) successModal.classList.remove('active');
  });

});

/* ---------- SERVICE DEEP-DIVE PAGE OVERLAYS ---------- */
function openPage(name) {
  const page = document.getElementById('page-' + name);
  if (page) {
    page.classList.add('open');
    document.body.style.overflow = 'hidden';
    page.scrollTop = 0;
  }
}

function closePage(name) {
  const page = document.getElementById('page-' + name);
  if (page) {
    page.classList.remove('open');
    document.body.style.overflow = '';
  }
}