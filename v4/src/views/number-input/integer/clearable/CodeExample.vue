<template>
  <div>
    <CodeLight path="number-input/integer/clearable/Demo1">
      <template #tip>
        <!--可清除-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputIntegerClearable')">
          <div>通过 <ApiLink name="number-input" prop="clearable" /> 开启可清除状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
