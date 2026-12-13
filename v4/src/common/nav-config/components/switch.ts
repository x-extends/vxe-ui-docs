import { NavVO } from '@/common/nav'

export const switchNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataSwitchTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'switch' } } },
    { i18nKey: 'app.aside.menu.dataSwitchSize', routerLink: { name: 'ComponentSwitchSize' } },
    { i18nKey: 'app.aside.menu.dataSwitchDisabled', routerLink: { name: 'ComponentSwitchDisabled' } },
    { i18nKey: 'app.aside.menu.dataSwitchCustomLabel', routerLink: { name: 'ComponentSwitchLabel' } },
    { i18nKey: 'app.aside.menu.dataSwitchCustomValue', routerLink: { name: 'ComponentSwitchValue' } },
    { i18nKey: 'app.aside.menu.dataSwitchCustomIcon', routerLink: { name: 'ComponentSwitchIcon' } }
  ]
}
