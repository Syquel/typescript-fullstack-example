import angular from '@analogjs/vite-plugin-angular';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(() => ({
    build: {
        target: ['es2022']
    },
    resolve: {
        mainFields: ['module']
    },
    plugins: [
        angular(),
        tailwindcss()
    ]
}));
