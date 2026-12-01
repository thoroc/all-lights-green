import { buildSite } from '.'

await buildSite({ source: 'src', games: 'vendor/games', out: 'public' })
process.stdout.write('Built the site into public/\n')
