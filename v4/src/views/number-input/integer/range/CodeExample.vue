<template>
  <div>
    <CodeLight path="number-input/integer/range/Demo1">
      <template #tip>
        <!--最小值与最大值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputIntegerRange')">
          <div>限制最小值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/integer/range/Demo2">
      <template #tip>
        <!--限制最大值-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputIntegerRangeD21')">
          <div>通过 <ApiLink name="number-input" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/integer/range/Demo3">
      <template #tip>
        <!--限制最小值与最大值-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputIntegerRangeD31')">
          <div>通过 <ApiLink name="number-input" prop="min" /> 设置最小值，通过 <ApiLink name="number-input" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
