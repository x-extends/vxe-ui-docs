<template>
  <div>
    <CodeLight path="watermark/offset/Demo1">
      <template #tip>
        <!--偏移-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkOffset')">
          <div>通过 <ApiLink name="watermark" prop="offset" /> 设置水印内容偏移量，支持数字与数组，示例中为 20，水印文字在默认位置基础上偏移</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="watermark/offset/Demo2">
      <template #tip>
        <!--偏移-->
        <vxe-tip status="primary" :title="$t('app.compTips.watermarkOffsetD21')">
          <div>设置 <ApiLink name="watermark" prop="offset" /> 为数组 [10, 40] 时分别控制水平与垂直方向偏移量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
