import { NavVO } from '@/common/nav'

export const countdownNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.otherCountdownTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'countdown' } } },
    { i18nKey: 'app.aside.menu.otherCountdownSize', routerLink: { name: 'ComponentCountdownSize' } },
    { i18nKey: 'app.aside.menu.otherCountdownBase', routerLink: { name: 'ComponentCountdownBase' } },
    { i18nKey: 'app.aside.menu.otherCountdownFormat', routerLink: { name: 'ComponentCountdownFormat' } },
    { i18nKey: 'app.aside.menu.otherCountdownCustomSlotTemplate', routerLink: { name: 'ComponentCountdownTemplate' } }
  ]
}
