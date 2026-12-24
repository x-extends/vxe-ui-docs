<template>
  <div>
    <CodeLight path="input/suffix/Demo1">
      <template #tip>
        <!--后缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputSuffix')">
          <div>通过 <ApiLink name="input" prop="suffix-icon" /> 或 <ApiLink name="input" prop="suffix-config" />.<ApiLink name="input" prop="icon" /> 自定义后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="input/suffix/Demo2">
      <template #tip>
        <!--自定义后缀文本-->
        <vxe-tip status="primary" :title="$t('app.compTips.inputSuffixD21')">
          <div>通过 <ApiLink name="input" prop="suffix-config" />.<ApiLink name="input" prop="content" /> 自定义后缀文本</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
