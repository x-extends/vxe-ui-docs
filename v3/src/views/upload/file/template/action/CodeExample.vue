<template>
  <div>
    <CodeLight path="upload/file/template/action/Demo1">
      <template #tip>
        <!--自定义操作按钮模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileTemplateAction')">
          <div>通过自定义插槽实现操作按钮模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
