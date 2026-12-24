<template>
  <div>
    <CodeLight path="modal/confirm/draggable/Demo1">
      <template #tip>
        <!--禁止拖动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalConfirmDraggable')">
          <div>默认是允许拖动的，可以通过设置 draggable 参数关闭拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
