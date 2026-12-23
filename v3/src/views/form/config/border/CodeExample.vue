<template>
  <div>
    <CodeLight path="form/config/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigBorder')">
          <div>通过 <ApiLink name="form" prop="border" /> 实现带边框的表格样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/border/Demo2">
      <template #tip>
        <!--带边框样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigBorderD21')">
          <div>演示 <ApiLink name="form" /> 的带边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
