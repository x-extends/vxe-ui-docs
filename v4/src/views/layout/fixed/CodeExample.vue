<template>
  <div>
    <CodeLight path="layout/fixed/Demo1">
      <template #tip>
        <!--固定头部和底部-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutFixed')">
          <div>通过 <ApiLink name="layout-header" prop="fixed" /> 和 <ApiLink name="layout-footer" prop="fixed" /> 固定头部和尾部，内容区显示滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
