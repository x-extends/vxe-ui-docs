<template>
  <div>
    <CodeLight path="watermark/width-height/Demo1">
      <template #tip>
        <!--宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkWidthHeight')">
          <div>通过 <ApiLink name="watermark" prop="width" /> 与 <ApiLink name="watermark" prop="height" /> 设置水印宽高，不设置时默认铺满父容器，示例中水印区域为 300px × 200px</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
