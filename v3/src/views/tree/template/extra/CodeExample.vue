<template>
  <div>
    <CodeLight path="tree/template/extra/Demo1">
      <template #tip>
        <!--自定义右侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeTemplateExtra')">
          <div>通过 extra 插槽在节点右侧自定义扩展内容，示例中放置了查看链接与删除按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
