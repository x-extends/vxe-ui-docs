import { NavVO } from '@/common/nav'

export const printNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.printTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'print' } } },
    {
      i18nKey: 'app.aside.menu.otherPrintGlobalInvoke',
      children: [
        { i18nKey: 'app.aside.menu.otherPrint', routerLink: { name: 'ComponentPrintGlobalPrint' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.otherPrintNormal',
      children: [
        { i18nKey: 'app.aside.menu.otherPrintHtml', routerLink: { name: 'ComponentPrintBaseHtml' } },
        { i18nKey: 'app.aside.menu.otherPrintImage', routerLink: { name: 'ComponentPrintBaseImg' } },
        { i18nKey: 'app.aside.menu.otherPrintTable', routerLink: { name: 'ComponentPrintBaseTable' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.otherPrintPagination',
      children: [
        { i18nKey: 'app.aside.menu.otherPrintPaginationBase', routerLink: { name: 'ComponentPrintPageBasics' } },
        { i18nKey: 'app.aside.menu.otherPrintSetStyle', routerLink: { name: 'ComponentPrintPageStyle' } },
        { i18nKey: 'app.aside.menu.otherPrintStyleUrls', routerLink: { name: 'ComponentPrintPageStyleUrls' } },
        { i18nKey: 'app.aside.menu.otherPrintHeader', routerLink: { name: 'ComponentPrintPageHeader' } },
        { i18nKey: 'app.aside.menu.otherPrintFooter', routerLink: { name: 'ComponentPrintPageFooter' } },
        { i18nKey: 'app.aside.menu.otherPrintMargin', routerLink: { name: 'ComponentPrintPageMargin' } },
        { i18nKey: 'app.aside.menu.otherPrintBatchImage', routerLink: { name: 'ComponentPrintPageImage' } },
        { i18nKey: 'app.aside.menu.otherPrintPaginationTable', routerLink: { name: 'ComponentPrintPageTable' } },
        { i18nKey: 'app.aside.menu.otherPrintCustomTemplate', routerLink: { name: 'ComponentPrintPageTemplate' } }
      ]
    }
  ]
}
