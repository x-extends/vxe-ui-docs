import { NavVO } from '@/common/nav'

export const selectNavConfig: NavVO = {
  // Select 下拉框
  i18nKey: 'app.compNames.select',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'select' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.selectBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.selectBaseSize', routerLink: { name: 'ComponentSelectBaseSize' } },
        // 可清除
        { i18nKey: 'app.compMenu.selectBaseClearable', routerLink: { name: 'ComponentSelectBaseClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.selectBaseDisabled', routerLink: { name: 'ComponentSelectBaseDisabled' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.selectBaseIcon', routerLink: { name: 'ComponentSelectBaseIcon' } },
        // 单选框
        { i18nKey: 'app.compMenu.selectBaseRadio', routerLink: { name: 'ComponentSelectBaseRadio' } },
        // 加载中
        { i18nKey: 'app.compMenu.selectBaseLoading', routerLink: { name: 'ComponentSelectBaseLoading' } },
        // 本地搜索
        { i18nKey: 'app.compMenu.selectBaseFilterable', routerLink: { name: 'ComponentSelectBaseFilterable' } },
        // 远程搜索
        { i18nKey: 'app.compMenu.selectBaseRemote', routerLink: { name: 'ComponentSelectBaseRemote' } },
        // 分组
        { i18nKey: 'app.compMenu.selectBaseGroup', routerLink: { name: 'ComponentSelectBaseGroup' } },
        // 空值
        { i18nKey: 'app.compMenu.selectBaseEmptyValue', routerLink: { name: 'ComponentSelectBaseEmptyValue' } },
        // 默认值
        { i18nKey: 'app.compMenu.selectBaseDefaultValue', routerLink: { name: 'ComponentSelectBaseDefaultValue' } },
        // 多选
        { i18nKey: 'app.compMenu.selectBaseMultiple', routerLink: { name: 'ComponentSelectBaseMultiple' } },
        // 复选框
        { i18nKey: 'app.compMenu.selectBaseCheckbox', routerLink: { name: 'ComponentSelectBaseCheckbox' } },
        // 限制最大数量
        { i18nKey: 'app.compMenu.selectBaseMax', routerLink: { name: 'ComponentSelectBaseMax' } },
        // 自定义宽高
        { i18nKey: 'app.compMenu.selectBasePopupWH', routerLink: { name: 'ComponentSelectBasePopupWH' } },
        // 可新增
        { i18nKey: 'app.compMenu.selectBaseAllowCreate', routerLink: { name: 'ComponentSelectBaseAllowCreate' } },
        // 操作按钮
        { i18nKey: 'app.compMenu.selectBaseOperBtn', routerLink: { name: 'ComponentSelectBaseOperBtn' } },
        // 触发方式
        { i18nKey: 'app.compMenu.selectBaseTrigger', routerLink: { name: 'ComponentSelectBaseTrigger' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.selectBaseTemplate', routerLink: { name: 'ComponentSelectBaseTemplate' } },
        // 虚拟滚动（大量数据选项）
        { i18nKey: 'app.compMenu.selectBaseScroll', routerLink: { name: 'ComponentSelectBaseScroll' } }
      ]
    },
    {
      // 配置式
      i18nKey: 'app.compMenu.selectConfig',
      children: [
        // 可清除
        { i18nKey: 'app.compMenu.selectConfigClearable', routerLink: { name: 'ComponentSelectConfigClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.selectConfigDisabled', routerLink: { name: 'ComponentSelectConfigDisabled' } },
        // 宽度
        { i18nKey: 'app.compMenu.selectConfigWidth', routerLink: { name: 'ComponentSelectConfigWidth' } },
        // 单选框
        { i18nKey: 'app.compMenu.selectConfigRadio', routerLink: { name: 'ComponentSelectConfigRadio' } },
        // 加载中
        { i18nKey: 'app.compMenu.selectConfigLoading', routerLink: { name: 'ComponentSelectConfigLoading' } },
        // 显示徽标
        { i18nKey: 'app.compMenu.selectConfigBadge', routerLink: { name: 'ComponentSelectConfigBadge' } },
        // 本地搜索
        { i18nKey: 'app.compMenu.selectConfigFilterable', routerLink: { name: 'ComponentSelectConfigFilterable' } },
        // 远程搜索
        { i18nKey: 'app.compMenu.selectConfigRemote', routerLink: { name: 'ComponentSelectConfigRemote' } },
        // 分组
        { i18nKey: 'app.compMenu.selectConfigGroup', routerLink: { name: 'ComponentSelectConfigGroup' } },
        // 空值
        { i18nKey: 'app.compMenu.selectConfigEmptyValue', routerLink: { name: 'ComponentSelectConfigEmptyValue' } },
        // 默认值
        { i18nKey: 'app.compMenu.selectConfigDefaultValue', routerLink: { name: 'ComponentSelectConfigDefaultValue' } },
        // 多选
        { i18nKey: 'app.compMenu.selectConfigMultiple', routerLink: { name: 'ComponentSelectConfigMultiple' } },
        // 复选框
        { i18nKey: 'app.compMenu.selectConfigCheckbox', routerLink: { name: 'ComponentSelectConfigCheckbox' } },
        // 限制最大数量
        { i18nKey: 'app.compMenu.selectConfigMax', routerLink: { name: 'ComponentSelectConfigMax' } },
        // 自定义宽高
        { i18nKey: 'app.compMenu.selectConfigPopupWH', routerLink: { name: 'ComponentSelectConfigPopupWH' } },
        // 可新增
        { i18nKey: 'app.compMenu.selectConfigAllowCreate', routerLink: { name: 'ComponentSelectConfigAllowCreate' } },
        // 操作按钮
        { i18nKey: 'app.compMenu.selectConfigOperBtn', routerLink: { name: 'ComponentSelectConfigOperBtn' } },
        // 触发方式
        { i18nKey: 'app.compMenu.selectConfigTrigger', routerLink: { name: 'ComponentSelectConfigTrigger' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.selectConfigTemplate', routerLink: { name: 'ComponentSelectConfigTemplate' } },
        // 虚拟滚动（大量数据选项）
        { i18nKey: 'app.compMenu.selectConfigScroll', routerLink: { name: 'ComponentSelectConfigScroll' } },
        // 实现人员选择
        { i18nKey: 'app.compMenu.selectConfigUserSelect', routerLink: { name: 'ComponentSelectConfigUserSelect' } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.selectScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.selectNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.selectScrollbarNativeScrollbar', routerLink: { name: 'ComponentSelectScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.selectVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.selectScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentSelectScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.selectPermissionCode', routerLink: { name: 'ComponentSelectPermissionCode' } }
  ]
}
