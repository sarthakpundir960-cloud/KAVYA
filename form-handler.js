/**
 * Contact form handler
 * Handles form submission and validation for the contact form
 */

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form fields
    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const companyField = document.getElementById('company');
    const serviceField = document.getElementById('service');
    const messageField = document.getElementById('message');
    const privacyField = document.getElementById('privacy');
    
    // Basic validation
    let isValid = true;
    const errorClass = 'border-red-500';
    
    // Reset previous validation
    [nameField, emailField, companyField, serviceField, messageField].forEach(field => {
      if (field) field.classList.remove(errorClass);
    });
    
    // Validate required fields
    if (!nameField.value.trim()) {
      nameField.classList.add(errorClass);
      isValid = false;
    }
    
    if (!emailField.value.trim()) {
      emailField.classList.add(errorClass);
      isValid = false;
    } else if (!isValidEmail(emailField.value)) {
      emailField.classList.add(errorClass);
      isValid = false;
    }
    
    if (!messageField.value.trim()) {
      messageField.classList.add(errorClass);
      isValid = false;
    }
    
    if (!privacyField.checked) {
      privacyField.parentElement.classList.add('text-red-500');
      isValid = false;
    } else {
      privacyField.parentElement.classList.remove('text-red-500');
    }
    
    if (isValid) {
      // Show loading state
      const submitBtn = contactForm.querySelector('[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      
      // Prepare form data
      const formData = new FormData(contactForm);
      const formValues = Object.fromEntries(formData.entries());
      
      // Send data to server (uncomment when backend is ready)
      // sendFormData(formValues)
      //   .then(response => {
      //     showSuccessMessage(contactForm);
      //     contactForm.reset();
      //   })
      //   .catch(error => {
      //     showErrorMessage(contactForm, error.message);
      //   })
      //   .finally(() => {
      //     submitBtn.disabled = false;
      //     submitBtn.textContent = originalText;
      //   });
      
      // For demo purposes, simulate successful submission
      setTimeout(() => {
        showSuccessMessage(contactForm);
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 1500);
    }
  });
  
  // Email validation helper
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // Show success message
  function showSuccessMessage(form) {
    const successMsg = document.createElement('div');
    successMsg.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mt-4';
    successMsg.innerHTML = '<strong>Success!</strong> Your message has been sent. We\'ll get back to you soon.';
    form.appendChild(successMsg);
    
    // Remove success message after 5 seconds
    setTimeout(() => {
      successMsg.remove();
    }, 5000);
  }
  
  // Show error message
  function showErrorMessage(form, message) {
    const errorMsg = document.createElement('div');
    errorMsg.className = 'bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4';
    errorMsg.innerHTML = `<strong>Error!</strong> ${message || 'Something went wrong. Please try again later.'}`;
    form.appendChild(errorMsg);
    
    // Remove error message after 5 seconds
    setTimeout(() => {
      errorMsg.remove();
    }, 5000);
  }
  
  // Send form data to server (for when backend is ready)
  async function sendFormData(data) {
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit form');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Form submission error:', error);
      throw error;
    }
  }
});