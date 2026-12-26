import { NavVO } from '@/common/nav'

export const segmentedNavConfig: NavVO = {
  // Segmented 分段器
  i18nKey: 'app.compNames.segmented',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'segmented' } }, keywords: 'vxe-segmented' },
    // 尺寸大小
    { i18nKey: 'app.compMenu.segmentedSize', routerLink: { name: 'ComponentSegmentedSize' } },
    // 状态颜色
    { i18nKey: 'app.compMenu.segmentedStatus', routerLink: { name: 'ComponentSegmentedStatus' } },
    // 图标
    { i18nKey: 'app.compMenu.segmentedIcon', routerLink: { name: 'ComponentSegmentedIcon' } },
    // 禁用
    { i18nKey: 'app.compMenu.segmentedDisabled', routerLink: { name: 'ComponentSegmentedDisabled' } },
    // 类型样式
    { i18nKey: 'app.compMenu.segmentedType', routerLink: { name: 'ComponentSegmentedType' } },
    // 宽度
    { i18nKey: 'app.compMenu.segmentedWidth', routerLink: { name: 'ComponentSegmentedWidth' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.segmentedCustomSlotTemplate',
      children: [
        // 自定义内容模板
        { i18nKey: 'app.compMenu.segmentedTemplateDefault', routerLink: { name: 'ComponentSegmentedTemplateDefault' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.segmentedPermissionCode', routerLink: { name: 'ComponentSegmentedPermissionCode' } }
  ]
}
