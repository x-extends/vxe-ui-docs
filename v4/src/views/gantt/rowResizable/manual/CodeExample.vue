<template>
  <div>
    <CodeLight path="gantt/rowResizable/manual/Demo1">
      <template #tip>
        <!--手动操作行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowResizableManual')">
          <div>通过调用 <ApiLink name="gantt" prop="setRowHeight" /> 设置行高与 <ApiLink name="gantt" prop="getRowHeight" /> 获取行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
