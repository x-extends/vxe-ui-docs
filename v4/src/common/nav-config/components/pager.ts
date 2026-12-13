import { NavVO } from '@/common/nav'

export const pagerNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.navigationPagerTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'pager' } } },
    { i18nKey: 'app.aside.menu.navigationSize', routerLink: { name: 'ComponentPagerSize' } },
    { i18nKey: 'app.aside.menu.navigationAlign', routerLink: { name: 'ComponentPagerAlign' } },
    { i18nKey: 'app.aside.menu.navigationCustomPageSizeList', routerLink: { name: 'ComponentPagerPageSize' } },
    { i18nKey: 'app.aside.menu.navigationCustomLayout', routerLink: { name: 'ComponentPagerLayout' } },
    {
      i18nKey: 'app.aside.menu.navigationCustomTemplate',
      children: [
        { i18nKey: 'app.aside.menu.navigationLeftArea', routerLink: { name: 'ComponentPagerTemplateLeft' } },
        { i18nKey: 'app.aside.menu.navigationRightArea', routerLink: { name: 'ComponentPagerTemplateRight' } },
        { i18nKey: 'app.aside.menu.navigationFunctionArea', routerLink: { name: 'ComponentPagerTemplateFunc' } }
      ]
    }
  ]
}
