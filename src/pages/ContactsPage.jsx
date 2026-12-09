// Контакты и обратная связь
import { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Link as MuiLink,
  MenuItem,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';

// Начальные значения управляемых полей формы
const initial = {
  name: '',
  email: '',
  topic: 'question',
  message: '',
  agreement: false
};

const topics = [
  ['question', 'Вопрос о букете'],
  ['delivery', 'Доставка'],
  ['corporate', 'Корпоративный заказ'],
  ['other', 'Другое']
];

// Вопросы и ответы выводятся из массива
const faq = [
  [
    "Сколько стоит доставка?",
    "Доставка бесплатная при заказе от 3 000 ₽, в остальных случаях — 290 ₽ по городу."
  ],
  [
    "Как продлить жизнь букета?",
    "Подрезайте стебли под углом, меняйте воду раз в день и добавляйте подкормку из комплекта."
  ],
  [
    "Можно ли заменить цветы в букете?",
    "Да, флорист подберёт замену по цвету и стоимости и согласует её с вами."
  ]
];

export default function ContactsPage() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // При изменении поля сбрасываем его ошибку
  function change(name, value) {
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
    setSuccess(false);
  }
  function reset() {
    setForm(initial);
    setErrors({});
    setSuccess(false);
  }

  // Проверяем поля перед учебной отправкой
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2)
      next.name = 'Введите имя — минимум 2 символа';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Введите корректный e-mail';
    if (form.message.trim().length < 10)
      next.message = 'Напишите сообщение — минимум 10 символов';
    if (!form.agreement)
      next.agreement = 'Необходимо согласие';
    // Показываем найденные ошибки и очищаем только корректную форму
    setErrors(next);
    if (!Object.keys(next).length) {
      reset();
      setSuccess(true);
    }
  }
  return <Stack spacing={3}>
    <Typography component="h1" variant="h4">Контакты</Typography>
    <Typography color="text.secondary">
      Свяжитесь с нами удобным способом — поможем подобрать букет и ответим на вопросы о доставке.
    </Typography>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1.3fr' },
        gap: 3,
        alignItems: 'start'
      }}
    >
      <Paper
        variant="outlined"
        sx={{ p: 3 }}
      >
        <Stack spacing={2}>
          <Typography variant="h5">Как с нами связаться</Typography>
          <Typography>Телефон: <MuiLink href="tel:+79000000000">+7 (900) 000-00-00</MuiLink></Typography>
          <Typography>E-mail: <MuiLink href="mailto:info@example.com">info@example.com</MuiLink></Typography>
          <Typography>Адрес: г. Москва, учебный проект</Typography>
          <Typography>Режим работы: ежедневно с 8:00 до 22:00</Typography>
          <Button
            component={Link}
            to="/order"
            variant="outlined"
          >Перейти к форме заявки</Button>
        </Stack>
      </Paper>
      <Paper
        variant="outlined"
        sx={{ p: 3 }}
      >
        <Stack
          component="form"
          noValidate
          onSubmit={submit}
          spacing={2}
        >
          <Typography variant="h5">Обратная связь</Typography>
          {success && <Alert severity="success">Сообщение успешно подготовлено. Это учебная отправка.</Alert>}
          <FormField
            required
            name="name"
            label="Имя"
            value={form.name}
            error={errors.name}
            onChange={change}
          />
          <FormField
            required
            name="email"
            label="E-mail"
            type="email"
            value={form.email}
            error={errors.email}
            onChange={change}
          />
          <FormField
            select
            name="topic"
            label="Тема обращения"
            value={form.topic}
            onChange={change}
          >
            {topics.map(([id, title]) => <MenuItem key={id} value={id}>{title}</MenuItem>)}
          </FormField>
          <FormField
            required
            multiline
            minRows={4}
            name="message"
            label="Сообщение"
            value={form.message}
            error={errors.message}
            onChange={change}
          />
          <Box>
            <FormControlLabel
              control={<Checkbox
                checked={form.agreement}
                onChange={e => change('agreement', e.target.checked)}
              />}
              label="Я согласен на обработку персональных данных"
            />
            {errors.agreement && <FormHelperText error>{errors.agreement}</FormHelperText>}
          </Box>
          <Stack
            direction="row"
            flexWrap="wrap"
            gap={1}
          >
            <Button onClick={reset}>Очистить</Button>
            <Button type="submit" variant="contained">Отправить сообщение</Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Частые вопросы</Typography>
      {faq.map(([question, answer]) => <Accordion
        key={question}
        disableGutters
      >
        <AccordionSummary expandIcon={<span>⌄</span>}>{question}</AccordionSummary>
        <AccordionDetails>{answer}</AccordionDetails>
      </Accordion>)}
    </Box>
  </Stack>;
}
