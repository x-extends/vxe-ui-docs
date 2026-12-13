import { NavVO } from '@/common/nav'

export const textareaNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataTextareaTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'textarea' } } },
    { i18nKey: 'app.aside.menu.dataTextareaSize', routerLink: { name: 'ComponentTextareaSize' } },
    { i18nKey: 'app.aside.menu.dataTextareaReadonly', routerLink: { name: 'ComponentTextareaReadonly' } },
    { i18nKey: 'app.aside.menu.dataTextareaEditable', routerLink: { name: 'ComponentTextareaEditable' } },
    { i18nKey: 'app.aside.menu.dataTextareaClearable', routerLink: { name: 'ComponentTextareaClearable' } },
    { i18nKey: 'app.aside.menu.dataTextareaTrim', routerLink: { name: 'ComponentTextareaTrim' } },
    { i18nKey: 'app.aside.menu.dataTextareaDisabled', routerLink: { name: 'ComponentTextareaDisabled' } },
    { i18nKey: 'app.aside.menu.dataTextareaCount', routerLink: { name: 'ComponentTextareaCount' } },
    { i18nKey: 'app.aside.menu.dataTextareaAutosize', routerLink: { name: 'ComponentTextareaAutosize' } },
    { i18nKey: 'app.aside.menu.dataTextareaResize', routerLink: { name: 'ComponentTextareaResize' } }
  ]
}
