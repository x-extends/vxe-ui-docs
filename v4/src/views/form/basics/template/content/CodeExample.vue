<template>
  <div>
    <CodeLight path="form/basics/template/content/Demo1">
      <template #tip>
        <!--自定义内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsTemplateContent')">
          <div>通过插槽 <ApiLink name="form-item" prop="default" /> 自定义内容模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
