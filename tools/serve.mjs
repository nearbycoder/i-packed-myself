// Small local static server for the playable site. No application backend.
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
const mime = {
  '.js': 'text/javascript',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.zip': 'application/zip',
}
const base = resolve('docs'),
  port = +(process.env.PORT || 4776)
export const server = createServer((req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    if (path.startsWith('/i-packed-myself/')) path = path.slice('/i-packed-myself'.length)
    if (path.endsWith('/')) path += 'index.html'
    const file = resolve(base, '.' + path)
    if (!file.startsWith(base + sep)) throw Error()
    let st = statSync(file)
    if (st.isDirectory()) {
      res.writeHead(301, { location: req.url + '/' })
      res.end()
      return
    }
    const type = mime[extname(file)] || 'application/octet-stream'
    const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = range ? Number(range[1]) : 0,
      end = range && range[2] ? Math.min(+range[2], st.size - 1) : st.size - 1
    if (start > end) {
      res.writeHead(416)
      res.end()
      return
    }
    const headers = {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
    }
    if (range) headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + st.size
    res.writeHead(range ? 206 : 200, headers)
    if (req.method === 'HEAD') res.end()
    else createReadStream(file, { start, end }).pipe(res)
  } catch {
    res.writeHead(404)
    res.end('No baggage at this gate.')
  }
}).listen(port, '127.0.0.1', () =>
  console.log('Elsewhere International on http://127.0.0.1:' + server.address().port + '/')
)
