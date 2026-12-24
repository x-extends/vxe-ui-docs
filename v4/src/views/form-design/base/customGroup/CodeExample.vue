<template>
  <div>
    <CodeLight path="form-design/base/customGroup/Demo1">
      <template #tip>
        <!--自定义控件分组-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignBasicsCustomGroup')">
          <div>通过 <ApiLink name="form-design" prop="widgets" />.<ApiLink name="form-design" prop="customGroup" /> 自定义左侧控件分组名称</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
