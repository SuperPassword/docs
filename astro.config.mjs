import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'

function group(label, es, zh, fr, de, items) {
  return { label, translations: { es, 'zh-TW': zh, fr, de }, items }
}

export default defineConfig({
  site: 'https://superpassword.github.io',
  base: '/docs',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Super Password',
      logo: { src: './public/mark.svg' },
      favicon: '/mark.svg',
      customCss: ['./src/styles/custom.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/SuperPassword/sp-cli-releases' }],
      locales: {
        root: { label: 'English', lang: 'en' },
        es: { label: 'Español' },
        'zh-tw': { label: '繁體中文', lang: 'zh-TW' },
        fr: { label: 'Français' },
        de: { label: 'Deutsch' },
      },
      sidebar: [
        group('Get started','Primeros pasos','開始使用','Premiers pas','Einstieg', ['install','auth']),
        group('Automation','Automatización','自動化','Automatisation','Automatisierung', ['commands','ci','migration']),
        group('Operations','Operaciones','維運','Exploitation','Betrieb', ['hosting','upgrade','security']),
      ],
    }),
  ],
})
