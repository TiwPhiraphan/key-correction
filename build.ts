import { build } from 'tsup'

await build({
  entry: ['src/index.ts'],
  outDir: 'dist',
  format: ['esm', 'cjs'],
  target: 'node22',
  dts: true,
  clean: true,
  minify: true,
  sourcemap: false,
  splitting: false,
  bundle: true,
})
