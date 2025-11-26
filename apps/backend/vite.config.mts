import { defineConfig, type Plugin } from 'vite';
import checker from 'vite-plugin-checker';
import { VitePluginNode } from 'vite-plugin-node';

const ssrExternals: Plugin<unknown> = {
    name: 'ssrExternals',
    config: (config, env) => {
        void config;

        if (env.mode === 'development') {
            return null;
        }

        return {
            ssr: {
                noExternal: true
            }
        };
    }
};

export default defineConfig({
    plugins: [
        checker({
            overlay: false,
            typescript: {
                tsconfigPath: './tsconfig.src.json'
            }
        }),
        ssrExternals,
        VitePluginNode({
            adapter: 'fastify',
            appPath: './src/main.mts',
            exportName: 'app',
            outputFormat: 'es',
            initAppOnBoot: true
        })
    ],
    appType: 'custom',
    ssr: {
        target: 'node'
    },
    build: {
        target: 'esnext',
        sourcemap: true,
        commonjsOptions: {
            esmExternals: true
        }
    }
});
