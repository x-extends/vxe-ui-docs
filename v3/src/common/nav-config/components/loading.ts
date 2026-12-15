import { NavVO } from '@/common/nav'

export const loadingNavConfig: NavVO = {
  // Loading 加载中
  i18nKey: 'app.compNames.loading',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'loading' } } },
    // 全局调用
    { i18nKey: 'app.compMenu.loadingGlobalLoading', routerLink: { name: 'ComponentLoadingGlobalLoading' } },
    // 加载中
    { i18nKey: 'app.compMenu.loadingBase', routerLink: { name: 'ComponentLoadingBase' } },
    // 状态
    { i18nKey: 'app.compMenu.loadingStatus', routerLink: { name: 'ComponentLoadingStatus' } },
    // 自定义图标
    { i18nKey: 'app.compMenu.loadingIcon', routerLink: { name: 'ComponentLoadingIcon' } },
    // 自定义提示
    { i18nKey: 'app.compMenu.loadingText', routerLink: { name: 'ComponentLoadingText' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.loadingTemplate', routerLink: { name: 'ComponentLoadingTemplate' } }
  ]
}
