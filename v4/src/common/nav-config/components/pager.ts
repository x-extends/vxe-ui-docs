import { NavVO } from '@/common/nav'

export const pagerNavConfig: NavVO = {
  // Pager 分页
  i18nKey: 'app.compNames.pager',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'pager' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.pagerSize', routerLink: { name: 'ComponentPagerSize' } },
    // 对齐方式
    { i18nKey: 'app.compMenu.pagerAlign', routerLink: { name: 'ComponentPagerAlign' } },
    // 自定义页大小列表
    { i18nKey: 'app.compMenu.pagerPageSize', routerLink: { name: 'ComponentPagerPageSize' } },
    // 自定义布局
    { i18nKey: 'app.compMenu.pagerLayout', routerLink: { name: 'ComponentPagerLayout' } },
    {
      // 自定义模板
      i18nKey: 'app.compMenu.pagerCustomTemplate',
      children: [
        // 左侧区域
        { i18nKey: 'app.compMenu.pagerTemplateLeft', routerLink: { name: 'ComponentPagerTemplateLeft' } },
        // 右侧区域
        { i18nKey: 'app.compMenu.pagerTemplateRight', routerLink: { name: 'ComponentPagerTemplateRight' } },
        // 功能区
        { i18nKey: 'app.compMenu.pagerTemplateFunc', routerLink: { name: 'ComponentPagerTemplateFunc' } }
      ]
    }
  ]
}
