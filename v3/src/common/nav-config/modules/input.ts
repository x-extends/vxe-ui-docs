import { NavVO } from '@/common/nav'

export const inputNavConfig: NavVO = {
  // Input 单行输入框
  i18nKey: 'app.compNames.input',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'input' } } },
    // 尺寸大小
    { i18nKey: 'app.compMenu.inputSize', routerLink: { name: 'ComponentInputSize' } },
    // 类型
    { i18nKey: 'app.compMenu.inputType', routerLink: { name: 'ComponentInputType' } },
    // 查看模式
    { i18nKey: 'app.compMenu.inputReadonly', routerLink: { name: 'ComponentInputReadonly' } },
    // 不可编辑
    { i18nKey: 'app.compMenu.inputEditable', routerLink: { name: 'ComponentInputEditable' } },
    // 禁用
    { i18nKey: 'app.compMenu.inputDisabled', routerLink: { name: 'ComponentInputDisabled' } },
    // 可清除
    { i18nKey: 'app.compMenu.inputClearable', routerLink: { name: 'ComponentInputClearable' } },
    // 宽度
    { i18nKey: 'app.compMenu.inputWidth', routerLink: { name: 'ComponentInputWidth' } },
    // 自动去掉左右空格
    { i18nKey: 'app.compMenu.inputTrim', routerLink: { name: 'ComponentInputTrim' } },
    // { title: '密码类型', routerLink: { name: 'ComponentInputPassword' } },
    // { title: '时间类型', routerLink: { name: 'ComponentInputTime' } },
    // { title: '日期类型', routerLink: { name: 'ComponentInputDate' } },
    // { title: '日期带时间类型', routerLink: { name: 'ComponentInputDatetime' } },
    // { title: '周类型', routerLink: { name: 'ComponentInputWeek' } },
    // { title: '月度类型', routerLink: { name: 'ComponentInputMonth' } },
    // { title: '季度类型', routerLink: { name: 'ComponentInputQuarter' } },
    // { title: '年度类型', routerLink: { name: 'ComponentInputYear' } },
    // { title: '数值类型', routerLink: { name: 'ComponentInputNumber' } },
    // { title: '整数类型', routerLink: { name: 'ComponentInputInteger' } },
    // 显示浮动标签
    { i18nKey: 'app.compMenu.inputFloatContent', routerLink: { name: 'ComponentInputFloatContent' } },
    // 显示字数统计
    { i18nKey: 'app.compMenu.inputCount', routerLink: { name: 'ComponentInputCount' } },
    // 前缀
    { i18nKey: 'app.compMenu.inputPrefix', routerLink: { name: 'ComponentInputPrefix' } },
    // 后缀
    { i18nKey: 'app.compMenu.inputSuffix', routerLink: { name: 'ComponentInputSuffix' } },
    {
      // 自定义插槽模板
      i18nKey: 'app.compMenu.inputCustomSlotTemplate',
      children: [
        // 前缀插槽模板
        { i18nKey: 'app.compMenu.inputTemplatePrefix', routerLink: { name: 'ComponentInputTemplatePrefix' } },
        // 后缀插槽模板
        { i18nKey: 'app.compMenu.inputTemplateSuffix', routerLink: { name: 'ComponentInputTemplateSuffix' } }
      ]
    }
  ]
}
