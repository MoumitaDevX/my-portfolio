// Basic interactivity: menu, typing effect, GSAP animations, contact demo

document.addEventListener('DOMContentLoaded', () => {
  // menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileNav = document.getElementById('mobileNav');
  menuBtn?.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });

  // year
  document.getElementById('year').textContent = new Date().getFullYear();

  // simple typist (rotate phrases)
  const phrases = ['REST APIs', 'Backend Systems', 'Node.js • Express', 'MongoDB', 'EJS Templates'];
  let idx = 0;
  const typedEl = document.getElementById('typed');
  setInterval(() => {
    idx = (idx + 1) % phrases.length;
    // fade out, change, fade in
    typedEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).onfinish = () => {
      typedEl.textContent = phrases[idx];
      typedEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    };
  }, 2600);

  // GSAP animations for entrance & scroll
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);

    // Fade-up for sections
    gsap.utils.toArray('section').forEach((sec) => {
      gsap.from(sec, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 85%',
        }
      });
    });

    // Hero card float
    gsap.to('.glass > .w-24, .glass > .w-24', {
      y: -6,
      repeat: -1,
      yoyo: true,
      duration: 3,
      ease: 'sine.inOut',
      stagger: 0.2
    });

    // project cards stagger
    gsap.from('.project-card', {
      y: 18,
      opacity: 0,
      duration: 0.9,
      ease: 'power2.out',
      stagger: 0.12,
      scrollTrigger: { trigger: '#projects', start: 'top 85%' }
    });
  }

  // contact form (demo only)
  window.contactSubmit = function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('contactStatus');

    // Demo behavior: show status and open mailto
    status.classList.remove('hidden');
    status.textContent = 'Opening email client (demo).';
    // Prepare mailto
    const subj = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:urbashidas444@gmail.com?subject=${subj}&body=${body}`;
    return false;
  };

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

});
