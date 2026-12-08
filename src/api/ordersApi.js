// Имитация POST /api/orders без отправки персональных данных.
export async function submitOrder(order) {
  await new Promise(resolve => setTimeout(resolve, 600));
  if (!order.items.length) throw new Error('Выберите товар для заявки');
  return { success: true };
}
