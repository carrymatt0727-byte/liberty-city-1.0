// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10,10,10,0.98)';
  } else {
    navbar.style.background = 'rgba(10,10,10,0.92)';
  }
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Scroll animations
const animEls = document.querySelectorAll('.feature-card, .content-block, .city-card, .rule-category, .law-chapter');
animEls.forEach(el => el.classList.add('animate-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

// Chapter toggles (law code page)
document.querySelectorAll('.chapter-header').forEach(header => {
  header.addEventListener('click', () => {
    const body = header.nextElementSibling;
    const toggle = header.querySelector('.chapter-toggle');
    const isOpen = body.classList.contains('open');
    // Close all
    document.querySelectorAll('.chapter-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.chapter-toggle').forEach(t => t.classList.remove('open'));
    // Open clicked
    if (!isOpen) {
      body.classList.add('open');
      toggle.classList.add('open');
    }
  });
});

// Set active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  link.classList.remove('active');
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const result = document.getElementById('result');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);
    result.innerHTML = "正在發送訊息...";

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                result.innerHTML = "✅ 訊息已成功發送！我們會盡快聯絡您。";
                result.style.color = "var(--orange)";
                contactForm.reset();
            } else {
                console.log(response);
                result.innerHTML = "❌ 發送失敗：" + json.message;
                result.style.color = "var(--red)";
            }
        })
        .catch(error => {
            console.log(error);
            result.innerHTML = "⚠️ 發生錯誤，請稍後再試。";
            result.style.color = "var(--red)";
        })
        .then(function() {
            setTimeout(() => {
                result.innerHTML = "";
            }, 5000);
        });
  });
}
