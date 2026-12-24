<template>
  <div>
    <CodeLight>
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalNotificationGlobal')">
          <div>提供全局调用方法，可通过 VxeUI.modal.notification 弹出通知，并支持按 ID 获取或关闭通知</div>
        </vxe-tip>
        <!--调用方式-->
        <vxe-tip status="success" :title="$t('app.compTips.modalNotificationGlobalD12')">
          <div>弹出通知框：VxeUI.modal.notification({})</div>
          <div>根据ID获取指定弹框：VxeUI.modal.get(id)</div>
          <div>根据ID关闭指定弹框：VxeUI.modal.close(id)</div>
          <div>关闭全部弹框：VxeUI.modal.close()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
