import { NavVO } from '@/common/nav'

export const carouselNavConfig: NavVO = {
  // Carousel 轮播图
  i18nKey: 'app.compNames.carousel',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'carousel' } }, keywords: 'vxe-carousel' },
    // 基础
    { i18nKey: 'app.compMenu.carouselBase', routerLink: { name: 'ComponentCarouselBase' } },
    // 高度
    { i18nKey: 'app.compMenu.carouselHeight', routerLink: { name: 'ComponentCarouselHeight' } },
    // 纵向排版
    { i18nKey: 'app.compMenu.carouselVertical', routerLink: { name: 'ComponentCarouselVertical' } },
    // 配置式
    { i18nKey: 'app.compMenu.carouselOptions', routerLink: { name: 'ComponentCarouselOptions' } },
    // 绑定值
    { i18nKey: 'app.compMenu.carouselModel', routerLink: { name: 'ComponentCarouselModel' } },
    // 预览图片
    { i18nKey: 'app.compMenu.carouselShowPreview', routerLink: { name: 'ComponentCarouselShowPreview' } },
    // 自定义插槽模板
    { i18nKey: 'app.compMenu.carouselTemplate', routerLink: { name: 'ComponentCarouselTemplate' } },
    // 自动切换
    { i18nKey: 'app.compMenu.carouselAutoPlay', routerLink: { name: 'ComponentCarouselAutoPlay' } },
    // 指示器
    { i18nKey: 'app.compMenu.carouselShowIndicators', routerLink: { name: 'ComponentCarouselShowIndicators' } }
  ]
}
