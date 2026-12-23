<template>
  <div>
    <CodeLight path="form/config/validate/showMessage/Demo1">
      <template #tip>
        <!--显示提示消息-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigValidateShowMessage')">
          <div>通过设置 <ApiLink name="form" prop="valid-config" />.<ApiLink name="form" prop="showErrorMessage" /> 是否显示校验提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
