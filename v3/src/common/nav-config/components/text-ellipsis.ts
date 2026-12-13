import { NavVO } from '@/common/nav'

export const textEllipsisNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.textEllipsisTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'text-ellipsis' } } },
    { i18nKey: 'app.aside.menu.displaySize', routerLink: { name: 'ComponentTextEllipsisSize' } },
    { i18nKey: 'app.aside.menu.displayStatusColor', routerLink: { name: 'ComponentTextEllipsisStatus' } },
    { i18nKey: 'app.aside.menu.displaySingleLineEllipsis', routerLink: { name: 'ComponentTextEllipsisIconLineSingle' } },
    { i18nKey: 'app.aside.menu.displayMultiLineEllipsis', routerLink: { name: 'ComponentTextEllipsisLineClamp' } }
  ]
}
