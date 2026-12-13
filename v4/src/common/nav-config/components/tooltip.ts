import { NavVO } from '@/common/nav'

export const tooltipNavConfig: NavVO = {
  // 文字提示
  i18nKey: 'app.aside.menu.feedbackTooltipTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tooltip' } } },
    {
      // 全局调用
      i18nKey: 'app.aside.menu.feedbackTooltipGlobalInvoke',
      children: [
        // 单例模式
        { i18nKey: 'app.aside.menu.feedbackTooltipSingletonMode', routerLink: { name: 'ComponentTooltipGlobalTooltip' } }
      ]
    },
    // 触发方式
    { i18nKey: 'app.aside.menu.feedbackTooltipTriggerMode', routerLink: { name: 'ComponentTooltipTrigger' } },
    // 可悬停
    { i18nKey: 'app.aside.menu.feedbackTooltipEnterable', routerLink: { name: 'ComponentTooltipEnterable' } },
    // 样式
    { i18nKey: 'app.aside.menu.feedbackTooltipStyle', routerLink: { name: 'ComponentTooltipStyle' } },
    // HTML 内容
    { i18nKey: 'app.aside.menu.feedbackTooltipHtml', routerLink: { name: 'ComponentTooltipHtml' } },
    // 手动模式
    { i18nKey: 'app.aside.menu.feedbackTooltipManualMode', routerLink: { name: 'ComponentTooltipManual' } },
    // 单例模式
    { i18nKey: 'app.aside.menu.feedbackTooltipSingletonMode', routerLink: { name: 'ComponentTooltipSingle' } },
    // 在表格中使用
    { i18nKey: 'app.aside.menu.feedbackTooltipInTable', routerLink: { name: 'ComponentTooltipTable' } }
  ]
}
