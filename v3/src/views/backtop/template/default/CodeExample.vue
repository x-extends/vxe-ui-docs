<template>
  <div>
    <CodeLight path="backtop/template/default/Demo1">
      <template #tip>
        <!--自定义内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopTemplateDefault')">
          <div>通过默认插槽自定义按钮内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
