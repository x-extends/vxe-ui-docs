<template>
  <div>
    <CodeLight path="form/config/validate/theme/Demo1">
      <template #tip>
        <!--错误提示样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigValidateTheme')">
          <div>通过设置 <ApiLink name="form" prop="valid-config" />.<ApiLink name="form" prop="theme" />='beautify' 设置为高亮样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/validate/theme/Demo2">
      <template #tip>
        <!--带边框样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigValidateThemeD21')">
          <div>演示 <ApiLink name="form" /> 的带边框样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/validate/theme/Demo3">
      <template #tip>
        <!--错误单元格背景色-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigValidateThemeD31')">
          <div>通过设置 <ApiLink name="form" prop="valid-config" />.<ApiLink name="form" prop="showErrorBackground" /> 显示校验错误单元格背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
