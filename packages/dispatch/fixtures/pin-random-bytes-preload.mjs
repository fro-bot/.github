// Bun preload for the dispatch flow tests: `randomBytes` returns `size` bytes of $PIN_RANDOM_BYTES_FILL
// (default 7), so the per-item nonce, and the correlation id and hashes derived from it, are known to the
// test that scripts the fake GitHub's marker answers. Bun reads a named import from the builtin's exports
// object, so assigning on the `require`d module reaches `import {randomBytes} from 'node:crypto'`.
// With $PIN_NOW_MS set, `Date.now()` returns it too, so the `intentAt` the intent write stamps, and the marker hash
// that covers it, are known to the scripted answers of the confirm write's read.
import {Buffer} from 'node:buffer'
import {createRequire} from 'node:module'
import process from 'node:process'

const fill = Number(process.env.PIN_RANDOM_BYTES_FILL ?? '7')
const crypto = createRequire(import.meta.url)('node:crypto')
crypto.randomBytes = size => Buffer.alloc(size, fill)

if (process.env.PIN_NOW_MS !== undefined) {
  const now = Number(process.env.PIN_NOW_MS)
  Date.now = () => now
}
