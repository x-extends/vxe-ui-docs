import { NavVO } from '@/common/nav'

export const spaceNavConfig: NavVO = {
  // Space 间距
  i18nKey: 'app.compNames.space',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'space' } }, keywords: 'vxe-space' },
    // 基础
    { i18nKey: 'app.compMenu.spaceBase', routerLink: { name: 'ComponentSpaceBase' } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.spaceSize', routerLink: { name: 'ComponentSpaceSize' } },
    // 宽度
    { i18nKey: 'app.compMenu.spaceWidth', routerLink: { name: 'ComponentSpaceWidth' } },
    // 填充容器
    { i18nKey: 'app.compMenu.spaceFill', routerLink: { name: 'ComponentSpaceFill' } },
    // 自定义间距
    { i18nKey: 'app.compMenu.spaceGap', routerLink: { name: 'ComponentSpaceGap' } },
    // 纵向排版
    { i18nKey: 'app.compMenu.spaceVertical', routerLink: { name: 'ComponentSpaceVertical' } },
    // 自动换行
    { i18nKey: 'app.compMenu.spaceWrap', routerLink: { name: 'ComponentSpaceWrap' } },
    // 对齐方式
    { i18nKey: 'app.compMenu.spaceAlign', routerLink: { name: 'ComponentSpaceAlign' } },
    // 项宽度
    { i18nKey: 'app.compMenu.spaceItemWidth', routerLink: { name: 'ComponentSpaceItemWidth' } },
    // 间隔符
    { i18nKey: 'app.compMenu.spaceSeparator', routerLink: { name: 'ComponentSpaceSeparator' } }
  ]
}
