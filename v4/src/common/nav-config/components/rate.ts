import { NavVO } from '@/common/nav'

export const rateNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.dataRateTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'rate' } } },
    { i18nKey: 'app.aside.menu.dataRateSize', routerLink: { name: 'ComponentRateSize' } },
    { i18nKey: 'app.aside.menu.dataRateStatusColor', routerLink: { name: 'ComponentRateStatus' } },
    { i18nKey: 'app.aside.menu.dataRateDisabled', routerLink: { name: 'ComponentRateDisabled' } }
  ]
}
