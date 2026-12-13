import { NavVO } from '@/common/nav'

export const backtopNavConfig: NavVO = {
  i18nKey: 'app.aside.menu.backtopTitle',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'backtop' } }, keywords: 'vxe-backtop' },
    { i18nKey: 'app.aside.menu.basicSize', routerLink: { name: 'ComponentBacktopSize' } },
    { i18nKey: 'app.aside.menu.basicStatusColor', routerLink: { name: 'ComponentBacktopStatus' } },
    { i18nKey: 'app.aside.menu.basicCircle', routerLink: { name: 'ComponentBacktopCircle' } },
    { i18nKey: 'app.aside.menu.basicIcon', routerLink: { name: 'ComponentBacktopIcon' } },
    { i18nKey: 'app.aside.menu.basicText', routerLink: { name: 'ComponentBacktopContent' } },
    { i18nKey: 'app.aside.menu.basicCustomPosition', routerLink: { name: 'ComponentBacktopPos' } },
    {
      i18nKey: 'app.aside.menu.basicCustomSlotTemplate',
      children: [
        { i18nKey: 'app.aside.menu.basicCustomContentTemplate', routerLink: { name: 'ComponentBacktopTemplateDefault' } },
        { i18nKey: 'app.aside.menu.basicCustomTopTemplate', routerLink: { name: 'ComponentBacktopTemplateTop' } },
        { i18nKey: 'app.aside.menu.basicCustomBottomTemplate', routerLink: { name: 'ComponentBacktopTemplateBottom' } }
      ]
    }
  ]
}
