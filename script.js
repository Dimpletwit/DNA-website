// Simple interactions and form handling
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });
  }

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      const data = new FormData(form);
      try{
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Accept':'application/json' },
          body: data
        });
        if(res.ok){
          form.reset();
          status.textContent = 'Thanks! Your message has been sent.';
        }else{
          status.textContent = 'There was an issue sending your message. Please try again.';
        }
      }catch(err){
        status.textContent = 'Network error. Please check your connection and try again.';
      }
    });
  }
})();