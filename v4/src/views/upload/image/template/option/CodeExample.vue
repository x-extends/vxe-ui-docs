<template>
  <div>
    <CodeLight path="upload/image/template/option/Demo1">
      <template #tip>
        <!--自定义文件项模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageTemplateOption')">
          <div>通过自定义插槽实现文件项模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
