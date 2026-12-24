<template>
  <div>
    <CodeLight path="form-design/template/titleSuffix/Demo1">
      <template #tip>
        <!--自定义标题后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formDesignTemplateTitleSuffix')">
          <div>通过自定义插槽实现标题后缀模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
