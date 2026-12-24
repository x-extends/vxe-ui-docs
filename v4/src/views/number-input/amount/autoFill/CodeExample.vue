<template>
  <div>
    <CodeLight path="number-input/amount/autoFill/Demo1">
      <template #tip>
        <!--自动补0-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountAutoFill')">
          <div>通过 <ApiLink name="number-input" prop="auto-fill" /> 设置自动填充</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
