<template>
  <div>
    <CodeLight path="watermark/fontSize/Demo1">
      <template #tip>
        <!--字体大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkFontSize')">
          <div>通过 <ApiLink name="watermark" prop="font" />.<ApiLink name="watermark" prop="fontSize" /> 设置水印文字大小，示例中为 36px</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
