import { NavVO } from '@/common/nav'

export const iconNavConfig: NavVO = {
  // Icon 图标
  i18nKey: 'app.compNames.icon',
  icon: 'vxe-icon-star',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'icon' } }, keywords: 'vxe-icon' },
    // 图标列表
    { i18nKey: 'app.compMenu.iconBase', routerLink: { name: 'ComponentIconBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.iconSize', routerLink: { name: 'ComponentIconSize' } },
    // 效果
    { i18nKey: 'app.compMenu.iconAnimation', routerLink: { name: 'ComponentIconAnimation' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.iconStatus', routerLink: { name: 'ComponentIconStatus' } }
  ]
}
