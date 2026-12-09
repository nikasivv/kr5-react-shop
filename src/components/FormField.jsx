// Управляемое поле формы
import { TextField } from '@mui/material';

export default function FormField({ name, label, value, error, onChange, ...props }) {
  // Значение поля и сообщение об ошибке передаются через props
  return <TextField
    name={name}
    label={label}
    value={value}
    error={Boolean(error)}
    helperText={error}
    onChange={e => onChange(name, e.target.value)}
    fullWidth
    {...props}
  />;
}
