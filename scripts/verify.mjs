import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const locales = ['', 'es/', 'zh-tw/', 'fr/', 'de/']
const pages = ['', 'install/', 'auth/', 'commands/', 'ci/', 'migration/', 'hosting/', 'upgrade/', 'security/']
for (const lang of locales) {
  for (const page of pages) {
    const route = lang + page + 'index'
    const source = 'src/content/docs/' + lang + (page ? page.slice(0, -1) + '.md' : 'index.mdx')
    if (!existsSync(source) || !existsSync('dist/' + route + '.html')) throw Error('Missing ' + source)
  }
}
const email = /[\w.%+-]+@[\w.-]+\.[a-z]{2,}/gi
for (const file of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue
  const path = join(file.parentPath, file.name)
  let text = readFileSync(path, 'utf8')
  // Pagefind includes translator contact details. Keep the credits without contact addresses.
  if (/^(?:ui-core\..*|pagefind-(?:component-)?ui)\.js$/.test(file.name)) {
    text = text.replace(email, 'translator@example.org')
    writeFileSync(path, text)
  }
  if (text.match(email)?.some(value => !value.endsWith('@example.org'))) throw Error('Email in ' + path)
  if (!file.name.endsWith('.html')) continue
  for (const [, href] of text.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!href.startsWith('/docs/') || !existsSync(join('dist', href.slice(6), href.endsWith('/') ? 'index.html' : '')))
      throw Error('Broken link in ' + path + ' to ' + href)
  }
  if (/<(?:script|img|iframe)\b[^>]*\bsrc="(?:https?:)?\/\//i.test(text))
    throw Error('Non-local asset in ' + path)
}
writeFileSync('dist/.nojekyll', '')
console.log('Verified all five locales and local routes.')
