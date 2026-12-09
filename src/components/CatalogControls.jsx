// Управление фильтрами
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material';
import { categoryNames } from '../utils/productUtils.js';

export default function CatalogControls({ filters, onChange, onReset }) {
  // Все значения фильтров хранятся в родительском компоненте
  return <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: {
        xs: '1fr',
        sm: 'repeat(2, minmax(0, 1fr))',
        md: 'repeat(3, minmax(0, 1fr))'
      },
      gap: 2,
      mb: 3
    }}
  >
    {/* Поля изменяют фильтры через общий обработчик */}
    <TextField
      label="Поиск по названию"
      type="search"
      value={filters.search}
      onChange={e => onChange('search', e.target.value)}
    />
    {/* Категории передаются из справочника */}
    <FormControl>
      <InputLabel id="category-label">Категория</InputLabel>
      <Select
        labelId="category-label"
        label="Категория"
        value={filters.category}
        onChange={e => onChange('category', e.target.value)}
      >
        <MenuItem value="all">Все категории</MenuItem>
        {Object.entries(categoryNames).map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
      </Select>
    </FormControl>
    <FormControl>
      <InputLabel id="sort-label">Сортировка</InputLabel>
      <Select
        labelId="sort-label"
        label="Сортировка"
        value={filters.sort}
        onChange={e => onChange('sort', e.target.value)}
      >
        <MenuItem value="default">По умолчанию</MenuItem>
        <MenuItem value="asc">Сначала дешевле</MenuItem>
        <MenuItem value="desc">Сначала дороже</MenuItem>
        <MenuItem value="name">По названию А–Я</MenuItem>
      </Select>
    </FormControl>
    <TextField
      label="Цена от, ₽"
      type="number"
      value={filters.priceFrom}
      onChange={e => onChange('priceFrom', e.target.value)}
      inputProps={{ min: 0 }}
    />
    <TextField
      label="Цена до, ₽"
      type="number"
      value={filters.priceTo}
      onChange={e => onChange('priceTo', e.target.value)}
      inputProps={{ min: 0 }}
    />
    <Box sx={{
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>
      <FormControlLabel
        control={<Checkbox
          checked={filters.onlyAvailable}
          onChange={e => onChange('onlyAvailable', e.target.checked)}
        />}
        label="Только в наличии"
      />
      <Button onClick={onReset}>Сбросить</Button>
    </Box>
  </Box>;
}
