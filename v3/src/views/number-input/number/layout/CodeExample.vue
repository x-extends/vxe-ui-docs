<template>
  <div>
    <CodeLight path="number-input/number/layout/Demo1">
      <template #tip>
        <!--按钮布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberLayout')">
          <div>左右布局，可以通过 <ApiLink name="number-input" prop="control-config" />.<ApiLink name="number-input" prop="layout" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/number/layout/Demo2">
      <template #tip>
        <!--显示到左侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputNumberLayoutD21')">
          <div>演示 <ApiLink name="number-input" /> 的显示到左侧</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/number/layout/Demo3">
      <template #tip>
        <!--显示到右侧-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputNumberLayoutD31')">
          <div>演示 <ApiLink name="number-input" /> 的显示到右侧</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
