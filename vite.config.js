import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Подключаем плагин для обработки JSX и React Fast Refresh
export default defineConfig({ plugins: [react()] });
