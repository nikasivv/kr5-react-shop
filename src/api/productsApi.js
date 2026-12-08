// Загрузка каталога через fetch.
const productsUrl = `${import.meta.env.BASE_URL}products.json`;
export async function getProducts(signal) {
  const response = await fetch(productsUrl, { signal });
  if (!response.ok) throw new Error(`Ошибка загрузки: HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Некорректный формат каталога');
  return data;
}
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find(product => String(product.id) === String(productId)) ?? null;
}
