<template>
  <div>
    <CodeLight path="tree-select/checkbox/checkMethod/Demo1">
      <template #tip>
        <!--是否禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectCheckboxCheckMethod')">
          <div>通过 <ApiLink name="tree-select" prop="checkbox-config" />.<ApiLink name="tree-select" prop="checkMethod" /> 来控制是否允许勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
