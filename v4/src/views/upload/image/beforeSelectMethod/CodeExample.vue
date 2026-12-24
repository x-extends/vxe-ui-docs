<template>
  <div>
    <CodeLight path="upload/image/beforeSelectMethod/Demo1">
      <template #tip>
        <!--阻止上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageBeforeSelectMethod')">
          <div>通过 <ApiLink name="upload" prop="before-select-method" /> 设置选择前方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
