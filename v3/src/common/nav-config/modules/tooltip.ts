import { NavVO } from '@/common/nav'

export const tooltipNavConfig: NavVO = {
  // Tooltip 文字提示
  i18nKey: 'app.compNames.tooltip',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tooltip' } } },
    {
      // 全局调用
      i18nKey: 'app.compMenu.tooltipGlobalInvoke',
      children: [
        // 单例模式
        { i18nKey: 'app.compMenu.tooltipGlobalTooltip', routerLink: { name: 'ComponentTooltipGlobalTooltip' } }
      ]
    },
    // 触发方式
    { i18nKey: 'app.compMenu.tooltipTrigger', routerLink: { name: 'ComponentTooltipTrigger' } },
    // 可操作
    { i18nKey: 'app.compMenu.tooltipEnterable', routerLink: { name: 'ComponentTooltipEnterable' } },
    // 设置宽高
    { i18nKey: 'app.compMenu.tooltipStyle', routerLink: { name: 'ComponentTooltipStyle' } },
    // 显示HTML标签
    { i18nKey: 'app.compMenu.tooltipHtml', routerLink: { name: 'ComponentTooltipHtml' } },
    // 手动模式
    { i18nKey: 'app.compMenu.tooltipManual', routerLink: { name: 'ComponentTooltipManual' } },
    // 单例模式
    { i18nKey: 'app.compMenu.tooltipSingle', routerLink: { name: 'ComponentTooltipSingle' } },
    // 在表格中使用
    { i18nKey: 'app.compMenu.tooltipTable', routerLink: { name: 'ComponentTooltipTable' } },
    // 权限码
    { i18nKey: 'app.compMenu.tooltipPermissionCode', routerLink: { name: 'ComponentTooltipPermissionCode' } }
  ]
}
