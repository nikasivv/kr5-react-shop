// Карточка товара
import { Box, Button, Card, CardActions, CardContent, Chip, Stack, Typography } from '@mui/material';
import ProductImage from './ProductImage.jsx';
import { Link } from 'react-router-dom';
import { categoryNames, discountPercent, formatPrice } from '../utils/productUtils.js';

export default function ProductCard({ product, onAdd, favorite, onFavorite, onQuickOrder }) {
  // Метка зависит от типа товара и размера скидки
  const badge = product.badge === 'hit'
    ? 'Хит'
    : product.badge === 'new'
      ? 'Новинка'
      : product.badge === 'sale' ? `−${discountPercent(product)}%` : '';
  // Карточка получает товар и обработчики через props
  return <Card
    variant="outlined"
    component="article"
    sx={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      boxShadow: 1
    }}
  >
    <Box sx={{ position: 'relative' }}>
      <ProductImage
        image={product.image}
        alt={product.title}
        sx={{ opacity: product.isAvailable ? 1 : 0.55 }}
      />
      {badge && <Chip
        label={badge}
        color={product.badge === 'new' ? 'success' : 'primary'}
        size="small"
        sx={{ position: 'absolute', top: 12, left: 12 }}
      />}
      <Button
        variant="contained"
        color="inherit"
        size="small"
        aria-label={favorite ? `Убрать из избранного: ${product.title}` : `В избранное: ${product.title}`}
        aria-pressed={favorite}
        onClick={() => onFavorite(product.id)}
        sx={{
          position: 'absolute',
          right: 12,
          top: 12,
          minWidth: 40,
          fontSize: 21,
          lineHeight: 1.4
        }}
      >{favorite ? '♥' : '♡'}</Button>
    </Box>
    {/* Описание, актуальная цена и наличие */}
    <CardContent sx={{ flexGrow: 1 }}>
      <Typography variant="body2" color="text.secondary">{categoryNames[product.category]}</Typography>
      <Typography
        component="h2"
        variant="h6"
        sx={{ mt: 0.5 }}
      >{product.title}</Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ my: 1 }}
      >{product.description}</Typography>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        flexWrap="wrap"
      >
        <Typography
          variant="h6"
          color="primary.main"
          fontWeight={700}
        >{formatPrice(product.price)}</Typography>
        {product.oldPrice && <Typography
          component="s"
          color="text.secondary"
          variant="body2"
        >{formatPrice(product.oldPrice)}</Typography>}
      </Stack>
      <Chip
        size="small"
        label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        color={product.isAvailable ? 'success' : 'default'}
        variant="outlined"
        sx={{ mt: 1 }}
      />
    </CardContent>
    {/* Недоступный товар нельзя добавить в корзину */}
    <CardActions sx={{ flexWrap: 'wrap', px: 2, pb: 2, gap: 0.5 }}>
      <Button
        component={Link}
        to={`/catalog/${product.id}`}
        variant="outlined"
      >Подробнее</Button>
      <Button
        variant="contained"
        disabled={!product.isAvailable}
        onClick={() => onQuickOrder ? onQuickOrder(product.id) : onAdd(product)}
      >
        {product.isAvailable ? (onQuickOrder ? 'Заказать' : 'В корзину') : 'Недоступно'}
      </Button>
    </CardActions>
  </Card>;
}
