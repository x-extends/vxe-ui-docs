import { NavVO } from '@/common/nav'

export const sliderNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataSliderTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'slider' } } },
    { i18nKey: 'app.aside.menu.dataSliderSize', routerLink: { name: 'ComponentSliderSize' } },
    { i18nKey: 'app.aside.menu.dataSliderBase', routerLink: { name: 'ComponentSliderBase' } },
    { i18nKey: 'app.aside.menu.dataSliderStatusColor', routerLink: { name: 'ComponentSliderStatus' } },
    { i18nKey: 'app.aside.menu.dataSliderReadonly', routerLink: { name: 'ComponentSliderReadonly' } },
    { i18nKey: 'app.aside.menu.dataSliderDisabled', routerLink: { name: 'ComponentSliderDisabled' } },
    { i18nKey: 'app.aside.menu.dataSliderRange', routerLink: { name: 'ComponentSliderRange' } },
    { i18nKey: 'app.aside.menu.dataSliderValue', routerLink: { name: 'ComponentSliderValue' } },
    { i18nKey: 'app.aside.menu.dataSliderImmediate', routerLink: { name: 'ComponentSliderImmediate' } },
    { i18nKey: 'app.aside.menu.dataSliderShowTip', routerLink: { name: 'ComponentSliderShowTip' } }
  ]
}
