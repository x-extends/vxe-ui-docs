<template>
  <div>
    <CodeLight path="tree-select/base/expandAll/Demo1">
      <template #tip>
        <!--默认展开-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseExpandAll')">
          <div>手风琴展开效果，通过配置 <ApiLink name="tree-select" prop="expand-all" />.<ApiLink name="tree-select" prop="expand-all" /> 属性来设置默认展开所有节点</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSelectBaseExpandAllD12')">
          <div>需要注意默认行为只会在首次触发一次</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
