import { NavVO } from '@/common/nav'

export const watermarkNavConfig: NavVO = {
  // Watermark 水印
  i18nKey: 'app.compNames.watermark',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'watermark' } } },
    // 全局调用
    { i18nKey: 'app.compMenu.watermarkGlobal', routerLink: { name: 'ComponentWatermarkGlobal' } },
    // 基础
    { i18nKey: 'app.compMenu.watermarkBase', routerLink: { name: 'ComponentWatermarkBase' } },
    // 字体颜色
    { i18nKey: 'app.compMenu.watermarkColor', routerLink: { name: 'ComponentWatermarkColor' } },
    // 字体大小
    { i18nKey: 'app.compMenu.watermarkFontSize', routerLink: { name: 'ComponentWatermarkFontSize' } },
    // 间距
    { i18nKey: 'app.compMenu.watermarkGap', routerLink: { name: 'ComponentWatermarkGap' } },
    // 表格水印
    { i18nKey: 'app.compMenu.watermarkTable', routerLink: { name: 'ComponentWatermarkTable' } },
    // 表单水印
    { i18nKey: 'app.compMenu.watermarkForm', routerLink: { name: 'ComponentWatermarkForm' } }
  ]
}
