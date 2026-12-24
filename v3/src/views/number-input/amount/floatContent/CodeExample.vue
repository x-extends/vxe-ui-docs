<template>
  <div>
    <CodeLight path="number-input/amount/floatContent/Demo1">
      <template #tip>
        <!--浮动文字-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountFloatContent')">
          <div>通过 <ApiLink name="number-input" prop="float-content" /> 设置上方浮动标签</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
