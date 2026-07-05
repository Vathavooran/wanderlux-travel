/* WanderLux Travel Agency - Form Validation & Email Simulation Logic */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. GENERAL HELPER FUNCTIONS ---
  
  // Set minimum date to today for datepicker inputs
  const dateInputs = document.querySelectorAll('input[type="date"]');
  if (dateInputs.length > 0) {
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
      input.setAttribute('min', today);
    });
  }

  // Clear error classes on user input
  const inputs = document.querySelectorAll('.form-input, .form-select');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
      }
    });
  });

  // Validation rules
  const validateName = (name) => name.trim().length >= 2;
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };
  const validatePhone = (phone) => {
    const re = /^\+?[0-9\s\-()]{8,15}$/;
    return re.test(phone.trim());
  };

  const setError = (el, hasError) => {
    const group = el.closest('.form-group');
    if (group) {
      if (hasError) {
        group.classList.add('has-error');
      } else {
        group.classList.remove('has-error');
      }
    }
  };


  // --- 2. APPOINTMENT FORM HANDLING ---
  const appointmentForm = document.getElementById('appointment-form');
  const appointmentModal = document.getElementById('appointment-success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (appointmentForm) {
    // A. Check for pre-fill parameters in the URL
    const urlParams = new URLSearchParams(window.location.search);
    const dest = urlParams.get('dest');
    const travelers = urlParams.get('travelers');
    const days = urlParams.get('days');
    const style = urlParams.get('style');
    const cost = urlParams.get('cost');

    if (dest && travelers && days && style && cost) {
      const messageArea = document.getElementById('appt-message');
      if (messageArea) {
        messageArea.value = `Hello! I would like to schedule an appointment to finalize my booking:
- Destination: ${dest}
- Duration: ${days} days
- Travelers: ${travelers}
- Style: ${style} Package
- Calculated Estimated Cost: ${cost}

Please let me know if the selected date and time are available. Thank you!`;
      }
    }

    // B. Form Validation & Submission
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('appt-name');
      const emailInput = document.getElementById('appt-email');
      const phoneInput = document.getElementById('appt-phone');
      const dateInput = document.getElementById('appt-date');
      const messageInput = document.getElementById('appt-message');

      let isValid = true;

      if (!validateName(nameInput.value)) {
        setError(nameInput, true);
        isValid = false;
      } else {
        setError(nameInput, false);
      }

      if (!validateEmail(emailInput.value)) {
        setError(emailInput, true);
        isValid = false;
      } else {
        setError(emailInput, false);
      }

      if (!validatePhone(phoneInput.value)) {
        setError(phoneInput, true);
        isValid = false;
      } else {
        setError(phoneInput, false);
      }

      if (!dateInput.value) {
        setError(dateInput, true);
        isValid = false;
      } else {
        setError(dateInput, false);
      }

      if (messageInput.value.trim().length === 0) {
        setError(messageInput, true);
        isValid = false;
      } else {
        setError(messageInput, false);
      }

      if (isValid) {
        // Mock save to localStorage
        const appointmentDetails = {
          name: nameInput.value,
          email: emailInput.value,
          phone: phoneInput.value,
          date: dateInput.value,
          message: messageInput.value,
          timestamp: new Date().toISOString()
        };

        const existingAppts = JSON.parse(localStorage.getItem('appointments') || '[]');
        existingAppts.push(appointmentDetails);
        localStorage.setItem('appointments', JSON.stringify(existingAppts));

        // Show appointment modal
        if (appointmentModal) {
          appointmentModal.classList.add('active');
        }

        // Reset form
        appointmentForm.reset();
      }
    });

    if (modalCloseBtn && appointmentModal) {
      modalCloseBtn.addEventListener('click', () => {
        appointmentModal.classList.remove('active');
      });
    }
  }


  // --- 3. CONTACT FORM EMAIL SIMULATOR ---
  const contactForm = document.getElementById('contact-form');
  const emailSimulator = document.getElementById('email-simulator');
  const terminalBody = document.getElementById('terminal-body');

  if (contactForm && emailSimulator && terminalBody) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      let isValid = true;

      if (!validateName(nameInput.value)) {
        setError(nameInput, true);
        isValid = false;
      } else {
        setError(nameInput, false);
      }

      if (!validateEmail(emailInput.value)) {
        setError(emailInput, true);
        isValid = false;
      } else {
        setError(emailInput, false);
      }

      if (subjectInput.value.trim().length < 3) {
        setError(subjectInput, true);
        isValid = false;
      } else {
        setError(subjectInput, false);
      }

      if (messageInput.value.trim().length === 0) {
        setError(messageInput, true);
        isValid = false;
      } else {
        setError(messageInput, false);
      }

      if (isValid) {
        // Disable form inputs during simulation
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmitting...';

        // Clear terminal
        terminalBody.innerHTML = '';
        emailSimulator.style.display = 'block';
        emailSimulator.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        const logs = [
          { text: `[CMD] initiating connection to smtp.wanderlux-travel.com:587...`, class: 'cmd', delay: 400 },
          { text: `[INFO] Connection established. Local host mapping: [127.0.0.1].`, class: 'info', delay: 800 },
          { text: `[INFO] SMTP Greeting: 220 wanderlux-travel.com ESMTP Postfix`, class: 'info', delay: 1200 },
          { text: `[CMD] EHLO wanderlux-client.local`, class: 'cmd', delay: 1600 },
          { text: `[INFO] 250-wanderlux-travel.com, 8BITMIME, STARTTLS, AUTH LOGIN PLAIN`, class: 'info', delay: 2000 },
          { text: `[CMD] STARTTLS`, class: 'cmd', delay: 2400 },
          { text: `[INFO] 220 2.0.0 Ready to start TLS (negotiating AES256-GCM-SHA384)`, class: 'info', delay: 2800 },
          { text: `[INFO] SSL Handshake succeeded. Secure session established.`, class: 'success', delay: 3200 },
          { text: `[CMD] MAIL FROM: <${emailInput.value}>`, class: 'cmd', delay: 3700 },
          { text: `[INFO] 250 2.1.0 Sender OK`, class: 'info', delay: 4100 },
          { text: `[CMD] RCPT TO: <bookings@wanderlux-travel.com>`, class: 'cmd', delay: 4600 },
          { text: `[INFO] 250 2.1.5 Recipient OK`, class: 'info', delay: 5000 },
          { text: `[CMD] DATA`, class: 'cmd', delay: 5400 },
          { text: `[INFO] 354 End data with <CR><LF>.<CR><LF>`, class: 'info', delay: 5800 },
          { text: `[INFO] Header Subject: ${subjectInput.value}\n[INFO] Message body parsed: (${messageInput.value.substring(0, 30)}...)`, class: 'info', delay: 6300 },
          { text: `[INFO] 250 2.0.0 Ok: queued as Message-ID <wl_msg_${Math.floor(Math.random() * 900000) + 100000}@wanderlux.com>`, class: 'success', delay: 6800 },
          { text: `[SUCCESS] Email transmitted successfully!`, class: 'success', delay: 7200 },
          { text: `[SUCCESS] Thank you, ${nameInput.value}. We will contact you soon at ${emailInput.value}.`, class: 'success', delay: 7600 }
        ];

        // Animated log printer
        logs.forEach(log => {
          setTimeout(() => {
            const line = document.createElement('div');
            line.className = `terminal-line ${log.class}`;
            line.textContent = log.text;
            terminalBody.appendChild(line);
            terminalBody.scrollTop = terminalBody.scrollHeight;

            // Reset Form and Button at the end of the simulation
            if (log === logs[logs.length - 1]) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Send Message';
              contactForm.reset();
            }
          }, log.delay);
        });
      }
    });
  }
});
