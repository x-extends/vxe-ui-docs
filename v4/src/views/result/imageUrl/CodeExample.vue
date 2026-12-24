<template>
  <div>
    <CodeLight path="result/imageUrl/Demo1">
      <template #tip>
        <!--自定义图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.resultImageUrl')">
          <div>通过 <ApiLink name="result" prop="image-url" /> 设置结果图片，设置后替代默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="result/imageUrl/Demo2">
      <template #tip>
        <!--设置图片大小-->
        <vxe-tip status="primary" :title="$t('app.compTips.resultImageUrlD21')">
          <div>通过 <ApiLink name="result" prop="image-style" /> 设置图片样式，示例中设置高度为 200px</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
