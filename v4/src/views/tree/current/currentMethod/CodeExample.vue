<template>
  <div>
    <CodeLight path="tree/current/currentMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCurrentCurrentMethod')">
          <div>通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="isCurrent" /> 开启当前节点功能，通过 <ApiLink name="tree" prop="node-config" />.<ApiLink name="tree" prop="currentMethod" /> 自定义节点是否允许被选中，返回 false 时禁止选中，示例中主键为 3 与 411 的节点无法被选中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
