import { NavVO } from '@/common/nav'

export const pulldownNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataPulldownTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'pulldown' } }, keywords: 'vxe-pulldown' },
    { i18nKey: 'app.aside.menu.dataPulldownBase', routerLink: { name: 'ComponentPulldownBase' } },
    { i18nKey: 'app.aside.menu.dataPulldownOptions', routerLink: { name: 'ComponentPulldownOptions' } },
    {
      i18nKey: 'app.aside.menu.dataPulldownCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.dataPulldownCustomHeaderTemplate', routerLink: { name: 'ComponentPulldownTemplateHeader' } },
        { i18nKey: 'app.aside.menu.dataPulldownCustomFooterTemplate', routerLink: { name: 'ComponentPulldownTemplateFooter' } },
        { i18nKey: 'app.aside.menu.dataPulldownCustomDropdownTemplate', routerLink: { name: 'ComponentPulldownTemplateDropdown' } }
      ]
    },
    { i18nKey: 'app.aside.menu.dataPulldownSearchable', routerLink: { name: 'ComponentPulldownSelect' } },
    { i18nKey: 'app.aside.menu.dataPulldownUserSelect', routerLink: { name: 'ComponentPulldownSelectUser' } },
    { i18nKey: 'app.aside.menu.dataPulldownTable', routerLink: { name: 'ComponentPulldownTable' } }
  ]
}
