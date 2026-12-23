import { NavVO } from '@/common/nav'

export const listNavConfig: NavVO = {
  // 列表
  i18nKey: 'app.compNames.list',
  icon: 'vxe-icon-num-list',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'list' } }, keywords: 'vxe-list' },
    {
      // 基础
      i18nKey: 'app.compMenu.listBase',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.listBaseBasics', routerLink: { name: 'ComponentListBaseBasics' } },
        // 尺寸大小
        { i18nKey: 'app.compMenu.listBaseSize', routerLink: { name: 'ComponentListBaseSize' } },
        // 高度
        { i18nKey: 'app.compMenu.listBaseAutoResize', routerLink: { name: 'ComponentListBaseAutoResize' } },
        // 行高度
        { i18nKey: 'app.compMenu.listBaseItemHeight', routerLink: { name: 'ComponentListBaseItemHeight' } },
        // 最大高度
        { i18nKey: 'app.compMenu.listBaseMaxHeight', routerLink: { name: 'ComponentListBaseMaxHeight' } },
        // 内边距
        { i18nKey: 'app.compMenu.listBasePadding', routerLink: { name: 'ComponentListBasePadding' } },
        // 高亮行
        { i18nKey: 'app.compMenu.listBaseHover', routerLink: { name: 'ComponentListBaseHover' } },
        // 显示序号
        { i18nKey: 'app.compMenu.listBaseShowSeq', routerLink: { name: 'ComponentListBaseShowSeq' } },
        // 加载中
        { i18nKey: 'app.compMenu.listBaseLoading', routerLink: { name: 'ComponentListBaseLoading' } },
        // 加载数据
        { i18nKey: 'app.compMenu.listBaseLoadData', routerLink: { name: 'ComponentListBaseLoadData' } },
        // 自定义类名
        { i18nKey: 'app.compMenu.listBaseClassName', routerLink: { name: 'ComponentListBaseClassName' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listBaseEvents', routerLink: { name: 'ComponentListBaseEvents' } }
      ]
    },
    {
      // 当前行
      i18nKey: 'app.compMenu.listCurrentRow',
      children: [
        // 高亮当前行
        { i18nKey: 'app.compMenu.listCurrentBase', routerLink: { name: 'ComponentListCurrentBase' } },
        // 禁用
        { i18nKey: 'app.compMenu.listCurrentCurrentMethod', routerLink: { name: 'ComponentListCurrentCurrentMethod' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listCurrentEvents', routerLink: { name: 'ComponentListCurrentEvents' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.listRadio',
      children: [
        // 单选
        { i18nKey: 'app.compMenu.listRadioBase', routerLink: { name: 'ComponentListRadioBase' } },
        // 手动操作
        { i18nKey: 'app.compMenu.listRadioHandleManual', routerLink: { name: 'ComponentListRadioHandleManual' } },
        // 高亮选择行
        { i18nKey: 'app.compMenu.listRadioHighlight', routerLink: { name: 'ComponentListRadioHighlight' } },
        // 触发方法
        { i18nKey: 'app.compMenu.listRadioTrigger', routerLink: { name: 'ComponentListRadioTrigger' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.listRadioCheckMethod', routerLink: { name: 'ComponentListRadioCheckMethod' } },
        // 是否隐藏
        { i18nKey: 'app.compMenu.listRadioVisibleMethod', routerLink: { name: 'ComponentListRadioVisibleMethod' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listRadioEvents', routerLink: { name: 'ComponentListRadioEvents' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.listCheckbox',
      children: [
        // 多选
        { i18nKey: 'app.compMenu.listCheckboxBase', routerLink: { name: 'ComponentListCheckboxBase' } },
        // 手动操作
        { i18nKey: 'app.compMenu.listCheckboxHandleManual', routerLink: { name: 'ComponentListCheckboxHandleManual' } },
        // 高亮选择行
        { i18nKey: 'app.compMenu.listCheckboxHighlight', routerLink: { name: 'ComponentListCheckboxHighlight' } },
        // 触发方法
        { i18nKey: 'app.compMenu.listCheckboxTrigger', routerLink: { name: 'ComponentListCheckboxTrigger' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.listCheckboxCheckMethod', routerLink: { name: 'ComponentListCheckboxCheckMethod' } },
        // 是否隐藏
        { i18nKey: 'app.compMenu.listCheckboxVisibleMethod', routerLink: { name: 'ComponentListCheckboxVisibleMethod' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listCheckboxEvents', routerLink: { name: 'ComponentListCheckboxEvents' } }
      ]
    },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.listContextMenu',
      children: [
        // 配置菜单
        { i18nKey: 'app.compMenu.listMenuBasics', routerLink: { name: 'ComponentListMenuBasics' } },
        // 前缀与后缀图标
        { i18nKey: 'app.compMenu.listMenuIcon', routerLink: { name: 'ComponentListMenuIcon' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.listMenuDisabled', routerLink: { name: 'ComponentListMenuDisabled' } },
        // 是否显示
        { i18nKey: 'app.compMenu.listMenuVisible', routerLink: { name: 'ComponentListMenuVisible' } },
        // 加载中
        { i18nKey: 'app.compMenu.listMenuLoading', routerLink: { name: 'ComponentListMenuLoading' } },
        // 权限控制
        { i18nKey: 'app.compMenu.listMenuVisibleMethod', routerLink: { name: 'ComponentListMenuVisibleMethod' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listMenuEvents', routerLink: { name: 'ComponentListMenuEvents' } }
      ]
    },
    {
      // 拖拽
      i18nKey: 'app.compMenu.listDrag',
      children: [
        // 拖拽调整行顺序
        { i18nKey: 'app.compMenu.listDragSort', routerLink: { name: 'ComponentListDragSort' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.listDragIcon', routerLink: { name: 'ComponentListDragIcon' } },
        // 拖拽辅助样式
        { i18nKey: 'app.compMenu.listDragShowGuidesStatus', routerLink: { name: 'ComponentListDragShowGuidesStatus' } },
        // 触发方式
        { i18nKey: 'app.compMenu.listDragTrigger', routerLink: { name: 'ComponentListDragTrigger' } },
        // 拖拽事件
        { i18nKey: 'app.compMenu.listDragEvents', routerLink: { name: 'ComponentListDragEvents' } },
        // 自定义提示
        { i18nKey: 'app.compMenu.listDragTooltipMethod', routerLink: { name: 'ComponentListDragTooltipMethod' } },
        // 禁用拖拽按钮
        { i18nKey: 'app.compMenu.listDragDisabledMethod', routerLink: { name: 'ComponentListDragDisabledMethod' } },
        // 拖拽按钮可视
        { i18nKey: 'app.compMenu.listDragVisibleMethod', routerLink: { name: 'ComponentListDragVisibleMethod' } },
        // 拖拽拦截
        { i18nKey: 'app.compMenu.listDragDragMethod', routerLink: { name: 'ComponentListDragDragMethod' } },
        // 跨列表拖拽
        { i18nKey: 'app.compMenu.listDragDragCrossList', routerLink: { name: 'ComponentListDragDragCrossList' } }
      ]
    },
    {
      // 增删行
      i18nKey: 'app.compMenu.listAddRemoveRow',
      children: [
        // 新增行
        { i18nKey: 'app.compMenu.listEditInsert', routerLink: { name: 'ComponentListEditInsert' } },
        // 删除行
        { i18nKey: 'app.compMenu.listEditRemove', routerLink: { name: 'ComponentListEditRemove' } },
        // 增删操作
        { i18nKey: 'app.compMenu.listEditFull', routerLink: { name: 'ComponentListEditFull' } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.listScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.listNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.listScrollbarNativeScrollbar', routerLink: { name: 'ComponentListScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.listVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentListScrollbarUseScrollbarScrollbar' } },
            // 滚动条宽度
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarBarWidth', routerLink: { name: 'ComponentListScrollbarUseScrollbarBarWidth' } },
            // 滚动条颜色
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarBarColor', routerLink: { name: 'ComponentListScrollbarUseScrollbarBarColor' } },
            // 显示位置
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarPosition', routerLink: { name: 'ComponentListScrollbarUseScrollbarPosition' } },
            // 自动隐藏
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarAutoHide', routerLink: { name: 'ComponentListScrollbarUseScrollbarAutoHide' } },
            // 悬浮滚动条
            { i18nKey: 'app.compMenu.listScrollbarUseScrollbarFluentOverlay', routerLink: { name: 'ComponentListScrollbarUseScrollbarFluentOverlay' } }
          ]
        }
      ]
    },
    {
      // 虚拟滚动 - 海量数据
      i18nKey: 'app.compMenu.listVirtualScrollLargeData',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.listScrollBasics', routerLink: { name: 'ComponentListScrollBasics' } },
        // 滚动到指定位置
        { i18nKey: 'app.compMenu.listScrollScrollTo', routerLink: { name: 'ComponentListScrollScrollTo' } },
        // 事件监听
        { i18nKey: 'app.compMenu.listScrollEvents', routerLink: { name: 'ComponentListScrollEvents' } }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.listCustomSlotTemplate',
      children: [
        // 自定义顶部插槽模板
        { i18nKey: 'app.compMenu.listTemplateHeader', routerLink: { name: 'ComponentListTemplateHeader' } },
        // 自定义底部插槽模板
        { i18nKey: 'app.compMenu.listTemplateFooter', routerLink: { name: 'ComponentListTemplateFooter' } },
        // 自定义内容插槽模板
        { i18nKey: 'app.compMenu.listTemplateContent', routerLink: { name: 'ComponentListTemplateContent' } },
        // 自定义默认插槽模板
        { i18nKey: 'app.compMenu.listTemplateDefault', routerLink: { name: 'ComponentListTemplateDefault' } },
        // 自定义右侧插槽模板
        { i18nKey: 'app.compMenu.listTemplateExtra', routerLink: { name: 'ComponentListTemplateExtra' } },
        // 自定义拖拽提示模板
        { i18nKey: 'app.compMenu.listTemplateDragTip', routerLink: { name: 'ComponentListTemplateDragTip' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.listFeatureExamples',
      children: [
        // 纵向虚拟列表
        { i18nKey: 'app.compMenu.listOtherVn', routerLink: { name: 'ComponentListOtherVn' } },
        // 实现轻量级虚拟表格
        { i18nKey: 'app.compMenu.listOtherTable', routerLink: { name: 'ComponentListOtherTable' } },
        // 实现列表穿梭框选择
        { i18nKey: 'app.compMenu.listOtherListTransfer', routerLink: { name: 'ComponentListOtherListTransfer' } },
        // 实现栅格化列表
        { i18nKey: 'app.compMenu.listOtherListMultiCol', routerLink: { name: 'ComponentListOtherListMultiCol' } }
      ]
    }
  ]
}
