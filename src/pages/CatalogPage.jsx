// Каталог и пагинация
import { useState } from 'react';
import { Alert, Box, Button, Pagination, Stack, Typography } from '@mui/material';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import LoadState from '../components/LoadState.jsx';
import { categoryNames, filterProducts, initialFilters } from '../utils/productUtils.js';

const PAGE_SIZE = 6;

export default function CatalogPage({ catalog, ...actions }) {
  // Получаем категорию из динамического маршрута
  const { categoryId } = useParams();
  const navigate = useNavigate();

  // Храним параметры фильтрации и номер страницы в state
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const category = categoryId || filters.category;
  if (categoryId && !Object.hasOwn(categoryNames, categoryId))
    return <Alert severity="warning">
      Категория не найдена. <Button component={Link} to="/catalog">В каталог</Button>
    </Alert>;
  // Вычисляем отфильтрованный список без дополнительного состояния
  const currentFilters = { ...filters, category };
  const visible = filterProducts(catalog.data || [], currentFilters);

  // Ограничиваем текущую страницу числом доступных страниц
  const pageCount = Math.ceil(visible.length / PAGE_SIZE);
  const currentPage = Math.min(page, pageCount || 1);

  // При изменении фильтра возвращаемся на первую страницу
  function changeFilter(name, value) {
    setFilters(prev => ({ ...prev, [name]: value }));
    setPage(1);
    if (name === 'category' && categoryId)
      navigate(value === 'all' ? '/catalog' : `/category/${value}`);
  }

  // Сбрасываем параметры каталога и при необходимости маршрут
  function reset() {
    setFilters(initialFilters);
    setPage(1);
    if (categoryId)
      navigate('/catalog');
  }
  return <Stack spacing={2}>
    <Typography component="h1" variant="h4">{categoryId ? categoryNames[categoryId] : 'Каталог товаров'}</Typography>
    <CatalogControls
      filters={currentFilters}
      onChange={changeFilter}
      onReset={reset}
    />
    {catalog.isLoading || catalog.error
      ? <LoadState
        {...catalog}
        catalog
      />
      : <>
        <Typography role="status" color="text.secondary">Найдено: {visible.length}</Typography>
        {visible.length
          ? <ProductList
            products={visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)}
            {...actions}
          />
          : <Alert
            severity="info"
            action={<Button color="inherit" onClick={reset}>Сбросить</Button>}
          >{catalog.data.length ? 'Ничего не нашлось' : 'Каталог пока пуст'}</Alert>}
        {pageCount > 1 && <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={(_, value) => setPage(value)}
            color="primary"
            aria-label="Страницы каталога"
          />
        </Box>}
      </>}
  </Stack>;
}
