// Данные выбранного товара
import ProductImage from '../components/ProductImage.jsx';
import { useCallback } from 'react';
import { Alert, Box, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi.js';
import { useApi } from '../hooks/useApi.js';
import LoadState from '../components/LoadState.jsx';
import { categoryNames, formatPrice } from '../utils/productUtils.js';

export default function ProductPage({ onAdd, favorites, onFavorite }) {
  // Получаем ID товара из URL
  const { productId } = useParams();

  // useCallback сохраняет функцию загрузки до смены ID
  const loader = useCallback(signal => getProductById(productId, signal), [productId]);

  // Используем общий хук для загрузки товара
  const result = useApi(loader);
  const product = result.data;
  return <Stack spacing={2}>
    <Button
      component={Link}
      to="/catalog"
      sx={{ alignSelf: 'flex-start' }}
    >← Назад в каталог</Button>
    {result.isLoading || result.error
      ? <LoadState {...result} />
      : !product
        ? <Alert severity="warning">Товар не найден</Alert>
        :
        <Paper
          variant="outlined"
          sx={{
            p: { xs: 2, md: 3 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 3
          }}
        >
          <ProductImage
            image={product.image}
            alt={product.title}
            sizes="(min-width: 900px) 530px, 92vw"
            sx={{ borderRadius: 2 }}
          />
          <Stack
            spacing={2}
            alignItems="flex-start"
          >
            <Typography component="h1" variant="h4">{product.title}</Typography>
            <Typography color="text.secondary">Категория: {categoryNames[product.category]}</Typography>
            <Typography>{product.details || product.description}</Typography>
            {product.features?.length > 0 && <Box component="ul" sx={{ pl: 2, m: 0 }}>
              {product.features.map(feature => <li key={feature}>{feature}</li>)}
            </Box>}
            <Typography>Характеристика: {product.characteristic}</Typography>
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
            >
              <Typography variant="h5" color="primary.main">{formatPrice(product.price)}</Typography>
              {product.oldPrice && <Typography component="s" color="text.secondary">
                {formatPrice(product.oldPrice)}
              </Typography>}
            </Stack>
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            <Stack
              direction="row"
              flexWrap="wrap"
              gap={1}
            >
              <Button
                variant="contained"
                disabled={!product.isAvailable}
                onClick={() => onAdd(product)}
              >В корзину</Button>
              <Button
                variant="outlined"
                component={Link}
                to={`/order?product=${product.id}`}
                disabled={!product.isAvailable}
              >Оставить заявку</Button>
              <Button
                aria-pressed={favorites.includes(product.id)}
                onClick={() => onFavorite(product.id)}
              >
                {favorites.includes(product.id) ? '♥ В избранном' : '♡ В избранное'}
              </Button>
            </Stack>
          </Stack>
        </Paper>}
    {/* Дополнительные таблицы выводятся только при наличии данных */}
    {product?.tables?.map(table => <Paper
      key={table.caption}
      variant="outlined"
      sx={{ p: 2, overflowX: 'auto' }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>{table.caption}</Typography>
      <Box
        component="table"
        sx={{
          width: '100%',
          borderCollapse: 'collapse',
          '& th, & td': {
            p: 1,
            textAlign: 'left',
            borderBottom: '1px solid',
            borderColor: 'divider'
          }
        }}
      >
        <thead>
          <tr>
            {table.headers.map((value, i) => <th key={i} scope="col">{value}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => <tr key={i}>{row.map((value, j) => <td key={j}>{value}</td>)}</tr>)}
        </tbody>
      </Box>
    </Paper>)}
  </Stack>;
}
