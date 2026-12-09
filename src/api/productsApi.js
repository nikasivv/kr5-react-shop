// Загрузка каталога через fetch
const productsUrl = `${import.meta.env.BASE_URL}products.json`;

export async function getProducts(signal) {
  // Передаём signal, чтобы запрос можно было отменить
  const response = await fetch(productsUrl, { signal });

  // fetch не считает HTTP 404 и 500 исключениями
  if (!response.ok)
    throw new Error(`Ошибка загрузки: HTTP ${response.status}`);
  // Проверяем формат полученных данных
  const data = await response.json();
  if (!Array.isArray(data))
    throw new Error('Некорректный формат каталога');
  return data;
}

export async function getProductById(productId, signal) {
  // Используем тот же источник данных для страницы товара
  const products = await getProducts(signal);
  return products.find(product => String(product.id) === String(productId)) ?? null;
}
