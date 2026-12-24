<template>
  <div>
    <CodeLight path="modal/modal/base/Demo1">
      <template #tip>
        <!--弹窗-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalBase')">
          <div>可以通过 width 和 height 来设置窗口的宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
