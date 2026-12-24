<template>
  <div>
    <CodeLight path="layout/footer/Demo1">
      <template #tip>
        <!--底部对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutFooter')">
          <div>通过 <ApiLink name="layout-footer" prop="align" /> 设置底部内容的对齐方式，示例中设置为 center 居中对齐</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
