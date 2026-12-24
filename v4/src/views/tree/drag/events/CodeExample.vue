<template>
  <div>
    <CodeLight path="tree/drag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeDragEvents')">
          <div>通过 <ApiLink name="tree" prop="node-dragstart" />、<ApiLink name="tree" prop="node-dragend" /> 事件监听拖拽开始与拖拽完成</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
