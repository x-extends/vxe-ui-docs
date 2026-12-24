<template>
  <div>
    <CodeLight path="row/colFill/Demo1">
      <template #tip>
        <!--铺满宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.rowColFill')">
          <div>通过 <ApiLink name="row" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
