<template>
  <div>
    <CodeLight path="tree/checkbox/checkStrictly/Demo1">
      <template #tip>
        <!--节点不关联-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxCheckStrictly')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="check-strictly" /> 设置为节点不关联之后，可以选择任意节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
