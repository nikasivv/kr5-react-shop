// Избранные товары
import { Alert, Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import LoadState from '../components/LoadState.jsx';
import ProductList from '../components/ProductList.jsx';

export default function FavoritesPage({ catalog, favorites, ...actions }) {
  // Выбираем из каталога товары, ID которых сохранены в избранном
  const products = (catalog.data || []).filter(product => favorites.includes(product.id));
  return <Stack spacing={2}>
    <Typography component="h1" variant="h4">Избранное</Typography>
    {catalog.isLoading || catalog.error
      ? <LoadState
        {...catalog}
        catalog
      />
      : products.length
        ? <ProductList
          products={products}
          favorites={favorites}
          {...actions}
        />
        : <Alert
          severity="info"
          action={<Button component={Link} to="/catalog">В каталог</Button>}
        >В избранном пока нет товаров</Alert>}
  </Stack>;
}
