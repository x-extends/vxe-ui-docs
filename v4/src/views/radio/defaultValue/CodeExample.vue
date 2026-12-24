<template>
  <div>
    <CodeLight path="radio/defaultValue/Demo1">
      <template #tip>
        <!--默认值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.radioDefaultValue')">
          <div>通过 <ApiLink name="radio-group" prop="default-config" />.<ApiLink name="radio-group" prop="selectMode" /> 可以提前设置默认值，会在初始化的时候触发一次默认值行为</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.radioDefaultValueD12')">
          <div>仅对 <ApiLink name="radio-group" prop="options" /> 有效，当绑定值为 null 或 undefined 且首次初始化时自动触发默认值行为</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
