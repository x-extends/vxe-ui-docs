<template>
  <div>
    <CodeLight path="tree/checkbox/template/Demo1">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxTemplate')">
          <div>通过 title 插槽与 extra 插槽自定义节点标题与右侧内容，示例中在标题后显示了警告图标，右侧添加了查看链接与删除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
