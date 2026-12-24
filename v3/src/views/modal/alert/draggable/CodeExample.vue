<template>
  <div>
    <CodeLight path="modal/alert/draggable/Demo1">
      <template #tip>
        <!--禁止拖动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalAlertDraggable')">
          <div>默认是允许拖动的，可以通过设置 <ApiLink name="modal" prop="draggable" /> 参数关闭拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
