import { serveSite } from '.'

const server = serveSite('public', 8765, '/all-lights-green/')
process.stdout.write(`Serving public/ at http://127.0.0.1:${server.port}/all-lights-green/\n`)
