// Управление корзиной
import { useState } from 'react';
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import CartSummary from '../components/CartSummary.jsx';
import LoadState from '../components/LoadState.jsx';
import { MAX_QUANTITY, promoCodes } from '../utils/cartUtils.js';
import { formatPrice } from '../utils/productUtils.js';

export default function CartPage({ catalog, totals, promo, onPromo, onQuantity, onRemove, onClear }) {
  // Поле промокода хранится отдельно от применённой скидки
  const [code, setCode] = useState(promo || '');
  const [error, setError] = useState('');

  // Проверяем введённый код перед применением
  function applyPromo(e) {
    e.preventDefault();
    // Убираем пробелы и приводим код к верхнему регистру
    const value = code.trim().toUpperCase();
    if (!Object.hasOwn(promoCodes, value)) {
      setError('Промокод не найден');
      return;
    }
    // Передаём проверенный код в общее состояние приложения
    onPromo(value);
    setCode(value);
    setError('');
  }
  return <Stack spacing={2}>
    <Typography component="h1" variant="h4">Корзина</Typography>
    {catalog.isLoading || catalog.error
      ? <LoadState {...catalog} />
      : !totals.items.length
        ? <Alert
          severity="info"
          action={<Button component={Link} to="/catalog">В каталог</Button>}
        >Корзина пуста</Alert>
        :
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            gap: 3,
            alignItems: 'start'
          }}
        >
          <Stack spacing={2}>
            {/* Каждая позиция получает количество и обработчики корзины */}
            {totals.items.map(item => <Paper
              key={item.id}
              variant="outlined"
              sx={{
                p: 2,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 2
              }}
            >
              <Box
                component="img"
                src={`${import.meta.env.BASE_URL}images/${item.image}-400.webp`}
                alt={item.title}
                sx={{ width: 96, borderRadius: 1 }}
              />
              <Box sx={{ flex: '1 1 190px' }}>
                <Typography
                  component={Link}
                  to={`/catalog/${item.id}`}
                  color="primary.main"
                  fontWeight={700}
                >{item.title}</Typography>
                <Typography color="text.secondary">{formatPrice(item.price)} за шт.</Typography>
                <Typography fontWeight={700}>{formatPrice(item.price * item.quantity)}</Typography>
              </Box>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1}
              >
                <Button
                  variant="outlined"
                  aria-label={`Уменьшить количество: ${item.title}`}
                  onClick={() => onQuantity(item.id, -1)}
                  sx={{ minWidth: 36 }}
                >−</Button>
                <Typography>{item.quantity}</Typography>
                <Button
                  variant="outlined"
                  aria-label={`Увеличить количество: ${item.title}`}
                  disabled={item.quantity >= MAX_QUANTITY}
                  onClick={() => onQuantity(item.id, 1)}
                  sx={{ minWidth: 36 }}
                >+</Button>
              </Stack>
              <Button color="error" onClick={() => onRemove(item.id)}>Удалить</Button>
            </Paper>)}
            <Button
              onClick={onClear}
              color="error"
              sx={{ alignSelf: 'flex-start' }}
            >Очистить корзину</Button>
          </Stack>
          <Stack spacing={2}>
            <CartSummary totals={totals} />
            <Paper
              variant="outlined"
              sx={{ p: 2 }}
            >
              <Stack
                component="form"
                onSubmit={applyPromo}
                spacing={1.5}
              >
                <TextField
                  label="Промокод"
                  value={code}
                  error={Boolean(error)}
                  helperText={error || 'FLORA10 или VESNA15'}
                  onChange={e => {
                    setCode(e.target.value);
                    setError('');
                  }}
                />
                <Button type="submit" variant="outlined">Применить</Button>
                {promo && <>
                  <Typography color="success.main">Применён: {promo}</Typography>
                  <Button onClick={() => {
                    onPromo(null);
                    setCode('');
                    setError('');
                  }}>Убрать промокод</Button>
                </>}
              </Stack>
            </Paper>
            <Button
              component={Link}
              to="/order"
              variant="contained"
              size="large"
            >Оформить заявку</Button>
          </Stack>
        </Box>}
  </Stack>;
}
