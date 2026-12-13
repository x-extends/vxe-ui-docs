import { NavVO } from '@/common/nav'

export const imageNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayImageTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image' } } },
    { i18nKey: 'app.aside.menu.displaySetWidthHeight', routerLink: { name: 'ComponentImageBase' } },
    { i18nKey: 'app.aside.menu.displayCircleImage', routerLink: { name: 'ComponentImageCircle' } },
    { i18nKey: 'app.aside.menu.displayPreviewLink', routerLink: { name: 'ComponentImageThumbnail' } },
    { i18nKey: 'app.aside.menu.displayPreviewMultipleImages', routerLink: { name: 'ComponentImageMultiple' } },
    { i18nKey: 'app.aside.menu.displayLazyLoad', routerLink: { name: 'ComponentImageLazy' } },
    { i18nKey: 'app.aside.menu.displayPreview', routerLink: { name: 'ComponentImageShowPreview' } },
    { i18nKey: 'app.aside.menu.displayMaskClosable', routerLink: { name: 'ComponentImageMaskClosable' } },
    // { title: '打印按钮', routerLink: { name: 'ComponentImageShowPrintButton' } },
    { i18nKey: 'app.aside.menu.displayToolbarButton', routerLink: { name: 'ComponentImageToolBtn' } },
    { i18nKey: 'app.aside.menu.displayToolbarIcon', routerLink: { name: 'ComponentImageToolIcon' } },
    { i18nKey: 'app.aside.menu.displayEventListen', routerLink: { name: 'ComponentImageEvents' } }
  ]
}
