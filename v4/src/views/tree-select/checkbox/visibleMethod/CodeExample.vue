<template>
  <div>
    <CodeLight path="tree-select/checkbox/visibleMethod/Demo1">
      <template #tip>
        <!--是否显示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectCheckboxVisibleMethod')">
          <div>通过 <ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="visibleMethod" /> 来控制是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
