document.addEventListener('DOMContentLoaded', function() {
  // News Filter
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active', 'btn-gradient'));
      this.classList.add('active', 'btn-gradient');
      this.classList.remove('btn-outline-secondary');
      document.querySelectorAll('.filter-btn:not(.active)').forEach(b => b.classList.add('btn-outline-secondary'));
      const filter = this.getAttribute('data-filter');
      document.querySelectorAll('.news-card').forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // News Modal
  document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.getElementById('newsModalLabel').textContent = this.getAttribute('data-title');
      document.getElementById('newsModalContent').textContent = this.getAttribute('data-content');
    });
  });

  // Newsletter Form 
  var newsletterForm = document.getElementById('newsletterForm');
  if(newsletterForm){
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[name="email"]');
      const msgDiv = document.getElementById('newsletterMsg');
      msgDiv.textContent = '';
      if (!validateEmail(emailInput.value)) {
        msgDiv.innerHTML = '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> Please enter a valid email.</span>';
        return;
      }
      fetch('newsletter_subscribe.php', {
        method: 'POST',
        body: new URLSearchParams({ email: emailInput.value }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      })
      .then(res => res.json())
      .then(data => {
        msgDiv.innerHTML = data.success
          ? '<span class="text-success"><i class="fas fa-check-circle"></i> ' + data.message + '</span>'
          : '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> ' + data.message + '</span>';
        if (data.success) emailInput.value = '';
      })
      .catch(() => {
        msgDiv.innerHTML = '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> An error occurred. Please try again.</span>';
      });
    });
  }

  // Newsletter Form (footer)
  var footerForm = document.getElementById('footerNewsletterForm');
  if(footerForm){
    footerForm.addEventListener('submit', function(e){
      e.preventDefault();
      var emailInput = this.querySelector('input[name="email"]');
      var msgDiv = document.getElementById('footerNewsletterMsg');
      msgDiv.textContent = '';
      if (!validateEmail(emailInput.value)) {
        msgDiv.innerHTML = '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> Please enter a valid email.</span>';
        return;
      }
      fetch('newsletter_subscribe.php', {
        method: 'POST',
        body: new URLSearchParams({ email: emailInput.value }),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      })
      .then(res => res.json())
      .then(data => {
        msgDiv.innerHTML = data.success
          ? '<span class="text-success"><i class="fas fa-check-circle"></i> ' + data.message + '</span>'
          : '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> ' + data.message + '</span>';
        if (data.success) emailInput.value = '';
      })
      .catch(() => {
        msgDiv.innerHTML = '<span class="text-danger"><i class="fas fa-exclamation-circle"></i> An error occurred. Please try again.</span>';
      });
    });
  }

  // Loader fade out
  window.addEventListener('load', function() {
    const loader = document.querySelector('.loader-overlay');
    if(loader) loader.classList.add('fade-out');
  });

  // Email validation helper
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
