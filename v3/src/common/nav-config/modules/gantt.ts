import { NavVO } from '@/common/nav'

export const ganttNavConfig: NavVO = {
  // 甘特图
  i18nKey: 'app.compNames.gantt',
  icon: 'vxe-icon-chart-gantt',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'gantt' } }, keywords: 'vxe-gantt' },
    {
      // 基础
      i18nKey: 'app.compMenu.ganttBase',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.ganttBaseSize', routerLink: { name: 'ComponentGanttBaseSize' } },
        // 自定义字段
        { i18nKey: 'app.compMenu.ganttBaseField', routerLink: { name: 'ComponentGanttBaseField' } },
        // 数据格式
        { i18nKey: 'app.compMenu.ganttBaseData', routerLink: { name: 'ComponentGanttBaseData' } },
        // 日期解析格式
        { i18nKey: 'app.compMenu.ganttBaseDate', routerLink: { name: 'ComponentGanttBaseDate' } },
        // 表格宽度
        { i18nKey: 'app.compMenu.ganttBaseTableWidth', routerLink: { name: 'ComponentGanttBaseTableWidth' } },
        // 边框
        { i18nKey: 'app.compMenu.ganttBaseBorder', routerLink: { name: 'ComponentGanttBaseBorder' } },
        // 斑马线样式
        { i18nKey: 'app.compMenu.ganttBaseStripe', routerLink: { name: 'ComponentGanttBaseStripe' } },
        // 拖拽调整列宽
        { i18nKey: 'app.compMenu.ganttBaseResizable', routerLink: { name: 'ComponentGanttBaseResizable' } },
        // 拖拽调整行高
        { i18nKey: 'app.compMenu.ganttBaseResizableHeight', routerLink: { name: 'ComponentGanttBaseResizableHeight' } },
        // 拖拽调整视图宽度
        { i18nKey: 'app.compMenu.ganttBaseResize', routerLink: { name: 'ComponentGanttBaseResize' } },
        // 表格响应式高度
        { i18nKey: 'app.compMenu.ganttBaseAutoHeight', routerLink: { name: 'ComponentGanttBaseAutoHeight' } },
        // 冻结列
        { i18nKey: 'app.compMenu.ganttBaseFixed', routerLink: { name: 'ComponentGanttBaseFixed' } },
        // 分组表头
        { i18nKey: 'app.compMenu.ganttBaseGroup', routerLink: { name: 'ComponentGanttBaseGroup' } },
        // 排序
        { i18nKey: 'app.compMenu.ganttBaseSort', routerLink: { name: 'ComponentGanttBaseSort' } },
        // 筛选
        { i18nKey: 'app.compMenu.ganttBaseFilter', routerLink: { name: 'ComponentGanttBaseFilter' } },
        // 加载中
        { i18nKey: 'app.compMenu.ganttBaseLoading', routerLink: { name: 'ComponentGanttBaseLoading' } },
        // 表格高度
        { i18nKey: 'app.compMenu.ganttBaseHeight', routerLink: { name: 'ComponentGanttBaseHeight' } },
        // 表格最大高度
        { i18nKey: 'app.compMenu.ganttBaseMaxHeight', routerLink: { name: 'ComponentGanttBaseMaxHeight' } },
        // 表格最小高度
        { i18nKey: 'app.compMenu.ganttBaseMinHeight', routerLink: { name: 'ComponentGanttBaseMinHeight' } },
        // 设置列宽
        { i18nKey: 'app.compMenu.ganttBaseWidth', routerLink: { name: 'ComponentGanttBaseWidth' } },
        // 设置小列列宽
        { i18nKey: 'app.compMenu.ganttBaseMinWidth', routerLink: { name: 'ComponentGanttBaseMinWidth' } },
        // 设置最大列宽
        { i18nKey: 'app.compMenu.ganttBaseMaxWidth', routerLink: { name: 'ComponentGanttBaseMaxWidth' } },
        // 冻结表头和列
        { i18nKey: 'app.compMenu.ganttBaseFixedFull', routerLink: { name: 'ComponentGanttBaseFixedFull' } },
        // 隐藏表头
        { i18nKey: 'app.compMenu.ganttBaseHeader', routerLink: { name: 'ComponentGanttBaseHeader' } },
        // 格式化内容
        { i18nKey: 'app.compMenu.ganttBaseFormat', routerLink: { name: 'ComponentGanttBaseFormat' } },
        // HTML 类型
        { i18nKey: 'app.compMenu.ganttBaseHtml', routerLink: { name: 'ComponentGanttBaseHtml' } },
        // 空数据提示
        { i18nKey: 'app.compMenu.ganttBaseEmpty', routerLink: { name: 'ComponentGanttBaseEmpty' } },
        // 加载数据
        { i18nKey: 'app.compMenu.ganttBaseLoadData', routerLink: { name: 'ComponentGanttBaseLoadData' } },
        // 列配置
        { i18nKey: 'app.compMenu.ganttBaseColumns', routerLink: { name: 'ComponentGanttBaseColumns' } },
        // 行主键
        { i18nKey: 'app.compMenu.ganttBaseRowKey', routerLink: { name: 'ComponentGanttBaseRowKey' } },
        // 对齐方式
        { i18nKey: 'app.compMenu.ganttBaseAlign', routerLink: { name: 'ComponentGanttBaseAlign' } },
        // 动态样式
        { i18nKey: 'app.compMenu.ganttBaseDynamicStyle', routerLink: { name: 'ComponentGanttBaseDynamicStyle' } },
        // 单元格样式
        { i18nKey: 'app.compMenu.ganttBaseStyle', routerLink: { name: 'ComponentGanttBaseStyle' } },
        // 标题前缀图标
        { i18nKey: 'app.compMenu.ganttBaseTitlePrefix', routerLink: { name: 'ComponentGanttBaseTitlePrefix' } },
        // 标题后缀图标
        { i18nKey: 'app.compMenu.ganttBaseTitleSuffix', routerLink: { name: 'ComponentGanttBaseTitleSuffix' } },
        // 文本提示
        { i18nKey: 'app.compMenu.ganttBaseTooltip', routerLink: { name: 'ComponentGanttBaseTooltip' } },
        // 数据表格列
        { i18nKey: 'app.compMenu.ganttBaseGetColumn', routerLink: { name: 'ComponentGanttBaseGetColumn' } },
        // 获取表格数据
        { i18nKey: 'app.compMenu.ganttBaseGetData', routerLink: { name: 'ComponentGanttBaseGetData' } },
        // 高亮列
        { i18nKey: 'app.compMenu.ganttBaseCurrentColumn', routerLink: { name: 'ComponentGanttBaseCurrentColumn' } },
        // 序号
        { i18nKey: 'app.compMenu.ganttBaseSeq', routerLink: { name: 'ComponentGanttBaseSeq' } },
        // 基础
        { i18nKey: 'app.compMenu.ganttBaseBasic', routerLink: { name: 'ComponentGanttBaseBasic' } },
        // 完整案例
        { i18nKey: 'app.compMenu.ganttBaseFull', routerLink: { name: 'ComponentGanttBaseFull' } },
        // 自适应列宽
        { i18nKey: 'app.compMenu.ganttBaseAutoWidth', routerLink: { name: 'ComponentGanttBaseAutoWidth' } },
        // 设置列高
        { i18nKey: 'app.compMenu.ganttBaseColumnHeight', routerLink: { name: 'ComponentGanttBaseColumnHeight' } },
        // 圆角
        { i18nKey: 'app.compMenu.ganttBaseRound', routerLink: { name: 'ComponentGanttBaseRound' } },
        // 隐藏列
        { i18nKey: 'app.compMenu.ganttBaseVisible', routerLink: { name: 'ComponentGanttBaseVisible' } }
      ]
    },
    {
      // 此刻线
      i18nKey: 'app.compMenu.ganttNowLine',
      children: [
        // 高亮此刻线
        { i18nKey: 'app.compMenu.ganttNowLineShowNowLine', routerLink: { name: 'ComponentGanttNowLineShowNowLine' } },
        // 线颜色
        { i18nKey: 'app.compMenu.ganttNowLineColor', routerLink: { name: 'ComponentGanttNowLineColor' } },
        // 线宽度
        { i18nKey: 'app.compMenu.ganttNowLineWidth', routerLink: { name: 'ComponentGanttNowLineWidth' } },
        // 显示方式
        { i18nKey: 'app.compMenu.ganttNowLineMode', routerLink: { name: 'ComponentGanttNowLineMode' } }
      ]
    },
    {
      // 任务条
      i18nKey: 'app.compMenu.ganttTaskBar',
      children: [
        // 显示进度
        { i18nKey: 'app.compMenu.ganttTaskBarShowProgress', routerLink: { name: 'ComponentGanttTaskBarShowProgress' } },
        // 显示标题
        { i18nKey: 'app.compMenu.ganttTaskBarShowContent', routerLink: { name: 'ComponentGanttTaskBarShowContent' } },
        // 圆角
        { i18nKey: 'app.compMenu.ganttTaskBarRound', routerLink: { name: 'ComponentGanttTaskBarRound' } },
        // 颜色
        { i18nKey: 'app.compMenu.ganttTaskBarBarColor', routerLink: { name: 'ComponentGanttTaskBarBarColor' } },
        // 提示信息
        { i18nKey: 'app.compMenu.ganttTaskBarShowTooltip', routerLink: { name: 'ComponentGanttTaskBarShowTooltip' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义任务条内容
            { i18nKey: 'app.compMenu.ganttTaskBarTemplateTaskBar', routerLink: { name: 'ComponentGanttTaskBarTemplateTaskBar' } },
            // 自定义任务条提示
            { i18nKey: 'app.compMenu.ganttTaskBarTemplateTaskBarTip', routerLink: { name: 'ComponentGanttTaskBarTemplateTaskBarTip' } }
          ]
        }
      ]
    },
    {
      // 任务视图
      i18nKey: 'app.compMenu.ganttTaskView',
      children: [
        // 网格样式
        { i18nKey: 'app.compMenu.ganttTaskViewGridding', routerLink: { name: 'ComponentGanttTaskViewGridding' } },
        // 边框
        { i18nKey: 'app.compMenu.ganttTaskViewBorder', routerLink: { name: 'ComponentGanttTaskViewBorder' } },
        // 单元格宽度
        { i18nKey: 'app.compMenu.ganttTaskViewCellWidth', routerLink: { name: 'ComponentGanttTaskViewCellWidth' } },
        // 行样式
        { i18nKey: 'app.compMenu.ganttTaskViewRowStyle', routerLink: { name: 'ComponentGanttTaskViewRowStyle' } },
        // 行附加 className
        { i18nKey: 'app.compMenu.ganttTaskViewRowClass', routerLink: { name: 'ComponentGanttTaskViewRowClass' } },
        // 单元格样式
        { i18nKey: 'app.compMenu.ganttTaskViewCellStyle', routerLink: { name: 'ComponentGanttTaskViewCellStyle' } },
        // 单元格附加 className
        { i18nKey: 'app.compMenu.ganttTaskViewCellClass', routerLink: { name: 'ComponentGanttTaskViewCellClass' } }
      ]
    },
    {
      // 折叠面板
      i18nKey: 'app.compMenu.ganttCollapsePanel',
      children: [
        // 允许折叠面板
        { i18nKey: 'app.compMenu.ganttTaskSplitShowCollapse', routerLink: { name: 'ComponentGanttTaskSplitShowCollapse' } },
        // 显示折叠按钮
        { i18nKey: 'app.compMenu.ganttTaskSplitCollapseBtn', routerLink: { name: 'ComponentGanttTaskSplitCollapseBtn' } },
        // 拖拽调整宽度
        { i18nKey: 'app.compMenu.ganttTaskSplitResize', routerLink: { name: 'ComponentGanttTaskSplitResize' } },
        // 显示动画效果
        { i18nKey: 'app.compMenu.ganttTaskSplitAnimation', routerLink: { name: 'ComponentGanttTaskSplitAnimation' } }
      ]
    },
    {
      // 单元格配置
      i18nKey: 'app.compMenu.ganttCellConfig',
      children: [
        // 设置单元格边距
        { i18nKey: 'app.compMenu.ganttCellPadding', routerLink: { name: 'ComponentGanttCellPadding' } },
        // 设置行高
        { i18nKey: 'app.compMenu.ganttCellHeight', routerLink: { name: 'ComponentGanttCellHeight' } }
      ]
    },
    {
      // 单元格合并
      i18nKey: 'app.compMenu.ganttCellMerge',
      children: [
        // 将多行进行合并
        { i18nKey: 'app.compMenu.ganttMergeRow', routerLink: { name: 'ComponentGanttMergeRow' } },
        // 将多列进行合并
        { i18nKey: 'app.compMenu.ganttMergeColumn', routerLink: { name: 'ComponentGanttMergeColumn' } },
        // 表头合并
        { i18nKey: 'app.compMenu.ganttMergeHeader', routerLink: { name: 'ComponentGanttMergeHeader' } }
      ]
    },
    {
      // 单元格 - 渲染 - 配置式
      i18nKey: 'app.compMenu.ganttCellRender',
      children: [
        // FormatNumberInput 格式化数值
        { i18nKey: 'app.compMenu.ganttCellRenderFormatNumberInput', routerLink: { name: 'ComponentGanttCellRenderFormatNumberInput' } },
        // FormatSelect 格式化列表选项
        { i18nKey: 'app.compMenu.ganttCellRenderFormatOption', routerLink: { name: 'ComponentGanttCellRenderFormatOption' } },
        // FormatTreeSelect 格式化树选项
        { i18nKey: 'app.compMenu.ganttCellRenderFormatTree', routerLink: { name: 'ComponentGanttCellRenderFormatTree' } },
        // VxeText 文本
        { i18nKey: 'app.compMenu.ganttCellRenderVxeText', routerLink: { name: 'ComponentGanttCellRenderVxeText' } },
        // VxeLink 链接
        { i18nKey: 'app.compMenu.ganttCellRenderVxeLink', routerLink: { name: 'ComponentGanttCellRenderVxeLink' } },
        // VxeSwitch 开关
        { i18nKey: 'app.compMenu.ganttCellRenderVxeSwitch', routerLink: { name: 'ComponentGanttCellRenderVxeSwitch' } },
        // VxeRadioGroup 单选组
        { i18nKey: 'app.compMenu.ganttCellRenderVxeRadioGroup', routerLink: { name: 'ComponentGanttCellRenderVxeRadioGroup' } },
        // VxeCheckbox 复选框
        { i18nKey: 'app.compMenu.ganttCellRenderVxeCheckbox', routerLink: { name: 'ComponentGanttCellRenderVxeCheckbox' } },
        // VxeCheckboxGroup 复选组
        { i18nKey: 'app.compMenu.ganttCellRenderVxeCheckboxGroup', routerLink: { name: 'ComponentGanttCellRenderVxeCheckboxGroup' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.ganttCellRenderVxeButton', routerLink: { name: 'ComponentGanttCellRenderVxeButton' } },
        // VxeButtonGroup 按钮组
        { i18nKey: 'app.compMenu.ganttCellRenderVxeButtonGroup', routerLink: { name: 'ComponentGanttCellRenderVxeButtonGroup' } },
        // VxeImage 图片
        { i18nKey: 'app.compMenu.ganttCellRenderVxeImage', routerLink: { name: 'ComponentGanttCellRenderVxeImage' } },
        // VxeImageGroup 图片组
        { i18nKey: 'app.compMenu.ganttCellRenderVxeImageGroup', routerLink: { name: 'ComponentGanttCellRenderVxeImageGroup' } },
        // VxeTextEllipsis 多行文本溢出省略
        { i18nKey: 'app.compMenu.ganttCellRenderVxeTextEllipsis', routerLink: { name: 'ComponentGanttCellRenderVxeTextEllipsis' } },
        // VxeRate 评分
        { i18nKey: 'app.compMenu.ganttCellRenderVxeRate', routerLink: { name: 'ComponentGanttCellRenderVxeRate' } },
        // VxeUpload 上传
        { i18nKey: 'app.compMenu.ganttCellRenderVxeUpload', routerLink: { name: 'ComponentGanttCellRenderVxeUpload' } },
        // VxeSlider 滑块
        { i18nKey: 'app.compMenu.ganttCellRenderVxeSlider', routerLink: { name: 'ComponentGanttCellRenderVxeSlider' } },
        // 实现全部单元格可编辑
        { i18nKey: 'app.compMenu.ganttCellRenderAllEdit', routerLink: { name: 'ComponentGanttCellRenderAllEdit' } }
      ]
    },
    {
      // 单元格 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.ganttCellTemplate',
      children: [
        // VxeText 文本
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeText', routerLink: { name: 'ComponentGanttCellTemplateVxeText' } },
        // VxeLink 链接
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeLink', routerLink: { name: 'ComponentGanttCellTemplateVxeLink' } },
        // VxeTag 标签
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeTag', routerLink: { name: 'ComponentGanttCellTemplateVxeTag' } },
        // VxeCheckbox 复选框
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeCheckbox', routerLink: { name: 'ComponentGanttCellTemplateVxeCheckbox' } },
        // VxeCheckboxGroup 复选组
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeCheckboxGroup', routerLink: { name: 'ComponentGanttCellTemplateVxeCheckboxGroup' } },
        // VxeSwitch 开关
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeSwitch', routerLink: { name: 'ComponentGanttCellTemplateVxeSwitch' } },
        // VxeButtonGroup 按钮组
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeButtonGroup', routerLink: { name: 'ComponentGanttCellTemplateVxeButtonGroup' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeButton', routerLink: { name: 'ComponentGanttCellTemplateVxeButton' } },
        // VxeImage 图片
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeImage', routerLink: { name: 'ComponentGanttCellTemplateVxeImage' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeInput', routerLink: { name: 'ComponentGanttCellTemplateVxeInput' } },
        // VxeTextarea 文本域
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeTextarea', routerLink: { name: 'ComponentGanttCellTemplateVxeTextarea' } },
        // VxeUpload 上传
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeUpload', routerLink: { name: 'ComponentGanttCellTemplateVxeUpload' } },
        // VxeModal 弹窗
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeModal', routerLink: { name: 'ComponentGanttCellTemplateVxeModal' } },
        // VxeDrawer 抽屉
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeDrawer', routerLink: { name: 'ComponentGanttCellTemplateVxeDrawer' } },
        // VxeImageGroup 图片组
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeImageGroup', routerLink: { name: 'ComponentGanttCellTemplateVxeImageGroup' } },
        // VxeRadioGroup 单选组
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeRadioGroup', routerLink: { name: 'ComponentGanttCellTemplateVxeRadioGroup' } },
        // VxeRate 评分
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeRate', routerLink: { name: 'ComponentGanttCellTemplateVxeRate' } },
        // VxeSlider 滑块
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeSlider', routerLink: { name: 'ComponentGanttCellTemplateVxeSlider' } },
        // VxeTextEllipsis 文本溢出省略
        { i18nKey: 'app.compMenu.ganttCellTemplateVxeTextEllipsis', routerLink: { name: 'ComponentGanttCellTemplateVxeTextEllipsis' } },
        // 实现全部单元格可编辑
        { i18nKey: 'app.compMenu.ganttCellTemplateAllEdit', routerLink: { name: 'ComponentGanttCellTemplateAllEdit' } }
      ]
    },
    {
      // 单元格提示
      i18nKey: 'app.compMenu.ganttCellTip',
      children: [
        // 默认提示方式
        { i18nKey: 'app.compMenu.ganttCellTipMode', routerLink: { name: 'ComponentGanttCellTipMode' } },
        // 自定义单元格提示
        { i18nKey: 'app.compMenu.ganttCellTipShowAll', routerLink: { name: 'ComponentGanttCellTipShowAll' } },
        // 自定义宽高
        { i18nKey: 'app.compMenu.ganttCellTipWh', routerLink: { name: 'ComponentGanttCellTipWh' } }
      ]
    },
    {
      // 允许调整列宽
      i18nKey: 'app.compMenu.ganttColResizable',
      children: [
        // 拖拽模式
        { i18nKey: 'app.compMenu.ganttColResizableMode', routerLink: { name: 'ComponentGanttColResizableMode' } },
        // 分组列头
        { i18nKey: 'app.compMenu.ganttColResizableGroup', routerLink: { name: 'ComponentGanttColResizableGroup' } },
        // 冻结列
        { i18nKey: 'app.compMenu.ganttColResizableFixed', routerLink: { name: 'ComponentGanttColResizableFixed' } },
        // 双击自适应列宽
        { i18nKey: 'app.compMenu.ganttColResizableDblclickAutoWidth', routerLink: { name: 'ComponentGanttColResizableDblclickAutoWidth' } },
        // 所有单元格可拖拽
        { i18nKey: 'app.compMenu.ganttColResizableAllColumnDrag', routerLink: { name: 'ComponentGanttColResizableAllColumnDrag' } },
        // 限制拖拽最小列宽
        { i18nKey: 'app.compMenu.ganttColResizableMinWidth', routerLink: { name: 'ComponentGanttColResizableMinWidth' } },
        // 限制拖拽最大列宽
        { i18nKey: 'app.compMenu.ganttColResizableMaxWidth', routerLink: { name: 'ComponentGanttColResizableMaxWidth' } },
        // 手动操作列宽
        { i18nKey: 'app.compMenu.ganttColResizableManual', routerLink: { name: 'ComponentGanttColResizableManual' } }
      ]
    },
    {
      // 表尾数据
      i18nKey: 'app.compMenu.ganttFooterData',
      children: [
        // 是否启用表尾
        { i18nKey: 'app.compMenu.ganttFooterShowFooter', routerLink: { name: 'ComponentGanttFooterShowFooter' } },
        // 标准结构
        { i18nKey: 'app.compMenu.ganttFooterFooterData', routerLink: { name: 'ComponentGanttFooterFooterData' } }
      ]
    },
    {
      // 单选框
      i18nKey: 'app.compMenu.ganttRadio',
      children: [
        // 高亮选择行
        { i18nKey: 'app.compMenu.ganttRadioHighlight', routerLink: { name: 'ComponentGanttRadioHighlight' } },
        // 禁用
        { i18nKey: 'app.compMenu.ganttRadioCheckMethod', routerLink: { name: 'ComponentGanttRadioCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.ganttRadioTrigger', routerLink: { name: 'ComponentGanttRadioTrigger' } },
        // 触发方式
        { i18nKey: 'app.compMenu.ganttRadioVisibleMethod', routerLink: { name: 'ComponentGanttRadioVisibleMethod' } }
      ]
    },
    {
      // 复选框
      i18nKey: 'app.compMenu.ganttCheckbox',
      children: [
        // 高亮选择行
        { i18nKey: 'app.compMenu.ganttCheckboxHighlight', routerLink: { name: 'ComponentGanttCheckboxHighlight' } },
        // 绑定字段
        { i18nKey: 'app.compMenu.ganttCheckboxField', routerLink: { name: 'ComponentGanttCheckboxField' } },
        // 禁用
        { i18nKey: 'app.compMenu.ganttCheckboxCheckMethod', routerLink: { name: 'ComponentGanttCheckboxCheckMethod' } },
        // 显示隐藏
        { i18nKey: 'app.compMenu.ganttCheckboxVisibleMethod', routerLink: { name: 'ComponentGanttCheckboxVisibleMethod' } },
        // 触发方式
        { i18nKey: 'app.compMenu.ganttCheckboxTrigger', routerLink: { name: 'ComponentGanttCheckboxTrigger' } },
        // 分页保留选中状态
        { i18nKey: 'app.compMenu.ganttCheckboxReserve', routerLink: { name: 'ComponentGanttCheckboxReserve' } },
        // 分页显示保留选中状态
        { i18nKey: 'app.compMenu.ganttCheckboxShowReserveStatus', routerLink: { name: 'ComponentGanttCheckboxShowReserveStatus' } },
        // 鼠标滑动范围选择
        { i18nKey: 'app.compMenu.ganttCheckboxRange', routerLink: { name: 'ComponentGanttCheckboxRange' } },
        // 按键批量范围选择
        { i18nKey: 'app.compMenu.ganttCheckboxBatch', routerLink: { name: 'ComponentGanttCheckboxBatch' } },
        // 显示已选数量
        { i18nKey: 'app.compMenu.ganttCheckboxShowRecords', routerLink: { name: 'ComponentGanttCheckboxShowRecords' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.ganttCheckboxTemplate', routerLink: { name: 'ComponentGanttCheckboxTemplate' } },
        // 自定义实现复选框
        { i18nKey: 'app.compMenu.ganttCheckboxCustomChecked', routerLink: { name: 'ComponentGanttCheckboxCustomChecked' } }
      ]
    },
    {
      // 高亮行
      i18nKey: 'app.compMenu.ganttHighlightRow',
      children: [
        // 当前行
        { i18nKey: 'app.compMenu.ganttCurrentRowBase', routerLink: { name: 'ComponentGanttCurrentRowBase' } },
        // 手动触发
        { i18nKey: 'app.compMenu.ganttCurrentTrigger', routerLink: { name: 'ComponentGanttCurrentTrigger' } }
      ]
    },
    {
      // 子任务
      i18nKey: 'app.compMenu.ganttSubTask',
      children: [
        // 基础使用
        { i18nKey: 'app.compMenu.ganttTreeBasic', routerLink: { name: 'ComponentGanttTreeBasic' } },
        // 平级结构
        { i18nKey: 'app.compMenu.ganttTreeLeveling', routerLink: { name: 'ComponentGanttTreeLeveling' } },
        // 层级结构
        { i18nKey: 'app.compMenu.ganttTreeHierarchy', routerLink: { name: 'ComponentGanttTreeHierarchy' } },
        // 斑马线样式
        { i18nKey: 'app.compMenu.ganttTreeStripe', routerLink: { name: 'ComponentGanttTreeStripe' } },
        // 序号
        { i18nKey: 'app.compMenu.ganttTreeSeqMode', routerLink: { name: 'ComponentGanttTreeSeqMode' } },
        // 树展开按钮
        { i18nKey: 'app.compMenu.ganttTreeIcon', routerLink: { name: 'ComponentGanttTreeIcon' } },
        {
          // 显示连接线
          i18nKey: 'app.compMenu.ganttShowConnectionLine',
          children: [
            // 连接线
            { i18nKey: 'app.compMenu.ganttTreeLineShowLine', routerLink: { name: 'ComponentGanttTreeLineShowLine' } },
            // 节点缩进
            { i18nKey: 'app.compMenu.ganttTreeLineIndent', routerLink: { name: 'ComponentGanttTreeLineIndent' } },
            // 线宽度
            { i18nKey: 'app.compMenu.ganttTreeLineWidth', routerLink: { name: 'ComponentGanttTreeLineWidth' } },
            // 线类型
            { i18nKey: 'app.compMenu.ganttTreeLineType', routerLink: { name: 'ComponentGanttTreeLineType' } },
            // 线颜色
            { i18nKey: 'app.compMenu.ganttTreeLineColor', routerLink: { name: 'ComponentGanttTreeLineColor' } }
          ]
        },
        // 表格最大高度
        { i18nKey: 'app.compMenu.ganttTreeMaxHeight', routerLink: { name: 'ComponentGanttTreeMaxHeight' } },
        // 手风琴效果
        { i18nKey: 'app.compMenu.ganttTreeAccordion', routerLink: { name: 'ComponentGanttTreeAccordion' } },
        // 高亮行
        { i18nKey: 'app.compMenu.ganttTreeCurrentRow', routerLink: { name: 'ComponentGanttTreeCurrentRow' } },
        // 高亮列
        { i18nKey: 'app.compMenu.ganttTreeCurrentColumn', routerLink: { name: 'ComponentGanttTreeCurrentColumn' } },
        // 单选框
        { i18nKey: 'app.compMenu.ganttTreeRadio', routerLink: { name: 'ComponentGanttTreeRadio' } },
        {
          // 复选框
          i18nKey: 'app.compMenu.ganttCheckbox',
          children: [
            // 基础
            { i18nKey: 'app.compMenu.ganttTreeCheckboxBase', routerLink: { name: 'ComponentGanttTreeCheckboxBase' } },
            // 默认选中
            { i18nKey: 'app.compMenu.ganttTreeCheckboxDefaultCheck', routerLink: { name: 'ComponentGanttTreeCheckboxDefaultCheck' } },
            // 显示字段内容
            { i18nKey: 'app.compMenu.ganttTreeCheckboxLabelField', routerLink: { name: 'ComponentGanttTreeCheckboxLabelField' } },
            // 父子不关联
            { i18nKey: 'app.compMenu.ganttTreeCheckboxCheckStrictly', routerLink: { name: 'ComponentGanttTreeCheckboxCheckStrictly' } },
            // 父子不关联与全选
            { i18nKey: 'app.compMenu.ganttTreeCheckboxStrictlyHeader', routerLink: { name: 'ComponentGanttTreeCheckboxStrictlyHeader' } }
          ]
        },
        // 排序
        { i18nKey: 'app.compMenu.ganttTreeSort', routerLink: { name: 'ComponentGanttTreeSort' } },
        // 筛选
        { i18nKey: 'app.compMenu.ganttTreeFilter', routerLink: { name: 'ComponentGanttTreeFilter' } },
        // 冻结列
        { i18nKey: 'app.compMenu.ganttTreeFixed', routerLink: { name: 'ComponentGanttTreeFixed' } },
        // 默认展开
        { i18nKey: 'app.compMenu.ganttTreeExpandRowKeys', routerLink: { name: 'ComponentGanttTreeExpandRowKeys' } },
        // 数据分组
        { i18nKey: 'app.compMenu.ganttTreeGroup', routerLink: { name: 'ComponentGanttTreeGroup' } },
        // 多字段分组
        { i18nKey: 'app.compMenu.ganttTreeGroupFields', routerLink: { name: 'ComponentGanttTreeGroupFields' } },
        // 自定义合并
        { i18nKey: 'app.compMenu.ganttTreeSpanMethod', routerLink: { name: 'ComponentGanttTreeSpanMethod' } },
        // 右键菜单
        { i18nKey: 'app.compMenu.ganttTreeMenu', routerLink: { name: 'ComponentGanttTreeMenu' } },
        // 实现产品列表带明细
        { i18nKey: 'app.compMenu.ganttTreeProduct1', routerLink: { name: 'ComponentGanttTreeProduct1' } }
      ]
    },
    {
      // 行内展示子任务
      i18nKey: 'app.compMenu.ganttInlineSubTask',
      children: [
        // 父级行内展示子任务
        { i18nKey: 'app.compMenu.ganttTreeSubviewInline', routerLink: { name: 'ComponentGanttTreeSubviewInline' } },
        // 是否显示总览任务
        { i18nKey: 'app.compMenu.ganttTreeSubviewShowOverview', routerLink: { name: 'ComponentGanttTreeSubviewShowOverview' } },
        // 总览任务条样式
        { i18nKey: 'app.compMenu.ganttTreeSubviewBarColor', routerLink: { name: 'ComponentGanttTreeSubviewBarColor' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 任务条模板
            { i18nKey: 'app.compMenu.ganttTreeSubviewTemplateTaskBar', routerLink: { name: 'ComponentGanttTreeSubviewTemplateTaskBar' } },
            // 任务条总览模板
            { i18nKey: 'app.compMenu.ganttTreeSubviewTemplateTaskBarOverview', routerLink: { name: 'ComponentGanttTreeSubviewTemplateTaskBarOverview' } }
          ]
        },
        // 任务条可拖拽
        { i18nKey: 'app.compMenu.ganttTaskBarDraggable', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_subview_drag' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2Fsubview%2Fdrag' } } },
        // 连接线
        { i18nKey: 'app.compMenu.ganttConnectionLine', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_subview_links' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2Fsubview%2Flinks' } } }
      ]
    },
    {
      // 可编辑
      i18nKey: 'app.compMenu.ganttEditable',
      children: [
        // 编辑表格单元格
        { i18nKey: 'app.compMenu.ganttEditTableCell', routerLink: { name: 'ComponentGanttEditTableCell' } },
        // 编辑表格行
        { i18nKey: 'app.compMenu.ganttEditTableRow', routerLink: { name: 'ComponentGanttEditTableRow' } },
        // 编辑任务条
        { i18nKey: 'app.compMenu.ganttEditTaskBar', routerLink: { name: 'ComponentGanttEditTaskBar' } }
      ]
    },
    {
      // 数据校验
      i18nKey: 'app.compMenu.ganttDataValidation',
      children: [
        // 校验规则配置
        { i18nKey: 'app.compMenu.ganttValidateRules', routerLink: { name: 'ComponentGanttValidateRules' } },
        // 字符串校验规则
        { i18nKey: 'app.compMenu.ganttValidateString', routerLink: { name: 'ComponentGanttValidateString' } },
        // 数值校验规则
        { i18nKey: 'app.compMenu.ganttValidateNumber', routerLink: { name: 'ComponentGanttValidateNumber' } },
        // 正则校验规则
        { i18nKey: 'app.compMenu.ganttValidateRegexp', routerLink: { name: 'ComponentGanttValidateRegexp' } },
        // 数组校验规则
        { i18nKey: 'app.compMenu.ganttValidateArray', routerLink: { name: 'ComponentGanttValidateArray' } },
        // 多关联字段校验规则
        { i18nKey: 'app.compMenu.ganttValidateField', routerLink: { name: 'ComponentGanttValidateField' } },
        // 自定义校验规则
        { i18nKey: 'app.compMenu.ganttValidateCustom', routerLink: { name: 'ComponentGanttValidateCustom' } },
        // 校验模式
        { i18nKey: 'app.compMenu.ganttValidateMode', routerLink: { name: 'ComponentGanttValidateMode' } },
        // 校验指定单元格
        { i18nKey: 'app.compMenu.ganttValidateValidateField', routerLink: { name: 'ComponentGanttValidateValidateField' } },
        // 错误提示样式
        { i18nKey: 'app.compMenu.ganttValidateTheme', routerLink: { name: 'ComponentGanttValidateTheme' } },
        // 自动清除校验
        { i18nKey: 'app.compMenu.ganttValidateAutoClear', routerLink: { name: 'ComponentGanttValidateAutoClear' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义编辑模板
            { i18nKey: 'app.compMenu.ganttValidateTemplateEdit', routerLink: { name: 'ComponentGanttValidateTemplateEdit' } },
            // 自定义错误提示模板
            { i18nKey: 'app.compMenu.ganttValidateTemplateValid', routerLink: { name: 'ComponentGanttValidateTemplateValid' } }
          ]
        }
      ]
    },
    {
      // 行高调整
      i18nKey: 'app.compMenu.ganttRowHeightResize',
      children: [
        // 行高拖拽
        { i18nKey: 'app.compMenu.ganttRowResizableBase', routerLink: { name: 'ComponentGanttRowResizableBase' } },
        // 冻结列
        { i18nKey: 'app.compMenu.ganttRowResizableFixed', routerLink: { name: 'ComponentGanttRowResizableFixed' } },
        // 双击自适应行高
        { i18nKey: 'app.compMenu.ganttRowResizableDblclickAutoHeight', routerLink: { name: 'ComponentGanttRowResizableDblclickAutoHeight' } },
        // 所有单元格可拖拽
        { i18nKey: 'app.compMenu.ganttRowResizableAllRowDrag', routerLink: { name: 'ComponentGanttRowResizableAllRowDrag' } },
        // 手动操作行高
        { i18nKey: 'app.compMenu.ganttRowResizableManual', routerLink: { name: 'ComponentGanttRowResizableManual' } }
      ]
    },
    {
      // 行拖拽
      i18nKey: 'app.compMenu.ganttRowDrag',
      children: [
        // 拖拽调整行顺序
        { i18nKey: 'app.compMenu.ganttRowDragSort', routerLink: { name: 'ComponentGanttRowDragSort' } },
        // 冻结列
        { i18nKey: 'app.compMenu.ganttRowDragFixed', routerLink: { name: 'ComponentGanttRowDragFixed' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.ganttRowDragIcon', routerLink: { name: 'ComponentGanttRowDragIcon' } },
        // 拖拽事件
        { i18nKey: 'app.compMenu.ganttRowDragEvents', routerLink: { name: 'ComponentGanttRowDragEvents' } },
        // 拖拽拦截
        { i18nKey: 'app.compMenu.ganttRowDragDragMethod', routerLink: { name: 'ComponentGanttRowDragDragMethod' } },
        {
          // 子任务
          i18nKey: 'app.compMenu.ganttSubTask',
          children: [
            // 树拖拽
            { i18nKey: 'app.compMenu.ganttRowDragTreeBase', routerLink: { name: 'ComponentGanttRowDragTreeBase' } },
            // 同层级拖拽
            { i18nKey: 'app.compMenu.ganttRowDragTreePeerDrag', routerLink: { name: 'ComponentGanttRowDragTreePeerDrag' } },
            // 跨层级拖拽
            { i18nKey: 'app.compMenu.ganttRowDragTreeCossDrag', routerLink: { name: 'ComponentGanttRowDragTreeCossDrag' } },
            // 自己拖拽给自己子级
            { i18nKey: 'app.compMenu.ganttRowDragTreeSelfToChildDrag', routerLink: { name: 'ComponentGanttRowDragTreeSelfToChildDrag' } },
            // 拖拽成子级
            { i18nKey: 'app.compMenu.ganttRowDragTreeToChildDrag', routerLink: { name: 'ComponentGanttRowDragTreeToChildDrag' } },
            // 跨表拖拽
            { i18nKey: 'app.compMenu.ganttRowDragTreeCossTable', routerLink: { name: 'ComponentGanttRowDragTreeCossTable' } }
          ]
        },
        // 手动移动
        { i18nKey: 'app.compMenu.ganttRowDragManual', routerLink: { name: 'ComponentGanttRowDragManual' } },
        // 跨表拖拽
        { i18nKey: 'app.compMenu.ganttRowDragCossTable', routerLink: { name: 'ComponentGanttRowDragCossTable' } }
      ]
    },
    {
      // 行分组
      i18nKey: 'app.compMenu.ganttRowGroup',
      children: [
        // 行分组
        { i18nKey: 'app.compMenu.ganttRowGroupBasic', routerLink: { name: 'ComponentGanttRowGroupBasic' } },
        // 按多字段分组
        { i18nKey: 'app.compMenu.ganttRowGroupGroupFields', routerLink: { name: 'ComponentGanttRowGroupGroupFields' } },
        // 手动操作
        { i18nKey: 'app.compMenu.ganttRowGroupHandleSet', routerLink: { name: 'ComponentGanttRowGroupHandleSet' } }
      ]
    },
    {
      // 右键菜单
      i18nKey: 'app.compMenu.ganttContextMenu',
      children: [
        // 自定义前缀
        { i18nKey: 'app.compMenu.ganttMenuPrefixConfig', routerLink: { name: 'ComponentGanttMenuPrefixConfig' } },
        // 自定义后缀
        { i18nKey: 'app.compMenu.ganttMenuSuffixConfig', routerLink: { name: 'ComponentGanttMenuSuffixConfig' } },
        // 完整右键菜单
        { i18nKey: 'app.compMenu.ganttMenuFull', routerLink: { name: 'ComponentGanttMenuFull' } },
        // 菜单权限控制
        { i18nKey: 'app.compMenu.ganttMenuPrivilege', routerLink: { name: 'ComponentGanttMenuPrivilege' } },
        // 权限码
        { i18nKey: 'app.compMenu.ganttMenuPermissionCode', routerLink: { name: 'ComponentGanttMenuPermissionCode' } }
      ]
    },
    {
      // 查询表单
      i18nKey: 'app.compMenu.ganttQueryForm',
      children: [
        // 查询表单
        { i18nKey: 'app.compMenu.ganttFormSearch', routerLink: { name: 'ComponentGanttFormSearch' } },
        // 表单的默认值
        { i18nKey: 'app.compMenu.ganttFormFormData', routerLink: { name: 'ComponentGanttFormFormData' } },
        // 带折叠的查询表单
        { i18nKey: 'app.compMenu.ganttFormCollapse', routerLink: { name: 'ComponentGanttFormCollapse' } },
        // 自定义项插槽模板
        { i18nKey: 'app.compMenu.ganttFormItemTemplate', routerLink: { name: 'ComponentGanttFormItemTemplate' } },
        // 自定义表单插槽模板
        { i18nKey: 'app.compMenu.ganttFormTemplate', routerLink: { name: 'ComponentGanttFormTemplate' } }
      ]
    },
    {
      // 工具栏
      i18nKey: 'app.compMenu.ganttToolbar',
      children: [
        // 左侧按钮
        { i18nKey: 'app.compMenu.ganttToolbarButtons', routerLink: { name: 'ComponentGanttToolbarButtons' } },
        // 右侧按钮
        { i18nKey: 'app.compMenu.ganttToolbarTools', routerLink: { name: 'ComponentGanttToolbarTools' } },
        // 刷新列表
        { i18nKey: 'app.compMenu.ganttToolbarRefresh', routerLink: { name: 'ComponentGanttToolbarRefresh' } },
        // 最大化显示
        { i18nKey: 'app.compMenu.ganttToolbarZoom', routerLink: { name: 'ComponentGanttToolbarZoom' } },
        // 个性化设置
        { i18nKey: 'app.compMenu.ganttToolbarCustom', routerLink: { name: 'ComponentGanttToolbarCustom' } },
        // 完整功能
        { i18nKey: 'app.compMenu.ganttToolbarFull', routerLink: { name: 'ComponentGanttToolbarFull' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.ganttToolbarIcon', routerLink: { name: 'ComponentGanttToolbarIcon' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateButtons', routerLink: { name: 'ComponentGanttToolbarTemplateButtons' } },
            // 自定义左侧前缀模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateButtonPrefix', routerLink: { name: 'ComponentGanttToolbarTemplateButtonPrefix' } },
            // 自定义左侧后缀模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateButtonSuffix', routerLink: { name: 'ComponentGanttToolbarTemplateButtonSuffix' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateTools', routerLink: { name: 'ComponentGanttToolbarTemplateTools' } },
            // 自定义右侧前缀模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateToolPrefix', routerLink: { name: 'ComponentGanttToolbarTemplateToolPrefix' } },
            // 自定义右侧后缀模板
            { i18nKey: 'app.compMenu.ganttToolbarTemplateToolSuffix', routerLink: { name: 'ComponentGanttToolbarTemplateToolSuffix' } }
          ]
        }
      ]
    },
    {
      // 个性化设置
      i18nKey: 'app.compMenu.ganttPersonalization',
      children: [
        // 使用工具栏
        { i18nKey: 'app.compMenu.ganttCustomsToolbar', routerLink: { name: 'ComponentGanttCustomsToolbar' } },
        // 窗口模式
        { i18nKey: 'app.compMenu.ganttCustomsModal', routerLink: { name: 'ComponentGanttCustomsModal' } },
        // 抽屉模式
        { i18nKey: 'app.compMenu.ganttCustomsDrawer', routerLink: { name: 'ComponentGanttCustomsDrawer' } },
        // 弹出层展示模式
        { i18nKey: 'app.compMenu.ganttCustomsMaxHeight', routerLink: { name: 'ComponentGanttCustomsMaxHeight' } }
      ]
    },
    {
      // 数据分页
      i18nKey: 'app.compMenu.ganttDataPagination',
      children: [
        // 实现后端分页
        { i18nKey: 'app.compMenu.ganttPagerPage', routerLink: { name: 'ComponentGanttPagerPage' } },
        // 实现前端分页
        { i18nKey: 'app.compMenu.ganttPagerMockPage', routerLink: { name: 'ComponentGanttPagerMockPage' } },
        // 自定义布局
        { i18nKey: 'app.compMenu.ganttPagerLayouts', routerLink: { name: 'ComponentGanttPagerLayouts' } },
        // 自定义序号
        { i18nKey: 'app.compMenu.ganttPagerStart', routerLink: { name: 'ComponentGanttPagerStart' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义分页模板
            { i18nKey: 'app.compMenu.ganttPagerTemplatePager', routerLink: { name: 'ComponentGanttPagerTemplatePager' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.ganttPagerTemplateLeft', routerLink: { name: 'ComponentGanttPagerTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.ganttPagerTemplateRight', routerLink: { name: 'ComponentGanttPagerTemplateRight' } },
            // 自定义功能模板
            { i18nKey: 'app.compMenu.ganttPagerTemplateFunc', routerLink: { name: 'ComponentGanttPagerTemplateFunc' } }
          ]
        }
      ]
    },
    {
      // 权限码
      i18nKey: 'app.compMenu.ganttPermissionCode',
      children: [
        // 列权限
        { i18nKey: 'app.compMenu.ganttPermissionColumn', routerLink: { name: 'ComponentGanttPermissionColumn' } },
        // 右键菜单权限
        { i18nKey: 'app.compMenu.ganttPermissionMenu', routerLink: { name: 'ComponentGanttPermissionMenu' } }
      ]
    },
    {
      // 日期轴
      i18nKey: 'app.compMenu.ganttDateAxis',
      children: [
        {
          // 基础配置
          i18nKey: 'app.compMenu.ganttBasicConfig',
          children: [
            // 年视图
            { i18nKey: 'app.compMenu.ganttScalesYear', routerLink: { name: 'ComponentGanttScalesYear' } },
            // 季视图
            { i18nKey: 'app.compMenu.ganttScalesYearQuartery', routerLink: { name: 'ComponentGanttScalesYearQuartery' } },
            // 月视图
            { i18nKey: 'app.compMenu.ganttScalesYearMonth', routerLink: { name: 'ComponentGanttScalesYearMonth' } },
            // 周视图
            { i18nKey: 'app.compMenu.ganttScalesMonthWeek', routerLink: { name: 'ComponentGanttScalesMonthWeek' } },
            // 天视图
            { i18nKey: 'app.compMenu.ganttScalesMonthDate', routerLink: { name: 'ComponentGanttScalesMonthDate' } },
            // 星期视图
            { i18nKey: 'app.compMenu.ganttScalesMonthDayDate', routerLink: { name: 'ComponentGanttScalesMonthDayDate' } },
            // 小时视图
            { i18nKey: 'app.compMenu.ganttScalesDateHour', routerLink: { name: 'ComponentGanttScalesDateHour' } },
            // 分钟视图
            { i18nKey: 'app.compMenu.ganttScalesHourMinute', routerLink: { name: 'ComponentGanttScalesHourMinute' } },
            // 秒视图
            { i18nKey: 'app.compMenu.ganttScalesMinuteSecond', routerLink: { name: 'ComponentGanttScalesMinuteSecond' } }
          ]
        },
        {
          // 设置跨度
          i18nKey: 'app.compMenu.ganttSetStep',
          children: [
            // 年视图
            { i18nKey: 'app.compMenu.ganttScalesStepYear', routerLink: { name: 'ComponentGanttScalesStepYear' } },
            // 季视图
            { i18nKey: 'app.compMenu.ganttScalesStepYearQuartery', routerLink: { name: 'ComponentGanttScalesStepYearQuartery' } },
            // 月视图
            { i18nKey: 'app.compMenu.ganttScalesStepYearMonth', routerLink: { name: 'ComponentGanttScalesStepYearMonth' } },
            // 周视图
            { i18nKey: 'app.compMenu.ganttScalesStepMonthWeek', routerLink: { name: 'ComponentGanttScalesStepMonthWeek' } },
            // 天视图
            { i18nKey: 'app.compMenu.ganttScalesStepMonthDate', routerLink: { name: 'ComponentGanttScalesStepMonthDate' } },
            // 星期视图
            { i18nKey: 'app.compMenu.ganttScalesStepMonthDayDate', routerLink: { name: 'ComponentGanttScalesStepMonthDayDate' } },
            // 小时视图
            { i18nKey: 'app.compMenu.ganttScalesStepDateHour', routerLink: { name: 'ComponentGanttScalesStepDateHour' } },
            // 分钟视图
            { i18nKey: 'app.compMenu.ganttScalesStepHourMinute', routerLink: { name: 'ComponentGanttScalesStepHourMinute' } },
            // 秒视图
            { i18nKey: 'app.compMenu.ganttScalesStepMinuteSecond', routerLink: { name: 'ComponentGanttScalesStepMinuteSecond' } }
          ]
        },
        // 自定义日期轴
        { i18nKey: 'app.compMenu.ganttScalesDefault', routerLink: { name: 'ComponentGanttScalesDefault' } },
        // 日
        { i18nKey: 'app.compMenu.ganttScalesDate', routerLink: { name: 'ComponentGanttScalesDate' } },
        // 年-月-日
        { i18nKey: 'app.compMenu.ganttScalesYearMonthDate', routerLink: { name: 'ComponentGanttScalesYearMonthDate' } },
        // 年-周-日
        { i18nKey: 'app.compMenu.ganttScalesYearWeekDate', routerLink: { name: 'ComponentGanttScalesYearWeekDate' } },
        // 季-月-日
        { i18nKey: 'app.compMenu.ganttScalesQuarterMonthDate', routerLink: { name: 'ComponentGanttScalesQuarterMonthDate' } },
        // 自定义周的开始日
        { i18nKey: 'app.compMenu.ganttScalesWeekDayDate', routerLink: { name: 'ComponentGanttScalesWeekDayDate' } },
        // 按天来显示小时
        { i18nKey: 'app.compMenu.ganttScalesHourToDate', routerLink: { name: 'ComponentGanttScalesHourToDate' } },
        // 格式化列头标题
        { i18nKey: 'app.compMenu.ganttScalesTitleFormat', routerLink: { name: 'ComponentGanttScalesTitleFormat' } },
        // 自定义列头标题
        { i18nKey: 'app.compMenu.ganttScalesTitleMethod', routerLink: { name: 'ComponentGanttScalesTitleMethod' } },
        // 自定义列头样式
        { i18nKey: 'app.compMenu.ganttScalesHeaderCellStyle', routerLink: { name: 'ComponentGanttScalesHeaderCellStyle' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义标题模板
            { i18nKey: 'app.compMenu.ganttScalesTemplateTitle', routerLink: { name: 'ComponentGanttScalesTemplateTitle' } }
          ]
        }
      ]
    },
    {
      // 多维度显示
      i18nKey: 'app.compMenu.ganttMultiDimension',
      children: [
        // 日期多维度切换
        { i18nKey: 'app.compMenu.ganttDimensionDate', routerLink: { name: 'ComponentGanttDimensionDate' } },
        // 时间多维度切换
        { i18nKey: 'app.compMenu.ganttDimensionTime', routerLink: { name: 'ComponentGanttDimensionTime' } }
      ]
    },
    {
      // 里程碑
      i18nKey: 'app.compMenu.ganttMilestone',
      children: [
        // 里程碑配置
        { i18nKey: 'app.compMenu.ganttMilestoneType', routerLink: { name: 'ComponentGanttMilestoneType' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.ganttMilestoneIcon', routerLink: { name: 'ComponentGanttMilestoneIcon' } },
        // 图标状态颜色
        { i18nKey: 'app.compMenu.ganttMilestoneIconStatus', routerLink: { name: 'ComponentGanttMilestoneIconStatus' } },
        // 图标状态样式
        { i18nKey: 'app.compMenu.ganttMilestoneIconStyle', routerLink: { name: 'ComponentGanttMilestoneIconStyle' } }
      ]
    },
    {
      // 任务可拖拽
      i18nKey: 'app.compMenu.ganttTaskDraggable',
      children: [
        // 任务拖拽自动移动日期
        { i18nKey: 'app.compMenu.ganttTaskDragAutoMoveDate', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_task_drag_drag' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2FtaskDrag%2Fdrag' } } },
        // 任务拖拽自动调整日期
        { i18nKey: 'app.compMenu.ganttTaskDragAutoResizeDate', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_task_drag_resize' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2FtaskDrag%2Fresize' } } },
        // 拖拽后识别依赖自动排期
        { i18nKey: 'app.compMenu.ganttAutoScheduleAfterDrag', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_dependency_move_update' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2Fdependency%2FmoveUpdate' } } }
      ]
    },
    {
      // 依赖线
      i18nKey: 'app.compMenu.ganttDependencyLine',
      children: [
        // 配置连接线
        { i18nKey: 'app.compMenu.ganttConfigConnectionLine', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_dependency_links' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2Fdependency%2Flinks' } } },
        // 可视化创建线
        { i18nKey: 'app.compMenu.ganttVisualCreateLine', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_dependency_create_link' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2Fdependency%2FcreateLink' } } }
      ]
    },
    {
      // 关键路径
      i18nKey: 'app.compMenu.ganttCriticalPath',
      children: [
        // 自动计算关键路径
        { i18nKey: 'app.compMenu.ganttAutoCalculateCriticalPath', isEnterprise: true, routerLink: { name: 'EnterprisePreview', params: { previewCode: 'extend_gantt_chart_gantt_critical_path_show_critical_path' }, query: { previewPath: '%2FextendGanttChart%2Fgantt%2FcriticalPath%2FshowCriticalPath' } } }
      ]
    },
    {
      // 数据代理
      i18nKey: 'app.compMenu.ganttDataProxy',
      children: [
        // 查询接口
        { i18nKey: 'app.compMenu.ganttProxyQuery', routerLink: { name: 'ComponentGanttProxyQuery' } },
        // 分页查询接口
        { i18nKey: 'app.compMenu.ganttProxyPager', routerLink: { name: 'ComponentGanttProxyPager' } },
        // 手动调用 - 操作分页
        { i18nKey: 'app.compMenu.ganttProxyManualPager', routerLink: { name: 'ComponentGanttProxyManualPager' } },
        // 工具栏 - 查询
        { i18nKey: 'app.compMenu.ganttProxyToolbarQuery', routerLink: { name: 'ComponentGanttProxyToolbarQuery' } },
        // 手动调用 - 查询
        { i18nKey: 'app.compMenu.ganttProxyManualQuery', routerLink: { name: 'ComponentGanttProxyManualQuery' } },
        // 集成排序查询
        { i18nKey: 'app.compMenu.ganttProxySort', routerLink: { name: 'ComponentGanttProxySort' } },
        // 手动调用 - 操作排序
        { i18nKey: 'app.compMenu.ganttProxyManualSort', routerLink: { name: 'ComponentGanttProxyManualSort' } },
        // 集成筛选查询
        { i18nKey: 'app.compMenu.ganttProxyFilter', routerLink: { name: 'ComponentGanttProxyFilter' } },
        // 集成表单查询
        { i18nKey: 'app.compMenu.ganttProxyForm', routerLink: { name: 'ComponentGanttProxyForm' } },
        // 集成表尾查询
        { i18nKey: 'app.compMenu.ganttProxyFooter', routerLink: { name: 'ComponentGanttProxyFooter' } },
        // 集成分页序号
        { i18nKey: 'app.compMenu.ganttProxySeq', routerLink: { name: 'ComponentGanttProxySeq' } },
        // 工具栏 - 删除已选
        { i18nKey: 'app.compMenu.ganttProxyToolbarDelete', routerLink: { name: 'ComponentGanttProxyToolbarDelete' } },
        // 手动调用 - 删除已选
        { i18nKey: 'app.compMenu.ganttProxyManualDelete', routerLink: { name: 'ComponentGanttProxyManualDelete' } },
        // 工具栏 - 批量标记删除
        { i18nKey: 'app.compMenu.ganttProxyToolbarMark', routerLink: { name: 'ComponentGanttProxyToolbarMark' } },
        // 手动调用 - 标记删除状态
        { i18nKey: 'app.compMenu.ganttProxyManualMark', routerLink: { name: 'ComponentGanttProxyManualMark' } },
        // 工具栏 - 增删改查
        { i18nKey: 'app.compMenu.ganttProxyToolbarSave', routerLink: { name: 'ComponentGanttProxyToolbarSave' } },
        // 手动调用 - 增删改查
        { i18nKey: 'app.compMenu.ganttProxyManualSave', routerLink: { name: 'ComponentGanttProxyManualSave' } }
      ]
    },
    {
      // 虚拟滚动（超大数据量表格）
      i18nKey: 'app.compMenu.ganttVirtualScrollLargeData',
      children: [
        // 纵向虚拟滚动
        { i18nKey: 'app.compMenu.ganttScrollVertical', routerLink: { name: 'ComponentGanttScrollVertical' } },
        // 子任务纵向虚拟滚动
        { i18nKey: 'app.compMenu.ganttScrollTree', routerLink: { name: 'ComponentGanttScrollTree' } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.ganttScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.ganttNativeScrollbar',
          children: [
            // 滚动条样式
            { i18nKey: 'app.compMenu.ganttScrollbarNativeBarStyle', routerLink: { name: 'ComponentGanttScrollbarNativeBarStyle' } },
            // 滚动条位置
            { i18nKey: 'app.compMenu.ganttScrollbarNativeBarPos', routerLink: { name: 'ComponentGanttScrollbarNativeBarPos' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.ganttVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarScrollbar' } },
            // 滚动条宽度
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarBarWidth', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarBarWidth' } },
            // 滚动条颜色
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarBarColor', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarBarColor' } },
            // 显示位置
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarPosition', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarPosition' } },
            // 自动隐藏
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarAutoHide', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarAutoHide' } },
            // 悬浮滚动条
            { i18nKey: 'app.compMenu.ganttScrollbarUseScrollbarFluentOverlay', routerLink: { name: 'ComponentGanttScrollbarUseScrollbarFluentOverlay' } }
          ]
        }
      ]
    },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
      children: [
        // 自定义布局模板
        { i18nKey: 'app.compMenu.ganttTemplateLayout', routerLink: { name: 'ComponentGanttTemplateLayout' } },
        // 自定义表单模板
        { i18nKey: 'app.compMenu.ganttTemplateForm', routerLink: { name: 'ComponentGanttTemplateForm' } },
        // 自定义单元格模板
        { i18nKey: 'app.compMenu.ganttTemplateDefault', routerLink: { name: 'ComponentGanttTemplateDefault' } },
        // 自定义表头模板
        { i18nKey: 'app.compMenu.ganttTemplateHeader', routerLink: { name: 'ComponentGanttTemplateHeader' } },
        // 自定义表尾模板
        { i18nKey: 'app.compMenu.ganttTemplateFooter', routerLink: { name: 'ComponentGanttTemplateFooter' } },
        // 自定义单元格提示模板
        { i18nKey: 'app.compMenu.ganttTemplateTooltip', routerLink: { name: 'ComponentGanttTemplateTooltip' } },
        // 自定义分页模板
        { i18nKey: 'app.compMenu.ganttTemplatePager', routerLink: { name: 'ComponentGanttTemplatePager' } },
        // 自定义此刻线模板
        { i18nKey: 'app.compMenu.ganttTemplateTaskNowLine', routerLink: { name: 'ComponentGanttTemplateTaskNowLine' } },
        // 自定义任务条模板
        { i18nKey: 'app.compMenu.ganttTemplateTaskBar', routerLink: { name: 'ComponentGanttTemplateTaskBar' } },
        // 自定义任务视图标题模板
        { i18nKey: 'app.compMenu.ganttTemplateTaskCellTitle', routerLink: { name: 'ComponentGanttTemplateTaskCellTitle' } },
        // 自定义任务条提示模板
        { i18nKey: 'app.compMenu.ganttTemplateTaskBarTip', routerLink: { name: 'ComponentGanttTemplateTaskBarTip' } },
        // 自定义复选框模板
        { i18nKey: 'app.compMenu.ganttTemplateCheckbox', routerLink: { name: 'ComponentGanttTemplateCheckbox' } },
        // 自定义单选框模板
        { i18nKey: 'app.compMenu.ganttTemplateRadio', routerLink: { name: 'ComponentGanttTemplateRadio' } },
        // 自定义筛选模板
        { i18nKey: 'app.compMenu.ganttTemplateFilter', routerLink: { name: 'ComponentGanttTemplateFilter' } },
        // 自定义编辑模板
        { i18nKey: 'app.compMenu.ganttTemplateEdit', routerLink: { name: 'ComponentGanttTemplateEdit' } },
        // 自定义单元格校验模板
        { i18nKey: 'app.compMenu.ganttTemplateValid', routerLink: { name: 'ComponentGanttTemplateValid' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.ganttFeatureExamples',
      children: [
        // 商品计划进度
        { i18nKey: 'app.compMenu.ganttOtherProductPlan', routerLink: { name: 'ComponentGanttOtherProductPlan' } },
        // 实现任务拆分双进度条
        { i18nKey: 'app.compMenu.ganttOtherDoubleBar', routerLink: { name: 'ComponentGanttOtherDoubleBar' } },
        // 实现拆分多个任务条
        { i18nKey: 'app.compMenu.ganttOtherMultiBar', routerLink: { name: 'ComponentGanttOtherMultiBar' } },
        // 实现子任务拆分多个任务条
        { i18nKey: 'app.compMenu.ganttOtherMultiSubBar', routerLink: { name: 'ComponentGanttOtherMultiSubBar' } },
        // 定位行、定位列、定位任务
        { i18nKey: 'app.compMenu.ganttOtherScrollTo', routerLink: { name: 'ComponentGanttOtherScrollTo' } }
      ]
    },
    {
      // 筛选
      i18nKey: 'app.compMenu.ganttFilter',
      children: [
        // 数据筛选
        { i18nKey: 'app.compMenu.ganttFilterBase', routerLink: { name: 'ComponentGanttFilterBase' } },
        // 实现表尾合计
        { i18nKey: 'app.compMenu.ganttFilterFooter', routerLink: { name: 'ComponentGanttFilterFooter' } },
        // 自定义图标
        { i18nKey: 'app.compMenu.ganttFilterIcon', routerLink: { name: 'ComponentGanttFilterIcon' } },
        // 显示隐藏图标
        { i18nKey: 'app.compMenu.ganttFilterIconVisibleMethod', routerLink: { name: 'ComponentGanttFilterIconVisibleMethod' } },
        // 服务端筛选
        { i18nKey: 'app.compMenu.ganttFilterRemote', routerLink: { name: 'ComponentGanttFilterRemote' } },
        // 服务端分页筛选
        { i18nKey: 'app.compMenu.ganttFilterPager', routerLink: { name: 'ComponentGanttFilterPager' } },
        // 树结构
        { i18nKey: 'app.compMenu.ganttFilterTree', routerLink: { name: 'ComponentGanttFilterTree' } },
        // 手动弹出
        { i18nKey: 'app.compMenu.ganttFilterManual', routerLink: { name: 'ComponentGanttFilterManual' } },
        // 手动筛选
        { i18nKey: 'app.compMenu.ganttFilterSetFilter', routerLink: { name: 'ComponentGanttFilterSetFilter' } },
        {
          // 浮动筛选
          i18nKey: 'app.compMenu.ganttFloatingFilter',
          children: [
            // VxeInput
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeInput', routerLink: { name: 'ComponentGanttFilterFloatingVxeInput' } },
            // VxeNumberInput
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeNumberInput', routerLink: { name: 'ComponentGanttFilterFloatingVxeNumberInput' } },
            // VxeSelect
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeSelect', routerLink: { name: 'ComponentGanttFilterFloatingVxeSelect' } },
            // VxeDatePicker
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeDatePicker', routerLink: { name: 'ComponentGanttFilterFloatingVxeDatePicker' } },
            // VxeDateRangePicker
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeDateRangePicker', routerLink: { name: 'ComponentGanttFilterFloatingVxeDateRangePicker' } },
            // VxeTreeSelect
            { i18nKey: 'app.compMenu.ganttFilterFloatingVxeTreeSelect', routerLink: { name: 'ComponentGanttFilterFloatingVxeTreeSelect' } },
            // 显示图标
            { i18nKey: 'app.compMenu.ganttFilterFloatingShowIcon', routerLink: { name: 'ComponentGanttFilterFloatingShowIcon' } },
            // 显示位置
            { i18nKey: 'app.compMenu.ganttFilterFloatingPosition', routerLink: { name: 'ComponentGanttFilterFloatingPosition' } },
            // 完整筛选
            { i18nKey: 'app.compMenu.ganttFilterFloatingFull', routerLink: { name: 'ComponentGanttFilterFloatingFull' } },
            // 分组表头
            { i18nKey: 'app.compMenu.ganttFilterFloatingGroup', routerLink: { name: 'ComponentGanttFilterFloatingGroup' } },
            // 服务端筛选
            { i18nKey: 'app.compMenu.ganttFilterFloatingRemote', routerLink: { name: 'ComponentGanttFilterFloatingRemote' } },
            // 自定义样式
            { i18nKey: 'app.compMenu.ganttFilterFloatingClassName', routerLink: { name: 'ComponentGanttFilterFloatingClassName' } },
            // 自定义插槽模板
            { i18nKey: 'app.compMenu.ganttFilterFloatingTemplate', routerLink: { name: 'ComponentGanttFilterFloatingTemplate' } }
          ]
        },
        // 挂载到 body 中
        { i18nKey: 'app.compMenu.ganttFilterTransfer', routerLink: { name: 'ComponentGanttFilterTransfer' } },
        // 最大高度
        { i18nKey: 'app.compMenu.ganttFilterMaxHeight', routerLink: { name: 'ComponentGanttFilterMaxHeight' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.ganttCustomSlotTemplate',
          children: [
            // 自定义筛选内容模板
            { i18nKey: 'app.compMenu.ganttFilterTemplateFilter', routerLink: { name: 'ComponentGanttFilterTemplateFilter' } }
          ]
        }
      ]
    },
    {
      // 筛选 - 渲染 - 配置式
      i18nKey: 'app.compMenu.ganttFilterRenderConfig',
      children: [
        // VxeInput
        { i18nKey: 'app.compMenu.ganttFilterRenderVxeInput', routerLink: { name: 'ComponentGanttFilterRenderVxeInput' } },
        // VxeNumberInput
        { i18nKey: 'app.compMenu.ganttFilterRenderVxeNumberInput', routerLink: { name: 'ComponentGanttFilterRenderVxeNumberInput' } },
        // VxeSelect
        { i18nKey: 'app.compMenu.ganttFilterRenderVxeSelect', routerLink: { name: 'ComponentGanttFilterRenderVxeSelect' } },
        // VxeDatePicker
        { i18nKey: 'app.compMenu.ganttFilterRenderVxeDatePicker', routerLink: { name: 'ComponentGanttFilterRenderVxeDatePicker' } }
      ]
    },
    {
      // 筛选 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.ganttFilterRenderSlot',
      children: [
        // VxeInput
        { i18nKey: 'app.compMenu.ganttFilterTemplateVxeInput', routerLink: { name: 'ComponentGanttFilterTemplateVxeInput' } },
        // VxeSelect
        { i18nKey: 'app.compMenu.ganttFilterTemplateVxeSelect', routerLink: { name: 'ComponentGanttFilterTemplateVxeSelect' } }
      ]
    },
    {
      // 可编辑 - 渲染 - 配置式
      i18nKey: 'app.compMenu.ganttEditableRenderConfig',
      children: [
        // input 原生-输入框
        { i18nKey: 'app.compMenu.ganttEditRenderInput', routerLink: { name: 'ComponentGanttEditRenderInput' } },
        // select 原生-下拉框
        { i18nKey: 'app.compMenu.ganttEditRenderSelect', routerLink: { name: 'ComponentGanttEditRenderSelect' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.ganttEditRenderVxeInput', routerLink: { name: 'ComponentGanttEditRenderVxeInput' } },
        // VxeNumberInput 数值输入
        { i18nKey: 'app.compMenu.ganttEditRenderVxeNumberInput', routerLink: { name: 'ComponentGanttEditRenderVxeNumberInput' } },
        // VxeIconPicker 图标选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeIconPicker', routerLink: { name: 'ComponentGanttEditRenderVxeIconPicker' } },
        // VxeColorPicker 颜色选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeColorPicker', routerLink: { name: 'ComponentGanttEditRenderVxeColorPicker' } },
        // VxeDatePicker 日期选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeDatePicker', routerLink: { name: 'ComponentGanttEditRenderVxeDatePicker' } },
        // VxeDateRangePicker 日期范围选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeDateRangePicker', routerLink: { name: 'ComponentGanttEditRenderVxeDateRangePicker' } },
        // VxeSelect 下拉选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeSelect', routerLink: { name: 'ComponentGanttEditRenderVxeSelect' } },
        // VxeTreeSelect 下拉树选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeTreeSelect', routerLink: { name: 'ComponentGanttEditRenderVxeTreeSelect' } },
        // VxeCascader 级联选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeCascader', routerLink: { name: 'ComponentGanttEditRenderVxeCascader' } },
        // VxeTableSelect 下拉表格选择
        { i18nKey: 'app.compMenu.ganttEditRenderVxeTableSelect', routerLink: { name: 'ComponentGanttEditRenderVxeTableSelect' } },
        // 启用与关闭
        { i18nKey: 'app.compMenu.ganttEditRenderEnabled', routerLink: { name: 'ComponentGanttEditRenderEnabled' } },
        // 禁用编辑
        { i18nKey: 'app.compMenu.ganttEditRenderDisableEdit', routerLink: { name: 'ComponentGanttEditRenderDisableEdit' } },
        // 切换编辑与只读
        { i18nKey: 'app.compMenu.ganttEditRenderReadonly', routerLink: { name: 'ComponentGanttEditRenderReadonly' } },
        // 阻止激活编辑
        { i18nKey: 'app.compMenu.ganttEditRenderBeforeEdit', routerLink: { name: 'ComponentGanttEditRenderBeforeEdit' } },
        // 事件监听
        { i18nKey: 'app.compMenu.ganttEditRenderEvents', routerLink: { name: 'ComponentGanttEditRenderEvents' } },
        {
          // 自定义渲染器
          i18nKey: 'app.compMenu.ganttCustomRenderer',
          children: [
            // 实现输入框渲染器
            { i18nKey: 'app.compMenu.ganttEditRenderCustomRenserMyInput', routerLink: { name: 'ComponentGanttEditRenderCustomRenserMyInput' } },
            // 渲染器组合使用
            { i18nKey: 'app.compMenu.ganttEditRenderCustomRenserMixLabel', routerLink: { name: 'ComponentGanttEditRenderCustomRenserMixLabel' } }
          ]
        }
      ]
    },
    {
      // 可编辑 - 渲染 - 插槽式
      i18nKey: 'app.compMenu.ganttEditableRenderSlot',
      children: [
        // input 原生-输入框
        { i18nKey: 'app.compMenu.ganttEditTemplateInput', routerLink: { name: 'ComponentGanttEditTemplateInput' } },
        // select 原生-下拉框
        { i18nKey: 'app.compMenu.ganttEditTemplateSelect', routerLink: { name: 'ComponentGanttEditTemplateSelect' } },
        // VxeButton 按钮
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeButton', routerLink: { name: 'ComponentGanttEditTemplateVxeButton' } },
        // VxeInput 单行输入框
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeInput', routerLink: { name: 'ComponentGanttEditTemplateVxeInput' } },
        // VxeNumberInput 数值输入
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeNumberInput', routerLink: { name: 'ComponentGanttEditTemplateVxeNumberInput' } },
        // VxeIconPicker 图标选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeIconPicker', routerLink: { name: 'ComponentGanttEditTemplateVxeIconPicker' } },
        // VxeDatePicker 日期选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeDatePicker', routerLink: { name: 'ComponentGanttEditTemplateVxeDatePicker' } },
        // VxeDateRangePicker 日期范围选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeDateRangePicker', routerLink: { name: 'ComponentGanttEditTemplateVxeDateRangePicker' } },
        // VxeSelect 下拉选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeSelect', routerLink: { name: 'ComponentGanttEditTemplateVxeSelect' } },
        // VxeTreeSelect 下拉树选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeTreeSelect', routerLink: { name: 'ComponentGanttEditTemplateVxeTreeSelect' } },
        // VxeCascader 级联选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeCascader', routerLink: { name: 'ComponentGanttEditTemplateVxeCascader' } },
        // VxeTableSelect 下拉表格选择
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeTableSelect', routerLink: { name: 'ComponentGanttEditTemplateVxeTableSelect' } },
        // VxePulldown 下拉容器
        { i18nKey: 'app.compMenu.ganttEditTemplateVxePulldown', routerLink: { name: 'ComponentGanttEditTemplateVxePulldown' } },
        // VxeModal 弹窗
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeModal', routerLink: { name: 'ComponentGanttEditTemplateVxeModal' } },
        // VxeDrawer 抽屉
        { i18nKey: 'app.compMenu.ganttEditTemplateVxeDrawer', routerLink: { name: 'ComponentGanttEditTemplateVxeDrawer' } },
        // 阻止激活编辑
        { i18nKey: 'app.compMenu.ganttEditTemplateBeforeEdit', routerLink: { name: 'ComponentGanttEditTemplateBeforeEdit' } },
        // 禁用编辑
        { i18nKey: 'app.compMenu.ganttEditTemplateDisableEdit', routerLink: { name: 'ComponentGanttEditTemplateDisableEdit' } }
      ]
    },
    {
      // 事件监听
      i18nKey: 'app.compMenu.ganttEventListen',
      children: [
        // 准备就绪
        { i18nKey: 'app.compMenu.ganttEventsReady', routerLink: { name: 'ComponentGanttEventsReady' } },
        // 数据加载事件
        { i18nKey: 'app.compMenu.ganttEventsRendered', routerLink: { name: 'ComponentGanttEventsRendered' } },
        // 点击/双击事件
        { i18nKey: 'app.compMenu.ganttEventsClick', routerLink: { name: 'ComponentGanttEventsClick' } },
        // 滚动事件
        { i18nKey: 'app.compMenu.ganttEventsScroll', routerLink: { name: 'ComponentGanttEventsScroll' } }
      ]
    }
  ]
}
