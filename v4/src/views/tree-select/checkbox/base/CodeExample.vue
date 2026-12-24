<template>
  <div>
    <CodeLight path="tree-select/checkbox/base/Demo1">
      <template #tip>
        <!--显示复选框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectCheckboxBase')">
          <div>演示 <ApiLink name="tree-select" /> 的显示复选框</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.treeSelectCheckboxBaseD12')">
          <div>需要注意，value 值不能包含逗号，逗号属于分割值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
