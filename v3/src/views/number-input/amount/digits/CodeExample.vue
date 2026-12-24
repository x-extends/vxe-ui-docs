<template>
  <div>
    <CodeLight path="number-input/amount/digits/Demo1">
      <template #tip>
        <!--小数位数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountDigits')">
          <div>通过 <ApiLink name="number-input" prop="digits" /> 设置小数位数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
