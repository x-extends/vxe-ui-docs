<template>
  <div>
    <CodeLight path="select/config/defaultValue/Demo1">
      <template #tip>
        <!--默认值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigDefaultValue')">
          <div>通过 <ApiLink name="select" prop="default-config" />.<ApiLink name="select" prop="selectMode" /> 可以提前设置默认值，会在初始化的时候触发一次默认值行为</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.selectConfigDefaultValueD12')">
          <div>当绑定值为 null 或 undefined 且首次初始化时自动触发默认值行为</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/defaultValue/Demo2">
      <template #tip>
        <!--默认行为-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigDefaultValueD21')">
          <div>异步加载，会在首次加载完成后触发默认行为</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
