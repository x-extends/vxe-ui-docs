<template>
  <div>
    <CodeLight path="gantt/tree/expandRowKeys/Demo1">
      <template #tip>
        <!--默认展开-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeExpandRowKeys')">
          <div>通过设置 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="expandRowKeys" /> 属性默认展开指定节点</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttTreeExpandRowKeysD12')">
          <div>当数据未加载时，会在首次加载数据时触发 expandRowKeys 默认展开，非首次情况下通过调用 <ApiLink name="gantt" prop="setTreeExpand" /> 方法展开</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/expandRowKeys/Demo2">
      <template #tip>
        <!--默认展开-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeExpandRowKeysD21')">
          <div>通过设置 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="expandAll" /> 属性默认展开全部节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
