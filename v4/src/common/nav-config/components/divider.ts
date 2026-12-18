import { NavVO } from '@/common/nav'

export const dividerNavConfig: NavVO = {
  // Divider 分割线
  i18nKey: 'app.compNames.divider',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'divider' } }, keywords: 'vxe-divider' },
    // 水平分割线
    { i18nKey: 'app.compMenu.dividerBase', routerLink: { name: 'ComponentDividerBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.dividerSize', routerLink: { name: 'ComponentDividerSize' } },
    // 垂直分隔线
    { i18nKey: 'app.compMenu.dividerVertical', routerLink: { name: 'ComponentDividerVertical' } },
    // 显示标题
    { i18nKey: 'app.compMenu.dividerTitle', routerLink: { name: 'ComponentDividerTitle' } },
    // 标题插槽模板
    { i18nKey: 'app.compMenu.dividerTemplateTitle', routerLink: { name: 'ComponentDividerTemplateTitle' } }
  ]
}
