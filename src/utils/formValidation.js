// Правила проверки формы
export const emptyForm = {
  name: '',
  email: '',
  phone: '',
  productId: '',
  comment: '',
  agreement: false
};

// Восстанавливаем только поля ожидаемого типа
export function normalizeDraft(value) {
  const result = { ...emptyForm };
  for (const key of Object.keys(emptyForm)) {
    if (typeof value?.[key] === typeof emptyForm[key])
      result[key] = value[key];
  }
  return result;
}

export function validateForm(form, products, hasCart) {
  // Собираем отдельное сообщение для каждого поля
  const errors = {};

  // Проверяем допустимые символы и длину имени
  if (!/^[\p{L}][\p{L} -]*$/u.test(form.name.trim()) || form.name.trim().length < 2 || form.name.trim().length > 80)
    errors.name = 'Введите имя (2–80 символов, буквы, пробелы, дефис)';
  // Проверяем структуру адреса электронной почты
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Введите корректный e-mail';
  // Убираем форматирующие символы из номера телефона
  const digits = form.phone.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(form.phone) || !/^(?:[78]\d{10}|9\d{9})$/.test(digits))
    errors.phone = 'Введите корректный номер телефона';
  // Если корзина не используется, требуется доступный товар
  if (!hasCart && !products.some(p => String(p.id) === form.productId && p.isAvailable))
    errors.productId = 'Выберите товар в наличии';
  // Ограничиваем длину комментария
  if (form.comment.trim().length > 500)
    errors.comment = 'Не более 500 символов';
  // Проверяем обязательное согласие
  if (!form.agreement)
    errors.agreement = 'Необходимо согласие';
  return errors;
}
