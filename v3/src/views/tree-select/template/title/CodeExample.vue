<template>
  <div>
    <CodeLight path="tree-select/template/title/Demo1">
      <template #tip>
        <!--自定义树节点标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectTemplateTreeTitle')">
          <div>通过 <ApiLink name="tree-select" prop="tree-config" />.<ApiLink name="tree-select" prop="slots" />.<ApiLink name="tree-select" prop="title" /> 来定义树节点标题插槽模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
