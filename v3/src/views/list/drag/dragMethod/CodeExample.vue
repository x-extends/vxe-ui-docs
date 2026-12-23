<template>
  <div>
    <CodeLight path="list/drag/dragMethod/Demo1">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDragDragMethod')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="dragStartMethod" /> 自定义处理拖拽开始时的逻辑，返回 false 时不允许拖拽，示例中主键为 10004、10005 的行拖拽时会弹出提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/drag/dragMethod/Demo2">
      <template #tip>
        <!--拖拽拦截-->
        <vxe-tip status="primary" :title="$t('app.compTips.listDragDragMethodD21')">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="dragEndMethod" /> 自定义处理拖拽结束时的逻辑，返回 false 时取消调整顺序，示例中拖拽结束时会弹出确认框，确认后才允许调整顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
