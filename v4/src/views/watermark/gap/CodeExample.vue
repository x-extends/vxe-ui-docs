<template>
  <div>
    <CodeLight path="watermark/gap/Demo1">
      <template #tip>
        <!--间距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkGap')">
          <div>通过 <ApiLink name="watermark" prop="gap" /> 设置水印间距，支持数字与数组，示例中为 [20, 20]</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
