import { NavVO } from '@/common/nav'

export const numberInputNavConfig: NavVO = {
  // NumberInput 数值输入
  i18nKey: 'app.compNames.numberInput',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'number-input' } } },
    {
      // 数值
      i18nKey: 'app.compMenu.numberInputNumberType',
      children: [
        // 尺寸大小
        { i18nKey: 'app.compMenu.numberInputNumberSize', routerLink: { name: 'ComponentNumberInputNumberSize' } },
        // 基础
        { i18nKey: 'app.compMenu.numberInputNumberBase', routerLink: { name: 'ComponentNumberInputNumberBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.numberInputNumberClearable', routerLink: { name: 'ComponentNumberInputNumberClearable' } },
        // 只读模式
        { i18nKey: 'app.compMenu.numberInputNumberReadonly', routerLink: { name: 'ComponentNumberInputNumberReadonly' } },
        // 宽度
        { i18nKey: 'app.compMenu.numberInputNumberWidth', routerLink: { name: 'ComponentNumberInputNumberWidth' } },
        // 输入负数
        { i18nKey: 'app.compMenu.numberInputNumberNegative', routerLink: { name: 'ComponentNumberInputNumberNegative' } },
        // 设置步数
        { i18nKey: 'app.compMenu.numberInputNumberStep', routerLink: { name: 'ComponentNumberInputNumberStep' } },
        // 最小值与最大值
        { i18nKey: 'app.compMenu.numberInputNumberRange', routerLink: { name: 'ComponentNumberInputNumberRange' } },
        // 控制按钮
        { i18nKey: 'app.compMenu.numberInputNumberControls', routerLink: { name: 'ComponentNumberInputNumberControls' } },
        // 按钮布局
        { i18nKey: 'app.compMenu.numberInputNumberLayout', routerLink: { name: 'ComponentNumberInputNumberLayout' } },
        // 自定义按钮图标
        { i18nKey: 'app.compMenu.numberInputNumberControlIcon', routerLink: { name: 'ComponentNumberInputNumberControlIcon' } },
        // 前缀后缀图标
        { i18nKey: 'app.compMenu.numberInputNumberIcon', routerLink: { name: 'ComponentNumberInputNumberIcon' } },
        // 浮动文字
        { i18nKey: 'app.compMenu.numberInputNumberFloatContent', routerLink: { name: 'ComponentNumberInputNumberFloatContent' } },
        // 显示 Tooltip 提示
        { i18nKey: 'app.compMenu.numberInputNumberShowTip', routerLink: { name: 'ComponentNumberInputNumberShowTip' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.numberInputNumberTemplate', routerLink: { name: 'ComponentNumberInputNumberTemplate' } }
      ]
    },
    {
      // 整数
      i18nKey: 'app.compMenu.numberInputIntegerType',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.numberInputIntegerBase', routerLink: { name: 'ComponentNumberInputIntegerBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.numberInputIntegerClearable', routerLink: { name: 'ComponentNumberInputIntegerClearable' } },
        // 只读模式
        { i18nKey: 'app.compMenu.numberInputIntegerReadonly', routerLink: { name: 'ComponentNumberInputIntegerReadonly' } },
        // 输入负数
        { i18nKey: 'app.compMenu.numberInputIntegerNegative', routerLink: { name: 'ComponentNumberInputIntegerNegative' } },
        // 设置步数
        { i18nKey: 'app.compMenu.numberInputIntegerStep', routerLink: { name: 'ComponentNumberInputIntegerStep' } },
        // 最小值与最大值
        { i18nKey: 'app.compMenu.numberInputIntegerRange', routerLink: { name: 'ComponentNumberInputIntegerRange' } },
        // 控制按钮
        { i18nKey: 'app.compMenu.numberInputIntegerControls', routerLink: { name: 'ComponentNumberInputIntegerControls' } }
      ]
    },
    {
      // 小数
      i18nKey: 'app.compMenu.numberInputFloatType',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.numberInputFloatBase', routerLink: { name: 'ComponentNumberInputFloatBase' } },
        // 可清除
        { i18nKey: 'app.compMenu.numberInputFloatClearable', routerLink: { name: 'ComponentNumberInputFloatClearable' } },
        // 只读模式
        { i18nKey: 'app.compMenu.numberInputFloatReadonly', routerLink: { name: 'ComponentNumberInputFloatReadonly' } },
        // 设置步数
        { i18nKey: 'app.compMenu.numberInputFloatStep', routerLink: { name: 'ComponentNumberInputFloatStep' } },
        // 小数位数
        { i18nKey: 'app.compMenu.numberInputFloatDigits', routerLink: { name: 'ComponentNumberInputFloatDigits' } },
        // 舍入方式
        { i18nKey: 'app.compMenu.numberInputFloatMode', routerLink: { name: 'ComponentNumberInputFloatMode' } },
        // 最小值与最大值
        { i18nKey: 'app.compMenu.numberInputFloatRange', routerLink: { name: 'ComponentNumberInputFloatRange' } },
        // 自动补0
        { i18nKey: 'app.compMenu.numberInputFloatAutoFill', routerLink: { name: 'ComponentNumberInputFloatAutoFill' } },
        // 控制按钮
        { i18nKey: 'app.compMenu.numberInputFloatControls', routerLink: { name: 'ComponentNumberInputFloatControls' } }
      ]
    },
    {
      // 金额
      i18nKey: 'app.compMenu.numberInputAmountType',
      children: [
        // 基础
        { i18nKey: 'app.compMenu.numberInputAmountBase', routerLink: { name: 'ComponentNumberInputAmountBase' } },
        // 对齐方式
        { i18nKey: 'app.compMenu.numberInputAmountAlign', routerLink: { name: 'ComponentNumberInputAmountAlign' } },
        // 可清除
        { i18nKey: 'app.compMenu.numberInputAmountClearable', routerLink: { name: 'ComponentNumberInputAmountClearable' } },
        // 只读模式
        { i18nKey: 'app.compMenu.numberInputAmountReadonly', routerLink: { name: 'ComponentNumberInputAmountReadonly' } },
        // 输入负数
        { i18nKey: 'app.compMenu.numberInputAmountNegative', routerLink: { name: 'ComponentNumberInputAmountNegative' } },
        // 设置步数
        { i18nKey: 'app.compMenu.numberInputAmountStep', routerLink: { name: 'ComponentNumberInputAmountStep' } },
        // 小数位数
        { i18nKey: 'app.compMenu.numberInputAmountDigits', routerLink: { name: 'ComponentNumberInputAmountDigits' } },
        // 舍入方式
        { i18nKey: 'app.compMenu.numberInputAmountMode', routerLink: { name: 'ComponentNumberInputAmountMode' } },
        // 最小值与最大值
        { i18nKey: 'app.compMenu.numberInputAmountRange', routerLink: { name: 'ComponentNumberInputAmountRange' } },
        // 自动补0
        { i18nKey: 'app.compMenu.numberInputAmountAutoFill', routerLink: { name: 'ComponentNumberInputAmountAutoFill' } },
        // 显示货币符号
        { i18nKey: 'app.compMenu.numberInputAmountShowCurrency', routerLink: { name: 'ComponentNumberInputAmountShowCurrency' } },
        // 控制按钮
        { i18nKey: 'app.compMenu.numberInputAmountControls', routerLink: { name: 'ComponentNumberInputAmountControls' } },
        // 按钮布局
        { i18nKey: 'app.compMenu.numberInputAmountLayout', routerLink: { name: 'ComponentNumberInputAmountLayout' } },
        // 自定义按钮图标
        { i18nKey: 'app.compMenu.numberInputAmountControlIcon', routerLink: { name: 'ComponentNumberInputAmountControlIcon' } },
        // 前缀后缀图标
        { i18nKey: 'app.compMenu.numberInputAmountIcon', routerLink: { name: 'ComponentNumberInputAmountIcon' } },
        // 浮动文字
        { i18nKey: 'app.compMenu.numberInputAmountFloatContent', routerLink: { name: 'ComponentNumberInputAmountFloatContent' } },
        // 显示 Tooltip 提示
        { i18nKey: 'app.compMenu.numberInputAmountShowTip', routerLink: { name: 'ComponentNumberInputAmountShowTip' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.numberInputAmountTemplate', routerLink: { name: 'ComponentNumberInputAmountTemplate' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.numberInputPermissionCode', routerLink: { name: 'ComponentNumberInputPermissionCode' } }
  ]
}
