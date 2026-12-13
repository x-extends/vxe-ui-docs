import { NavVO } from '@/common/nav'

export const layoutNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.layoutContainerTitle',
  children: [
    { title: 'Layout Container API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-container' } }, keywords: 'vxe-layout-container' },
    { title: 'Layout Aside API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-aside' } }, keywords: 'vxe-layout-aside' },
    { title: 'Layout Header API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-header' } }, keywords: 'vxe-layout-header' },
    { title: 'Layout Body API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-body' } }, keywords: 'vxe-layout-body' },
    { title: 'Layout Footer API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-footer' } }, keywords: 'vxe-layout-footer' },
    { i18nKey: 'app.aside.menu.basicLayoutBaseLayout', routerLink: { name: 'ComponentLayoutBase' } },
    { i18nKey: 'app.aside.menu.basicLayoutFixed', routerLink: { name: 'ComponentLayoutFixed' } },
    { i18nKey: 'app.aside.menu.basicLayoutAside', routerLink: { name: 'ComponentLayoutAside' } },
    { i18nKey: 'app.aside.menu.basicLayoutHeader', routerLink: { name: 'ComponentLayoutHeader' } },
    { i18nKey: 'app.aside.menu.basicLayoutBody', routerLink: { name: 'ComponentLayoutBody' } }
  ]
}
