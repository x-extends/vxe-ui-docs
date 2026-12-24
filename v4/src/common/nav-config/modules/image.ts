import { NavVO } from '@/common/nav'

export const imageNavConfig: NavVO = {
  // Image 图片
  i18nKey: 'app.compNames.image',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'image' } } },
    // 设置宽高
    { i18nKey: 'app.compMenu.imageBase', routerLink: { name: 'ComponentImageBase' } },
    // 圆形图片
    { i18nKey: 'app.compMenu.imageCircle', routerLink: { name: 'ComponentImageCircle' } },
    // 预览链接
    { i18nKey: 'app.compMenu.imageThumbnail', routerLink: { name: 'ComponentImageThumbnail' } },
    // 预览多张图片
    { i18nKey: 'app.compMenu.imageMultiple', routerLink: { name: 'ComponentImageMultiple' } },
    // 懒加载
    { i18nKey: 'app.compMenu.imageLazy', routerLink: { name: 'ComponentImageLazy' } },
    // 预览
    { i18nKey: 'app.compMenu.imageShowPreview', routerLink: { name: 'ComponentImageShowPreview' } },
    // 点击遮罩层关闭
    { i18nKey: 'app.compMenu.imageMaskClosable', routerLink: { name: 'ComponentImageMaskClosable' } },
    // 显示打印按钮
    { i18nKey: 'app.compMenu.imageShowPrintButton', routerLink: { name: 'ComponentImageShowPrintButton' } },
    // 工具栏按钮
    { i18nKey: 'app.compMenu.imageToolBtn', routerLink: { name: 'ComponentImageToolBtn' } },
    // 工具栏图标
    { i18nKey: 'app.compMenu.imageToolIcon', routerLink: { name: 'ComponentImageToolIcon' } },
    // 事件监听
    { i18nKey: 'app.compMenu.imageEvents', routerLink: { name: 'ComponentImageEvents' } }
  ]
}
