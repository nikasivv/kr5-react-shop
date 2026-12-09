// Список карточек
import { Box } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, favorites, onAdd, onFavorite, onQuickOrder }) {
  // Количество колонок зависит от ширины экрана
  return <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, minmax(0, 1fr))',
        md: 'repeat(3, minmax(0, 1fr))'
      },
      gap: 2.5
    }}
  >
    {/* key связывает карточку с уникальным ID товара */}
    {products.map(product => <ProductCard
      key={product.id}
      product={product}
      favorite={favorites.includes(product.id)}
      onAdd={onAdd}
      onFavorite={onFavorite}
      onQuickOrder={onQuickOrder}
    />)}
  </Box>;
}
