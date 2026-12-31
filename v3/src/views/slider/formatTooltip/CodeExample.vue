<template>
  <div>
    <CodeLight path="slider/formatTooltip/Demo1">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderFormatTooltip')">
          <div>通过 <ApiLink name="slider" prop="format-tooltip" /> 自定义提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
