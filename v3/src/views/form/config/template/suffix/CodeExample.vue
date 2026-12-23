<template>
  <div>
    <CodeLight path="form/config/template/suffix/Demo1">
      <template #tip>
        <!--自定义标题后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTemplateSuffix')">
          <div>通过插槽 <ApiLink name="form-item" prop="suffix" /> 来自定义标题后缀模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/template/suffix/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigTemplateSuffixD21')">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
