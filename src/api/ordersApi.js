// Имитация POST /api/orders без отправки персональных данных
export async function submitOrder(order) {
  // Имитируем задержку сетевого запроса
  await new Promise(resolve => setTimeout(resolve, 600));
  // Не принимаем заявку без товаров
  if (!order.items.length)
    throw new Error('Выберите товар для заявки');
  return { success: true };
}
