import { NavVO } from '@/common/nav'

export const imageGroupNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayImageGroupTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image-group' } } },
    { i18nKey: 'app.aside.menu.displaySetWidthHeight', routerLink: { name: 'ComponentImageGroupBase' } },
    { i18nKey: 'app.aside.menu.displayPreview', routerLink: { name: 'ComponentImageGroupShowPreview' } },
    { i18nKey: 'app.aside.menu.displayPrintButton', routerLink: { name: 'ComponentImageGroupShowPrintButton' } },
    { i18nKey: 'app.aside.menu.displayDownloadButton', routerLink: { name: 'ComponentImageGroupShowDownloadButton' } }
  ]
}
