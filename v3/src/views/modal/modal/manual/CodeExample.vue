<template>
  <div>
    <CodeLight path="modal/modal/manual/Demo1">
      <template #tip>
        <!--手动操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.modalModalManual')">
          <div>演示 <ApiLink name="modal" /> 的手动操作</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
