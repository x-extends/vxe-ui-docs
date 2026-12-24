<template>
  <div>
    <CodeLight path="modal/notification/footer/Demo1">
      <template #tip>
        <!--带操作按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalNotificationFooter')">
          <div>演示 <ApiLink name="modal" /> 的显示操作按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
