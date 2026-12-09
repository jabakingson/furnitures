/**
 * FURNIVO — Contact Enquiry Form Validation & WhatsApp Click-to-Chat
 */

(function () {
  'use strict';

  /**
   * Configurable WhatsApp Business Number (country code + digits only)
   */
  const WHATSAPP_BUSINESS_NUMBER = '918760114592';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('enquiryForm');
    if (!form) return;

    const nameInput = document.getElementById('customerName');
    const emailInput = document.getElementById('customerEmail');
    const mobileInput = document.getElementById('customerMobile');
    const categorySelect = document.getElementById('furnitureCategory');
    const messageInput = document.getElementById('customerMessage');
    const feedbackBox = document.getElementById('formFeedback');

    // Pre-populate category & product message when arriving from a product card
    const params = new URLSearchParams(window.location.search);
    const preselectedCategory = params.get('category');
    const preselectedProduct = params.get('product');

    if (preselectedCategory && categorySelect) {
      const matchOption = Array.from(categorySelect.options).find(
        (opt) => opt.value.toLowerCase() === preselectedCategory.toLowerCase()
      );
      if (matchOption) {
        categorySelect.value = matchOption.value;
      }
    }

    if (preselectedProduct && messageInput && !messageInput.value.trim()) {
      messageInput.value = `Hello FURNIVO team, I would like to enquire about the ${preselectedProduct}. Please share finish options, delivery timeline, and pricing details.`;
    }

    const setFieldError = (input, message) => {
      const group = input.closest('.form-group');
      const errorEl = group ? group.querySelector('.field-error') : null;
      if (message) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
      } else {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    };

    const showFeedback = (text, variant) => {
      if (!feedbackBox) return;
      feedbackBox.textContent = text;
      feedbackBox.className = `form-feedback is-visible form-feedback--${variant}`;
    };

    const validateName = () => {
      const val = nameInput.value.trim();
      if (!val) {
        setFieldError(nameInput, 'Please enter your full name.');
        return false;
      }
      if (val.length < 2) {
        setFieldError(nameInput, 'Name must be at least 2 characters.');
        return false;
      }
      setFieldError(nameInput, '');
      return true;
    };

    const validateEmail = () => {
      const val = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!val) {
        setFieldError(emailInput, 'Please enter your email address.');
        return false;
      }
      if (!emailRegex.test(val)) {
        setFieldError(emailInput, 'Please enter a valid email address (e.g., name@example.com).');
        return false;
      }
      setFieldError(emailInput, '');
      return true;
    };

    const validateMobile = () => {
      const raw = mobileInput.value.trim();
      const digitsOnly = raw.replace(/[\s\-()+]/g, '');
      if (!raw) {
        setFieldError(mobileInput, 'Please enter your mobile number.');
        return false;
      }
      if (!/^\d{10,15}$/.test(digitsOnly)) {
        setFieldError(mobileInput, 'Please enter a valid 10 to 15 digit mobile number.');
        return false;
      }
      setFieldError(mobileInput, '');
      return true;
    };

    const validateCategory = () => {
      if (!categorySelect.value) {
        setFieldError(categorySelect, 'Please select a furniture category.');
        return false;
      }
      setFieldError(categorySelect, '');
      return true;
    };

    const validateMessage = () => {
      const val = messageInput.value.trim();
      if (!val) {
        setFieldError(messageInput, 'Please enter your enquiry message.');
        return false;
      }
      if (val.length < 10) {
        setFieldError(messageInput, 'Please provide at least 10 characters about your requirement.');
        return false;
      }
      setFieldError(messageInput, '');
      return true;
    };

    // Real-time clearing/validation after interaction
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    mobileInput.addEventListener('input', validateMobile);
    categorySelect.addEventListener('change', validateCategory);
    messageInput.addEventListener('input', validateMessage);

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const isValid =
        validateName() &
        validateEmail() &
        validateMobile() &
        validateCategory() &
        validateMessage();

      if (!isValid) {
        showFeedback('Please correct the highlighted fields before continuing to WhatsApp.', 'error');
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const customerName = nameInput.value.trim();
      const customerEmail = emailInput.value.trim();
      const customerMobile = mobileInput.value.trim();
      const furnitureCategory = categorySelect.value;
      const customerMessage = messageInput.value.trim();

      const whatsappText = [
        'Hello FURNIVO,',
        'I would like to submit a furniture enquiry:',
        '',
        `*Customer Name:* ${customerName}`,
        `*Email Address:* ${customerEmail}`,
        `*Mobile Number:* ${customerMobile}`,
        `*Furniture Category:* ${furnitureCategory}`,
        `*Message:* ${customerMessage}`
      ].join('\n');

      const whatsappTarget = WHATSAPP_BUSINESS_NUMBER.replace(/[^0-9A-Za-z_]/g, '');
      const whatsappUrl = `https://wa.me/${whatsappTarget}?text=${encodeURIComponent(whatsappText)}`;

      const whatsappWindow = window.open(whatsappUrl, '_blank');
      if (whatsappWindow) {
        whatsappWindow.opener = null;
      } else {
        window.location.assign(whatsappUrl);
      }

      // Inform user neutrally and provide a direct clickable link if popups are blocked
      showFeedback(
        'WhatsApp has been opened with your pre-filled enquiry details. Please review and send the message directly in WhatsApp. ',
        'info'
      );
      if (feedbackBox) {
        const directLink = document.createElement('a');
        directLink.href = whatsappUrl;
        directLink.target = '_blank';
        directLink.rel = 'noopener noreferrer';
        directLink.textContent = 'Open WhatsApp';
        directLink.style.fontWeight = '700';
        directLink.style.textDecoration = 'underline';
        feedbackBox.appendChild(directLink);
      }
    });
  });
})();
