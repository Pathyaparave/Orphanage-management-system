// JavaScript to make the navigation menu responsive and toggle on small screens

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
  
    // Toggle the navigation menu for mobile view
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        menu.classList.toggle('active');
      });
    }
  });
  
  // Sticky navbar functionality
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
  });
  
  // Smooth scrolling to sections
  document.querySelectorAll('.menu a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
     
      const target = document.querySelector(this.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  