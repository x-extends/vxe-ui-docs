<template>
  <div>
    <CodeLight path="upload/image/autoHidden/Demo1">
      <template #tip>
        <!--自动隐藏按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageAutoHidden')">
          <div>通过参数 <ApiLink name="upload" prop="auto-hidden-button" /> 启用，当达到最大数量时，自动隐藏上传按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
