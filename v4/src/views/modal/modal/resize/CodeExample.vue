<template>
  <div>
    <CodeLight path="modal/modal/resize/Demo1" preview-path="/resource/docsImg/modal_modal_resize.gif">
      <template #tip>
        <!--拖动调整宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalResize')">
          <div>可以通过设置 resize 开启，鼠标点击窗口边缘，按住边缘拖动调整窗口宽和高</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/resize/Demo2">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalResizeD21')">
          <div>使用 JSX 方式全局调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
