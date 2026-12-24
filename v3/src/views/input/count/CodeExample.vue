<template>
  <div>
    <CodeLight path="input/count/Demo1">
      <template #tip>
        <!--显示字数统计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputCount')">
          <div>演示 <ApiLink name="input" /> 的显示字数统计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="input/count/Demo2">
      <template #tip>
        <!--自定义字数计算逻辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.inputCountD21')">
          <div>通过 <ApiLink name="input" prop="count-method" /> 自定义字数计算逻辑，可按需返回字数统计结果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
