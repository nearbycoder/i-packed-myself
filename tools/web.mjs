import './abi.mjs'
import './lines.mjs'
import { build } from 'esbuild'
import { copyFileSync, writeFileSync } from 'node:fs'
const fonts = {
  'barlow-condensed': ['700-normal', '900-normal', '900-italic'],
  barlow: ['900-italic'],
  'ibm-plex-mono': ['500-normal', '600-normal'],
  'dm-sans': ['wght-normal'],
}
for (const [family, variants] of Object.entries(fonts)) {
  const dir = 'node_modules/@fontsource' + (family === 'dm-sans' ? '-variable' : '') + '/' + family
  for (const weight of variants) {
    copyFileSync(
      dir + '/files/' + family + '-latin-' + weight + '.woff2',
      'docs/fonts/' + family + '-' + weight + '.woff2'
    )
  }
  copyFileSync(dir + '/LICENSE', 'docs/fonts/' + family + '-LICENSE.txt')
}
for (const name of ['game', 'site']) {
  const entry = 'src/' + name + '/main.js'
  await build({
    entryPoints: [entry],
    bundle: true,
    target: ['es2020', 'safari15'],
    minify: true,
    format: 'esm',
    legalComments: 'inline',
    outfile: 'docs/' + (name === 'game' ? 'play/' : '') + name + '.js',
    logLevel: 'info',
  })
}
writeFileSync('docs/.nojekyll', '')
