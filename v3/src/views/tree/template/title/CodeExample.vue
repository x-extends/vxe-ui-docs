<template>
  <div>
    <CodeLight path="tree/template/title/Demo1">
      <template #tip>
        <!--自定义标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateTitle')">
          <div>通过 title 插槽自定义节点标题内容，示例中标题前后分别添加了图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
