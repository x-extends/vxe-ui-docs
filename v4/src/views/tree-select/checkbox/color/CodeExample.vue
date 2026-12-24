<template>
  <div>
    <CodeLight path="tree-select/checkbox/color/Demo1">
      <template #tip>
        <!--自定义节点字体颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectCheckboxColor')">
          <div>通过 <ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="nodeStyle" />.<ApiLink name="tree-select" prop="checkedColor" /> 和 <ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="nodeStyle" />.<ApiLink name="tree-select" prop="indeterminateColor" /> 设置节点半选和选中的节点的字体颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/checkbox/color/Demo2">
      <template #tip>
        <!--同时显示复选框-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectCheckboxColorD21')">
          <div>演示 <ApiLink name="tree-select" /> 的同时显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
