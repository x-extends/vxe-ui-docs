<template>
  <div>
    <CodeLight path="number-input/number/negative/Demo1">
      <template #tip>
        <!--输入负数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberNegative')">
          <div>通过 <ApiLink name="number-input" prop="negative" /> 设置是否允许输入负数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
