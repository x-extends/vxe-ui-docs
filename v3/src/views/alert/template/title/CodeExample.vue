<template>
  <div>
    <CodeLight path="alert/template/title/Demo1">
      <template #tip>
        <!--标题插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertTemplateTitle')">
          <div>通过 title 插槽自定义标题内容，支持放置图标、链接等复杂内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
