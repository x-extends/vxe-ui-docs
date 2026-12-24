<template>
  <div>
    <CodeLight path="tree-select/template/icon/Demo1">
      <template #tip>
        <!--自定义树节点图标模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectTemplateTreeIcon')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="slots" />.<ApiLink name="tree-select" prop="icon" /> 来定义树节点图标插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
