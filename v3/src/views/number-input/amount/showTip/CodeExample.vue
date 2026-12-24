<template>
  <div>
    <CodeLight path="number-input/amount/showTip/Demo1">
      <template #tip>
        <!--显示 Tooltip 提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputAmountShowTip')">
          <div>通过 <ApiLink name="number-input" prop="show-tooltip" /> 启用工具提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/amount/showTip/Demo2" :extra-imports="['./demo2.util.ts']">
      <template #tip>
        <!--中文金额-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputAmountShowTipD21')">
          <div>使用 <ApiLink name="number-input" prop="tooltip-config" />.<ApiLink name="number-input" prop="contentMethod" /> 来实现实时显示中文金额</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
