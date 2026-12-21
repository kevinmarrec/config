import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: ([
      ['eslint', 'blue'],
      ['stylelint', 'white'],
      ['unocss', 'red'],
    ] as const).map(([name, color]) => ({
      test: {
        name: {
          label: name,
          color,
        },
        include: [`packages/${name}/test/**/*.test.ts`],
      },
    })),
    reporters: ['verbose'],
    coverage: {
      include: ['packages/*/src/**/*.ts'],
      reporter: [
        'text',
        'text-summary',
        'json',
        'json-summary',
      ],
    },
  },
})
