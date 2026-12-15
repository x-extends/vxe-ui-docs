import { NavVO } from '@/common/nav'

export const printNavConfig: NavVO = {
  // Print 打印
  i18nKey: 'app.compNames.print',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'print' } } },
    {
      // 全局调用
      i18nKey: 'app.compMenu.printGlobalInvoke',
      children: [
        // 打印
        { i18nKey: 'app.compMenu.printGlobalPrint', routerLink: { name: 'ComponentPrintGlobalPrint' } }
      ]
    },
    {
      // 常规打印
      i18nKey: 'app.compMenu.printNormal',
      children: [
        // 打印 HTML
        { i18nKey: 'app.compMenu.printBaseHtml', routerLink: { name: 'ComponentPrintBaseHtml' } },
        // 打印图片
        { i18nKey: 'app.compMenu.printBaseImg', routerLink: { name: 'ComponentPrintBaseImg' } },
        // 打印表格
        { i18nKey: 'app.compMenu.printBaseTable', routerLink: { name: 'ComponentPrintBaseTable' } }
      ]
    },
    {
      // 分页打印
      i18nKey: 'app.compMenu.printPagination',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.printPageBasics', routerLink: { name: 'ComponentPrintPageBasics' } },
        // 设置样式
        { i18nKey: 'app.compMenu.printPageStyle', routerLink: { name: 'ComponentPrintPageStyle' } },
        // 引入样式文件
        { i18nKey: 'app.compMenu.printPageStyleUrls', routerLink: { name: 'ComponentPrintPageStyleUrls' } },
        // 页眉/标题
        { i18nKey: 'app.compMenu.printPageHeader', routerLink: { name: 'ComponentPrintPageHeader' } },
        // 页尾/页码
        { i18nKey: 'app.compMenu.printPageFooter', routerLink: { name: 'ComponentPrintPageFooter' } },
        // 设置边距
        { i18nKey: 'app.compMenu.printPageMargin', routerLink: { name: 'ComponentPrintPageMargin' } },
        // 批量打印图片
        { i18nKey: 'app.compMenu.printPageImage', routerLink: { name: 'ComponentPrintPageImage' } },
        // 分页打印表格
        { i18nKey: 'app.compMenu.printPageTable', routerLink: { name: 'ComponentPrintPageTable' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.printPageTemplate', routerLink: { name: 'ComponentPrintPageTemplate' } }
      ]
    }
  ]
}
