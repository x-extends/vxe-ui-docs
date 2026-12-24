<template>
  <div>
    <CodeLight path="image-preview/mask/Demo1">
      <template #tip>
        <!--遮罩-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imagePreviewMask')">
          <div>通过 <ApiLink name="image-preview" prop="mask-closable" /> 控制点击遮罩是否关闭预览，默认为 true 点击遮罩会关闭；示例中设为 false，点击遮罩不会关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
