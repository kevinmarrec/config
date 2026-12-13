import fs from 'node:fs/promises'
import os from 'node:os'
import { resolve } from 'node:path'

import { createGenerator } from '@unocss/core'
import { describe, expect, it, onTestFinished, vi } from 'vitest'

import { useConfig } from '../src'

describe('config', () => {
  it('should generate correct css', async () => {
    const uno = await createGenerator(useConfig({}))

    const { css } = await uno.generate([])

    expect(css).toMatchSnapshot()
  })

  it('should generate correct css with fonts options', async () => {
    const osTmpDir = os.tmpdir()
    const tmpDir = await fs.mkdtemp(resolve(osTmpDir, 'unocss-preset-'))
    vi.spyOn(process, 'cwd').mockReturnValue(tmpDir)
    onTestFinished(() => fs.rm(tmpDir, { recursive: true, force: true }))

    const uno = await createGenerator(
      useConfig({
        fonts: {
          sans: 'Inter',
        },
      }),
    )

    const { css } = await uno.generate(['font-sans'])

    expect(css.replace(/-[\da-f]{8}\.woff2/g, '-[hash].woff2')).toMatchSnapshot()
  })

  it('should generate correct css with icons options', async () => {
    const uno = await createGenerator(
      useConfig({
        icons: {
          collections: {
            custom: {
              test: '<svg></svg>',
            },
          },
        },
      }),
    )

    const { css } = await uno.generate(['i-custom:test'])

    expect(css).toMatchSnapshot()
  })
})
