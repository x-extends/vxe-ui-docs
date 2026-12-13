import { NavVO } from '@/common/nav'

export const loadingNavConfig: NavVO = {
  // 加载中
  i18nKey: 'app.aside.menu.loadingTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'loading' } } },
    // 全局调用
    { i18nKey: 'app.aside.menu.feedbackLoadingGlobalInvoke', routerLink: { name: 'ComponentLoadingGlobalLoading' } },
    // 基础用法
    { i18nKey: 'app.aside.menu.feedbackLoadingBase', routerLink: { name: 'ComponentLoadingBase' } },
    // 状态
    { i18nKey: 'app.aside.menu.feedbackLoadingStatus', routerLink: { name: 'ComponentLoadingStatus' } },
    // 图标
    { i18nKey: 'app.aside.menu.feedbackLoadingIcon', routerLink: { name: 'ComponentLoadingIcon' } },
    // 文字
    { i18nKey: 'app.aside.menu.feedbackLoadingText', routerLink: { name: 'ComponentLoadingText' } },
    // 自定义插槽模板
    { i18nKey: 'app.aside.menu.feedbackLoadingCustomSlotTemplate', routerLink: { name: 'ComponentLoadingTemplate' } }
  ]
}
