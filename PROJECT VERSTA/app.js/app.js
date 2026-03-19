document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.querySelector('.burger-menu');
  const topMenu = document.querySelector('.top_menu');
  const links = document.querySelectorAll('.link');

  burgerMenu.addEventListener('click', function(event) {
    event.stopPropagation();
    topMenu.classList.toggle('active');
    document.body.style.overflow = topMenu.classList.contains('active') ? 'hidden' : 'auto';
  });

  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function() {
      topMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  document.addEventListener('click', function(event) {
    if (!burgerMenu.contains(event.target) && !topMenu.contains(event.target)) {
      topMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');

  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.display = 'block';
    } else {
      scrollToTopBtn.style.display = 'none';
    }
  });

  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');
  const navLinks = document.querySelectorAll('.link');
  const sections = document.querySelectorAll('[id]');
  const animatedBlocks = document.querySelectorAll('.animated-block');


  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }


  function animateOnScroll() {
    animatedBlocks.forEach(block => {
      if (isElementInViewport(block) && !block.classList.contains('visible')) {
        block.classList.add('visible');
      }
    });
  }


  animateOnScroll();

 
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.display = 'block';
    } else {
      scrollToTopBtn.style.display = 'none';
    }

 
    animateOnScroll();


    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href')?.substring(1) === current) {
        link.classList.add('active');
      }
    });
  });


  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

 
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; 
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
});document.addEventListener('DOMContentLoaded', function() {
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');
  const navLinks = document.querySelectorAll('.link');
  const sections = document.querySelectorAll('section, .header, .sponsors, .subscription_index, .dop_inform, .pricing-container');
  const animatedBlocks = document.querySelectorAll('.animated-block');

 
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80; 
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

 
  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 90; 
      if (window.scrollY >= sectionTop) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const targetId = link.getAttribute('href').substring(1);
      if (targetId === current) {
        link.classList.add('active');
      }
    });
  }

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  function animateOnScroll() {
    animatedBlocks.forEach(block => {
      if (isElementInViewport(block) && !block.classList.contains('visible')) {
        block.classList.add('visible');
      }
    });
  }

  animateOnScroll();

  window.addEventListener('scroll', function() {

    if (window.pageYOffset > 300) {
      scrollToTopBtn.style.display = 'block';
    } else {
      scrollToTopBtn.style.display = 'none';
    }

    animateOnScroll();

    updateActiveLink();
  });

  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});



