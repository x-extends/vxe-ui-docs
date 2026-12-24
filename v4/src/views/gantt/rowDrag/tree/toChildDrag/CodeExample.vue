<template>
  <div>
    <CodeLight path="gantt/rowDrag/tree/toChildDrag/Demo1">
      <template #tip>
        <!--拖拽成子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragTreeToChildDrag')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="isToChildDrag" /> 启用便捷拖拽成子节点，拖拽的同时按住 Ctrl 键可以自动拖放到该节点的子级</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定行的上面或者下面 |
            | MouseLeft + Ctrl | 拖拽节点转成目标节点的子级 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
