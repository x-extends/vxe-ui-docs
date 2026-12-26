import { NavVO } from '@/common/nav'

export const datePickerNavConfig: NavVO = {
  // DatePicker 日期选择
  i18nKey: 'app.compNames.datePicker',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'date-picker' } } },
    {
      // 日期类型
      i18nKey: 'app.compMenu.datePickerDateType',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.datePickerDateSize', routerLink: { name: 'ComponentDatePickerDateSize' } },
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerDateBase', routerLink: { name: 'ComponentDatePickerDateBase' } },
        // 显示值格式
        { i18nKey: 'app.compMenu.datePickerDateLabelFormat', routerLink: { name: 'ComponentDatePickerDateLabelFormat' } },
        // 自定义解析
        { i18nKey: 'app.compMenu.datePickerDateParseMethod', routerLink: { name: 'ComponentDatePickerDateParseMethod' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerDateClearable', routerLink: { name: 'ComponentDatePickerDateClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.datePickerDateDisabled', routerLink: { name: 'ComponentDatePickerDateDisabled' } },
        // 查看模式
        { i18nKey: 'app.compMenu.datePickerDateReadonly', routerLink: { name: 'ComponentDatePickerDateReadonly' } },
        // 禁用输入
        { i18nKey: 'app.compMenu.datePickerDateEditable', routerLink: { name: 'ComponentDatePickerDateEditable' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerDateMultiple', routerLink: { name: 'ComponentDatePickerDateMultiple' } },
        // 自动关闭
        { i18nKey: 'app.compMenu.datePickerDateAutoClose', routerLink: { name: 'ComponentDatePickerDateAutoClose' } },
        {
          // 掩码输入
          i18nKey: 'app.compMenu.datePickerMaskedInput',
          children: [
            // 掩码输入
            { i18nKey: 'app.compMenu.datePickerDateMaskedIsMasked', routerLink: { name: 'ComponentDatePickerDateMaskedIsMasked' } },
            // 方向键操作
            { i18nKey: 'app.compMenu.datePickerDateMaskedIsArrow', routerLink: { name: 'ComponentDatePickerDateMaskedIsArrow' } },
            // 掩码格式
            { i18nKey: 'app.compMenu.datePickerDateMaskedFormat', routerLink: { name: 'ComponentDatePickerDateMaskedFormat' } },
            // 自定义占位符
            { i18nKey: 'app.compMenu.datePickerDateMaskedMaskPlaceholder', routerLink: { name: 'ComponentDatePickerDateMaskedMaskPlaceholder' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.datePickerDateMaskedAlign', routerLink: { name: 'ComponentDatePickerDateMaskedAlign' } }
          ]
        },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerDateShortcutCode', routerLink: { name: 'ComponentDatePickerDateShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerDateShortcutStatus', routerLink: { name: 'ComponentDatePickerDateShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerDateShortcutPosition', routerLink: { name: 'ComponentDatePickerDateShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerDateShortcutCustom', routerLink: { name: 'ComponentDatePickerDateShortcutCustom' } }
          ]
        },
        // 限制日期范围
        { i18nKey: 'app.compMenu.datePickerDateMinMax', routerLink: { name: 'ComponentDatePickerDateMinMax' } },
        // 禁用指定日期
        { i18nKey: 'app.compMenu.datePickerDateDisabledMethod', routerLink: { name: 'ComponentDatePickerDateDisabledMethod' } },
        // 自定义前缀图标
        { i18nKey: 'app.compMenu.datePickerDatePrefixIcon', routerLink: { name: 'ComponentDatePickerDatePrefixIcon' } },
        // 自定义后缀图标
        { i18nKey: 'app.compMenu.datePickerDateSuffixIcon', routerLink: { name: 'ComponentDatePickerDateSuffixIcon' } },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerDateDefVal', routerLink: { name: 'ComponentDatePickerDateDefVal' } },
        // 触发方式
        { i18nKey: 'app.compMenu.datePickerDateTrigger', routerLink: { name: 'ComponentDatePickerDateTrigger' } },
        // 小圆点
        { i18nKey: 'app.compMenu.datePickerDateDot', routerLink: { name: 'ComponentDatePickerDateDot' } },
        // 农历及节假日
        { i18nKey: 'app.compMenu.datePickerDateHolidays', routerLink: { name: 'ComponentDatePickerDateHolidays' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.datePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.datePickerDateTemplateTop', routerLink: { name: 'ComponentDatePickerDateTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.datePickerDateTemplateBottom', routerLink: { name: 'ComponentDatePickerDateTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.datePickerDateTemplateLeft', routerLink: { name: 'ComponentDatePickerDateTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.datePickerDateTemplateRight', routerLink: { name: 'ComponentDatePickerDateTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 时间类型
      i18nKey: 'app.compMenu.datePickerTimeType',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.datePickerTimeSize', routerLink: { name: 'ComponentDatePickerTimeSize' } },
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerTimeBase', routerLink: { name: 'ComponentDatePickerTimeBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerTimeClearable', routerLink: { name: 'ComponentDatePickerTimeClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.datePickerTimeDisabled', routerLink: { name: 'ComponentDatePickerTimeDisabled' } },
        // 自定义格式
        { i18nKey: 'app.compMenu.datePickerTimeValueFormat', routerLink: { name: 'ComponentDatePickerTimeValueFormat' } },
        {
          // 掩码输入
          i18nKey: 'app.compMenu.datePickerMaskedInput',
          children: [
            // 掩码输入
            { i18nKey: 'app.compMenu.datePickerTimeMaskedIsMasked', routerLink: { name: 'ComponentDatePickerTimeMaskedIsMasked' } },
            // 方向键操作
            { i18nKey: 'app.compMenu.datePickerTimeMaskedIsArrow', routerLink: { name: 'ComponentDatePickerTimeMaskedIsArrow' } },
            // 掩码格式
            { i18nKey: 'app.compMenu.datePickerTimeMaskedFormat', routerLink: { name: 'ComponentDatePickerTimeMaskedFormat' } },
            // 自定义占位符
            { i18nKey: 'app.compMenu.datePickerTimeMaskedMaskPlaceholder', routerLink: { name: 'ComponentDatePickerTimeMaskedMaskPlaceholder' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.datePickerTimeMaskedAlign', routerLink: { name: 'ComponentDatePickerTimeMaskedAlign' } }
          ]
        },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // { title: '内置 Code', routerLink: { name: 'ComponentDatePickerTimeShortcutCode' } },
            // { title: '按钮状态颜色', routerLink: { name: 'ComponentDatePickerTimeShortcutStatus' } },
            // { title: '显示位置', routerLink: { name: 'ComponentDatePickerTimeShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerTimeShortcutCustom', routerLink: { name: 'ComponentDatePickerTimeShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerTimeDefVal', routerLink: { name: 'ComponentDatePickerTimeDefVal' } },
        // 禁用时间选项
        { i18nKey: 'app.compMenu.datePickerTimeDisabledOpt', routerLink: { name: 'ComponentDatePickerTimeDisabledOpt' } },
        // 自定义时间选项
        { i18nKey: 'app.compMenu.datePickerTimeOpts', routerLink: { name: 'ComponentDatePickerTimeOpts' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.datePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.datePickerTimeTemplateTop', routerLink: { name: 'ComponentDatePickerTimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.datePickerTimeTemplateBottom', routerLink: { name: 'ComponentDatePickerTimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.datePickerTimeTemplateLeft', routerLink: { name: 'ComponentDatePickerTimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.datePickerTimeTemplateRight', routerLink: { name: 'ComponentDatePickerTimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 日期带时间类型
      i18nKey: 'app.compMenu.datePickerDatetimeType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerDatetimeBase', routerLink: { name: 'ComponentDatePickerDatetimeBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerDatetimeClearable', routerLink: { name: 'ComponentDatePickerDatetimeClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.datePickerDatetimeDisabled', routerLink: { name: 'ComponentDatePickerDatetimeDisabled' } },
        // 禁用输入
        { i18nKey: 'app.compMenu.datePickerDatetimeEditable', routerLink: { name: 'ComponentDatePickerDatetimeEditable' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerDatetimeMultiple', routerLink: { name: 'ComponentDatePickerDatetimeMultiple' } },
        // 自定义格式
        { i18nKey: 'app.compMenu.datePickerDatetimeValueFormat', routerLink: { name: 'ComponentDatePickerDatetimeValueFormat' } },
        // 自定义解析
        { i18nKey: 'app.compMenu.datePickerDatetimeParseMethod', routerLink: { name: 'ComponentDatePickerDatetimeParseMethod' } },
        {
          // 掩码输入
          i18nKey: 'app.compMenu.datePickerMaskedInput',
          children: [
            // 掩码输入
            { i18nKey: 'app.compMenu.datePickerDatetimeMaskedIsMasked', routerLink: { name: 'ComponentDatePickerDatetimeMaskedIsMasked' } },
            // 方向键操作
            { i18nKey: 'app.compMenu.datePickerDatetimeMaskedIsArrow', routerLink: { name: 'ComponentDatePickerDatetimeMaskedIsArrow' } },
            // 掩码格式
            { i18nKey: 'app.compMenu.datePickerDatetimeMaskedFormat', routerLink: { name: 'ComponentDatePickerDatetimeMaskedFormat' } },
            // 自定义占位符
            { i18nKey: 'app.compMenu.datePickerDatetimeMaskedMaskPlaceholder', routerLink: { name: 'ComponentDatePickerDatetimeMaskedMaskPlaceholder' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.datePickerDatetimeMaskedAlign', routerLink: { name: 'ComponentDatePickerDatetimeMaskedAlign' } }
          ]
        },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerDatetimeShortcutCode', routerLink: { name: 'ComponentDatePickerDatetimeShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerDatetimeShortcutStatus', routerLink: { name: 'ComponentDatePickerDatetimeShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerDatetimeShortcutPosition', routerLink: { name: 'ComponentDatePickerDatetimeShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerDatetimeShortcutCustom', routerLink: { name: 'ComponentDatePickerDatetimeShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerDatetimeDefVal', routerLink: { name: 'ComponentDatePickerDatetimeDefVal' } },
        // 禁用时间选项
        { i18nKey: 'app.compMenu.datePickerDatetimeDisabledOpt', routerLink: { name: 'ComponentDatePickerDatetimeDisabledOpt' } },
        // 自定义时间选项
        { i18nKey: 'app.compMenu.datePickerDatetimeOpts', routerLink: { name: 'ComponentDatePickerDatetimeOpts' } },
        // 小圆点
        { i18nKey: 'app.compMenu.datePickerDatetimeDot', routerLink: { name: 'ComponentDatePickerDatetimeDot' } },
        // 农历及节假日
        { i18nKey: 'app.compMenu.datePickerDatetimeHolidays', routerLink: { name: 'ComponentDatePickerDatetimeHolidays' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.datePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.datePickerDatetimeTemplateTop', routerLink: { name: 'ComponentDatePickerDatetimeTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.datePickerDatetimeTemplateBottom', routerLink: { name: 'ComponentDatePickerDatetimeTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.datePickerDatetimeTemplateLeft', routerLink: { name: 'ComponentDatePickerDatetimeTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.datePickerDatetimeTemplateRight', routerLink: { name: 'ComponentDatePickerDatetimeTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 周类型
      i18nKey: 'app.compMenu.datePickerWeekType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerWeekBase', routerLink: { name: 'ComponentDatePickerWeekBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerWeekClearable', routerLink: { name: 'ComponentDatePickerWeekClearable' } },
        // 禁用
        { i18nKey: 'app.compMenu.datePickerWeekDisabled', routerLink: { name: 'ComponentDatePickerWeekDisabled' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerWeekMultiple', routerLink: { name: 'ComponentDatePickerWeekMultiple' } },
        // 自定义周的开始日
        { i18nKey: 'app.compMenu.datePickerWeekStartDay', routerLink: { name: 'ComponentDatePickerWeekStartDay' } },
        // 自定义返回值
        { i18nKey: 'app.compMenu.datePickerWeekSelectDay', routerLink: { name: 'ComponentDatePickerWeekSelectDay' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerWeekShortcutCode', routerLink: { name: 'ComponentDatePickerWeekShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerWeekShortcutStatus', routerLink: { name: 'ComponentDatePickerWeekShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerWeekShortcutPosition', routerLink: { name: 'ComponentDatePickerWeekShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerWeekShortcutCustom', routerLink: { name: 'ComponentDatePickerWeekShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerWeekDefVal', routerLink: { name: 'ComponentDatePickerWeekDefVal' } },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.datePickerCustomSlotTemplate',
          children: [
            // 自定义顶部模板
            { i18nKey: 'app.compMenu.datePickerWeekTemplateTop', routerLink: { name: 'ComponentDatePickerWeekTemplateTop' } },
            // 自定义底部模板
            { i18nKey: 'app.compMenu.datePickerWeekTemplateBottom', routerLink: { name: 'ComponentDatePickerWeekTemplateBottom' } },
            // 自定义左侧模板
            { i18nKey: 'app.compMenu.datePickerWeekTemplateLeft', routerLink: { name: 'ComponentDatePickerWeekTemplateLeft' } },
            // 自定义右侧模板
            { i18nKey: 'app.compMenu.datePickerWeekTemplateRight', routerLink: { name: 'ComponentDatePickerWeekTemplateRight' } }
          ]
        }
      ]
    },
    {
      // 月度类型
      i18nKey: 'app.compMenu.datePickerMonthType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerMonthBase', routerLink: { name: 'ComponentDatePickerMonthBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerMonthClearable', routerLink: { name: 'ComponentDatePickerMonthClearable' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerMonthMultiple', routerLink: { name: 'ComponentDatePickerMonthMultiple' } },
        {
          // 掩码输入
          i18nKey: 'app.compMenu.datePickerMaskedInput',
          children: [
            // 掩码输入
            { i18nKey: 'app.compMenu.datePickerMonthMaskedIsMasked', routerLink: { name: 'ComponentDatePickerMonthMaskedIsMasked' } },
            // 方向键操作
            { i18nKey: 'app.compMenu.datePickerMonthMaskedIsArrow', routerLink: { name: 'ComponentDatePickerMonthMaskedIsArrow' } },
            // 掩码格式
            { i18nKey: 'app.compMenu.datePickerMonthMaskedFormat', routerLink: { name: 'ComponentDatePickerMonthMaskedFormat' } },
            // 自定义占位符
            { i18nKey: 'app.compMenu.datePickerMonthMaskedMaskPlaceholder', routerLink: { name: 'ComponentDatePickerMonthMaskedMaskPlaceholder' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.datePickerMonthMaskedAlign', routerLink: { name: 'ComponentDatePickerMonthMaskedAlign' } }
          ]
        },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerMonthShortcutCode', routerLink: { name: 'ComponentDatePickerMonthShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerMonthShortcutStatus', routerLink: { name: 'ComponentDatePickerMonthShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerMonthShortcutPosition', routerLink: { name: 'ComponentDatePickerMonthShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerMonthShortcutCustom', routerLink: { name: 'ComponentDatePickerMonthShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerMonthDefVal', routerLink: { name: 'ComponentDatePickerMonthDefVal' } }
      ]
    },
    {
      // 季度类型
      i18nKey: 'app.compMenu.datePickerQuarterType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerQuarterBase', routerLink: { name: 'ComponentDatePickerQuarterBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerQuarterClearable', routerLink: { name: 'ComponentDatePickerQuarterClearable' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerQuarterMultiple', routerLink: { name: 'ComponentDatePickerQuarterMultiple' } },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerQuarterShortcutCode', routerLink: { name: 'ComponentDatePickerQuarterShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerQuarterShortcutStatus', routerLink: { name: 'ComponentDatePickerQuarterShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerQuarterShortcutPosition', routerLink: { name: 'ComponentDatePickerQuarterShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerQuarterShortcutCustom', routerLink: { name: 'ComponentDatePickerQuarterShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerQuarterDefVal', routerLink: { name: 'ComponentDatePickerQuarterDefVal' } }
      ]
    },
    {
      // 年度类型
      i18nKey: 'app.compMenu.datePickerYearType',
      children: [
        // 绑定值格式
        { i18nKey: 'app.compMenu.datePickerYearBase', routerLink: { name: 'ComponentDatePickerYearBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.datePickerYearClearable', routerLink: { name: 'ComponentDatePickerYearClearable' } },
        // 多选
        { i18nKey: 'app.compMenu.datePickerYearMultiple', routerLink: { name: 'ComponentDatePickerYearMultiple' } },
        {
          // 掩码输入
          i18nKey: 'app.compMenu.datePickerMaskedInput',
          children: [
            // 掩码输入
            { i18nKey: 'app.compMenu.datePickerYearMaskedIsMasked', routerLink: { name: 'ComponentDatePickerYearMaskedIsMasked' } },
            // 方向键操作
            { i18nKey: 'app.compMenu.datePickerYearMaskedIsArrow', routerLink: { name: 'ComponentDatePickerYearMaskedIsArrow' } },
            // 掩码格式
            { i18nKey: 'app.compMenu.datePickerYearMaskedFormat', routerLink: { name: 'ComponentDatePickerYearMaskedFormat' } },
            // 自定义占位符
            { i18nKey: 'app.compMenu.datePickerYearMaskedMaskPlaceholder', routerLink: { name: 'ComponentDatePickerYearMaskedMaskPlaceholder' } },
            // 对齐方式
            { i18nKey: 'app.compMenu.datePickerYearMaskedAlign', routerLink: { name: 'ComponentDatePickerYearMaskedAlign' } }
          ]
        },
        {
          // 快捷按钮
          i18nKey: 'app.compMenu.datePickerShortcut',
          children: [
            // 内置 Code
            { i18nKey: 'app.compMenu.datePickerYearShortcutCode', routerLink: { name: 'ComponentDatePickerYearShortcutCode' } },
            // 按钮状态颜色
            { i18nKey: 'app.compMenu.datePickerYearShortcutStatus', routerLink: { name: 'ComponentDatePickerYearShortcutStatus' } },
            // 显示位置
            { i18nKey: 'app.compMenu.datePickerYearShortcutPosition', routerLink: { name: 'ComponentDatePickerYearShortcutPosition' } },
            // 自定义快捷按钮
            { i18nKey: 'app.compMenu.datePickerYearShortcutCustom', routerLink: { name: 'ComponentDatePickerYearShortcutCustom' } }
          ]
        },
        // 面板的默认日期
        { i18nKey: 'app.compMenu.datePickerYearDefVal', routerLink: { name: 'ComponentDatePickerYearDefVal' } }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.datePickerFeatureExamples',
      children: [
        // 实现日期带小圆点
        { i18nKey: 'app.compMenu.datePickerFestivalMethod', routerLink: { name: 'ComponentDatePickerFestivalMethod' } },
        // 实现农历及节假日
        { i18nKey: 'app.compMenu.datePickerHolidays', routerLink: { name: 'ComponentDatePickerHolidays' } }
      ]
    },
    {
      // 快捷按钮指令（全局复用）
      i18nKey: 'app.compMenu.datePickerShortcutGlobalCommands',
      children: [
        { title: 'API', routerLink: { name: 'GlobalCommandsDatePickerAPI' } },
        // 快捷按钮
        { i18nKey: 'app.compMenu.globalCommandsDatePickerBase', routerLink: { name: 'GlobalCommandsDatePickerBase' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.datePickerPermissionCode', routerLink: { name: 'ComponentDatePickerPermissionCode' } }
  ]
}
