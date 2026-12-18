import { NavVO } from '@/common/nav'

export const layoutNavConfig: NavVO = {
  // Layout 页面布局
  i18nKey: 'app.compNames.layout',
  children: [
    { title: 'Layout Container API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-container' } }, keywords: 'vxe-layout-container' },
    { title: 'Layout Aside API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-aside' } }, keywords: 'vxe-layout-aside' },
    { title: 'Layout Header API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-header' } }, keywords: 'vxe-layout-header' },
    { title: 'Layout Body API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-body' } }, keywords: 'vxe-layout-body' },
    { title: 'Layout Footer API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'layout-footer' } }, keywords: 'vxe-layout-footer' },
    // 基础布局
    { i18nKey: 'app.compMenu.layoutBase', routerLink: { name: 'ComponentLayoutBase' } },
    // 固定头部和底部
    { i18nKey: 'app.compMenu.layoutFixed', routerLink: { name: 'ComponentLayoutFixed' } },
    // 侧边栏，内容区滚动条
    { i18nKey: 'app.compMenu.layoutAside', routerLink: { name: 'ComponentLayoutAside' } },
    // 头部固定，中间内容区滚动
    { i18nKey: 'app.compMenu.layoutHeader', routerLink: { name: 'ComponentLayoutHeader' } },
    // 左侧与内容区滚动
    { i18nKey: 'app.compMenu.layoutBody', routerLink: { name: 'ComponentLayoutBody' } },
    // 底部对齐方式
    { i18nKey: 'app.compMenu.layoutFooter', routerLink: { name: 'ComponentLayoutFooter' } },
    // 其他
    { i18nKey: 'app.compMenu.layoutOther', routerLink: { name: 'ComponentLayoutOther' } }
  ]
}
