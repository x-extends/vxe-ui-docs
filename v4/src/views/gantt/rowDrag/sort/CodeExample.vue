<template>
  <div>
    <CodeLight path="gantt/rowDrag/sort/Demo1">
      <template #tip>
        <!--拖拽调整行顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragSort')">
          <div>通过 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="drag" /> 和列设置 <ApiLink name="column" prop="drag-sort" /> 启用行拖拽排序功能</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定行的上面或者下面 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="gantt/rowDrag/sort/Demo2">
      <template #tip>
        <!--还可以同时配置多个触发按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttRowDragSortD21')">
          <div>除了拖拽按钮外，还可以同时配置多个列作为拖拽触发按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
