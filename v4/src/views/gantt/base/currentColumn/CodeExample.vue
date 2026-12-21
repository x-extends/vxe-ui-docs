<template>
  <div>
    <CodeLight path="gantt/base/currentColumn/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="高亮当前列">
          <div>通过设置 <ApiLink name="gantt" prop="column-config" />.<ApiLink name="gantt" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/currentColumn/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="是否允许被选择">
          <div>通过设置 <ApiLink name="gantt" prop="current-column-config" />.<ApiLink name="gantt" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
