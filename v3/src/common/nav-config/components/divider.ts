import { NavVO } from '@/common/nav'

export const dividerNavConfig: NavVO = {
  // Divider 分割线
  i18nKey: 'app.compNames.divider',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'divider' } }, keywords: 'vxe-divider' },
    // 水平割线
    { i18nKey: 'app.compMenu.dividerBase', routerLink: { name: 'ComponentDividerBase' } },
    // 垂直分隔线
    { i18nKey: 'app.compMenu.dividerVertical', routerLink: { name: 'ComponentDividerVertical' } },
    // 显示标题
    { i18nKey: 'app.compMenu.dividerTitle', routerLink: { name: 'ComponentDividerTitle' } }
  ]
}
