import { NavVO } from '@/common/nav'

export const imagePreviewNavConfig: NavVO = {
  // ImagePreview 图片预览
  i18nKey: 'app.compNames.imagePreview',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image-preview' } } },
    // 打开预览
    { i18nKey: 'app.compMenu.imagePreview', routerLink: { name: 'ComponentImagePreview' } }
  ]
}
