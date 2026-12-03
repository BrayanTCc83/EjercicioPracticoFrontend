import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const DIRNAME: string = import.meta.dirname;

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(DIRNAME, './src'),
        }
    },
})
