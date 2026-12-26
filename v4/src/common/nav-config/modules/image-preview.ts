import { NavVO } from '@/common/nav'

export const imagePreviewNavConfig: NavVO = {
  // ImagePreview 图片预览
  i18nKey: 'app.compNames.imagePreview',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image-preview' } } },
    // 基础
    { i18nKey: 'app.compMenu.imagePreviewBase', routerLink: { name: 'ComponentImagePreviewBase' } },
    // 工具栏
    { i18nKey: 'app.compMenu.imagePreviewToolbar', routerLink: { name: 'ComponentImagePreviewToolbar' } },
    // 遮罩
    { i18nKey: 'app.compMenu.imagePreviewMask', routerLink: { name: 'ComponentImagePreviewMask' } },
    // 权限码
    { i18nKey: 'app.compMenu.imagePreviewPermissionCode', routerLink: { name: 'ComponentImagePreviewPermissionCode' } }
  ]
}
