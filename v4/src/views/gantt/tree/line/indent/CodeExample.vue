<template>
  <div>
    <CodeLight path="gantt/tree/line/indent/Demo1">
      <template #tip>
        <!--节点缩进-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeLineIndent')">
          <div>通过 CSS 变量 <code>--vxe-ui-table-tree-node-indent</code> 全局设置树节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/line/indent/Demo2">
      <template #tip>
        <!--设置节点缩进-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeLineIndentD21')">
          <div>配合 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="table" prop="indent" /> 来设置节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
