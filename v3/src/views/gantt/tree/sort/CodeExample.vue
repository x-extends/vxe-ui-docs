<template>
  <div>
    <CodeLight path="gantt/tree/sort/Demo1">
      <template #tip>
        <!--排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeSort')">
          <div>树表格按列排序时，支持对深层树节点进行排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/sort/Demo2">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeSortD21')">
          <div>树结构场景下使用服务端排序，通过 <ApiLink name="gantt" prop="sort-config" />.<ApiLink name="gantt" prop="remote" /> 开启</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
