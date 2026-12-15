import { NavVO } from '@/common/nav'

export const listDesignNavConfig: NavVO = {
  // ListDesign 列表设计器
  i18nKey: 'app.compNames.listDesign',
  icon: 'vxe-icon-num-list',
  children: [
    // { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'list-design' } } },
    // {
    //   // 使用设计器
    //   i18nKey: 'app.compMenu.listDesignUse',
    //   children: [
    //     // 基础功能
    //     { i18nKey: 'app.compMenu.listDesignBase', routerLink: { name: 'ComponentListDesignBase' } },
    //     // 移动端设计器
    //     { i18nKey: 'app.compMenu.listDesignMobile', routerLink: { name: 'ComponentListDesignMobile' } },
    //     // PC 端和移动端设计器
    //     { i18nKey: 'app.compMenu.listDesignPcAndMobile', routerLink: { name: 'ComponentListDesignPcAndMobile' } },
    //     // 集成表单设计器
    //     { i18nKey: 'app.compMenu.listDesignFormAndList', routerLink: { name: 'ComponentListDesignFormAndList' } }
    //   ]
    // }
  ]
}
