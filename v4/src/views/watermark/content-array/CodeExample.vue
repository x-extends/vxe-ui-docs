<template>
  <div>
    <CodeLight path="watermark/content-array/Demo1">
      <template #tip>
        <!--多行文字-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkContentArray')">
          <div>通过 <ApiLink name="watermark" prop="content" /> 设置数组形式的水印内容，支持多行文字，每项可为字符串或含 <ApiLink name="watermark" prop="textContent" /> 的配置对象，示例中为两行文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
