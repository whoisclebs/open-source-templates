// Copies the shared files in common/ into checkouts of the templates.
// Usage: node sync.mjs ../go-cli-template ../rust-cli-template
//        node sync.mjs --check ../*-template   (reports differences, writes nothing)
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const common = join(dirname(fileURLToPath(import.meta.url)), 'common')
const templates = JSON.parse(readFileSync(join(common, '../templates.json'), 'utf8'))
const args = process.argv.slice(2)
const check = args.includes('--check')
const targets = args.filter((arg) => arg !== '--check').map((arg) => resolve(arg))
if (!targets.length) throw new Error('Say which checkouts to update, such as ../go-cli-template')

const files = readdirSync(common, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(common, join(entry.parentPath, entry.name)))
let different = 0
for (const target of targets) {
  const name = basename(target)
  if (!templates[name]) throw new Error(`${name} is not in templates.json`)
  for (const file of files) {
    const text = readFileSync(join(common, file), 'utf8')
      .replaceAll('\r\n', '\n')
      .replaceAll('{{repo}}', `whoisclebs/${name}`)
      .replaceAll('{{name}}', name)
    const output = join(target, file)
    if (existsSync(output) && readFileSync(output, 'utf8').replaceAll('\r\n', '\n') === text) continue
    different++
    console.log(`${check ? 'differs' : 'updated'}  ${name}/${file.replaceAll('\\', '/')}`)
    if (check) continue
    mkdirSync(dirname(output), { recursive: true })
    writeFileSync(output, text)
    if (file.endsWith('.sh')) chmodSync(output, 0o755)
  }
}
if (check && different) process.exitCode = 1
