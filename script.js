document.addEventListener("DOMContentLoaded", () => {
  // Typing effect
  const typingElement = document.getElementById("typing");
  const words = ["Web Developer", "Problem Solver"];
  let wordIndex = 0;
  setInterval(() => {
    typingElement.textContent = words[wordIndex];
    wordIndex = (wordIndex + 1) % words.length;
  }, 2000);

  // Navigation & Scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav ul li a');
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => { if (pageYOffset >= section.offsetTop - 200) current = section.getAttribute('id'); });
    navLinks.forEach(link => { link.classList.remove('active'); if (link.getAttribute('href').slice(1) === current) link.classList.add('active'); });
    if (window.pageYOffset > 300) scrollTopBtn.classList.add('active'); else scrollTopBtn.classList.remove('active');
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Mobile menu toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navList = document.getElementById("nav-list");
  menuToggle.addEventListener("click", () => navList.classList.toggle("active"));
  navLinks.forEach(link => link.addEventListener('click', () => navList.classList.remove('active')));

  // Project modal
  const modal = document.getElementById("modal");
  const closeModal = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTags = document.getElementById("modalTags");
  document.querySelectorAll(".project").forEach(project => {
    project.addEventListener("click", () => {
      modalTitle.textContent = project.dataset.title;
      modalDesc.textContent = project.dataset.desc;
      modalTags.innerHTML = '';
      if (project.dataset.tags) project.dataset.tags.split(',').forEach(tag => { const t = document.createElement('span'); t.classList.add('modal-tag'); t.textContent = tag; modalTags.appendChild(t); });
      modal.style.display = "flex";
    });
  });
  closeModal.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

  // Contact form

});
