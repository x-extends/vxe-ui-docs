import { NavVO } from '@/common/nav'

export const linkNavConfig: NavVO = {
  // Link 链接
  i18nKey: 'app.compNames.link',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'link' } }, keywords: 'vxe-link' },
    // 尺寸大小
    { i18nKey: 'app.compMenu.linkSize', routerLink: { name: 'ComponentLinkSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.linkStatus', routerLink: { name: 'ComponentLinkStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.linkIcon', routerLink: { name: 'ComponentLinkIcon' } },
    // 下划线
    { i18nKey: 'app.compMenu.linkUnderline', routerLink: { name: 'ComponentLinkUnderline' } },
    // 禁用
    { i18nKey: 'app.compMenu.linkDisabled', routerLink: { name: 'ComponentLinkDisabled' } },
    // 超链接
    { i18nKey: 'app.compMenu.linkHref', routerLink: { name: 'ComponentLinkHref' } },
    // 路由模式
    { i18nKey: 'app.compMenu.linkRouter', routerLink: { name: 'ComponentLinkRouter' } },
    // 权限码
    { i18nKey: 'app.compMenu.linkPermissionCode', routerLink: { name: 'ComponentLinkPermissionCode' } },
    // 事件监听
    { i18nKey: 'app.compMenu.linkEvents', routerLink: { name: 'ComponentLinkEvents' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.linkTemplate', routerLink: { name: 'ComponentLinkTemplate' } }
  ]
}
