<template>
  <div>
    <CodeLight path="image-group/showPreview/Demo1">
      <template #tip>
        <!--预览-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageGroupShowPreview')">
          <div>默认开启图片预览，通过设置 <ApiLink name="image-group" prop="show-preview" /> 关闭图片预览</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
