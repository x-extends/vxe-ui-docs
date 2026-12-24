<template>
  <div>
    <CodeLight path="tree/rootNode/rootParentValue/Demo1">
      <template #tip>
        <!--指定根节点的父级节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRootNodeRootParentValue')">
          <div>指定根节点的父级节点，通过配置 <ApiLink name="tree" prop="root-parent-value" /> 来配置。例如当前根节点的 parentId 不为空时，就可以自定义指定，示例中通过按钮切换根父节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
