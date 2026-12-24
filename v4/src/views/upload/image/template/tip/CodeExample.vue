<template>
  <div>
    <CodeLight path="upload/image/template/tip/Demo1">
      <template #tip>
        <!--自定义上传提示模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageTemplateTip')">
          <div>通过自定义插槽实现上传提示模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
