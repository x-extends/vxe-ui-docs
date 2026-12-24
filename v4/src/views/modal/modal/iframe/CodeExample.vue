<template>
  <div>
    <CodeLight path="modal/modal/iframe/Demo1">
      <template #tip>
        <!--嵌入 iframe-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalIframe')">
          <div>使用插槽模板方式调用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="modal/modal/iframe/Demo2">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compTips.modalModalIframeD21')">
          <div>使用 JSX 方式全局调用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
