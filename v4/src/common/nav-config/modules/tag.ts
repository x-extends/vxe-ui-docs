import { NavVO } from '@/common/nav'

export const tagNavConfig: NavVO = {
  // Tag 标签
  i18nKey: 'app.compNames.tag',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tag' } }, keywords: 'vxe-tag' },
    // 尺寸大小
    { i18nKey: 'app.compMenu.tagSize', routerLink: { name: 'ComponentTagSize' } },
    // 状态
    { i18nKey: 'app.compMenu.tagStatus', routerLink: { name: 'ComponentTagStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.tagIcon', routerLink: { name: 'ComponentTagIcon' } },
    // 圆角
    { i18nKey: 'app.compMenu.tagRound', routerLink: { name: 'ComponentTagRound' } },
    // 边框
    { i18nKey: 'app.compMenu.tagBorder', routerLink: { name: 'ComponentTagBorder' } },
    // 加载中
    { i18nKey: 'app.compMenu.tagLoading', routerLink: { name: 'ComponentTagLoading' } },
    // 颜色
    { i18nKey: 'app.compMenu.tagColor', routerLink: { name: 'ComponentTagColor' } },
    // 可关闭
    { i18nKey: 'app.compMenu.tagClosable', routerLink: { name: 'ComponentTagClosable' } },
    // 事件监听
    { i18nKey: 'app.compMenu.tagEvents', routerLink: { name: 'ComponentTagEvents' } },
    // 其他
    { i18nKey: 'app.compMenu.tagOther', routerLink: { name: 'ComponentTagOther' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.tagCustomSlotTemplate',
      children: [
        // 自定义内容模板
        { i18nKey: 'app.compMenu.tagTemplateDefault', routerLink: { name: 'ComponentTagTemplateDefault' } },
        // 自定义图标模板
        { i18nKey: 'app.compMenu.tagTemplateIcon', routerLink: { name: 'ComponentTagTemplateIcon' } },
        // 自定义关闭图标模板
        { i18nKey: 'app.compMenu.tagTemplateCloseIcon', routerLink: { name: 'ComponentTagTemplateCloseIcon' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.tagPermissionCode', routerLink: { name: 'ComponentTagPermissionCode' } }
  ]
}
