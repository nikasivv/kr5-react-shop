// Навигация и счётчики
import { AppBar, Badge, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

export default function Header({ count, favoriteCount, mode, onToggleTheme }) {
  // Массив маршрутов используется для построения меню
  const links = [
    ['/', 'Главная'],
    ['/catalog', 'Каталог'],
    ['/favorites', 'Избранное'],
    ['/cart', 'Корзина'],
    ['/order', 'Заявка'],
    ['/contacts', 'Контакты']
  ];
  return <AppBar
    position="sticky"
    color="inherit"
    elevation={1}
  >
    <Container maxWidth="lg">
      <Toolbar
        disableGutters
        sx={{ flexWrap: 'wrap', gap: 1, py: 1 }}
      >
        <Typography
          component={Link}
          to="/"
          variant="h5"
          sx={{
            color: 'text.primary',
            fontWeight: 700,
            textDecoration: 'none',
            mr: 'auto'
          }}
        >Flora<Box component="span" sx={{ color: 'primary.main' }}>Shop</Box></Typography>
        <Box
          component="nav"
          aria-label="Основная навигация"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.5,
            order: { xs: 3, md: 0 },
            width: { xs: '100%', md: 'auto' }
          }}
        >
          {/* Навигация создаётся из массива, активная ссылка выделяется */}
          {links.map(([to, label]) => <Button
            key={to}
            component={NavLink}
            to={to}
            end={to === '/'}
            sx={{
              color: 'text.primary',
              '&.active': { color: 'primary.main', bgcolor: 'action.selected' }
            }}
          >
            {to === '/cart' || to === '/favorites'
              ? <Badge
                color="primary"
                badgeContent={to === '/cart' ? count : favoriteCount}
                sx={{ '& .MuiBadge-badge': { right: -7 } }}
              >{label}</Badge>
              : label}
          </Button>)}
        </Box>
        <Button
          variant="outlined"
          size="small"
          onClick={onToggleTheme}
        >{mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}</Button>
      </Toolbar>
    </Container>
  </AppBar>;
}
