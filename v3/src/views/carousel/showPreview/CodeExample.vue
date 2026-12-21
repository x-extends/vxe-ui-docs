<template>
  <div>
    <CodeLight path="carousel/showPreview/Demo1">
      <template #tip>
        <!--预览图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.carouselShowPreview')">
          <div>可以通过 <ApiLink name="carousel" prop="show-preview" /> 启用点击图片预览功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/showPreview/Demo2">
      <template #tip>
        <!--纵向排版-->
        <vxe-tip status="primary" :title="$t('app.compTips.carouselShowPreviewD21')">
          <div>通过 <ApiLink name="carousel" prop="vertical" /> 设置纵向排版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
