import { NavVO } from '@/common/nav'

export const passwordInputNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataPasswordInputTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'password-input' } } },
    { i18nKey: 'app.aside.menu.dataPasswordInputSize', routerLink: { name: 'ComponentPasswordInputSize' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputClearable', routerLink: { name: 'ComponentPasswordInputClearable' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputReadonly', routerLink: { name: 'ComponentPasswordInputReadonly' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputEditable', routerLink: { name: 'ComponentPasswordInputEditable' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputDisabled', routerLink: { name: 'ComponentPasswordInputDisabled' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputWidth', routerLink: { name: 'ComponentPasswordInputWidth' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputIcon', routerLink: { name: 'ComponentPasswordInputIcon' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputFloatContent', routerLink: { name: 'ComponentPasswordInputFloatContent' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputFloatAlign', routerLink: { name: 'ComponentPasswordInputFloatAlign' } },
    // { title: '显示 Tooltip 提示', routerLink: { name: 'ComponentPasswordInputShowTip' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputControls', routerLink: { name: 'ComponentPasswordInputControls' } },
    { i18nKey: 'app.aside.menu.dataPasswordInputTemplate', routerLink: { name: 'ComponentPasswordInputTemplate' } }
  ]
}
