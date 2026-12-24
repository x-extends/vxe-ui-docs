<template>
  <div>
    <CodeLight path="gantt/rowDrag/tree/base/Demo1">
      <template #tip>
        <!--树拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragTreeBase')">
          <div>树结构的拖动，默认情况下可以拖拽第一级的数据</div>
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
  </div>
</template>
