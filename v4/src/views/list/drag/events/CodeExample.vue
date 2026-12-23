<template>
  <div>
    <CodeLight path="list/drag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragEvents')">
          <div>通过 <ApiLink name="list" prop="row-dragstart" />、<ApiLink name="list" prop="row-dragend" /> 等事件监听拖拽的开始与结束，示例中在控制台输出了被拖拽行、目标行与目标位置，并通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="disabledMethod" /> 禁用了部分行的拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/drag/events/Demo2">
      <template #tip>
        <!--跨列表拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compTips.listDragEventsD21')">
          <div>跨列表拖拽时会触发 <ApiLink name="list" prop="row-dragover" />、<ApiLink name="list" prop="row-remove-dragend" /> 与 <ApiLink name="list" prop="row-insert-dragend" /> 事件，示例中从左侧列表拖拽行到右侧列表后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
