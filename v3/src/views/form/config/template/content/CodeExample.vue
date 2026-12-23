<template>
  <div>
    <CodeLight path="form/config/template/content/Demo1">
      <template #tip>
        <!--自定义内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTemplateContent')">
          <div>通过自定义插槽实现模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/template/content/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigTemplateContentD21')">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
