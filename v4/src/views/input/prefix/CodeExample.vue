<template>
  <div>
    <CodeLight path="input/prefix/Demo1">
      <template #tip>
        <!--前缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.inputPrefix')">
          <div>通过 <ApiLink name="input" prop="prefix-icon" /> 或 <ApiLink name="input" prop="prefix-config" />.<ApiLink name="input" prop="icon" /> 自定义前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="input/prefix/Demo2">
      <template #tip>
        <!--自定义前缀文本-->
        <vxe-tip status="primary" :title="$t('app.compTips.inputPrefixD21')">
          <div>通过 <ApiLink name="input" prop="prefix-config" />.<ApiLink name="input" prop="content" /> 自定义前缀文本</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
