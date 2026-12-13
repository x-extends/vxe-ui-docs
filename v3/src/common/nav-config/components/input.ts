import { NavVO } from '@/common/nav'

export const inputNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataInputTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'input' } } },
    { i18nKey: 'app.aside.menu.dataInputSize', routerLink: { name: 'ComponentInputSize' } },
    { i18nKey: 'app.aside.menu.dataInputType', routerLink: { name: 'ComponentInputType' } },
    { i18nKey: 'app.aside.menu.dataInputReadonly', routerLink: { name: 'ComponentInputReadonly' } },
    { i18nKey: 'app.aside.menu.dataInputEditable', routerLink: { name: 'ComponentInputEditable' } },
    { i18nKey: 'app.aside.menu.dataInputDisabled', routerLink: { name: 'ComponentInputDisabled' } },
    { i18nKey: 'app.aside.menu.dataInputClearable', routerLink: { name: 'ComponentInputClearable' } },
    { i18nKey: 'app.aside.menu.dataInputWidth', routerLink: { name: 'ComponentInputWidth' } },
    { i18nKey: 'app.aside.menu.dataInputTrim', routerLink: { name: 'ComponentInputTrim' } },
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
    // { title: '小数类型', routerLink: { name: 'ComponentInputFloat' } },
    { i18nKey: 'app.aside.menu.dataInputFloatContent', routerLink: { name: 'ComponentInputFloatContent' } },
    { i18nKey: 'app.aside.menu.dataInputCount', routerLink: { name: 'ComponentInputCount' } },
    { i18nKey: 'app.aside.menu.dataInputPrefix', routerLink: { name: 'ComponentInputPrefix' } },
    { i18nKey: 'app.aside.menu.dataInputSuffix', routerLink: { name: 'ComponentInputSuffix' } },
    {
      i18nKey: 'app.aside.menu.dataInputCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.dataInputPrefixTemplate', routerLink: { name: 'ComponentInputTemplatePrefix' } },
        { i18nKey: 'app.aside.menu.dataInputSuffixTemplate', routerLink: { name: 'ComponentInputTemplateSuffix' } }
      ]
    }
  ]
}
