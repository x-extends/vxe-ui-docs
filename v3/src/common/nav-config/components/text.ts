import { NavVO } from '@/common/nav'

export const textNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.textTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'text' } }, keywords: 'vxe-textT' },
    { i18nKey: 'app.aside.menu.basicSize', routerLink: { name: 'ComponentTextSize' } },
    { i18nKey: 'app.aside.menu.basicStatusColor', routerLink: { name: 'ComponentTextStatus' } },
    { i18nKey: 'app.aside.menu.basicLoading', routerLink: { name: 'ComponentTextLoading' } },
    { i18nKey: 'app.aside.menu.basicPrefixIcon', routerLink: { name: 'ComponentTextIcon' } },
    { i18nKey: 'app.aside.menu.basicSuffixIcon', routerLink: { name: 'ComponentTextSuffixIcon' } },
    { i18nKey: 'app.aside.menu.basicClickToCopy', routerLink: { name: 'ComponentTextClickToCopy' } }
  ]
}
