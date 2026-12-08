export const categoryNames = { bouquets: 'Букеты', compositions: 'Композиции', field: 'Полевые цветы', plants: 'Комнатные растения' };
export const initialFilters = { search: '', category: 'all', sort: 'default', priceFrom: '', priceTo: '', onlyAvailable: false };
export const formatPrice = price => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);
export const discountPercent = product => product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;
// Исходный массив не меняется.
export function filterProducts(products, filters) {
  const query = filters.search.trim().toLowerCase();
  const result = products.filter(product =>
    product.title.toLowerCase().includes(query) &&
    (filters.category === 'all' || product.category === filters.category) &&
    (filters.priceFrom === '' || product.price >= Number(filters.priceFrom)) &&
    (filters.priceTo === '' || product.price <= Number(filters.priceTo)) &&
    (!filters.onlyAvailable || product.isAvailable)
  );
  if (filters.sort === 'asc') result.sort((a, b) => a.price - b.price);
  if (filters.sort === 'desc') result.sort((a, b) => b.price - a.price);
  if (filters.sort === 'name') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return result;
}
