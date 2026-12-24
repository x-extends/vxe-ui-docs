<template>
  <div>
    <CodeLight path="tree-select/checkbox/trigger/Demo1">
      <template #tip>
        <!--选中子节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectCheckboxTrigger')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="visibleMode" /> 设置复选框是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree-select/checkbox/trigger/Demo2">
      <template #tip>
        <!--自定义复选框-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeSelectCheckboxTriggerD21')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="visibleMethod" /> 自定义复选框是否显示，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
