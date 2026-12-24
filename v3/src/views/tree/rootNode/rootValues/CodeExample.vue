<template>
  <div>
    <CodeLight path="tree/rootNode/rootValues/Demo1">
      <template #tip>
        <!--指定根节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRootNodeRootValues')">
          <div>指定根节点，通过配置 <ApiLink name="tree" prop="root-values" /> 来指定需要显示的根节点。比如在一个多个根节点的树中，只希望显示部分节点时就可能会用到，示例中通过按钮切换需要显示的根节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
