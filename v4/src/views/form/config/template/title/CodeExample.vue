<template>
  <div>
    <CodeLight path="form/config/template/title/Demo1">
      <template #tip>
        <!--自定义标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formConfigTemplateTitle')">
          <div>通过自定义插槽实现标题模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/template/title/Demo2">
      <template #tip>
        <!--自定义 JSX 模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.formConfigTemplateTitleD21')">
          <div>通过自定义插槽实现JSX 模板，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
