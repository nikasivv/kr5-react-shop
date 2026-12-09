// Ограничение количества одного товара
export const MAX_QUANTITY = 10;

export const promoCodes = { FLORA10: 10, VESNA15: 15 };

// Проверяем восстановленные данные и объединяем одинаковые ID
export function normalizeCart(value) {
  if (!Array.isArray(value))
    return [];
  // Map хранит количество для каждого уникального ID
  const items = new Map();
  for (const item of value) {
    if (Number.isInteger(item?.id) && item.id > 0 && Number.isInteger(item.quantity) && item.quantity > 0) {
      items.set(item.id, Math.min(MAX_QUANTITY, (items.get(item.id) || 0) + item.quantity));
    }
  }
  return Array.from(items, ([id, quantity]) => ({ id, quantity }));
}

// Изменяем количество без мутации исходного массива
export function updateCart(cart, id, delta) {
  const current = cart.find(item => item.id === id);
  const quantity = Math.min(MAX_QUANTITY, (current?.quantity || 0) + delta);

  // Удаляем товар, если количество стало нулевым
  if (quantity <= 0)
    return cart.filter(item => item.id !== id);
  return current
    ? cart.map(item => item.id === id ? { id, quantity } : item)
    : [...cart, { id, quantity }];
}

// Цены берутся из каталога, а не из localStorage
export function getCartTotals(cart, products, promo) {
  // Берём только существующие товары в наличии
  const items = cart.flatMap(item => {
    const product = products.find(p => p.id === item.id && p.isAvailable);
    return product ? [{ ...product, quantity: item.quantity }] : [];
  });
  // Вычисляем количество и стоимость всех позиций
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Округляем скидку до целого рубля
  const discount = Math.round(subtotal * (Object.hasOwn(promoCodes, promo) ? promoCodes[promo] : 0) / 100);
  return {
    items,
    count,
    subtotal,
    discount,
    total: subtotal - discount
  };
}
