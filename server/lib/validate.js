// Validation for the two website forms. Returns cleaned data and a list of error messages.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v, max = 200) {
  return typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '';
}

export function validateContact(body) {
  const data = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 40),
    industry: clean(body.industry, 80),
    workers: clean(body.workers, 20),
    message: typeof body.message === 'string' ? body.message.trim().slice(0, 3000) : '',
    page: clean(body.page, 80),
  };
  const errors = [];
  if (!data.name) errors.push('Please enter your name.');
  if (!EMAIL.test(data.email)) errors.push('Please enter a valid email address.');
  if (data.workers && !/^\d{1,5}$/.test(data.workers)) errors.push('Workers needed should be a number.');
  return { data, errors };
}

export function validateQuote(body) {
  const data = {
    positions: clean(body.positions, 200),
    headcount: clean(body.headcount, 20),
    start: clean(body.start, 20),
    country: clean(body.country, 60),
    company: clean(body.company, 160),
    email: clean(body.email, 160).toLowerCase(),
    page: clean(body.page, 80),
  };
  const errors = [];
  if (!data.positions) errors.push('Please tell us which positions you need.');
  if (!/^\d{1,5}$/.test(data.headcount)) errors.push('Please enter the headcount as a number.');
  if (data.start && !/^\d{4}-\d{2}-\d{2}$/.test(data.start)) errors.push('Please pick a valid start date.');
  if (!EMAIL.test(data.email)) errors.push('Please enter a valid email address.');
  return { data, errors };
}
