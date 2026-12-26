import { NavVO } from '@/common/nav'

export const dateRangePickerNavConfig: NavVO = {
  // DateRangePicker 日期范围选择
  i18nKey: 'app.compNames.dateRangePicker',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'date-range-picker' } } },
    {
      // 日期类型
      i18nKey: 'app.compMenu.dateRangePickerDateType',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.dateRangePickerDateSize', routerLink: { name: 'ComponentDateRangePickerDateSize' } },
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerDateBase', routerLink: { name: 'ComponentDateRangePickerDateBase' } },
        // 绑定值类型
        { i18nKey: 'app.compMenu.dateRangePickerDateValueType', routerLink: { name: 'ComponentDateRangePickerDateValueType' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerDateClearable', routerLink: { name: 'ComponentDateRangePickerDateClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.dateRangePickerDateDisabled', routerLink: { name: 'ComponentDateRangePickerDateDisabled' } },
        // 查看模式
        { i18nKey: 'app.compMenu.dateRangePickerDateReadonly', routerLink: { name: 'ComponentDateRangePickerDateReadonly' } },
        // 自动关闭
        { i18nKey: 'app.compMenu.dateRangePickerDateAutoClose', routerLink: { name: 'ComponentDateRangePickerDateAutoClose' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerDateShortcutCode', routerLink: { name: 'ComponentDateRangePickerDateShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerDateShortcutStatus', routerLink: { name: 'ComponentDateRangePickerDateShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerDateShortcutPosition', routerLink: { name: 'ComponentDateRangePickerDateShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerDateShortcutCustom', routerLink: { name: 'ComponentDateRangePickerDateShortcutCustom' } }
          ]
        },
        // 禁用指定日期
        { i18nKey: 'app.compMenu.dateRangePickerDateDisabledMethod', routerLink: { name: 'ComponentDateRangePickerDateDisabledMethod' } },
        // 自定义前缀图标
        { i18nKey: 'app.compMenu.dateRangePickerDatePrefixIcon', routerLink: { name: 'ComponentDateRangePickerDatePrefixIcon' } },
        // 自定义后缀图标
        { i18nKey: 'app.compMenu.dateRangePickerDateSuffixIcon', routerLink: { name: 'ComponentDateRangePickerDateSuffixIcon' } },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.dateRangePickerDateDefVal', routerLink: { name: 'ComponentDateRangePickerDateDefVal' } },
        // 触发方式
        { i18nKey: 'app.compMenu.dateRangePickerDateTrigger', routerLink: { name: 'ComponentDateRangePickerDateTrigger' } },
        // 日期面板联动
        { i18nKey: 'app.compMenu.dateRangePickerDateLinkedPanels', routerLink: { name: 'ComponentDateRangePickerDateLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.dateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.dateRangePickerDateTemplateTop', routerLink: { name: 'ComponentDateRangePickerDateTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.dateRangePickerDateTemplateBottom', routerLink: { name: 'ComponentDateRangePickerDateTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.dateRangePickerDateTemplateLeft', routerLink: { name: 'ComponentDateRangePickerDateTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.dateRangePickerDateTemplateRight', routerLink: { name: 'ComponentDateRangePickerDateTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 时间类型
      i18nKey: 'app.compMenu.dateRangePickerTimeType',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.dateRangePickerTimeSize', routerLink: { name: 'ComponentDateRangePickerTimeSize' } },
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerTimeBase', routerLink: { name: 'ComponentDateRangePickerTimeBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerTimeClearable', routerLink: { name: 'ComponentDateRangePickerTimeClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.dateRangePickerTimeDisabled', routerLink: { name: 'ComponentDateRangePickerTimeDisabled' } },
        // 自定义格式
        { i18nKey: 'app.compMenu.dateRangePickerTimeValueFormat', routerLink: { name: 'ComponentDateRangePickerTimeValueFormat' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // { title: '内置 Code', routerLink: { name: 'ComponentDateRangePickerTimeShortcutCode' } },
            // { title: '按钮状态颜色', routerLink: { name: 'ComponentDateRangePickerTimeShortcutStatus' } },
            // { title: '显示位置', routerLink: { name: 'ComponentDateRangePickerTimeShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerTimeShortcutCustom', routerLink: { name: 'ComponentDateRangePickerTimeShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.dateRangePickerTimeDefVal', routerLink: { name: 'ComponentDateRangePickerTimeDefVal' } },
        // 禁用时间选项
        { i18nKey: 'app.compMenu.dateRangePickerTimeDisabledOpt', routerLink: { name: 'ComponentDateRangePickerTimeDisabledOpt' } },
        // 自定义时间选项
        { i18nKey: 'app.compMenu.dateRangePickerTimeOpts', routerLink: { name: 'ComponentDateRangePickerTimeOpts' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.dateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.dateRangePickerTimeTemplateTop', routerLink: { name: 'ComponentDateRangePickerTimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.dateRangePickerTimeTemplateBottom', routerLink: { name: 'ComponentDateRangePickerTimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.dateRangePickerTimeTemplateLeft', routerLink: { name: 'ComponentDateRangePickerTimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.dateRangePickerTimeTemplateRight', routerLink: { name: 'ComponentDateRangePickerTimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 日期带时间类型
      i18nKey: 'app.compMenu.dateRangePickerDatetimeType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeBase', routerLink: { name: 'ComponentDateRangePickerDatetimeBase' } },
        // 禁用
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeDisabled', routerLink: { name: 'ComponentDateRangePickerDatetimeDisabled' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeClearable', routerLink: { name: 'ComponentDateRangePickerDatetimeClearable' } },
        // 自定义格式
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeValueFormat', routerLink: { name: 'ComponentDateRangePickerDatetimeValueFormat' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeShortcutCode', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeShortcutStatus', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeShortcutPosition', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeShortcutCustom', routerLink: { name: 'ComponentDateRangePickerDatetimeShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeDefVal', routerLink: { name: 'ComponentDateRangePickerDatetimeDefVal' } },
        // 禁用时间选项
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeDisabledOpt', routerLink: { name: 'ComponentDateRangePickerDatetimeDisabledOpt' } },
        // 自定义时间选项
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeOpts', routerLink: { name: 'ComponentDateRangePickerDatetimeOpts' } },
        // 日期面板联动
        { i18nKey: 'app.compMenu.dateRangePickerDatetimeLinkedPanels', routerLink: { name: 'ComponentDateRangePickerDatetimeLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.dateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeTemplateTop', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeTemplateBottom', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeTemplateLeft', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.dateRangePickerDatetimeTemplateRight', routerLink: { name: 'ComponentDateRangePickerDatetimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 周类型
      i18nKey: 'app.compMenu.dateRangePickerWeekType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerWeekBase', routerLink: { name: 'ComponentDateRangePickerWeekBase' } },
        // 禁用
        { i18nKey: 'app.compMenu.dateRangePickerWeekDisabled', routerLink: { name: 'ComponentDateRangePickerWeekDisabled' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerWeekClearable', routerLink: { name: 'ComponentDateRangePickerWeekClearable' } },
        // 自定义周的开始日
        { i18nKey: 'app.compMenu.dateRangePickerWeekStartDay', routerLink: { name: 'ComponentDateRangePickerWeekStartDay' } },
        // 自定义返回值
        { i18nKey: 'app.compMenu.dateRangePickerWeekSelectDay', routerLink: { name: 'ComponentDateRangePickerWeekSelectDay' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerWeekShortcutCode', routerLink: { name: 'ComponentDateRangePickerWeekShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerWeekShortcutStatus', routerLink: { name: 'ComponentDateRangePickerWeekShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerWeekShortcutPosition', routerLink: { name: 'ComponentDateRangePickerWeekShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerWeekShortcutCustom', routerLink: { name: 'ComponentDateRangePickerWeekShortcutCustom' } }
          ]
        },
        // 日期面板联动
        { i18nKey: 'app.compMenu.dateRangePickerWeekLinkedPanels', routerLink: { name: 'ComponentDateRangePickerWeekLinkedPanels' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.dateRangePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.dateRangePickerWeekTemplateTop', routerLink: { name: 'ComponentDateRangePickerWeekTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.dateRangePickerWeekTemplateBottom', routerLink: { name: 'ComponentDateRangePickerWeekTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.dateRangePickerWeekTemplateLeft', routerLink: { name: 'ComponentDateRangePickerWeekTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.dateRangePickerWeekTemplateRight', routerLink: { name: 'ComponentDateRangePickerWeekTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 月度类型
      i18nKey: 'app.compMenu.dateRangePickerMonthType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerMonthBase', routerLink: { name: 'ComponentDateRangePickerMonthBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerMonthClearable', routerLink: { name: 'ComponentDateRangePickerMonthClearable' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerMonthShortcutCode', routerLink: { name: 'ComponentDateRangePickerMonthShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerMonthShortcutStatus', routerLink: { name: 'ComponentDateRangePickerMonthShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerMonthShortcutPosition', routerLink: { name: 'ComponentDateRangePickerMonthShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerMonthShortcutCustom', routerLink: { name: 'ComponentDateRangePickerMonthShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 季度类型
      i18nKey: 'app.compMenu.dateRangePickerQuarterType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerQuarterBase', routerLink: { name: 'ComponentDateRangePickerQuarterBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerQuarterClearable', routerLink: { name: 'ComponentDateRangePickerQuarterClearable' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerQuarterShortcutCode', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerQuarterShortcutStatus', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerQuarterShortcutPosition', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerQuarterShortcutCustom', routerLink: { name: 'ComponentDateRangePickerQuarterShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 年度类型
      i18nKey: 'app.compMenu.dateRangePickerYearType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.dateRangePickerYearBase', routerLink: { name: 'ComponentDateRangePickerYearBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.dateRangePickerYearClearable', routerLink: { name: 'ComponentDateRangePickerYearClearable' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.dateRangePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.dateRangePickerYearShortcutCode', routerLink: { name: 'ComponentDateRangePickerYearShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.dateRangePickerYearShortcutStatus', routerLink: { name: 'ComponentDateRangePickerYearShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.dateRangePickerYearShortcutPosition', routerLink: { name: 'ComponentDateRangePickerYearShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.dateRangePickerYearShortcutCustom', routerLink: { name: 'ComponentDateRangePickerYearShortcutCustom' } }
          ]
        }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.dateRangePickerFeatureExamples',
      children: [
        // 实现日期带小圆点
        { i18nKey: 'app.compMenu.dateRangePickerFestivalMethod', routerLink: { name: 'ComponentDateRangePickerFestivalMethod' } },
        // 实现农历及节假日
        { i18nKey: 'app.compMenu.dateRangePickerHolidays', routerLink: { name: 'ComponentDateRangePickerHolidays' } }
      ]
    },
    {
      // 快捷按钮指令（全局复用）
      i18nKey: 'app.compMenu.dateRangePickerShortcutGlobalCommands',
      children: [
        { title: 'API', routerLink: { name: 'GlobalCommandsDateRangePickerAPI' } },
        // 快捷按钮
        { i18nKey: 'app.compMenu.globalCommandsDateRangePickerBase', routerLink: { name: 'GlobalCommandsDateRangePickerBase' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.dateRangePickerPermissionCode', routerLink: { name: 'ComponentDateRangePickerPermissionCode' } }
  ]
}
