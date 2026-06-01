document.addEventListener('DOMContentLoaded', () => {
  
  // Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
  });

  // Contact Form Submission Handling
  const form = document.getElementById('contact-form');
  const statusDiv = document.getElementById('form-status');
  const submitBtn = form.querySelector('.submit-btn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;
      
      btnText.textContent = 'Sending...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.5';

      // Simulate network request
      setTimeout(() => {
        statusDiv.textContent = 'Thank you. Your message has been sent.';
        form.reset();
        
        btnText.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';

        setTimeout(() => {
          statusDiv.textContent = '';
        }, 5000);
      }, 1200);
    });
  }

});
