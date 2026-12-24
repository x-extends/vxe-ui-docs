<template>
  <div>
    <CodeLight path="number-input/amount/mode/Demo1">
      <template #tip>
        <!--舍入方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountMode')">
          <div>小数位数处理时的舍入方式，默认是进行截取，不进行任何精度处理</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/mode/Demo2">
      <template #tip>
        <!--四舍五入-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountModeD21')">
          <div>通过 <ApiLink name="number-input" prop="rounding-mode" />='round' 来设置默认四舍五入，即常见的四舍五入规则</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/mode/Demo3">
      <template #tip>
        <!--向上舍入-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountModeD31')">
          <div>通过 <ApiLink name="number-input" prop="rounding-mode" />='ceil' 设置向上舍入</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/mode/Demo4">
      <template #tip>
        <!--向下舍去-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountModeD41')">
          <div>通过 <ApiLink name="number-input" prop="rounding-mode" />='floor' 设置向下舍去</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
