// ========== NAVBAR SCROLL ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ========== PARTICLES ==========
if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
  particlesJS('particles-js', {
    particles: {
      number: { value: 55, density: { enable: true, value_area: 900 } },
      color: { value: ['#1E90FF', '#5BC8F5', '#ffffff', '#E63946'] },
      shape: { type: ['circle', 'triangle'] },
      opacity: { value: 0.3, random: true, anim: { enable: true, speed: 0.8, opacity_min: 0.05 } },
      size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.5 } },
      line_linked: { enable: true, distance: 120, color: '#1E90FF', opacity: 0.1, width: 1 },
      move: { enable: true, speed: 1.1, direction: 'none', random: true, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
      modes: { grab: { distance: 140, line_linked: { opacity: 0.4 } }, push: { particles_nb: 3 } }
    },
    retina_detect: true
  });
}

// ========== THREE.JS 3D WATER DROPS ==========
const canvas3d = document.getElementById('canvas-3d');
if (canvas3d && typeof THREE !== 'undefined') {
  const renderer = new THREE.WebGLRenderer({ canvas: canvas3d, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const iceMat = new THREE.MeshPhongMaterial({ color: 0x5BC8F5, transparent: true, opacity: 0.12, shininess: 120, specular: new THREE.Color(0xffffff) });
  const iceMat2 = new THREE.MeshPhongMaterial({ color: 0xE63946, transparent: true, opacity: 0.08, shininess: 100, specular: new THREE.Color(0xffffff) });

  const cubes = [];
  for (let i = 0; i < 10; i++) {
    const geo = new THREE.BoxGeometry(0.4 + Math.random() * 0.5, 0.4 + Math.random() * 0.5, 0.4 + Math.random() * 0.5);
    const mat = i % 3 === 0 ? iceMat2.clone() : iceMat.clone();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4 - 2);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    scene.add(mesh);
    cubes.push({ mesh, speed: { x: (Math.random() - 0.5) * 0.004, y: (Math.random() - 0.5) * 0.003 } });
  }

  const ambient = new THREE.AmbientLight(0x1E90FF, 0.5);
  scene.add(ambient);
  const dir1 = new THREE.DirectionalLight(0x5BC8F5, 1);
  dir1.position.set(5, 5, 5);
  scene.add(dir1);
  const dir2 = new THREE.DirectionalLight(0xE63946, 0.35);
  dir2.position.set(-5, -3, 3);
  scene.add(dir2);

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.5;
    my = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  (function animate() {
    requestAnimationFrame(animate);
    cubes.forEach(c => {
      c.mesh.rotation.x += c.speed.x + my * 0.002;
      c.mesh.rotation.y += c.speed.y + mx * 0.002;
    });
    renderer.render(scene, camera);
  })();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ========== SWIPER ==========
if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-productos')) {
  new Swiper('.swiper-productos', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 3500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }
  });
}

// ========== COUNTERS ==========
const counters = document.querySelectorAll('.stat-num[data-target]');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      const suffix = target === 24 ? '/7' : [99, 100].includes(target) ? '%' : '+';
      let cur = 0;
      const step = target / 60;
      const timer = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(timer); }
        el.textContent = Math.floor(cur).toLocaleString() + suffix;
      }, 25);
      countObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => countObs.observe(c));

// ========== SCROLL REVEAL ==========
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });
document.querySelectorAll('.product-card, .feature-row, .info-card, .pedido-form, .stat-item').forEach(el => {
  el.classList.add('reveal');
  revealObs.observe(el);
});
