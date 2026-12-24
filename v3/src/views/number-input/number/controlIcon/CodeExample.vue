<template>
  <div>
    <CodeLight path="number-input/number/controlIcon/Demo1">
      <template #tip>
        <!--自定义按钮图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberControlIcon')">
          <div>可以通过 <ApiLink name="number-input" prop="plus-icon" /> 与 <ApiLink name="number-input" prop="minus-icon" /> 自定义按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/number/controlIcon/Demo2">
      <template #tip>
        <!--上下布局图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputNumberControlIconD21')">
          <div>演示 <ApiLink name="number-input" /> 的上下布局图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
