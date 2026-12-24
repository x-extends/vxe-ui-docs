<template>
  <div>
    <CodeLight path="upload/image/readonly/Demo1">
      <template #tip>
        <!--只读状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageReadonly')">
          <div>通过 readonly 设置为只读状态，不显示操作按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
