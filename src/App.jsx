import { useEffect, useMemo, useState } from 'react';
import { Alert, Box, Container, CssBaseline, Link as MuiLink, Snackbar, Typography } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './pages/HomePage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { getProducts } from './api/productsApi.js';
import { useApi } from './hooks/useApi.js';
import { useStoredState } from './hooks/useStoredState.js';
import { getCartTotals, MAX_QUANTITY, normalizeCart, promoCodes, updateCart } from './utils/cartUtils.js';
import { makeTheme } from './theme/muiTheme.js';

export default function App() {
  // Загружаем общий каталог для всех страниц
  const catalog = useApi(getProducts);

  // Корзина, промокод, избранное и тема восстанавливаются из localStorage
  const [cart, setCart] = useStoredState('florashop-cart', [], normalizeCart);
  const [promo, setPromo] = useStoredState(
    'florashop-promo',
    null,
    value => Object.hasOwn(promoCodes, value) ? value : null
  );
  const [favorites, setFavorites] = useStoredState(
    'florashop-favorites',
    [],
    value =>
      Array.isArray(value)
        ? [...new Set(value.filter(id => Number.isInteger(id) && id > 0))]
        : []
  );
  const [mode, setMode] = useStoredState('florashop-theme', 'light', value => value === 'dark' ? 'dark' : 'light');
  const [message, setMessage] = useState('');

  // Пересоздаём тему только при переключении режима
  const theme = useMemo(() => makeTheme(mode), [mode]);

  // Итоговые суммы вычисляются из актуальных цен каталога
  const totals = getCartTotals(cart, catalog.data || [], promo);
  const location = useLocation();

  // При переходе на другую страницу возвращаемся к началу
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  // Общая корзина доступна на всех страницах
  function add(product) {
    if (!product.isAvailable)
      return;
    // Не разрешаем добавить больше установленного лимита
    if ((cart.find(item => item.id === product.id)?.quantity || 0) >= MAX_QUANTITY) {
      setMessage('Не больше 10 штук одного товара');
      return;
    }
    setCart(prev => updateCart(prev, product.id, 1));
    setMessage(`${product.title} — добавлен в корзину`);
  }

  // Добавляем или удаляем ID товара из списка избранного
  function toggleFavorite(id) {
    setFavorites(prev => prev.includes(id) ? prev.filter(value => value !== id) : [...prev, id]);
  }

  // При очистке корзины сбрасываем и промокод
  function clearCart() {
    setCart([]);
    setPromo(null);
  }
  function removeItem(id) {
    setCart(prev => prev.filter(item => item.id !== id));
  }
  function changeQuantity(id, delta) {
    setCart(prev => updateCart(prev, id, delta));
  }

  // Общие обработчики передаются страницам через props
  const actions = { favorites, onAdd: add, onFavorite: toggleFavorite };
  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <Header
      count={catalog.data ? totals.count : cart.reduce((sum, item) => sum + item.quantity, 0)}
      favoriteCount={favorites.length}
      mode={mode}
      onToggleTheme={() => setMode(prev => prev === 'light' ? 'dark' : 'light')}
    />
    <Container
      component="main"
      maxWidth="lg"
      sx={{ flex: 1, py: { xs: 3, md: 4 } }}
    >
      {/* Маршруты переключают страницы без перезагрузки документа */}
      <Routes>
        <Route
          path="/"
          element={<HomePage
            catalog={catalog}
            totals={totals}
            onClear={clearCart}
            {...actions}
          />}
        />
        <Route
          path="/catalog"
          element={<CatalogPage
            key={location.pathname}
            catalog={catalog}
            {...actions}
          />}
        />
        <Route
          path="/category/:categoryId"
          element={<CatalogPage
            key={location.pathname}
            catalog={catalog}
            {...actions}
          />}
        />
        <Route
          path="/catalog/:productId"
          element={<ProductPage key={location.pathname} {...actions} />}
        />
        <Route
          path="/favorites"
          element={<FavoritesPage catalog={catalog} {...actions} />}
        />
        <Route
          path="/cart"
          element={<CartPage
            catalog={catalog}
            totals={totals}
            promo={promo}
            onPromo={setPromo}
            onQuantity={changeQuantity}
            onRemove={removeItem}
            onClear={clearCart}
          />}
        />
        <Route
          path="/order"
          element={<OrderPage
            key={location.search}
            catalog={catalog}
            totals={totals}
            onClear={clearCart}
          />}
        />
        <Route
          path="/contacts"
          element={<ContactsPage />}
        />
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </Container>
    <Box
      component="footer"
      sx={{ bgcolor: '#22352b', color: '#fff', py: 3 }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 3
          }}
        >
          <Box>
            <Typography fontWeight={700}>FloraShop</Typography>
            <Typography variant="body2">Учебный интернет-магазин цветов и комнатных растений.</Typography>
          </Box>
          <Box>
            <Typography fontWeight={700}>Разделы</Typography>
            {[
              ['/catalog', 'Каталог'],
              ['/order', 'Оформить заявку'],
              ['/contacts', 'Контакты']
            ].map(([to, label]) => <MuiLink
              key={to}
              component={Link}
              to={to}
              color="inherit"
              display="block"
            >{label}</MuiLink>)}
          </Box>
          <Box>
            <Typography fontWeight={700}>Контакты</Typography>
            <MuiLink
              href="tel:+79000000000"
              color="inherit"
              display="block"
            >+7 (900) 000-00-00</MuiLink>
            <MuiLink
              href="mailto:info@example.com"
              color="inherit"
              display="block"
            >info@example.com</MuiLink>
          </Box>
        </Box>
        <Typography
          variant="body2"
          sx={{ mt: 3, pt: 2, borderTop: '1px solid #ffffff40' }}
        >© 2026 Учебный проект. Дисциплина: Фронтенд и бэкенд разработка</Typography>
      </Container>
    </Box>
    {/* Временное уведомление о действиях пользователя */}
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={3000}
      onClose={() => setMessage('')}
    >
      <Alert severity="info" onClose={() => setMessage('')}>{message}</Alert>
    </Snackbar>
  </ThemeProvider>;
}
