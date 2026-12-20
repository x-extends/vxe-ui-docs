<template>
  <div>
    <CodeLight path="modal/modal/confirmClosable/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="点击确认按钮不可关闭">
          <div>默认是开启的，可以通过设置 <ApiLink name="modal" prop="confirm-closable" /> 参数关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
