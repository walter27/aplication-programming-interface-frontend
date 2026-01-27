import type { Config } from 'jest';

const config: Config = {
    preset: 'jest-preset-angular',
    testEnvironment: 'jsdom',
    clearMocks: true,
    collectCoverage: true,
    coverageProvider: 'v8',
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov'],
    collectCoverageFrom: [
        'src/app/**/*.ts',
        '!src/app/**/*.spec.ts',
    ],
    roots: ['<rootDir>/src'],
    moduleFileExtensions: ['ts', 'js', 'html'],
    moduleDirectories: ['node_modules', '<rootDir>'],
    testMatch: ['<rootDir>/src/**/*.spec.ts'],
    testPathIgnorePatterns: [
        '<rootDir>/node_modules/',
        '<rootDir>/dist/',
    ],
    transform: {
        '^.+\\.(ts|mjs|js|html)$': [
            'jest-preset-angular',
            {
                tsconfig: '<rootDir>/tsconfig.spec.json',
                useESM: true,
            },
        ],
    },
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    // Opcional: transpilar paquetes de node_modules si dan problemas
    // transformIgnorePatterns: [
    //   'node_modules/(?!.*\\.mjs$|jest-preset-angular)',
    // ],
    // Opcional: mapear alias de paths (debe coincidir con tsconfig.json)
    // moduleNameMapper: {
    //   '^@app/(.*)$': '<rootDir>/src/app/$1',
    //   '^@assets/(.*)$': '<rootDir>/src/assets/$1',
    //   '^@env/(.*)$': '<rootDir>/src/environments/$1',
    // }
};
