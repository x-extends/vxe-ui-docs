<template>
  <div>
    <CodeLight path="slider/showTip/Demo1">
      <template #tip>
        <!--显示 Tooltip 提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderShowTip')">
          <div>通过 <ApiLink name="slider" prop="show-tooltip" /> 设置实时显示 tooltip 提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
