<template>
  <div>
    <CodeLight path="modal/modal/draggable/Demo1" preview-path="/resource/docsImg/modal_modal_draggable.gif">
      <template #tip>
        <vxe-tip status="primary" title="拖动窗口">
          <div>默认是允许拖动的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/draggable/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="禁止拖动">
          <div>默认是允许拖动的，可以通过设置 <ApiLink name="modal" prop="draggable" /> 参数禁止拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
