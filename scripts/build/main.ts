import { buildSite } from '.'

await buildSite({ source: 'src', out: 'public' })
process.stdout.write('Built the site into public/\n')
