<template>
  <div>
    <CodeLight path="modal/modal/cancelClosable/Demo1">
      <template #tip>
        <!--点击取消按钮不可关闭-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalCancelClosable')">
          <div>默认是开启的，可以通过设置 <ApiLink name="modal" prop="cancel-closable" /> 参数关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
