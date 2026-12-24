<template>
  <div>
    <CodeLight path="tree-select/template/extra/Demo1">
      <template #tip>
        <!--自定义树节点右侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectTemplateTreeExtra')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="slots" />.<ApiLink name="tree-select" prop="extra" /> 来定义树节点右侧插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
