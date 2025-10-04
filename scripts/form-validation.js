function checkMissing() {
  const requiredEls = document.querySelectorAll('.required');
  let missing = 0;

  requiredEls.forEach(el => {
    if (el.tagName.toLowerCase() === 'select') {
      if (!el.value) missing++;
    } else if (el.type === 'checkbox' || el.type === 'radio') {
      // For simple projects assume individual checkboxes/radios are required if they have the class
      if (!el.checked) missing++;
    } else {
      if (!el.value || el.value.trim() === '') missing++;
    }
  });

  const missingCountEl = document.getElementById('missing-count');
  if (missingCountEl) {
    missingCountEl.textContent = `Missing required fields: ${missing}`;
  }

  return missing;
}

function validateEmail() {
  const emailEl = document.getElementById('email');
  if (!emailEl) return true; // nothing to validate

  const value = emailEl.value || '';
  const isValid = value.trim().length >= 8;

  if (!isValid) {
    emailEl.classList.add('invalid');
  } else {
    emailEl.classList.remove('invalid');
    if (!emailEl.classList.contains('required')) {
      emailEl.classList.add('required');
    }
  }

  return isValid;
}

function handleSubmit() {
  const missing = checkMissing();
  const emailOk = validateEmail();

  if (missing > 0 || !emailOk) {
    alert('Form submission blocked: please complete all required fields and ensure the email is valid (at least 8 characters).');
    return false;
  }


  alert('Form submitted successfully (simulated).');
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  checkMissing();
  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleSubmit();
    });
  }


  document.querySelectorAll('.required').forEach(el => {
    el.addEventListener('input', () => checkMissing());
    el.addEventListener('change', () => checkMissing());
  });

  // Make email validate live so the invalid style appears while typing/leaving
  const emailEl = document.getElementById('email');
  if (emailEl) {
    emailEl.addEventListener('input', () => validateEmail());
    emailEl.addEventListener('blur', () => validateEmail());
  }
});
