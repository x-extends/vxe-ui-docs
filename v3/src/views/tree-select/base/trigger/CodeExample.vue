<template>
  <div>
    <CodeLight path="tree-select/base/trigger/Demo1">
      <template #tip>
        <!--选中子节点-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeSelectBaseTrigger')">
          <div>演示 <ApiLink name="tree-select" /> 的只允许选中子节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
