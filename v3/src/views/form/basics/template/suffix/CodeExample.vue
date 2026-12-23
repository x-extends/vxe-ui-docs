<template>
  <div>
    <CodeLight path="form/basics/template/suffix/Demo1">
      <template #tip>
        <!--自定义标题后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsTemplateSuffix')">
          <div>通过插槽 <ApiLink name="form-item" prop="suffix" /> 来自定义标题后缀模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/template/suffix/Demo2">
      <template #tip>
        <!--上下布局-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsTemplateSuffixD21')">
          <div>演示 <ApiLink name="form" /> 的上下布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
