// Главная и быстрая заявка
import { useState } from 'react';
import { Box, Button, Dialog, DialogContent, DialogTitle, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categoryNames } from '../utils/productUtils.js';
import ProductList from '../components/ProductList.jsx';
import ProductImage from '../components/ProductImage.jsx';
import LoadState from '../components/LoadState.jsx';
import OrderPage from './OrderPage.jsx';

// Преимущества и отзывы хранятся отдельно от разметки
const advantages = [
  ["Только свежие цветы", "Получаем поставки каждое утро и не храним цветы дольше 2 дней."],
  ["Доставка за 2 часа", "Привезём букет в термоупаковке точно к нужному времени."],
  ["Фото перед отправкой", "Пришлём фото готового букета до доставки."],
  ["Открытка в подарок", "Подпишем открытку вашими словами бесплатно."]
];

const reviews = [
  [
    "★★★★★",
    "Заказала букет маме на день рождения — привезли вовремя, цветы простояли почти две недели.",
    "Анна, Москва"
  ],
  [
    "★★★★★",
    "Взял пионы в коробке по акции, жена в восторге. Перед доставкой прислали фото.",
    "Игорь, Казань"
  ],
  [
    "★★★★☆",
    "Удобная форма заявки, флорист перезвонил через 10 минут и помог выбрать цвета.",
    "Мария, Санкт-Петербург"
  ]
];

export default function HomePage({ catalog, totals, onClear, ...actions }) {
  // ID выбранного товара управляет открытием модального окна
  const [quickProduct, setQuickProduct] = useState(null);
  return <Stack spacing={5}>
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, md: 5 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' },
        gap: 4,
        alignItems: 'center',
        background: theme =>
          theme.palette.mode === 'light'
            ? 'linear-gradient(135deg, #fdeef3, #fff)'
            : theme.palette.background.paper
      }}
    >
      <Box>
        <Typography
          component="h1"
          variant="h3"
          sx={{ fontSize: { xs: 30, md: 40 }, mb: 2 }}
        >Свежие цветы с доставкой за 2 часа</Typography>
        <Typography
          color="text.secondary"
          sx={{ mb: 3, fontSize: 18 }}
        >
          Учебный цветочный магазин FloraShop: собираем букеты из свежих цветов,
          подбираем композиции к празднику и бережно доставляем по городу.
        </Typography>
        <Stack
          direction="row"
          flexWrap="wrap"
          gap={1}
        >
          <Button
            component={Link}
            to="/catalog"
            variant="contained"
            size="large"
          >Перейти в каталог</Button>
          <Button
            href="#popular"
            variant="outlined"
            size="large"
          >Популярные товары</Button>
        </Stack>
      </Box>
      <ProductImage
        image="roses"
        alt="Букет из розовых роз в крафтовой упаковке"
        hero
        sizes="(min-width: 900px) 480px, 90vw"
        sx={{ borderRadius: 2 }}
      />
    </Paper>
    <Box
      id="advantages"
      sx={{ scrollMarginTop: 140 }}
    >
      <Typography
        component="h2"
        variant="h5"
        sx={{ mb: 2 }}
      >Преимущества магазина</Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 2
        }}
      >
        {advantages.map(([title, text]) => <Paper
          key={title}
          variant="outlined"
          sx={{ p: 2 }}
        >
          <Typography variant="h6">{title}</Typography>
          <Typography color="text.secondary">{text}</Typography>
        </Paper>)}
      </Box>
    </Box>
    <Box>
      <Typography
        component="h2"
        variant="h5"
        sx={{ mb: 2 }}
      >Категории</Typography>
      <Stack
        direction="row"
        flexWrap="wrap"
        gap={1}
      >
        {Object.entries(categoryNames).map(([id, title]) => <Button
          key={id}
          component={Link}
          to={`/category/${id}`}
          variant="outlined"
        >{title}</Button>)}
      </Stack>
    </Box>
    {/* Показываем первые три товара каталога */}
    <Box
      id="popular"
      sx={{ scrollMarginTop: 140 }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography component="h2" variant="h5">Популярные товары</Typography>
        <Button component={Link} to="/catalog">Весь каталог →</Button>
      </Stack>
      {catalog.isLoading || catalog.error
        ? <LoadState
          {...catalog}
          catalog
        />
        : catalog.data.length
          ? <ProductList
            products={catalog.data.slice(0, 3)}
            {...actions}
            onQuickOrder={setQuickProduct}
          />
          : <Typography>Каталог пока пуст.</Typography>}
    </Box>
    <Box>
      <Typography
        component="h2"
        variant="h5"
        sx={{ mb: 2 }}
      >Отзывы покупателей</Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2
        }}
      >
        {reviews.map(([rating, text, author]) => <Paper
          key={author}
          variant="outlined"
          sx={{ p: 2 }}
        >
          <Typography color="primary.main">{rating}</Typography>
          <Typography sx={{ my: 1 }}>{text}</Typography>
          <Typography fontWeight={700}>{author}</Typography>
        </Paper>)}
      </Box>
    </Box>
    <Paper
      sx={{ p: 3, bgcolor: 'action.selected' }}
      elevation={0}
    >
      <Typography variant="h5">Скидка 20% на пионы в шляпной коробке</Typography>
      <Typography sx={{ my: 2 }}>Акция действует до конца сезона пионов при оформлении заявки на сайте.</Typography>
      <Button
        component={Link}
        to="/order?product=3"
        variant="contained"
      >Оформить заявку</Button>
    </Paper>
    {/* Используем ту же форму для быстрой заявки */}
    <Dialog
      open={quickProduct !== null}
      onClose={() => setQuickProduct(null)}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Быстрая заявка <Button
          onClick={() => setQuickProduct(null)}
          sx={{ float: 'right' }}
        >Закрыть</Button>
      </DialogTitle>
      <DialogContent>
        {quickProduct !== null && <OrderPage
          key={quickProduct}
          catalog={catalog}
          totals={totals}
          onClear={onClear}
          quickProduct={quickProduct}
        />}
      </DialogContent>
    </Dialog>
  </Stack>;
}
