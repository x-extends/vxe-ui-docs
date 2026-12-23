<template>
  <div>
    <CodeLight path="form/basics/template/title/Demo1">
      <template #tip>
        <!--自定义标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsTemplateTitle')">
          <div>通过插槽 <ApiLink name="form-item" prop="title" /> 来自定义标题模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
