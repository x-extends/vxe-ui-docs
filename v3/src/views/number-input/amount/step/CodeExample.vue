<template>
  <div>
    <CodeLight path="number-input/amount/step/Demo1">
      <template #tip>
        <!--设置步数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountStep')">
          <div>通过 <ApiLink name="number-input" prop="step" /> 设置步长</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
