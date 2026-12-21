<template>
  <div>
    <CodeLight path="breadcrumb/template/default/Demo1">
      <template #tip>
        <!--自定义内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbTemplateDefault')">
          <div>通过默认插槽自定义条目内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
