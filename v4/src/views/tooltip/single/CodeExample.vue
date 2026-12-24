<template>
  <div>
    <CodeLight path="tooltip/single/Demo1">
      <template #tip>
        <!--单例模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tooltipSingle')">
          <div>演示 <ApiLink name="tooltip" /> 的单例模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
