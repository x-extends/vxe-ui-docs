<template>
  <div>
    <CodeLight path="gantt/tree/icon/Demo1">
      <template #tip>
        <!--树展开按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeIcon')">
          <div>树的展开图标按钮由 <ApiLink name="gantt" prop="tree-config" /> 和 column.<ApiLink name="gantt" prop="tree-node" /> 启用，当需要展开按钮图标时，可以通过 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="showIcon" /> 来全部显示或全部隐藏。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/icon/Demo2">
      <template #tip>
        <!--树展开按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeIconD21')">
          <div>通过 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="visibleMethod" /> 来隐藏指定行的树展开图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
