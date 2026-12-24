<template>
  <div>
    <CodeLight path="number-input/integer/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputIntegerBase')">
          <div>演示 <ApiLink name="number-input" /> 的整数输入框</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.numberInputIntegerBaseD12')">
          <div>需要注意，输出是 Number 类型，支持 null</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
