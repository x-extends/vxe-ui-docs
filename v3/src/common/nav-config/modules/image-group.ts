import { NavVO } from '@/common/nav'

export const imageGroupNavConfig: NavVO = {
  // ImageGroup 图片组
  i18nKey: 'app.compNames.imageGroup',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image-group' } } },
    // 设置宽高
    { i18nKey: 'app.compMenu.imageGroupBase', routerLink: { name: 'ComponentImageGroupBase' } },
    // 预览
    { i18nKey: 'app.compMenu.imageGroupShowPreview', routerLink: { name: 'ComponentImageGroupShowPreview' } },
    // 打印按钮
    { i18nKey: 'app.compMenu.imageGroupShowPrintButton', routerLink: { name: 'ComponentImageGroupShowPrintButton' } },
    // 下载按钮
    { i18nKey: 'app.compMenu.imageGroupShowDownloadButton', routerLink: { name: 'ComponentImageGroupShowDownloadButton' } }
  ]
}
