$(document).ready(function() {
  
  // 1. Fetch Projects from JSONPlaceholder
  if ($('#dynamic-projects').length > 0) {
    const loader = $('#projects-loader');
    const container = $('#dynamic-projects');
    
    loader.show();
    
    $.ajax({
      url: 'https://jsonplaceholder.typicode.com/posts?_limit=3', // Limiting to 3 for portfolio display
      method: 'GET',
      dataType: 'json',
      success: function(data) {
        loader.hide();
        
        if (data && data.length > 0) {
          data.forEach(function(post) {
            // Generating a random image placeholder for visual appeal
            const imgId = Math.floor(Math.random() * 1000) + 1;
            const projectHTML = `
              <div class="project-card glass-card" data-aos="fade-up">
                <img src="https://picsum.photos/seed/${imgId}/600/400" alt="Project Image" class="project-img">
                <h3 class="project-title">${post.title.substring(0, 30)}...</h3>
                <div class="project-tags">
                  <span class="project-tag">API Integration</span>
                  <span class="project-tag">JavaScript</span>
                  <span class="project-tag">AJAX</span>
                </div>
                <p class="project-desc">${post.body.substring(0, 100)}...</p>
                <div class="project-links">
                  <a href="#" class="btn btn-outline" title="GitHub Repository">
                    <i class="fab fa-github"></i> Code
                  </a>
                  <a href="#" class="btn btn-primary" title="Live Preview">
                    <i class="fas fa-external-link-alt"></i> Live
                  </a>
                </div>
              </div>
            `;
            container.append(projectHTML);
          });
        } else {
          container.append('<p class="text-center" style="width:100%; grid-column:1/-1;">No projects found.</p>');
        }
      },
      error: function(xhr, status, error) {
        loader.hide();
        console.error('Error fetching projects:', error);
        container.append(`
          <div class="text-center" style="width:100%; grid-column:1/-1; color: var(--text-muted);">
            <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem; color: #ef4444;"></i>
            <p>Failed to load external projects. Please try again later.</p>
          </div>
        `);
      }
    });
  }

  // 2. Contact Form Submission with Formspree and jQuery Validation
  if ($('#contact-form').length > 0) {
    const form = $('#contact-form');
    
    // Replace with actual Formspree endpoint if provided
    const formspreeEndpoint = 'https://formspree.io/f/xvgopepq'; // Using a placeholder, or the user can change it
    
    form.on('submit', function(e) {
      e.preventDefault();
      
      // Basic Validation
      let isValid = true;
      const name = $('#name').val().trim();
      const email = $('#email').val().trim();
      const subject = $('#subject').val().trim();
      const message = $('#message').val().trim();
      
      // Email regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!name) { isValid = false; $('#name').css('border-color', '#ef4444'); } else { $('#name').css('border-color', ''); }
      if (!email || !emailRegex.test(email)) { isValid = false; $('#email').css('border-color', '#ef4444'); } else { $('#email').css('border-color', ''); }
      if (!subject) { isValid = false; $('#subject').css('border-color', '#ef4444'); } else { $('#subject').css('border-color', ''); }
      if (!message) { isValid = false; $('#message').css('border-color', '#ef4444'); } else { $('#message').css('border-color', ''); }
      
      if (!isValid) {
        if (typeof showToast === 'function') {
          showToast('Please fill out all fields correctly.', 'error');
        } else {
          alert('Please fill out all fields correctly.');
        }
        return;
      }
      
      // Setup UI for loading state
      const submitBtn = form.find('button[type="submit"]');
      const originalBtnText = submitBtn.html();
      submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Sending...');
      submitBtn.prop('disabled', true);
      
      // AJAX Submission
      $.ajax({
        url: formspreeEndpoint,
        method: 'POST',
        data: form.serialize(),
        dataType: 'json',
        success: function(response) {
          submitBtn.html(originalBtnText);
          submitBtn.prop('disabled', false);
          
          form[0].reset();
          
          if (typeof showToast === 'function') {
            showToast('Message sent successfully! I will get back to you soon.', 'success');
          } else {
            alert('Message sent successfully!');
          }
        },
        error: function(xhr, status, error) {
          submitBtn.html(originalBtnText);
          submitBtn.prop('disabled', false);
          
          console.error('Form submission error:', error);
          if (typeof showToast === 'function') {
            showToast('Oops! There was a problem submitting your form.', 'error');
          } else {
            alert('Oops! There was a problem submitting your form.');
          }
        }
      });
    });
    
    // Clear validation error borders on input
    form.find('.form-control').on('input', function() {
      $(this).css('border-color', '');
    });
  }
});
