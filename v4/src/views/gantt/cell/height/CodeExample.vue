<template>
  <div>
    <CodeLight path="gantt/cell/height/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单元格高度">
          <div>可以通过 <ApiLink name="gantt" prop="cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/height/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="表头单元格高度">
          <div>可以通过 <ApiLink name="gantt" prop="header-cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有表头单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/height/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="表尾单元格高度">
          <div>可以通过 <ApiLink name="gantt" prop="footer-cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有表尾单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
