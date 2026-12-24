<template>
  <div>
    <CodeLight path="tree/base/hierarchy/Demo1">
      <template #tip>
        <!--层级结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeBaseHierarchy')">
          <div>通过 <ApiLink name="tree" prop="data" /> 设置树数据，节点数据内部通过 children 嵌套子节点，即可渲染出树层级结构</div>
          <div>通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isHover" /> 设置节点悬停时的高亮效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
