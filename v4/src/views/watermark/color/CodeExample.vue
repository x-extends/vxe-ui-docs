<template>
  <div>
    <CodeLight path="watermark/color/Demo1">
      <template #tip>
        <!--字体颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkColor')">
          <div>通过 <ApiLink name="watermark" prop="font" />.<ApiLink name="watermark" prop="color" /> 设置水印文字颜色，示例中为红色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
