import { NavVO } from '@/common/nav'

export const tagNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.tagTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tag' } }, keywords: 'vxe-tag' },
    { i18nKey: 'app.aside.menu.basicSize', routerLink: { name: 'ComponentTagSize' } },
    { i18nKey: 'app.aside.menu.basicStatus', routerLink: { name: 'ComponentTagStatus' } },
    { i18nKey: 'app.aside.menu.basicIcon', routerLink: { name: 'ComponentTagIcon' } },
    { i18nKey: 'app.aside.menu.basicRound', routerLink: { name: 'ComponentTagRound' } },
    { i18nKey: 'app.aside.menu.basicBorder', routerLink: { name: 'ComponentTagBorder' } },
    { i18nKey: 'app.aside.menu.basicLoading', routerLink: { name: 'ComponentTagLoading' } },
    { i18nKey: 'app.aside.menu.basicColor', routerLink: { name: 'ComponentTagColor' } },
    { i18nKey: 'app.aside.menu.basicClosable', routerLink: { name: 'ComponentTagClosable' } }
  ]
}
