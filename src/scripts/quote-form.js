// Quote form (BUILD_SPEC section 8). Validates, sends JSON to Web3Forms,
// shows the success state, and offers a WhatsApp follow-up with the summary.
// Accepts ?model=entry|professional|premium to pre-select the configuration.

const form = document.querySelector('[data-quote-form]');

if (form) {
  const panel = form.closest('[data-quote-panel]');
  const success = panel.querySelector('[data-success]');
  const successHeading = success.querySelector('[data-success-heading]');
  const waLink = panel.querySelector('[data-whatsapp-link]');
  const status = form.querySelector('[data-status]');
  const statusText = form.querySelector('[data-status-text]');
  const submitBtn = form.querySelector('[type="submit"]');
  const submitLabel = submitBtn.textContent;

  const endpoint = 'https://api.web3forms.com/submit';
  const accessKey = import.meta.env.PUBLIC_WEB3FORMS_KEY;
  const whatsappBase = form.dataset.whatsapp;

  // Pre-select the configuration from ?model=, if it is one we know.
  const model = new URLSearchParams(window.location.search).get('model');
  const configuration = form.elements.namedItem('configuration');
  if (model && [...configuration.options].some((option) => option.value === model)) {
    configuration.value = model;
  }

  const rules = {
    company: (v) => (v.trim().length >= 2 ? '' : 'Enter your company name.'),
    name: (v) => (v.trim().length >= 2 ? '' : 'Enter the name of the contact person.'),
    phone: (v) =>
      /^(\+91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))
        ? ''
        : 'Enter a 10-digit Indian mobile number, for example +91 98765 43210.',
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.',
    location: (v) => (v.trim() ? '' : 'Enter your business location.'),
    laptops: (v) => {
      const count = Number(v);
      return Number.isInteger(count) && count >= Number(form.dataset.minLaptops)
        ? ''
        : `We rent to teams of ${form.dataset.minLaptops} laptops or more. For fewer, message us on WhatsApp.`;
    },
  };

  const errorFor = (name) => form.querySelector(`#q-${name}-error`);

  // Shows or clears one field's message. Returns the message ('' when valid).
  function checkField(field) {
    const check = rules[field.name];
    if (!check) return '';
    const message = check(field.value);
    const errorEl = errorFor(field.name);
    errorEl.textContent = message;
    errorEl.hidden = !message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return message;
  }

  // Checks every rule. Returns the first invalid field, or null.
  function checkAll() {
    let first = null;
    for (const name of Object.keys(rules)) {
      const field = form.elements.namedItem(name);
      if (checkField(field) && !first) first = field;
    }
    return first;
  }

  // Re-check a field after the visitor has already seen an error on it.
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (field.getAttribute('aria-invalid') === 'true') checkField(field);
  });

  function setStatus(message) {
    statusText.textContent = message;
    status.hidden = !message;
  }

  function summaryOf(data) {
    return [
      'Hi, I would like a quote from the Kochi Laptops website.',
      `Company: ${data.company}`,
      `Contact: ${data.name}`,
      `Mobile: ${data.phone}`,
      `Email: ${data.email}`,
      `Location: ${data.location}`,
      `Laptops: ${data.laptops}`,
      `Configuration: ${data.configuration}`,
      `Rental duration: ${data.duration}`,
      `Expected deployment: ${data.deployment || 'Not given'}`,
      `Notes: ${data.notes || 'None'}`,
    ].join('\n');
  }

  function showSuccess(data) {
    waLink.href = `${whatsappBase}?text=${encodeURIComponent(summaryOf(data))}`;
    form.hidden = true;
    success.hidden = false;
    successHeading.focus();
  }

  function collect() {
    const value = (name) => form.elements.namedItem(name).value.trim();
    const selectedText = (name) => {
      const select = form.elements.namedItem(name);
      return select.selectedOptions[0].textContent.trim();
    };
    return {
      company: value('company'),
      name: value('name'),
      phone: value('phone'),
      email: value('email'),
      location: value('location'),
      laptops: value('laptops'),
      configuration: selectedText('configuration'),
      duration: selectedText('duration'),
      deployment: value('deployment'),
      notes: value('notes'),
    };
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');

    const firstInvalid = checkAll();
    if (firstInvalid) {
      setStatus('Please check the highlighted fields.');
      firstInvalid.focus();
      return;
    }

    const data = collect();

    // Honeypot: real visitors never see this field. If it is filled, pretend success and send nothing.
    if (form.elements.namedItem('website').value) {
      showSuccess(data);
      return;
    }

    if (!accessKey) {
      setStatus('The form is not set up yet. Please message us on WhatsApp instead.');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: 'New quote request – Kochi Laptops website',
          from_name: 'Kochi Laptops website',
          ...data,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'Request failed');
      showSuccess(data);
    } catch {
      setStatus('Something went wrong and your request was not sent. Please try again, or message us on WhatsApp.');
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }
  });
}
