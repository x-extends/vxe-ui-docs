import { NavVO } from '@/common/nav'

export const radioNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataRadioTitle',
  children: [
    { title: 'Radio API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio' } } },
    { title: 'Radio Button API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio-button' } } },
    { title: 'Radio Group API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'radio-group' } } },
    { i18nKey: 'app.aside.menu.dataRadioSize', routerLink: { name: 'ComponentRadioSize' } },
    { i18nKey: 'app.aside.menu.dataRadioCustomValue', routerLink: { name: 'ComponentRadioValue' } },
    { i18nKey: 'app.aside.menu.dataRadioDisabled', routerLink: { name: 'ComponentRadioDisabled' } },
    { i18nKey: 'app.aside.menu.dataRadioAllowCancel', routerLink: { name: 'ComponentRadioStrict' } },
    { i18nKey: 'app.aside.menu.dataRadioGroup', routerLink: { name: 'ComponentRadioGroup' } },
    { i18nKey: 'app.aside.menu.radioVertical', routerLink: { name: 'ComponentRadioVertical' } },
    { i18nKey: 'app.aside.menu.dataRadioButton', routerLink: { name: 'ComponentRadioButton' } },
    { i18nKey: 'app.aside.menu.dataRadioButtonStatus', routerLink: { name: 'ComponentRadioButtonStatus' } },
    { i18nKey: 'app.aside.menu.dataRadioButtonDisabled', routerLink: { name: 'ComponentRadioButtonDisabled' } },
    { i18nKey: 'app.aside.menu.dataRadioButtonIcon', routerLink: { name: 'ComponentRadioButtonIcon' } },
    { i18nKey: 'app.aside.menu.dataRadioOptions', routerLink: { name: 'ComponentRadioOptions' } },
    { i18nKey: 'app.aside.menu.dataRadioDefaultValue', routerLink: { name: 'ComponentRadioDefaultValue' } },
    { i18nKey: 'app.aside.menu.radioTemplate', routerLink: { name: 'ComponentRadioTemplate' } }
  ]
}
