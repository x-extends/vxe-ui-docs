<template>
  <div>
    <CodeLight path="number-input/amount/showCurrency/Demo1">
      <template #tip>
        <!--显示货币符号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountShowCurrency')">
          <div>通过 <ApiLink name="number-input" prop="show-currency" /> 开启显示货币符号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
