<template>
  <div>
    <CodeLight path="number-input/number/step/Demo1">
      <template #tip>
        <!--设置步数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberStep')">
          <div>通过 <ApiLink name="number-input" prop="step" /> 设置步长</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
