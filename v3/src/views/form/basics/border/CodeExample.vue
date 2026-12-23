<template>
  <div>
    <CodeLight path="form/basics/border/Demo1">
      <template #tip>
        <!--边框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsBorder')">
          <div>通过 <ApiLink name="form" prop="border" /> 实现带边框的表格样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/border/Demo2">
      <template #tip>
        <!--带边框样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsBorderD21')">
          <div>通过 <ApiLink name="form" prop="border" /> 开启边框显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
