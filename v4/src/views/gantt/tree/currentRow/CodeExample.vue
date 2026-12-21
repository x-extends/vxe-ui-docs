<template>
  <div>
    <CodeLight path="gantt/tree/currentRow/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示高亮行">
          <div>使用 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/currentRow/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="是否允许被选择">
          <div>通过设置 <ApiLink name="gantt" prop="current-row-config" />.<ApiLink name="gantt" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
