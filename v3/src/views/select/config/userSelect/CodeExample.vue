<template>
  <div>
    <CodeLight path="select/config/userSelect/Demo1">
      <template #tip>
        <!--实现人员选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigUserSelect')">
          <div>演示 <ApiLink name="select" /> 的实现人员选择</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.selectConfigUserSelectD12')">
          <div>每一行都必须存在高度，当内容超出默认高度时，可以通过 <ApiLink name="select" prop="option-config" />.<ApiLink name="select" prop="height" /> 来自定义选项高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
