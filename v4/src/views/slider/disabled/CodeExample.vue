<template>
  <div>
    <CodeLight path="slider/disabled/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderDisabled')">
          <div>通过 <ApiLink name="slider" prop="disabled" /> 开启禁用状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
