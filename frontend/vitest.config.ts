import path from 'node:path'
import react from '@vitejs/plugin-react';

import { defineConfig } from 'vitest/config';

const DIRNAME: string = import.meta.dirname;
export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
    },
    resolve: {
        alias: {
            "@": path.resolve(DIRNAME, "./src"),
        },
    },
});