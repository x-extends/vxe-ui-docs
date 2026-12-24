<template>
  <div>
    <CodeLight path="watermark/table/Demo1">
      <template #tip>
        <!--表格水印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkTable')">
          <div>在表格容器内放置水印，通过 <ApiLink name="watermark" prop="content" /> 设置水印文字，水印铺满父容器覆盖在表格之上</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
