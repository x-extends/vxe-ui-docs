<template>
  <div>
    <CodeLight path="modal/modal/padding/Demo1">
      <template #tip>
        <!--内边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalPadding')">
          <div>通过设置 padding 取消内边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/padding/Demo2">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalPaddingD21')">
          <div>使用 JSX 方式全局调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
