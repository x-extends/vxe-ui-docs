<template>
  <div>
    <CodeLight path="tree/checkbox/highlight/Demo1">
      <template #tip>
        <!--高亮选中节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxHighlight')">
          <div>通过 <ApiLink name="tree" prop="checkbox-config" />.<ApiLink name="tree" prop="highlight" /> 高亮显示选中的节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
