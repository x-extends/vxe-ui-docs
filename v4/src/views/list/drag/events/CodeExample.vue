<template>
  <div>
    <CodeLight path="list/drag/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="拖拽事件">
          通过 <ApiLink name="list" prop="row-dragstart" />、<ApiLink name="list" prop="row-dragend" /> 等事件监听拖拽的开始与结束，示例中在控制台输出了被拖拽行、目标行与目标位置，并通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="disabledMethod" /> 禁用了部分行的拖拽
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
