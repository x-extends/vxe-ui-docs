<template>
  <div>
    <CodeLight path="form/basics/validate/showErrorIcon/Demo1">
      <template #tip>
        <!--显示提示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsValidateShowErrorIcon')">
          <div>通过设置 <ApiLink name="form" prop="valid-config" />.<ApiLink name="form" prop="showErrorIcon" /> 是否显示错误提示图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
