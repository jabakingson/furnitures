/**
 * FURNIVO — Static User Login UI Interactions (Show/Hide Password & Session Persistence)
 */

(function () {
  'use strict';

  const USER_STORAGE_KEY = 'furnivo_user_v1';

  const loadUser = () => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' && parsed.name ? parsed : null;
    } catch {
      return null;
    }
  };

  const saveUser = (user) => {
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  };

  const clearUser = () => {
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const deriveDisplayName = (rawName, identifier) => {
    const trimmedName = (rawName || '').trim();
    if (trimmedName) {
      return trimmedName;
    }

    const base = (identifier || '').trim().split('@')[0];
    const cleaned = base
      .replace(/[._-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleaned) {
      return 'Guest';
    }

    return cleaned
      .split(' ')
      .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ''))
      .join(' ');
  };

  document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('loginName');
    const usernameInput = document.getElementById('loginIdentifier');
    const passwordInput = document.getElementById('loginPassword');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const togglePasswordText = document.getElementById('togglePasswordText');
    const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
    const loginForm = document.getElementById('loginForm');
    const loginFeedback = document.getElementById('loginFeedback');
    const activeSessionBanner = document.getElementById('activeSessionBanner');
    const activeSessionName = document.getElementById('activeSessionName');
    const activeSessionLogout = document.getElementById('activeSessionLogout');

    const renderActiveSession = () => {
      const currentUser = loadUser();
      if (!activeSessionBanner || !activeSessionName) return;
      if (currentUser) {
        activeSessionName.textContent = currentUser.name;
        activeSessionBanner.hidden = false;
      } else {
        activeSessionBanner.hidden = true;
      }
    };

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

    const showFeedback = (message, variant) => {
      if (!loginFeedback) return;
      loginFeedback.textContent = message;
      loginFeedback.className = `form-feedback is-visible form-feedback--${variant}`;
    };

    renderActiveSession();

    if (activeSessionLogout) {
      activeSessionLogout.addEventListener('click', () => {
        clearUser();
        renderActiveSession();
        showFeedback('You have been logged out.', 'info');
      });
    }

    if (togglePasswordBtn && passwordInput) {
      togglePasswordBtn.addEventListener('click', () => {
        const isCurrentlyPassword = passwordInput.type === 'password';
        passwordInput.type = isCurrentlyPassword ? 'text' : 'password';
        togglePasswordBtn.setAttribute('aria-pressed', String(isCurrentlyPassword));
        if (togglePasswordText) {
          togglePasswordText.textContent = isCurrentlyPassword ? 'Hide' : 'Show';
        }
      });
    }

    if (forgotPasswordBtn) {
      forgotPasswordBtn.addEventListener('click', () => {
        showFeedback(
          'Password reset requires an active backend service. Please contact the FURNIVO administrator for assistance in this static preview.',
          'info'
        );
      });
    }

    if (loginForm) {
      usernameInput.addEventListener('input', () => setFieldError(usernameInput, ''));
      passwordInput.addEventListener('input', () => setFieldError(passwordInput, ''));

      loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;

        const identifierValue = usernameInput.value.trim();
        const passwordValue = passwordInput.value;

        if (!identifierValue) {
          setFieldError(usernameInput, 'Please enter your Gmail or email address.');
          valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(identifierValue)) {
          setFieldError(
            usernameInput,
            'Please enter a valid Gmail or email address (e.g., yourname@gmail.com).'
          );
          valid = false;
        }

        // Allow any non-empty password (letters, numbers, special characters, any length)
        if (passwordValue.length === 0) {
          setFieldError(passwordInput, 'Please enter your password.');
          valid = false;
        }

        if (!valid) {
          showFeedback('Please enter valid login credentials.', 'error');
          return;
        }

        const displayName = deriveDisplayName(
          nameInput ? nameInput.value : '',
          identifierValue
        );

        saveUser({
          name: displayName,
          identifier: identifierValue,
          role: 'user',
          loggedInAt: Date.now()
        });

        showFeedback(`Welcome, ${displayName}! Login successful.`, 'success');

        window.setTimeout(() => {
          window.location.href = 'index.html';
        }, 1000);
      });
    }
  });
})();
