<template>
  <div>
    <CodeLight path="modal/modal/confirmClosable/Demo1">
      <template #tip>
        <!--点击确认按钮不可关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalConfirmClosable')">
          <div>默认是开启的，可以通过设置 <ApiLink name="modal" prop="confirm-closable" /> 参数关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
