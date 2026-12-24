<template>
  <div>
    <CodeLight path="number-input/amount/range/Demo1">
      <template #tip>
        <!--最小值与最大值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountRange')">
          <div>通过 <ApiLink name="number-input" prop="min" /> 设置最小值，通过 <ApiLink name="number-input" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
