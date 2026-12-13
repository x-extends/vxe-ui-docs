import { NavVO } from '@/common/nav'

export const dividerNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.basicDividerTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'divider' } }, keywords: 'vxe-divider' },
    { i18nKey: 'app.aside.menu.basicDividerHorizontal', routerLink: { name: 'ComponentDividerBase' } },
    { i18nKey: 'app.aside.menu.basicDividerVertical', routerLink: { name: 'ComponentDividerVertical' } },
    { i18nKey: 'app.aside.menu.basicShowTitle', routerLink: { name: 'ComponentDividerTitle' } }
  ]
}
