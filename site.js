const config = window.CLAVIS_SITE || {};
const dutch = document.documentElement.lang === 'nl';
const email = config.contactEmail;
const ready = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
for (const contact of document.querySelectorAll('[data-contact]')) {
  if (ready) {
    const link = document.createElement('a');
    link.href = `mailto:${email}?subject=${encodeURIComponent('Clavis — ' + (contact.dataset.subject || (dutch ? 'ondersteuning' : 'support')))}`;
    link.textContent = email;
    contact.replaceWith(link);
  }
}
for (const notice of document.querySelectorAll('.draft-notice')) notice.hidden = ready;
for (const date of document.querySelectorAll('[data-policy-date]')) {
  const value = new Date(config.policyDate + 'T12:00:00Z');
  if (!Number.isNaN(value.getTime())) date.textContent = value.toLocaleDateString(dutch ? 'nl-NL' : 'en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
}
