// Итог корзины
import { Divider, Paper, Stack, Typography } from '@mui/material';
import { formatPrice } from '../utils/productUtils.js';

export default function CartSummary({ totals }) {
  // Компонент получает готовые суммы через props и не пересчитывает их
  return <Paper
    variant="outlined"
    sx={{ p: 2.5 }}
  >
    <Stack spacing={1}>
      <Typography variant="h6">Итого</Typography>
      <Typography>Количество: {totals.count}</Typography>
      <Typography>Стоимость: {formatPrice(totals.subtotal)}</Typography>
      {totals.discount > 0 && <Typography color="success.main">Скидка: −{formatPrice(totals.discount)}</Typography>}
      <Divider />
      <Typography variant="h5" color="primary.main">{formatPrice(totals.total)}</Typography>
    </Stack>
  </Paper>;
}
