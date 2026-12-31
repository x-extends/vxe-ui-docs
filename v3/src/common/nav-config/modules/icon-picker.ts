import { NavVO, otherUrl } from '@/common/nav'

export const iconPickerNavConfig: NavVO = {
  // IconPicker 图标选择
  i18nKey: 'app.compNames.iconPicker',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'icon-picker' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.iconPickerBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.iconPickerBaseSize', routerLink: { name: 'ComponentIconPickerBaseSize' } },
        // 可清除
        { i18nKey: 'app.compMenu.iconPickerBaseClearable', routerLink: { name: 'ComponentIconPickerBaseClearable' } },
        // 只读
        { i18nKey: 'app.compMenu.iconPickerBaseReadonly', routerLink: { name: 'ComponentIconPickerBaseReadonly' } },
        // 禁用
        { i18nKey: 'app.compMenu.iconPickerBaseDisabled', routerLink: { name: 'ComponentIconPickerBaseDisabled' } },
        // 内置图标
        { i18nKey: 'app.compMenu.iconPickerBaseIcons', routerLink: { name: 'ComponentIconPickerBaseIcons' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.iconPickerBaseCustomIcon', routerLink: { name: 'ComponentIconPickerBaseCustomIcon' } },
        // 显示图标标题
        { i18nKey: 'app.compMenu.iconPickerBaseTitle', routerLink: { name: 'ComponentIconPickerBaseTitle' } },
        // 图标颜色
        { i18nKey: 'app.compMenu.iconPickerBaseColor', routerLink: { name: 'ComponentIconPickerBaseColor' } },
        // 空状态
        { i18nKey: 'app.compMenu.iconPickerBaseEmpty', routerLink: { name: 'ComponentIconPickerBaseEmpty' } }
      ]
    },
    {
      // 可搜索
      i18nKey: 'app.compMenu.iconPickerSearchable',
      children: [
        // 可搜索
        { i18nKey: 'app.compMenu.iconPickerSearchFilterable', routerLink: { name: 'ComponentIconPickerSearchFilterable' } },
        // 自定义查找方法
        { i18nKey: 'app.compMenu.iconPickerSearchFilterMethod', routerLink: { name: 'ComponentIconPickerSearchFilterMethod' } }
      ]
    },
    {
      // 面板设置
      i18nKey: 'app.compMenu.iconPickerPanelSettings',
      children: [
        // 宽高
        { i18nKey: 'app.compMenu.iconPickerPopupWh', routerLink: { name: 'ComponentIconPickerPopupWh' } },
        // 展示数量
        { i18nKey: 'app.compMenu.iconPickerPopupChunkSize', routerLink: { name: 'ComponentIconPickerPopupChunkSize' } }
      ]
    },
    {
      // 渲染器（高阶复用）
      i18nKey: 'app.compMenu.iconPickerGlobalRenderer',
      children: [
        { title: 'API', routerLink: { name: 'GlobalRendererIconPickerAPI' } },
        // 选项图标
        { i18nKey: 'app.compMenu.globalRendererIconPickerIcon', routerLink: { name: 'GlobalRendererIconPickerIcon' } }
      ]
    },
    // 使用第三方图标
    { i18nKey: 'app.compMenu.iconPickerUseThirdPartyIcon', isPlugin: true, linkUrl: `${otherUrl}#/other-iconfont/symbol/icon-picker/icons`, linkTarget: '_blank' },
    // 权限码
    { i18nKey: 'app.compMenu.iconPickerPermissionCode', routerLink: { name: 'ComponentIconPickerPermissionCode' } }
  ]
}
