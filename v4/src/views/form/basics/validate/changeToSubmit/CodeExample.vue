<template>
  <div>
    <CodeLight path="form/basics/validate/changeToSubmit/Demo1">
      <template #tip>
        <!--值改变时自动提交-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsValidateChangeToSubmit')">
          <div>通过设置 <ApiLink name="form-item" prop="itemRender" />.<ApiLink name="form-item" prop="changeToSubmit" /> 是否在 change 时自动提交,该参数对于下拉选项类型的控件就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
