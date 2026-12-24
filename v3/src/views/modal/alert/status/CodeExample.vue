<template>
  <div>
    <CodeLight path="modal/alert/status/Demo1">
      <template #tip>
        <!--状态提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalAlertStatus')">
          <div>默认内置多种不同状态，当然也可以任意扩展自定义</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
