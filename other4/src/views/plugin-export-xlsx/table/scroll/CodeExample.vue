<template>
  <div>
    <CodeLight path="plugin-export-xlsx/table/scroll/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="大数量导出">
          当启用虚拟滚动后，可以配合 <ApiLink name="table" prop="export-method" /> 或 <ApiLink name="column" prop="formatter" /> 来格式化单元格值
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
