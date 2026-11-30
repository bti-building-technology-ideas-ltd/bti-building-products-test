(() => {
  const app = window.BTI;
  const { gsap } = window;
  const widget = document.querySelector('.floating-contact');
  const toggle = widget.querySelector('.floating-message');
  const actions = widget.querySelector('.floating-actions');
  const quote = document.querySelector('#quote-dialog');
  const form = document.querySelector('#quote-form');
  const status = form.querySelector('.form-status');

  function setContactOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    actions.hidden = !open;
  }

  app.openDialog = dialog => {
    if (dialog.open) return;
    app.navigation.close();
    dialog.showModal();
    app.navigation.syncOverlay();
    if (gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(dialog, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .35, ease: 'power3.out', clearProps: 'transform,opacity' });
    }
  };

  toggle.addEventListener('click', () => setContactOpen(actions.hidden));
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !actions.hidden) {
      setContactOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', event => {
    const enquiry = event.target.closest('[data-quote]');
    if (!widget.contains(event.target) || event.target.closest('.floating-action')) {
      if (enquiry && actions.contains(enquiry)) toggle.focus();
      setContactOpen(false);
    }
    if (enquiry) {
      const interest = enquiry.dataset.interest;
      form.elements.product.value = [...form.elements.product.options].some(option => option.value === interest) ? interest : 'General enquiry';
      status.replaceChildren();
      app.openDialog(quote);
    }
    const close = event.target.closest('[data-close]');
    if (close) close.closest('dialog')?.close();
  });

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.setAttribute('data-lenis-prevent', '');
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      app.navigation.syncOverlay();
      if (dialog.id === 'film-dialog') document.querySelector('#film-frame').replaceChildren();
    });
  });
  function prepareEnquiry(enquiryForm, phone) {
    const details = new FormData(enquiryForm);
    const interest = details.get('product');
    const lines = [
      'Interest: ' + interest,
      'Name: ' + details.get('name').trim(),
      'Email: ' + details.get('email').trim(),
      'Phone: ' + phone,
      '',
      details.get('message').trim(),
      '',
      'Source: ' + document.title
    ];
    const link = document.createElement('a');
    link.textContent = 'Open email draft';
    link.href = 'mailto:info@btibuildingproducts.com?subject=' + encodeURIComponent('bti enquiry: ' + interest) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    enquiryForm.querySelector('.form-status').replaceChildren('Draft ready. Open your email app and send it there. ', link);
  }

  document.querySelectorAll('#quote-form, [data-enquiry-form]').forEach(enquiryForm => {
    const feedback = enquiryForm.querySelector('.form-status');
    const validatePhone = app.attachPhoneValidation(enquiryForm.elements.phone);
    const requiredText = [...enquiryForm.querySelectorAll('input:not([type="tel"])[required], textarea[required]')];
    function validateText(field) {
      field.setCustomValidity(field.value.trim() ? '' : 'Enter ' + (field.name === 'name' ? 'your name.' : field.name === 'email' ? 'your email address.' : 'your project details.'));
    }
    enquiryForm.addEventListener('input', event => {
      feedback.replaceChildren();
      if (requiredText.includes(event.target)) validateText(event.target);
    });
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      const phone = validatePhone(true);
      requiredText.forEach(validateText);
      if (enquiryForm.reportValidity()) prepareEnquiry(enquiryForm, phone);
    });
  });
})();
