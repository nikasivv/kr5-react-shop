// Неизвестный маршрут
import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  // Неизвестный адрес обрабатывается общим маршрутом со звёздочкой
  return <Stack
    spacing={2}
    alignItems="flex-start"
  >
    <Typography component="h1" variant="h3">404</Typography>
    <Typography variant="h6">Страница не найдена</Typography>
    <Button
      component={Link}
      to="/"
      variant="contained"
    >На главную</Button>
  </Stack>;
}
