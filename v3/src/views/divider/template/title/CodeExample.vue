<template>
  <div>
    <CodeLight path="divider/template/title/Demo1">
      <template #tip>
        <!--标题插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dividerTemplateTitle')">
          <div>通过 title 插槽自定义分割线的标题内容，插槽内容会替代 <ApiLink name="divider" prop="title-content" /> 显示的文字</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
