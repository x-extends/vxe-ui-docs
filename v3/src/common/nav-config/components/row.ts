import { NavVO } from '@/common/nav'

export const rowNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.rowcolTitle',
  children: [
    { title: 'Row API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'row' } }, keywords: 'vxe-row' },
    { title: 'Col API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'col' } }, keywords: 'vxe-col' },
    { i18nKey: 'app.aside.menu.basicRowColRatio', routerLink: { name: 'ComponentRowBase' } },
    { i18nKey: 'app.aside.menu.basicVerticalLayout', routerLink: { name: 'ComponentRowVertical' } },
    { i18nKey: 'app.aside.menu.basicAutoWrap', routerLink: { name: 'ComponentRowWrap' } },
    { i18nKey: 'app.aside.menu.basicGap', routerLink: { name: 'ComponentRowGutter' } },
    { i18nKey: 'app.aside.menu.basicFixedWidth', routerLink: { name: 'ComponentRowColWidth' } },
    { i18nKey: 'app.aside.menu.basicFillWidth', routerLink: { name: 'ComponentRowColFill' } },
    { i18nKey: 'app.aside.menu.basicAlign', routerLink: { name: 'ComponentRowColAlign' } },
    { i18nKey: 'app.aside.menu.basicOverflowHidden', routerLink: { name: 'ComponentRowColEllipsis' } },
    { i18nKey: 'app.aside.menu.basicGridLayout', routerLink: { name: 'ComponentRowColGrid' } }
  ]
}
