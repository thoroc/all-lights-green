import { buildSite, gitVersion } from '.'

await buildSite({ source: 'src', out: 'public', version: gitVersion() })
process.stdout.write('Built the site into public/\n')
