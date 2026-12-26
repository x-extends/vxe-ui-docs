import { NavVO } from '@/common/nav'

export const modalNavConfig: NavVO = {
  // Modal 弹窗
  i18nKey: 'app.compNames.modal',
  icon: 'vxe-icon-modal',
  children: [
    { title: 'API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'modal' } } },
    {
      // 消息框
      i18nKey: 'app.compMenu.modalMessageTitle',
      children: [
        // 全局调用
        { i18nKey: 'app.compMenu.modalMessageGlobal', routerLink: { name: 'ComponentModalMessageGlobal' } },
        // 唯一
        { i18nKey: 'app.compMenu.modalMessageMultiple', routerLink: { name: 'ComponentModalMessageMultiple' } },
        // 状态提示
        { i18nKey: 'app.compMenu.modalMessageStatus', routerLink: { name: 'ComponentModalMessageStatus' } },
        // 显示HTML标签
        { i18nKey: 'app.compMenu.modalMessageHtml', routerLink: { name: 'ComponentModalMessageHtml' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.modalMessageTemplate', routerLink: { name: 'ComponentModalMessageTemplate' } }
      ]
    },
    {
      // 通知框
      i18nKey: 'app.compMenu.modalNotificationTitle',
      children: [
        // 全局调用
        { i18nKey: 'app.compMenu.modalNotificationGlobal', routerLink: { name: 'ComponentModalNotificationGlobal' } },
        // 唯一
        { i18nKey: 'app.compMenu.modalNotificationMultiple', routerLink: { name: 'ComponentModalNotificationMultiple' } },
        // 状态提示
        { i18nKey: 'app.compMenu.modalNotificationStatus', routerLink: { name: 'ComponentModalNotificationStatus' } },
        // 显示HTML标签
        { i18nKey: 'app.compMenu.modalNotificationHtml', routerLink: { name: 'ComponentModalNotificationHtml' } },
        // 带操作按钮
        { i18nKey: 'app.compMenu.modalNotificationFooter', routerLink: { name: 'ComponentModalNotificationFooter' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.modalNotificationTemplate', routerLink: { name: 'ComponentModalNotificationTemplate' } }
      ]
    },
    {
      // 提示框
      i18nKey: 'app.compMenu.modalAlertTitle',
      children: [
        // 全局调用
        { i18nKey: 'app.compMenu.modalAlertGlobal', routerLink: { name: 'ComponentModalAlertGlobal' } },
        // 显示HTML标签
        { i18nKey: 'app.compMenu.modalAlertHtml', routerLink: { name: 'ComponentModalAlertHtml' } },
        // 弹出多个
        { i18nKey: 'app.compMenu.modalAlertMultiple', routerLink: { name: 'ComponentModalAlertMultiple' } },
        // 禁止拖动
        { i18nKey: 'app.compMenu.modalAlertDraggable', routerLink: { name: 'ComponentModalAlertDraggable' } },
        // 按 Esc 键可关闭
        { i18nKey: 'app.compMenu.modalAlertEscClosable', routerLink: { name: 'ComponentModalAlertEscClosable' } },
        // 状态提示
        { i18nKey: 'app.compMenu.modalAlertStatus', routerLink: { name: 'ComponentModalAlertStatus' } },
        // 手动关闭
        { i18nKey: 'app.compMenu.modalAlertManual', routerLink: { name: 'ComponentModalAlertManual' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.modalAlertTemplate', routerLink: { name: 'ComponentModalAlertTemplate' } }
      ]
    },
    {
      // 确认框
      i18nKey: 'app.compMenu.modalConfirmTitle',
      children: [
        // 全局调用
        { i18nKey: 'app.compMenu.modalConfirmGlobal', routerLink: { name: 'ComponentModalConfirmGlobal' } },
        // 加载中
        { i18nKey: 'app.compMenu.modalConfirmLoading', routerLink: { name: 'ComponentModalConfirmLoading' } },
        // 显示HTML标签
        { i18nKey: 'app.compMenu.modalConfirmHtml', routerLink: { name: 'ComponentModalConfirmHtml' } },
        // 弹出多个
        { i18nKey: 'app.compMenu.modalConfirmMultiple', routerLink: { name: 'ComponentModalConfirmMultiple' } },
        // 禁止拖动
        { i18nKey: 'app.compMenu.modalConfirmDraggable', routerLink: { name: 'ComponentModalConfirmDraggable' } },
        // 按 Esc 键可关闭
        { i18nKey: 'app.compMenu.modalConfirmEscClosable', routerLink: { name: 'ComponentModalConfirmEscClosable' } },
        // 手动关闭
        { i18nKey: 'app.compMenu.modalConfirmManual', routerLink: { name: 'ComponentModalConfirmManual' } },
        // 自定义插槽模板
        { i18nKey: 'app.compMenu.modalConfirmTemplate', routerLink: { name: 'ComponentModalConfirmTemplate' } }
      ]
    },
    {
      // 窗口模式
      i18nKey: 'app.compMenu.modalModalTitle',
      children: [
        // 全局调用
        { i18nKey: 'app.compMenu.modalModalGlobal', routerLink: { name: 'ComponentModalModalGlobal' } },
        // 弹窗
        { i18nKey: 'app.compMenu.modalModalBase', routerLink: { name: 'ComponentModalModalBase' } },
        // 尺寸大小
        { i18nKey: 'app.compMenu.modalModalSize', routerLink: { name: 'ComponentModalModalSize' } },
        // 自定义模板
        { i18nKey: 'app.compMenu.modalModalTemplateFooter', routerLink: { name: 'ComponentModalModalTemplateFooter' } },
        // 完整插槽模板
        { i18nKey: 'app.compMenu.modalModalTemplateLayout', routerLink: { name: 'ComponentModalModalTemplateLayout' } },
        // 边框
        { i18nKey: 'app.compMenu.modalModalBorder', routerLink: { name: 'ComponentModalModalBorder' } },
        // 标题背景
        { i18nKey: 'app.compMenu.modalModalTitleBg', routerLink: { name: 'ComponentModalModalTitleBg' } },
        // 内边距
        { i18nKey: 'app.compMenu.modalModalPadding', routerLink: { name: 'ComponentModalModalPadding' } },
        // 加载中
        { i18nKey: 'app.compMenu.modalModalLoading', routerLink: { name: 'ComponentModalModalLoading' } },
        // 预加载
        { i18nKey: 'app.compMenu.modalModalPreload', routerLink: { name: 'ComponentModalModalPreload' } },
        // 显示HTML标签
        { i18nKey: 'app.compMenu.modalModalHtml', routerLink: { name: 'ComponentModalModalHtml' } },
        // 遮罩层
        { i18nKey: 'app.compMenu.modalModalMask', routerLink: { name: 'ComponentModalModalMask' } },
        // 锁页面滚动条
        { i18nKey: 'app.compMenu.modalModalLockScroll', routerLink: { name: 'ComponentModalModalLockScroll' } },
        // 锁定页面操作
        { i18nKey: 'app.compMenu.modalModalLockView', routerLink: { name: 'ComponentModalModalLockView' } },
        // 拖动窗口
        { i18nKey: 'app.compMenu.modalModalDraggable', routerLink: { name: 'ComponentModalModalDraggable' } },
        // 同时弹出多个窗口
        { i18nKey: 'app.compMenu.modalModalMultiple', routerLink: { name: 'ComponentModalModalMultiple' } },
        // 按 Esc 键可关闭
        { i18nKey: 'app.compMenu.modalModalEscClosable', routerLink: { name: 'ComponentModalModalEscClosable' } },
        // 拦截关闭
        { i18nKey: 'app.compMenu.modalModalBeforeHide', routerLink: { name: 'ComponentModalModalBeforeHide' } },
        // 操作按钮
        { i18nKey: 'app.compMenu.modalModalButton', routerLink: { name: 'ComponentModalModalButton' } },
        // 点击确认按钮不可关闭
        { i18nKey: 'app.compMenu.modalModalConfirmClosable', routerLink: { name: 'ComponentModalModalConfirmClosable' } },
        // 点击取消按钮不可关闭
        { i18nKey: 'app.compMenu.modalModalCancelClosable', routerLink: { name: 'ComponentModalModalCancelClosable' } },
        // 拖动调整宽高
        { i18nKey: 'app.compMenu.modalModalResize', routerLink: { name: 'ComponentModalModalResize' } },
        // 全屏展示
        { i18nKey: 'app.compMenu.modalModalFullscreen', routerLink: { name: 'ComponentModalModalFullscreen' } },
        // 窗口最大化
        { i18nKey: 'app.compMenu.modalModalMaximize', routerLink: { name: 'ComponentModalModalMaximize' } },
        // 窗口最小化
        { i18nKey: 'app.compMenu.modalModalMinimize', routerLink: { name: 'ComponentModalModalMinimize' } },
        // 最大化与最小化
        { i18nKey: 'app.compMenu.modalModalZoom', routerLink: { name: 'ComponentModalModalZoom' } },
        // 自定义窗口最小化的排列方式
        { i18nKey: 'app.compMenu.modalModalMinimizeLayout', routerLink: { name: 'ComponentModalModalMinimizeLayout' } },
        // 保留状态
        { i18nKey: 'app.compMenu.modalModalRemember', routerLink: { name: 'ComponentModalModalRemember' } },
        // 记忆功能
        { i18nKey: 'app.compMenu.modalModalStorage', routerLink: { name: 'ComponentModalModalStorage' } },
        // 显示到挂载区域中
        { i18nKey: 'app.compMenu.modalModalWithin', routerLink: { name: 'ComponentModalModalWithin' } },
        // 嵌入 iframe
        { i18nKey: 'app.compMenu.modalModalIframe', routerLink: { name: 'ComponentModalModalIframe' } },
        // 手动操作
        { i18nKey: 'app.compMenu.modalModalManual', routerLink: { name: 'ComponentModalModalManual' } },
        // 完整功能
        { i18nKey: 'app.compMenu.modalModalFull', routerLink: { name: 'ComponentModalModalFull' } }
      ]
    },
    {
      // 滚动条
      i18nKey: 'app.compMenu.modalScrollbar',
      children: [
        {
          // 原生滚动条
          i18nKey: 'app.compMenu.modalNativeScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.modalModalScrollbarNativeScrollbar', routerLink: { name: 'ComponentModalModalScrollbarNativeScrollbar' } }
          ]
        },
        {
          // 虚拟滚动条
          i18nKey: 'app.compMenu.modalVirtualScrollbar',
          children: [
            // 使用滚动条
            { i18nKey: 'app.compMenu.modalModalScrollbarUseScrollbarScrollbar', routerLink: { name: 'ComponentModalModalScrollbarUseScrollbarScrollbar' } }
          ]
        }
      ]
    },
    {
      // 功能示例
      i18nKey: 'app.compMenu.modalFeatureExamples',
      children: [
        // 弹窗与表单
        { i18nKey: 'app.compMenu.modalModalOtherForm', routerLink: { name: 'ComponentModalModalOtherForm' } },
        // 弹窗与表格
        { i18nKey: 'app.compMenu.modalModalOtherTable', routerLink: { name: 'ComponentModalModalOtherTable' } },
        // 弹窗中实现左边树和右边表格
        { i18nKey: 'app.compMenu.modalModalOtherLeftRight', routerLink: { name: 'ComponentModalModalOtherLeftRight' } },
        // 弹窗中展示多表格
        { i18nKey: 'app.compMenu.modalModalOtherSplitTable', routerLink: { name: 'ComponentModalModalOtherSplitTable' } }
      ]
    },
    // 权限码
    { i18nKey: 'app.compMenu.modalPermissionCode', routerLink: { name: 'ComponentModalPermissionCode' } }
  ]
}
