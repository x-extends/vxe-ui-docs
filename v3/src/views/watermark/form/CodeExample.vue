<template>
  <div>
    <CodeLight path="watermark/form/Demo1">
      <template #tip>
        <!--表单水印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.watermarkForm')">
          <div>在表单容器内放置水印，通过 <ApiLink name="watermark" prop="content" /> 设置水印文字，水印铺满父容器覆盖在表单之上</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
