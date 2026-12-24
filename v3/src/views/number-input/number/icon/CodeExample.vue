<template>
  <div>
    <CodeLight path="number-input/number/icon/Demo1">
      <template #tip>
        <!--前缀后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.numberInputNumberIcon')">
          <div>可以通过 <ApiLink name="number-input" prop="prefix-icon" /> 或 <ApiLink name="number-input" prop="prefix-config" />.<ApiLink name="number-input" prop="icon" /> 自定义前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="number-input/number/icon/Demo2">
      <template #tip>
        <!--自定义后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compTips.numberInputNumberIconD21')">
          <div>可以通过 <ApiLink name="number-input" prop="suffix-icon" /> 或 <ApiLink name="number-input" prop="suffix-config" />.<ApiLink name="number-input" prop="icon" /> 自定义后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
