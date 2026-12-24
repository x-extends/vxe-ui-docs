<template>
  <div>
    <CodeLight path="upload/image/disabled/Demo1">
      <template #tip>
        <!--禁用状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageDisabled')">
          <div>通过 <ApiLink name="upload" prop="disabled" /> 设置为禁用状态，会显示新增按钮并且为禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
