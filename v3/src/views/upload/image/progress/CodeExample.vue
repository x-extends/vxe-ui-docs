<template>
  <div>
    <CodeLight path="upload/image/progress/Demo1">
      <template #tip>
        <!--上传进度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageProgress')">
          <div>演示 <ApiLink name="upload" /> 的显示上传进度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
