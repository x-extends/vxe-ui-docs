<template>
  <div>
    <CodeLight path="upload/image/template/default/Demo1">
      <template #tip>
        <!--自定义上传按钮模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageTemplateDefault')">
          <div>通过自定义插槽实现上传按钮模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
