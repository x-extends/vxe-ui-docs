<template>
  <div>
    <CodeLight path="image/showPreview/Demo1">
      <template #tip>
        <!--预览-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageShowPreview')">
          <div>默认开启图片预览，通过设置 <ApiLink name="image" prop="show-preview" /> 关闭图片预览</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
