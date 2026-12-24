<template>
  <div>
    <CodeLight path="number-input/float/digits/Demo1">
      <template #tip>
        <!--小数位数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputFloatDigits')">
          <div>通过 <ApiLink name="number-input" prop="digits" /> 设置小数位数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
