<template>
  <div>
    <CodeLight path="tooltip/manual/Demo1">
      <template #tip>
        <!--手动模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tooltipManual')">
          <div>演示 <ApiLink name="tooltip" /> 的手动模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
