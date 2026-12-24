<template>
  <div>
    <CodeLight path="upload/image/beforeRemoveMethod/Demo1">
      <template #tip>
        <!--阻止删除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageBeforeRemoveMethod')">
          <div>通过 <ApiLink name="upload" prop="before-remove-method" /> 设置移除前方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
