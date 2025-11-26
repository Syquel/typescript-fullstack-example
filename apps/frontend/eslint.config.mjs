import { base } from '@repo/eslint-bases';
import angular from 'angular-eslint';
import tseslint from 'typescript-eslint';

const config =
    tseslint.config(
        ...base,
        {
            files: [
                '**/*.ts',
                '**/*.[mc]ts'
            ],
            extends: [
                ...angular.configs.tsRecommended
            ],
            processor: angular.processInlineTemplates
        },
        {
            files: [
                '**/*.html'
            ],
            extends: [
                ...angular.configs.templateRecommended,
                ...angular.configs.templateAccessibility
            ]
        }
    );

export default config;
