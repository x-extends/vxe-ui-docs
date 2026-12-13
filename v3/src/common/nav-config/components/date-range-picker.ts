import { NavVO } from '@/common/nav'

export const dateRangePickerNavConfig: NavVO = {
  // 日期范围选择器
  i18nKey: 'app.aside.menu.dataDateRangePickerTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'date-range-picker' } } },
    {
      // 日期类型
      i18nKey: 'app.aside.menu.dataDateRangePickerDateType',
      children: [
        // 尺寸
        { i18nKey: 'app.aside.menu.dataDateRangePickerSize', routerLink: { name: 'ComponentDateRangePickerDateSize' } },
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerDateBase' } },
        // 值类型
        { i18nKey: 'app.aside.menu.dataDateRangePickerValueType', routerLink: { name: 'ComponentDateRangePickerDateValueType' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerDateClearable' } },
        // 禁用
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabled', routerLink: { name: 'ComponentDateRangePickerDateDisabled' } },
        // 只读
        { i18nKey: 'app.aside.menu.dataDateRangePickerReadonly', routerLink: { name: 'ComponentDateRangePickerDateReadonly' } },
        // 自动关闭
        { i18nKey: 'app.aside.menu.dataDateRangePickerAutoClose', routerLink: { name: 'ComponentDateRangePickerDateAutoClose' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerDateShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerDateShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerDateShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerDateShortcutCustom' } }
          ]
        },
        // 禁用方法
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabledMethod', routerLink: { name: 'ComponentDateRangePickerDateDisabledMethod' } },
        // 前缀图标
        { i18nKey: 'app.aside.menu.dataDateRangePickerPrefixIcon', routerLink: { name: 'ComponentDateRangePickerDatePrefixIcon' } },
        // 后缀图标
        { i18nKey: 'app.aside.menu.dataDateRangePickerSuffixIcon', routerLink: { name: 'ComponentDateRangePickerDateSuffixIcon' } },
        // 默认值
        { i18nKey: 'app.aside.menu.dataDateRangePickerDefVal', routerLink: { name: 'ComponentDateRangePickerDateDefVal' } },
        // 触发方式
        { i18nKey: 'app.aside.menu.dataDateRangePickerTrigger', routerLink: { name: 'ComponentDateRangePickerDateTrigger' } },
        // 联动面板
        { i18nKey: 'app.aside.menu.dataDateRangePickerLinkedPanels', routerLink: { name: 'ComponentDateRangePickerDateLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.aside.menu.dataDateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomTopTemplate', routerLink: { name: 'ComponentDateRangePickerDateTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomBottomTemplate', routerLink: { name: 'ComponentDateRangePickerDateTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomLeftTemplate', routerLink: { name: 'ComponentDateRangePickerDateTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomRightTemplate', routerLink: { name: 'ComponentDateRangePickerDateTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 时间类型
      i18nKey: 'app.aside.menu.dataDateRangePickerTimeType',
      children: [
        // 尺寸
        { i18nKey: 'app.aside.menu.dataDateRangePickerSize', routerLink: { name: 'ComponentDateRangePickerTimeSize' } },
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerTimeBase' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerTimeClearable' } },
        // 禁用
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabled', routerLink: { name: 'ComponentDateRangePickerTimeDisabled' } },
        // 值格式
        { i18nKey: 'app.aside.menu.dataDateRangePickerValueFormat', routerLink: { name: 'ComponentDateRangePickerTimeValueFormat' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // { title: '内置 Code', routerLink: { name: 'ComponentDateRangePickerTimeShortcutCode' } },
            // { title: '按钮状态颜色', routerLink: { name: 'ComponentDateRangePickerTimeShortcutStatus' } },
            // { title: '显示位置', routerLink: { name: 'ComponentDateRangePickerTimeShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerTimeShortcutCustom' } }
          ]
        },
        // 默认值
        { i18nKey: 'app.aside.menu.dataDateRangePickerDefVal', routerLink: { name: 'ComponentDateRangePickerTimeDefVal' } },
        // 禁用选项
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabledOpt', routerLink: { name: 'ComponentDateRangePickerTimeDisabledOpt' } },
        // 选项
        { i18nKey: 'app.aside.menu.dataDateRangePickerOpts', routerLink: { name: 'ComponentDateRangePickerTimeOpts' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.aside.menu.dataDateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomTopTemplate', routerLink: { name: 'ComponentDateRangePickerTimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomBottomTemplate', routerLink: { name: 'ComponentDateRangePickerTimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomLeftTemplate', routerLink: { name: 'ComponentDateRangePickerTimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomRightTemplate', routerLink: { name: 'ComponentDateRangePickerTimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 日期时间类型
      i18nKey: 'app.aside.menu.dataDateRangePickerDatetimeType',
      children: [
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerDatetimeBase' } },
        // 禁用
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabled', routerLink: { name: 'ComponentDateRangePickerDatetimeDisabled' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerDatetimeClearable' } },
        // 值格式
        { i18nKey: 'app.aside.menu.dataDateRangePickerValueFormat', routerLink: { name: 'ComponentDateRangePickerDatetimeValueFormat' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutCustom' } }
          ]
        },
        // 默认值
        { i18nKey: 'app.aside.menu.dataDateRangePickerDefVal', routerLink: { name: 'ComponentDateRangePickerDatetimeDefVal' } },
        // 禁用选项
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabledOpt', routerLink: { name: 'ComponentDateRangePickerDatetimeDisabledOpt' } },
        // 选项
        { i18nKey: 'app.aside.menu.dataDateRangePickerOpts', routerLink: { name: 'ComponentDateRangePickerDatetimeOpts' } },
        // 联动面板
        { i18nKey: 'app.aside.menu.dataDateRangePickerLinkedPanels', routerLink: { name: 'ComponentDateRangePickerDatetimeLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.aside.menu.dataDateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomTopTemplate', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomBottomTemplate', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomLeftTemplate', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomRightTemplate', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 周类型
      i18nKey: 'app.aside.menu.dataDateRangePickerWeekType',
      children: [
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerWeekBase' } },
        // 禁用
        { i18nKey: 'app.aside.menu.dataDateRangePickerDisabled', routerLink: { name: 'ComponentDateRangePickerWeekDisabled' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerWeekClearable' } },
        // 开始日
        { i18nKey: 'app.aside.menu.dataDateRangePickerStartDay', routerLink: { name: 'ComponentDateRangePickerWeekStartDay' } },
        // 选择日
        { i18nKey: 'app.aside.menu.dataDateRangePickerSelectDay', routerLink: { name: 'ComponentDateRangePickerWeekSelectDay' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerWeekShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerWeekShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerWeekShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerWeekShortcutCustom' } }
          ]
        },
        // 联动面板
        { i18nKey: 'app.aside.menu.dataDateRangePickerLinkedPanels', routerLink: { name: 'ComponentDateRangePickerWeekLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.aside.menu.dataDateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomTopTemplate', routerLink: { name: 'ComponentDateRangePickerWeekTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomBottomTemplate', routerLink: { name: 'ComponentDateRangePickerWeekTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomLeftTemplate', routerLink: { name: 'ComponentDateRangePickerWeekTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.aside.menu.dataDateRangePickerCustomRightTemplate', routerLink: { name: 'ComponentDateRangePickerWeekTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 月类型
      i18nKey: 'app.aside.menu.dataDateRangePickerMonthType',
      children: [
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerMonthBase' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerMonthClearable' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerMonthShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerMonthShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerMonthShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerMonthShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 季度类型
      i18nKey: 'app.aside.menu.dataDateRangePickerQuarterType',
      children: [
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerQuarterBase' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerQuarterClearable' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 年类型
      i18nKey: 'app.aside.menu.dataDateRangePickerYearType',
      children: [
        // 基础
        { i18nKey: 'app.aside.menu.dataDateRangePickerBase', routerLink: { name: 'ComponentDateRangePickerYearBase' } },
        // 可清除
        { i18nKey: 'app.aside.menu.dataDateRangePickerClearable', routerLink: { name: 'ComponentDateRangePickerYearClearable' } },
        {
          // 快捷方式
          i18nKey: 'app.aside.menu.dataDateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCode', routerLink: { name: 'ComponentDateRangePickerYearShortcutCode' } },
            // 按钮状态
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutStatus', routerLink: { name: 'ComponentDateRangePickerYearShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutPosition', routerLink: { name: 'ComponentDateRangePickerYearShortcutPosition' } },
            // 自定义
            { i18nKey: 'app.aside.menu.dataDateRangePickerShortcutCustom', routerLink: { name: 'ComponentDateRangePickerYearShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.aside.menu.dataDateRangePickerFeatureExamples',
      children: [
        // 节日方法
        { i18nKey: 'app.aside.menu.dataDateRangePickerFestivalMethod', routerLink: { name: 'ComponentDateRangePickerFestivalMethod' } },
        // 节假日
        { i18nKey: 'app.aside.menu.dataDateRangePickerHolidays', routerLink: { name: 'ComponentDateRangePickerHolidays' } }
      ]
    },
    {
      // 快捷方式全局命令
      i18nKey: 'app.aside.menu.dataDateRangePickerShortcutGlobalCommands',
      children: [
        { title: 'API', routerLink: { name: 'GlobalCommandsDateRangePickerAPI' } },
        // 快捷方式
        { i18nKey: 'app.aside.menu.dataDateRangePickerShortcut', routerLink: { name: 'GlobalCommandsDateRangePickerBase' } }
      ]
    }
  ]
}
