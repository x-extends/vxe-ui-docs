<template>
  <div>
    <CodeLight path="slider/input/Demo1">
      <template #tip>
        <!--输入框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderInput')">
          <div>通过 <ApiLink name="slider" prop="show-input" /> 在滑块右侧显示输入框，并可通过 <ApiLink name="slider" prop="input-config" /> 配置输入框的宽度、占位符、最小/最大值、步长等</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
