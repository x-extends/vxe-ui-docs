<template>
  <div>
    <CodeLight path="progress/template/default/Demo1">
      <template #tip>
        <!--自定义内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressTemplateDefault')">
          <div>通过默认插槽自定义进度文本内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
