import { NavVO } from '@/common/nav'

export const imagePreviewNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayImagePreviewTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image-preview' } } },
    { i18nKey: 'app.aside.menu.displayOpenPreview', routerLink: { name: 'ComponentImagePreview' } }
  ]
}
