import { NavVO } from '@/common/nav'

export const rowNavConfig: NavVO = {
  // Row 行 Col 列
  i18nKey: 'app.compNames.row',
  children: [
    { title: 'Row API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'row' } }, keywords: 'vxe-row' },
    { title: 'Col API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'col' } }, keywords: 'vxe-col' },
    // 占比
    { i18nKey: 'app.compMenu.rowBase', routerLink: { name: 'ComponentRowBase' } },
    // 垂直布局
    { i18nKey: 'app.compMenu.rowVertical', routerLink: { name: 'ComponentRowVertical' } },
    // 自动换行
    { i18nKey: 'app.compMenu.rowWrap', routerLink: { name: 'ComponentRowWrap' } },
    // 间距
    { i18nKey: 'app.compMenu.rowGutter', routerLink: { name: 'ComponentRowGutter' } },
    // 固定宽度
    { i18nKey: 'app.compMenu.rowColWidth', routerLink: { name: 'ComponentRowColWidth' } },
    // 铺满宽度
    { i18nKey: 'app.compMenu.rowColFill', routerLink: { name: 'ComponentRowColFill' } },
    // 对齐方式
    { i18nKey: 'app.compMenu.rowColAlign', routerLink: { name: 'ComponentRowColAlign' } },
    // 溢出隐藏
    { i18nKey: 'app.compMenu.rowColEllipsis', routerLink: { name: 'ComponentRowColEllipsis' } },
    // Grid 布局
    { i18nKey: 'app.compMenu.rowColGrid', routerLink: { name: 'ComponentRowColGrid' } }
  ]
}
