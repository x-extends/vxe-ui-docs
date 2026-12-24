<template>
  <div>
    <CodeLight path="segmented/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedStatus')">
          <div>演示 <ApiLink name="segmented" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
