<template>
  <div>
    <CodeLight path="alert/template/default/Demo1">
      <template #tip>
        <!--内容插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.alertTemplateDefault')">
          <div>通过默认插槽自定义内容，支持放置链接、图标等复杂内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
