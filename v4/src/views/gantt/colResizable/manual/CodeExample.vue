<template>
  <div>
    <CodeLight path="gantt/colResizable/manual/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="手动操作列宽">
          <div>通过调用 <ApiLink name="gantt" prop="setColumnWidth" /> 设置列宽与 <ApiLink name="gantt" prop="getColumnWidth" /> 获取列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
