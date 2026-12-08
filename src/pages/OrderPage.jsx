import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Checkbox, FormControl, FormControlLabel, FormHelperText, MenuItem, Paper, Stack, Typography } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import { submitOrder } from '../api/ordersApi.js';
import FormField from '../components/FormField.jsx';
import LoadState from '../components/LoadState.jsx';
import CartSummary from '../components/CartSummary.jsx';
import { emptyForm, normalizeDraft, validateForm } from '../utils/formValidation.js';
import { readStorage, writeStorage } from '../utils/storage.js';
import { formatPrice } from '../utils/productUtils.js';
const DRAFT_KEY = 'florashop-order-draft';

export default function OrderPage({ catalog, totals, onClear, quickProduct }) {
  const [params] = useSearchParams();
  const selected = quickProduct ? String(quickProduct) : params.get('product');
  const [form, setForm] = useState(() => ({ ...normalizeDraft(readStorage(DRAFT_KEY, emptyForm)), ...(selected ? { productId: selected } : {}) }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const mounted = useRef(false);
  const products = catalog.data || [];
  const hasCart = totals.items.length > 0 && !selected;
  const productValue = products.some(p => String(p.id) === form.productId && p.isAvailable) ? form.productId : '';
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  // Пустой черновик удаляется из хранилища.
  useEffect(() => { writeStorage(DRAFT_KEY, Object.keys(emptyForm).every(key => form[key] === emptyForm[key]) ? null : form); }, [form]);
  function change(name, value) {
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' })); setStatus(''); setSuccess(false);
  }
  function reset() { setForm({ ...emptyForm }); setErrors({}); setStatus(''); setSuccess(false); }
  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const checked = validateForm(form, products, hasCart);
    setErrors(checked); setSuccess(false);
    if (Object.keys(checked).length) { setStatus('Проверьте выделенные поля.'); return; }
    setSending(true); setStatus('');
    try {
      const items = hasCart ? totals.items.map(({ id, quantity }) => ({ id, quantity })) : [{ id: Number(form.productId), quantity: 1 }];
      await submitOrder({ ...form, items, total: hasCart ? totals.total : products.find(p => String(p.id) === form.productId).price });
      if (!mounted.current) return;
      if (hasCart) onClear();
      reset(); setSuccess(true);
    } catch (error) { if (mounted.current) setStatus(error.message || 'Не удалось подготовить заявку'); }
    finally { if (mounted.current) setSending(false); }
  }
  return <Stack spacing={2}>
    {!quickProduct && <Typography component="h1" variant="h4">Оформление заявки</Typography>}
    {catalog.isLoading || catalog.error ? <LoadState {...catalog} /> : <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, maxWidth: 720 }}>
      <Stack component="form" noValidate onSubmit={handleSubmit} spacing={2}>
        {success && <Alert severity="success">Заявка успешно подготовлена. Это учебная отправка, данные не переданы на сервер.</Alert>}
        {hasCart && <><Typography variant="h6">Состав заявки</Typography>{totals.items.map(item => <Typography key={item.id}>{item.title} × {item.quantity} — {formatPrice(item.price * item.quantity)}</Typography>)}<CartSummary totals={totals} /></>}
        <FormField required name="name" label="Имя" value={form.name} error={errors.name} onChange={change} disabled={sending} autoComplete="name" />
        <FormField required name="email" label="E-mail" type="email" value={form.email} error={errors.email} onChange={change} disabled={sending} autoComplete="email" />
        <FormField required name="phone" label="Телефон" type="tel" value={form.phone} error={errors.phone} onChange={change} disabled={sending} autoComplete="tel" />
        {!hasCart && <FormField required select name="productId" label="Товар" value={productValue} error={errors.productId} onChange={change} disabled={sending}>
          <MenuItem value="">Выберите товар</MenuItem>{products.filter(p => p.isAvailable).map(p => <MenuItem key={p.id} value={String(p.id)}>{p.title} — {formatPrice(p.price)}</MenuItem>)}
        </FormField>}
        <FormField name="comment" label="Комментарий" value={form.comment} error={errors.comment} onChange={change} disabled={sending} multiline minRows={3} />
        <FormControl error={Boolean(errors.agreement)}><FormControlLabel control={<Checkbox checked={form.agreement} onChange={e => change('agreement', e.target.checked)} disabled={sending} />} label="Согласен на обработку персональных данных" />{errors.agreement && <FormHelperText>{errors.agreement}</FormHelperText>}</FormControl>
        {status && <Alert severity="error">{status}</Alert>}
        <Stack direction="row" flexWrap="wrap" gap={1}><Button type="submit" variant="contained" disabled={sending || !products.length}>{sending ? 'Отправляем…' : 'Отправить заявку'}</Button><Button onClick={reset} disabled={sending}>Очистить</Button></Stack>
      </Stack>
    </Paper>}
    {!quickProduct && <Button component={Link} to="/catalog" sx={{ alignSelf: 'flex-start' }}>В каталог</Button>}
  </Stack>;
}
