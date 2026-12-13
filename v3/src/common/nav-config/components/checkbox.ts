import { NavVO } from '@/common/nav'

export const checkboxNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataCheckboxTitle',
  children: [
    { title: 'Checkbox API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox' } } },
    { title: 'Checkbox Button API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox-button' } } },
    { title: 'Checkbox Group API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'checkbox-group' } } },
    { i18nKey: 'app.aside.menu.dataCheckboxSize', routerLink: { name: 'ComponentCheckboxSize' } },
    { i18nKey: 'app.aside.menu.dataCheckboxIndeterminate', routerLink: { name: 'ComponentCheckboxIndeterminate' } },
    { i18nKey: 'app.aside.menu.dataCheckboxCustomValue', routerLink: { name: 'ComponentCheckboxValue' } },
    { i18nKey: 'app.aside.menu.dataCheckboxDisabled', routerLink: { name: 'ComponentCheckboxDisabled' } },
    { i18nKey: 'app.aside.menu.dataCheckboxGroup', routerLink: { name: 'ComponentCheckboxGroup' } },
    { i18nKey: 'app.aside.menu.checkboxVertical', routerLink: { name: 'ComponentCheckboxVertical' } },
    { i18nKey: 'app.aside.menu.dataCheckboxButton', routerLink: { name: 'ComponentCheckboxButton' } },
    { i18nKey: 'app.aside.menu.dataCheckboxButtonStatus', routerLink: { name: 'ComponentCheckboxButtonStatus' } },
    { i18nKey: 'app.aside.menu.dataCheckboxButtonDisabled', routerLink: { name: 'ComponentCheckboxButtonDisabled' } },
    { i18nKey: 'app.aside.menu.dataCheckboxButtonIcon', routerLink: { name: 'ComponentCheckboxButtonIcon' } },
    { i18nKey: 'app.aside.menu.dataCheckboxMax', routerLink: { name: 'ComponentCheckboxMax' } },
    { i18nKey: 'app.aside.menu.dataCheckboxOptions', routerLink: { name: 'ComponentCheckboxOptions' } },
    { i18nKey: 'app.aside.menu.dataCheckboxDefaultValue', routerLink: { name: 'ComponentCheckboxDefaultValue' } },
    { i18nKey: 'app.aside.menu.checkboxTemplate', routerLink: { name: 'ComponentCheckboxTemplate' } }
  ]
}
