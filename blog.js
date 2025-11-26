/*Scroll Menu Blog*/
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll('nav ul li a');
  
    links.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetId = link.getAttribute('href').replace('#', '');
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });