<template>
  <div>
    <CodeLight path="modal/modal/full/Demo1">
      <template #tip>
        <!--完整功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalFull')">
          <div>使用插槽模板方式调用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/full/Demo2">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalFullD21')">
          <div>使用 JSX 方式全局调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
