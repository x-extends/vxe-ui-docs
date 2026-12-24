<template>
  <div>
    <CodeLight path="gantt/rowResizable/base/Demo1">
      <template #tip>
        <!--行高拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowResizableBase')">
          <div>通过 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="resizable" /> 和 <ApiLink name="gantt" prop="row-resize" /> 启用行高拖拽功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
