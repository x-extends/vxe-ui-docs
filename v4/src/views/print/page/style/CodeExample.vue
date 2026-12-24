<template>
  <div>
    <CodeLight path="print/page/style/Demo1">
      <template #tip>
        <!--设置样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.printPageStyle')">
          <div>通过 <ApiLink name="print" prop="custom-style" /> 来设置样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
