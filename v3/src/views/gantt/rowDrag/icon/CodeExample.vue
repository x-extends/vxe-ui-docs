<template>
  <div>
    <CodeLight path="gantt/rowDrag/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowDragIcon')">
          <div>通过 <ApiLink name="gantt" prop="row-drag-config" />.<ApiLink name="gantt" prop="icon" />设置自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/rowDrag/icon/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttRowDragIconD21')">
          <div>通过 <code>#rowDragIcon</code> 插槽自定义拖拽按钮模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
