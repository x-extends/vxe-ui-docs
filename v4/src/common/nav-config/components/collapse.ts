import { NavVO } from '@/common/nav'

export const collapseNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.displayCollapseTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'collapse' } }, keywords: 'vxe-collapse' },
    { i18nKey: 'app.aside.menu.displayBase', routerLink: { name: 'ComponentCollapseBase' } },
    { i18nKey: 'app.aside.menu.displayBindValue', routerLink: { name: 'ComponentCollapseModel' } },
    { i18nKey: 'app.aside.menu.displayPadding', routerLink: { name: 'ComponentCollapsePadding' } },
    { i18nKey: 'app.aside.menu.displayBorder', routerLink: { name: 'ComponentCollapseBorder' } },
    { i18nKey: 'app.aside.menu.displayIcon', routerLink: { name: 'ComponentCollapseIon' } },
    { i18nKey: 'app.aside.menu.displayPreload', routerLink: { name: 'ComponentCollapsePreload' } },
    { i18nKey: 'app.aside.menu.displayConfigDriven', routerLink: { name: 'ComponentCollapseOptions' } },
    { i18nKey: 'app.aside.menu.displayCustomTitleTemplate', routerLink: { name: 'ComponentCollapseTemplateTitle' } },
    { i18nKey: 'app.aside.menu.displayCustomContentTemplate', routerLink: { name: 'ComponentCollapseTemplateDefault' } }
  ]
}
