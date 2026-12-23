import { useState, useCallback } from 'react';

// Sends a form to the Node API (/api/contact or /api/quote) and keeps a status message.
// Field names come from each input's name attribute.
export default function useSubmitForm(kind) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const onSubmit = useCallback(async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const missing = [...form.querySelectorAll('[required]')].filter((el) => !String(el.value).trim());
    if (missing.length) {
      setStatus('Please fill in the required fields.');
      missing[0].focus();
      return;
    }
    const email = form.querySelector('input[type=email]');
    if (email && email.value && !email.checkValidity()) {
      setStatus('Please check your email address.');
      email.focus();
      return;
    }

    setSending(true);
    setStatus('Sending…');
    try {
      const res = await fetch(`/api/${kind}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, page: window.location.pathname }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Something went wrong. Please call us instead.');
      form.reset();
      setStatus(body.message || 'Thank you! We will get back to you shortly.');
    } catch (err) {
      setStatus(err.message || 'Something went wrong. Please call us at (754) 704-2090.');
    } finally {
      setSending(false);
    }
  }, [kind]);

  return { onSubmit, status, sending };
}
