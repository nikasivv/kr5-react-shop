// Загрузка и ошибки
import { Alert, Box, Button, Skeleton, Stack } from '@mui/material';

export default function LoadState({ isLoading, error, retry, catalog = false }) {
  // При ошибке предлагаем повторить запрос
  if (error)
    return <Alert
      severity="error"
      action={<Button color="inherit" onClick={retry}>Повторить</Button>}
    >Не удалось загрузить данные. {error}</Alert>;
  // После загрузки скрываем заглушку
  if (!isLoading)
    return null;
  // Skeleton показывает примерную структуру ещё не загруженного контента
  return <Stack
    role="status"
    aria-label="Загрузка данных"
    spacing={2}
  >
    <Box>Загрузка…</Box>
    {catalog
      ? <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: 2
        }}
      >
        {[1, 2, 3].map(id => <Box key={id}>
          <Skeleton
            variant="rounded"
            height={200}
          />
          <Skeleton height={36} />
          <Skeleton width="75%" />
          <Skeleton width="50%" />
        </Box>)}
      </Box>
      : <Skeleton
        variant="rounded"
        height={180}
      />}
  </Stack>;
}
