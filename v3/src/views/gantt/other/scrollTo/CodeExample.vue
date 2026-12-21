<template>
  <div>
    <CodeLight path="gantt/other/scrollTo/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="定位行、定位列、定位任务">
          <div>通过调用 <ApiLink name="gantt" prop="scrollToRow" />, <ApiLink name="gantt" prop="scrollToColumn" />, <ApiLink name="gantt" prop="scrollToTaskView" />, <ApiLink name="gantt" prop="scrollToDateView" /> 滚动到对应的单元格。该功能对于很多场景都非常有用，调用定位可以使单元格始终保持在表格的可视区内。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/other/scrollTo/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="虚拟滚动启用后">
          <div>启用虚拟滚动后，可通过 <ApiLink name="gantt" prop="scrollToRow" />、<ApiLink name="gantt" prop="scrollToColumn" />、<ApiLink name="gantt" prop="scrollToTaskView" />、<ApiLink name="gantt" prop="scrollToDateView" /> 定位到指定行、列或任务</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
