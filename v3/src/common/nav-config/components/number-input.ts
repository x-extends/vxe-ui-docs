import { NavVO } from '@/common/nav'

export const numberInputNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataNumberInputTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'number-input' } } },
    {
      i18nKey: 'app.aside.menu.dataNumberInputNumberType',
      children: [
        { i18nKey: 'app.aside.menu.dataNumberInputSize', routerLink: { name: 'ComponentNumberInputNumberSize' } },
        { i18nKey: 'app.aside.menu.dataNumberInputBase', routerLink: { name: 'ComponentNumberInputNumberBase' } },
        { i18nKey: 'app.aside.menu.dataNumberInputClearable', routerLink: { name: 'ComponentNumberInputNumberClearable' } },
        { i18nKey: 'app.aside.menu.dataNumberInputReadonly', routerLink: { name: 'ComponentNumberInputNumberReadonly' } },
        { i18nKey: 'app.aside.menu.dataNumberInputWidth', routerLink: { name: 'ComponentNumberInputNumberWidth' } },
        { i18nKey: 'app.aside.menu.dataNumberInputNegative', routerLink: { name: 'ComponentNumberInputNumberNegative' } },
        { i18nKey: 'app.aside.menu.dataNumberInputStep', routerLink: { name: 'ComponentNumberInputNumberStep' } },
        { i18nKey: 'app.aside.menu.dataNumberInputRange', routerLink: { name: 'ComponentNumberInputNumberRange' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControls', routerLink: { name: 'ComponentNumberInputNumberControls' } },
        { i18nKey: 'app.aside.menu.dataNumberInputLayout', routerLink: { name: 'ComponentNumberInputNumberLayout' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControlIcon', routerLink: { name: 'ComponentNumberInputNumberControlIcon' } },
        { i18nKey: 'app.aside.menu.dataNumberInputIcon', routerLink: { name: 'ComponentNumberInputNumberIcon' } },
        { i18nKey: 'app.aside.menu.dataNumberInputFloatContent', routerLink: { name: 'ComponentNumberInputNumberFloatContent' } },
        { i18nKey: 'app.aside.menu.dataNumberInputShowTip', routerLink: { name: 'ComponentNumberInputNumberShowTip' } },
        { i18nKey: 'app.aside.menu.dataNumberInputTemplate', routerLink: { name: 'ComponentNumberInputNumberTemplate' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataNumberInputIntegerType',
      children: [
        { i18nKey: 'app.aside.menu.dataNumberInputBase', routerLink: { name: 'ComponentNumberInputIntegerBase' } },
        { i18nKey: 'app.aside.menu.dataNumberInputClearable', routerLink: { name: 'ComponentNumberInputIntegerClearable' } },
        { i18nKey: 'app.aside.menu.dataNumberInputReadonly', routerLink: { name: 'ComponentNumberInputIntegerReadonly' } },
        { i18nKey: 'app.aside.menu.dataNumberInputNegative', routerLink: { name: 'ComponentNumberInputIntegerNegative' } },
        { i18nKey: 'app.aside.menu.dataNumberInputStep', routerLink: { name: 'ComponentNumberInputIntegerStep' } },
        { i18nKey: 'app.aside.menu.dataNumberInputRange', routerLink: { name: 'ComponentNumberInputIntegerRange' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControls', routerLink: { name: 'ComponentNumberInputIntegerControls' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataNumberInputFloatType',
      children: [
        { i18nKey: 'app.aside.menu.dataNumberInputBase', routerLink: { name: 'ComponentNumberInputFloatBase' } },
        { i18nKey: 'app.aside.menu.dataNumberInputClearable', routerLink: { name: 'ComponentNumberInputFloatClearable' } },
        { i18nKey: 'app.aside.menu.dataNumberInputReadonly', routerLink: { name: 'ComponentNumberInputFloatReadonly' } },
        { i18nKey: 'app.aside.menu.dataNumberInputStep', routerLink: { name: 'ComponentNumberInputFloatStep' } },
        { i18nKey: 'app.aside.menu.dataNumberInputDigits', routerLink: { name: 'ComponentNumberInputFloatDigits' } },
        { i18nKey: 'app.aside.menu.dataNumberInputMode', routerLink: { name: 'ComponentNumberInputFloatMode' } },
        { i18nKey: 'app.aside.menu.dataNumberInputRange', routerLink: { name: 'ComponentNumberInputFloatRange' } },
        { i18nKey: 'app.aside.menu.dataNumberInputAutoFill', routerLink: { name: 'ComponentNumberInputFloatAutoFill' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControls', routerLink: { name: 'ComponentNumberInputFloatControls' } }
      ]
    },
    {
      i18nKey: 'app.aside.menu.dataNumberInputAmountType',
      children: [
        { i18nKey: 'app.aside.menu.dataNumberInputBase', routerLink: { name: 'ComponentNumberInputAmountBase' } },
        { i18nKey: 'app.aside.menu.dataNumberInputAlign', routerLink: { name: 'ComponentNumberInputAmountAlign' } },
        { i18nKey: 'app.aside.menu.dataNumberInputClearable', routerLink: { name: 'ComponentNumberInputAmountClearable' } },
        { i18nKey: 'app.aside.menu.dataNumberInputReadonly', routerLink: { name: 'ComponentNumberInputAmountReadonly' } },
        { i18nKey: 'app.aside.menu.dataNumberInputNegative', routerLink: { name: 'ComponentNumberInputAmountNegative' } },
        { i18nKey: 'app.aside.menu.dataNumberInputStep', routerLink: { name: 'ComponentNumberInputAmountStep' } },
        { i18nKey: 'app.aside.menu.dataNumberInputDigits', routerLink: { name: 'ComponentNumberInputAmountDigits' } },
        { i18nKey: 'app.aside.menu.dataNumberInputMode', routerLink: { name: 'ComponentNumberInputAmountMode' } },
        { i18nKey: 'app.aside.menu.dataNumberInputRange', routerLink: { name: 'ComponentNumberInputAmountRange' } },
        { i18nKey: 'app.aside.menu.dataNumberInputAutoFill', routerLink: { name: 'ComponentNumberInputAmountAutoFill' } },
        { i18nKey: 'app.aside.menu.dataNumberInputShowCurrency', routerLink: { name: 'ComponentNumberInputAmountShowCurrency' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControls', routerLink: { name: 'ComponentNumberInputAmountControls' } },
        { i18nKey: 'app.aside.menu.dataNumberInputLayout', routerLink: { name: 'ComponentNumberInputAmountLayout' } },
        { i18nKey: 'app.aside.menu.dataNumberInputControlIcon', routerLink: { name: 'ComponentNumberInputAmountControlIcon' } },
        { i18nKey: 'app.aside.menu.dataNumberInputIcon', routerLink: { name: 'ComponentNumberInputAmountIcon' } },
        { i18nKey: 'app.aside.menu.dataNumberInputFloatContent', routerLink: { name: 'ComponentNumberInputAmountFloatContent' } },
        { i18nKey: 'app.aside.menu.dataNumberInputShowTip', routerLink: { name: 'ComponentNumberInputAmountShowTip' } },
        { i18nKey: 'app.aside.menu.dataNumberInputTemplate', routerLink: { name: 'ComponentNumberInputAmountTemplate' } }
      ]
    }
  ]
}
