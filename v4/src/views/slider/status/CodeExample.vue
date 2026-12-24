<template>
  <div>
    <CodeLight path="slider/status/Demo1">
      <template #tip>
        <!--状态颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderStatus')">
          <div>演示 <ApiLink name="slider" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
