export const categoryNames = {
  bouquets: 'Букеты',
  compositions: 'Композиции',
  field: 'Полевые цветы',
  plants: 'Комнатные растения'
};

// Начальное состояние фильтров каталога
export const initialFilters = {
  search: '',
  category: 'all',
  sort: 'default',
  priceFrom: '',
  priceTo: '',
  onlyAvailable: false
};

// Форматируем цены в рублях без копеек
export const formatPrice = price =>
  new Intl.NumberFormat(
    'ru-RU',
    {
      style: 'currency',
      currency: 'RUB',
      maximumFractionDigits: 0
    }
  ).format(price);

// Вычисляем процент скидки относительно старой цены
export const discountPercent = product => product.oldPrice
  ? Math.round((1 - product.price / product.oldPrice) * 100)
  : 0;

// Исходный массив не меняется
export function filterProducts(products, filters) {
  // Поиск не зависит от регистра и крайних пробелов
  const query = filters.search.trim().toLowerCase();

  // Все условия фильтрации должны выполняться одновременно
  const result = products.filter(product =>
    product.title.toLowerCase().includes(query) &&
    (filters.category === 'all' || product.category === filters.category) &&
    (filters.priceFrom === '' || product.price >= Number(filters.priceFrom)) &&
    (filters.priceTo === '' || product.price <= Number(filters.priceTo)) &&
    (!filters.onlyAvailable || product.isAvailable));
  // Сортируем новый массив по выбранному критерию
  if (filters.sort === 'asc')
    result.sort((a, b) => a.price - b.price);
  if (filters.sort === 'desc')
    result.sort((a, b) => b.price - a.price);
  if (filters.sort === 'name')
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return result;
}
