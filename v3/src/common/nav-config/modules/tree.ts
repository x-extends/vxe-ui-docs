import { NavVO } from '@/common/nav'

export const treeNavConfig: NavVO = {
  // Tree 树
  i18nKey: 'app.compNames.tree',
  icon: 'vxe-icon-grouping',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'tree' } } },
    {
      // 基础
      i18nKey: 'app.compMenu.treeBase',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.treeBaseBasics', routerLink: { name: 'ComponentTreeBaseBasics' } },
        // 尺寸大小
        { i18nKey: 'app.compMenu.treeBaseSize', routerLink: { name: 'ComponentTreeBaseSize' } },
        // 层级结构
        { i18nKey: 'app.compMenu.treeBaseHierarchy', routerLink: { name: 'ComponentTreeBaseHierarchy' } },
        // 平级结构
        { i18nKey: 'app.compMenu.treeBaseLeveling', routerLink: { name: 'ComponentTreeBaseLeveling' } },
        // 空数据
        { i18nKey: 'app.compMenu.treeBaseEmptyText', routerLink: { name: 'ComponentTreeBaseEmptyText' } },
        // 高度
        { i18nKey: 'app.compMenu.treeBaseHeight', routerLink: { name: 'ComponentTreeBaseHeight' } },
        // 加载中
        { i18nKey: 'app.compMenu.treeBaseLoading', routerLink: { name: 'ComponentTreeBaseLoading' } },
        // 自定义字段
        { i18nKey: 'app.compMenu.treeBaseField', routerLink: { name: 'ComponentTreeBaseField' } },
        // 触发方式
        { i18nKey: 'app.compMenu.treeBaseTrigger', routerLink: { name: 'ComponentTreeBaseTrigger' } },
        // 隐藏图标
        { i18nKey: 'app.compMenu.treeBaseShowIcon', routerLink: { name: 'ComponentTreeBaseShowIcon' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.treeBaseIcon', routerLink: { name: 'ComponentTreeBaseIcon' } },
        // 手风琴展开效果
        { i18nKey: 'app.compMenu.treeBaseAccordion', routerLink: { name: 'ComponentTreeBaseAccordion' } },
        // 默认展开全部节点
        { i18nKey: 'app.compMenu.treeBaseExpandAll', routerLink: { name: 'ComponentTreeBaseExpandAll' } },
        // 默认展开指定节点
        { i18nKey: 'app.compMenu.treeBaseExpandNodeKeys', routerLink: { name: 'ComponentTreeBaseExpandNodeKeys' } }
      ]
    },
    {
      // 溢出隐藏
      i18nKey: 'app.compMenu.treeOverflowHidden',
      children: [
        // 文本超出提示
        { i18nKey: 'app.compMenu.treeTooltipBasics', routerLink: { name: 'ComponentTreeTooltipBasics' } },
        // 鼠标可进入
        { i18nKey: 'app.compMenu.treeTooltipEnterable', routerLink: { name: 'ComponentTreeTooltipEnterable' } },
        // 显示全部提示
        { i18nKey: 'app.compMenu.treeTooltipShowAll', routerLink: { name: 'ComponentTreeTooltipShowAll' } },
        // 自定义显示内容
        { i18nKey: 'app.compMenu.treeTooltipContentMethod', routerLink: { name: 'ComponentTreeTooltipContentMethod' } }
      ]
    },
    {
      // 自定义根节点
      i18nKey: 'app.compMenu.treeCustomRootNode',
      children: [
        // 指定根节点的父级节点
        { i18nKey: 'app.compMenu.treeRootNodeRootParentValue', routerLink: { name: 'ComponentTreeRootNodeRootParentValue' } },
        // 指定根节点
        { i18nKey: 'app.compMenu.treeRootNodeRootValues', routerLink: { name: 'ComponentTreeRootNodeRootValues' } }
      ]
    },
    {
      // 高亮节点
      i18nKey: 'app.compMenu.treeHighlightNode',
      children: [
        // 当前节点
        { i18nKey: 'app.compMenu.treeCurrentBase', routerLink: { name: 'ComponentTreeCurrentBase' } },
        // 触发方式
        { i18nKey: 'app.compMenu.treeCurrentTrigger', routerLink: { name: 'ComponentTreeCurrentTrigger' } },
        // 禁用
        { i18nKey: 'app.compMenu.treeCurrentCurrentMethod', routerLink: { name: 'ComponentTreeCurrentCurrentMethod' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.treeRadio',
      children: [
        // 单选
        { i18nKey: 'app.compMenu.treeRadioBase', routerLink: { name: 'ComponentTreeRadioBase' } },
        // 手动操作
        { i18nKey: 'app.compMenu.treeRadioHandleManual', routerLink: { name: 'ComponentTreeRadioHandleManual' } },
        // 高亮选中节点
        { i18nKey: 'app.compMenu.treeRadioHighlight', routerLink: { name: 'ComponentTreeRadioHighlight' } },
        // 默认选中
        { i18nKey: 'app.compMenu.treeRadioDefaultSelect', routerLink: { name: 'ComponentTreeRadioDefaultSelect' } },
        // 禁用
        { i18nKey: 'app.compMenu.treeRadioCheckMethod', routerLink: { name: 'ComponentTreeRadioCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.treeRadioVisibleMethod', routerLink: { name: 'ComponentTreeRadioVisibleMethod' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.treeRadioTemplate', routerLink: { name: 'ComponentTreeRadioTemplate' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.treeCheckbox',
      children: [
        // 多选
        { i18nKey: 'app.compMenu.treeCheckboxBase', routerLink: { name: 'ComponentTreeCheckboxBase' } },
        // 手动操作
        { i18nKey: 'app.compMenu.treeCheckboxHandleManual', routerLink: { name: 'ComponentTreeCheckboxHandleManual' } },
        // 高亮选中节点
        { i18nKey: 'app.compMenu.treeCheckboxHighlight', routerLink: { name: 'ComponentTreeCheckboxHighlight' } },
        // 默认选中
        { i18nKey: 'app.compMenu.treeCheckboxDefaultSelect', routerLink: { name: 'ComponentTreeCheckboxDefaultSelect' } },
        // 节点不关联
        { i18nKey: 'app.compMenu.treeCheckboxCheckStrictly', routerLink: { name: 'ComponentTreeCheckboxCheckStrictly' } },
        // 禁用
        { i18nKey: 'app.compMenu.treeCheckboxCheckMethod', routerLink: { name: 'ComponentTreeCheckboxCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.treeCheckboxVisibleMethod', routerLink: { name: 'ComponentTreeCheckboxVisibleMethod' } },
        // 自定义节点字体颜色
        { i18nKey: 'app.compMenu.treeCheckboxColor', routerLink: { name: 'ComponentTreeCheckboxColor' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.treeCheckboxTemplate', routerLink: { name: 'ComponentTreeCheckboxTemplate' } }
      ]
    },
    {
      // 连接线
      i18nKey: 'app.compMenu.treeConnectionLine',
      children: [
        // 连接线
        { i18nKey: 'app.compMenu.treeLineShowLine', routerLink: { name: 'ComponentTreeLineShowLine' } },
        // 节点缩进
        { i18nKey: 'app.compMenu.treeLineIndent', routerLink: { name: 'ComponentTreeLineIndent' } },
        // 线宽度
        { i18nKey: 'app.compMenu.treeLineWidth', routerLink: { name: 'ComponentTreeLineWidth' } },
        // 线样式类型
        { i18nKey: 'app.compMenu.treeLineType', routerLink: { name: 'ComponentTreeLineType' } },
        // 线颜色
        { i18nKey: 'app.compMenu.treeLineColor', routerLink: { name: 'ComponentTreeLineColor' } }
      ]
    },
    {
      // 排序
      i18nKey: 'app.compMenu.treeSort',
      children: [
        // 排序
        { i18nKey: 'app.compMenu.treeSortDefaultSort', routerLink: { name: 'ComponentTreeSortDefaultSort' } },
        // 多字段排序
        { i18nKey: 'app.compMenu.treeSortMultiSort', routerLink: { name: 'ComponentTreeSortMultiSort' } },
        // 自定义排序方法
        { i18nKey: 'app.compMenu.treeSortSortMethod', routerLink: { name: 'ComponentTreeSortSortMethod' } }
      ]
    },
    {
      // 搜索
      i18nKey: 'app.compMenu.treeSearch',
      children: [
        // 过滤节点
        { i18nKey: 'app.compMenu.treeSearchFilterValue', routerLink: { name: 'ComponentTreeSearchFilterValue' } },
        // 自定义过滤方法
        { i18nKey: 'app.compMenu.treeSearchFilterMethod', routerLink: { name: 'ComponentTreeSearchFilterMethod' } },
        // 实现关键字高亮
        { i18nKey: 'app.compMenu.treeSearchLight', routerLink: { name: 'ComponentTreeSearchLight' } }
      ]
    },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.treeContextMenu',
      children: [
        // 配置菜单
        { i18nKey: 'app.compMenu.treeMenuBasics', routerLink: { name: 'ComponentTreeMenuBasics' } },
        // 前缀与后缀
        { i18nKey: 'app.compMenu.treeMenuIcon', routerLink: { name: 'ComponentTreeMenuIcon' } },
        // 是否禁用
        { i18nKey: 'app.compMenu.treeMenuDisabled', routerLink: { name: 'ComponentTreeMenuDisabled' } },
        // 是否显示
        { i18nKey: 'app.compMenu.treeMenuVisible', routerLink: { name: 'ComponentTreeMenuVisible' } },
        // 异步加载中
        { i18nKey: 'app.compMenu.treeMenuLoading', routerLink: { name: 'ComponentTreeMenuLoading' } },
        // 权限控制
        { i18nKey: 'app.compMenu.treeMenuVisibleMethod', routerLink: { name: 'ComponentTreeMenuVisibleMethod' } }
      ]
    },
    {
      // 拖拽
      i18nKey: 'app.compMenu.treeDrag',
      children: [
        // 拖拽调整节点顺序
        { i18nKey: 'app.compMenu.treeDragSort', routerLink: { name: 'ComponentTreeDragSort' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.treeDragIcon', routerLink: { name: 'ComponentTreeDragIcon' } },
        // 拖拽辅助样式
        { i18nKey: 'app.compMenu.treeDragShowGuidesStatus', routerLink: { name: 'ComponentTreeDragShowGuidesStatus' } },
        // 触发方式
        { i18nKey: 'app.compMenu.treeDragTrigger', routerLink: { name: 'ComponentTreeDragTrigger' } },
        // 拖拽事件
        { i18nKey: 'app.compMenu.treeDragEvents', routerLink: { name: 'ComponentTreeDragEvents' } },
        // 自定义提示
        { i18nKey: 'app.compMenu.treeDragTooltipMethod', routerLink: { name: 'ComponentTreeDragTooltipMethod' } },
        // 禁用拖拽按钮
        { i18nKey: 'app.compMenu.treeDragDisabledMethod', routerLink: { name: 'ComponentTreeDragDisabledMethod' } },
        // 拖拽按钮可视
        { i18nKey: 'app.compMenu.treeDragVisibleMethod', routerLink: { name: 'ComponentTreeDragVisibleMethod' } },
        // 同层级拖拽
        { i18nKey: 'app.compMenu.treeDragPeerDrag', routerLink: { name: 'ComponentTreeDragPeerDrag' } },
        // 跨层级拖拽
        { i18nKey: 'app.compMenu.treeDragCossDrag', routerLink: { name: 'ComponentTreeDragCossDrag' } },
        // 自己拖拽给自己子级
        { i18nKey: 'app.compMenu.treeDragSelfToChildDrag', routerLink: { name: 'ComponentTreeDragSelfToChildDrag' } },
        // 拖拽转成子节点
        { i18nKey: 'app.compMenu.treeDragToChildDrag', routerLink: { name: 'ComponentTreeDragToChildDrag' } },
        // 拖拽拦截
        { i18nKey: 'app.compMenu.treeDragDragMethod', routerLink: { name: 'ComponentTreeDragDragMethod' } },
        // 懒加载
        { i18nKey: 'app.compMenu.treeDragLazy', routerLink: { name: 'ComponentTreeDragLazy' } },
        // 跨树拖拽
        { i18nKey: 'app.compMenu.treeDragCossTree', routerLink: { name: 'ComponentTreeDragCossTree' } }
      ]
    },
    {
      // 懒加载
      i18nKey: 'app.compMenu.treeLazyLoad',
      children: [
        // 懒加载子节点
        { i18nKey: 'app.compMenu.treeLazyLoadMethod', routerLink: { name: 'ComponentTreeLazyLoadMethod' } },
        // 加载失败
        { i18nKey: 'app.compMenu.treeLazyError', routerLink: { name: 'ComponentTreeLazyError' } },
        // 显示连接线
        { i18nKey: 'app.compMenu.treeLazyShowLine', routerLink: { name: 'ComponentTreeLazyShowLine' } }
      ]
    },
    {
      // 增删节点
      i18nKey: 'app.compMenu.treeAddRemoveNode',
      children: [
        // 新增节点
        { i18nKey: 'app.compMenu.treeEditInsert', routerLink: { name: 'ComponentTreeEditInsert' } },
        // 删除节点
        { i18nKey: 'app.compMenu.treeEditRemove', routerLink: { name: 'ComponentTreeEditRemove' } },
        // 增删操作
        { i18nKey: 'app.compMenu.treeEditFull', routerLink: { name: 'ComponentTreeEditFull' } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.treeScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.treeNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.treeScrollbarNativeScrollbar', routerLink: { name: 'ComponentTreeScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.treeVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarScrollbar' } },
            // 滚动条宽度
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarBarWidth', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarBarWidth' } },
            // 滚动条颜色
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarBarColor', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarBarColor' } },
            // 显示位置
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarPosition', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarPosition' } },
            // 自动隐藏
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarAutoHide', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarAutoHide' } },
            // 悬浮滚动条
            { i18nKey: 'app.compMenu.treeScrollbarUseScrollbarFluentOverlay', routerLink: { name: 'ComponentTreeScrollbarUseScrollbarFluentOverlay' } }
          ]
        }
      ]
    },
    {
      // 虚拟滚动 - 海量数据
      i18nKey: 'app.compMenu.treeVirtualScrollLargeData',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.treeScrollBasics', routerLink: { name: 'ComponentTreeScrollBasics' } },
        // 连接线
        { i18nKey: 'app.compMenu.treeScrollLine', routerLink: { name: 'ComponentTreeScrollLine' } },
        // 函数式加载
        { i18nKey: 'app.compMenu.treeScrollLoadData', routerLink: { name: 'ComponentTreeScrollLoadData' } },
        // 滚动到指定位置
        { i18nKey: 'app.compMenu.treeScrollScrollTo', routerLink: { name: 'ComponentTreeScrollScrollTo' } }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.treeCustomSlotTemplate',
      children: [
        // 自定义标题模板
        { i18nKey: 'app.compMenu.treeTemplateTitle', routerLink: { name: 'ComponentTreeTemplateTitle' } },
        // 自定义图标模板
        { i18nKey: 'app.compMenu.treeTemplateIcon', routerLink: { name: 'ComponentTreeTemplateIcon' } },
        // 自定义右侧模板
        { i18nKey: 'app.compMenu.treeTemplateExtra', routerLink: { name: 'ComponentTreeTemplateExtra' } },
        // 自定义头部模板
        { i18nKey: 'app.compMenu.treeTemplateHeader', routerLink: { name: 'ComponentTreeTemplateHeader' } },
        // 自定义尾部模板
        { i18nKey: 'app.compMenu.treeTemplateFooter', routerLink: { name: 'ComponentTreeTemplateFooter' } },
        // 自定义空数据模板
        { i18nKey: 'app.compMenu.treeTemplateEmpty', routerLink: { name: 'ComponentTreeTemplateEmpty' } },
        // 自定义拖拽提示模板
        { i18nKey: 'app.compMenu.treeTemplateDragTip', routerLink: { name: 'ComponentTreeTemplateDragTip' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.treeFeatureExamples',
      children: [
        // 实现右侧下拉按钮
        { i18nKey: 'app.compMenu.treeOtherExtra', routerLink: { name: 'ComponentTreeOtherExtra' } },
        // 滚动到节点
        { i18nKey: 'app.compMenu.treeOtherScrollTo', routerLink: { name: 'ComponentTreeOtherScrollTo' } },
        // 实现树穿梭框选择
        { i18nKey: 'app.compMenu.treeOtherTreeTransfer', routerLink: { name: 'ComponentTreeOtherTreeTransfer' } }
      ]
    }
  ]
}
