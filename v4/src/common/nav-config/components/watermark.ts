import { NavVO } from '@/common/nav'

export const watermarkNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.otherWatermarkTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'watermark' } } },
    { i18nKey: 'app.aside.menu.otherWatermarkGlobal', routerLink: { name: 'ComponentWatermarkGlobal' } },
    { i18nKey: 'app.aside.menu.otherWatermarkBase', routerLink: { name: 'ComponentWatermarkBase' } },
    { i18nKey: 'app.aside.menu.otherWatermarkColor', routerLink: { name: 'ComponentWatermarkColor' } },
    { i18nKey: 'app.aside.menu.otherWatermarkFontSize', routerLink: { name: 'ComponentWatermarkFontSize' } },
    { i18nKey: 'app.aside.menu.otherWatermarkGap', routerLink: { name: 'ComponentWatermarkGap' } },
    { i18nKey: 'app.aside.menu.otherWatermarkTable', routerLink: { name: 'ComponentWatermarkTable' } },
    { i18nKey: 'app.aside.menu.otherWatermarkForm', routerLink: { name: 'ComponentWatermarkForm' } }
  ]
}
