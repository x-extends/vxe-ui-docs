import { NavVO } from '@/common/nav'

export const segmentedNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.basicSegmentedTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'segmented' } }, keywords: 'vxe-segmented' },
    { i18nKey: 'app.aside.menu.basicSize', routerLink: { name: 'ComponentSegmentedSize' } },
    { i18nKey: 'app.aside.menu.basicStatusColor', routerLink: { name: 'ComponentSegmentedStatus' } },
    { i18nKey: 'app.aside.menu.basicIcon', routerLink: { name: 'ComponentSegmentedIcon' } },
    { i18nKey: 'app.aside.menu.basicDisabled', routerLink: { name: 'ComponentSegmentedDisabled' } },
    { i18nKey: 'app.aside.menu.basicTypeStyle', routerLink: { name: 'ComponentSegmentedType' } },
    { i18nKey: 'app.aside.menu.basicWidth', routerLink: { name: 'ComponentSegmentedWidth' } },
    {
      i18nKey: 'app.aside.menu.basicCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.basicCustomContentTemplate', routerLink: { name: 'ComponentSegmentedTemplateDefault' } }
      ]
    }
  ]
}
