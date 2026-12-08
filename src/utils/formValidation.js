// Правила проверки формы.
export const emptyForm = { name: '', email: '', phone: '', productId: '', comment: '', agreement: false };
export function normalizeDraft(value) {
  const result = { ...emptyForm };
  for (const key of Object.keys(emptyForm)) {
    if (typeof value?.[key] === typeof emptyForm[key]) result[key] = value[key];
  }
  return result;
}
export function validateForm(form, products, hasCart) {
  const errors = {};
  if (!/^[\p{L}][\p{L} -]*$/u.test(form.name.trim()) || form.name.trim().length < 2 || form.name.trim().length > 80) errors.name = 'Введите имя (2–80 символов, буквы, пробелы, дефис)';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный e-mail';
  const digits = form.phone.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(form.phone) || !/^(?:[78]\d{10}|9\d{9})$/.test(digits)) errors.phone = 'Введите корректный номер телефона';
  if (!hasCart && !products.some(p => String(p.id) === form.productId && p.isAvailable)) errors.productId = 'Выберите товар в наличии';
  if (form.comment.trim().length > 500) errors.comment = 'Не более 500 символов';
  if (!form.agreement) errors.agreement = 'Необходимо согласие';
  return errors;
}
