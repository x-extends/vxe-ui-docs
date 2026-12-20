<template>
  <div>
    <CodeLight path="tree/drag/tooltipMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="tooltipMethod" /> 自定义拖拽提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/drag/tooltipMethod/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示插槽">
          <div>自定义 drag-tip 插槽模板，拖拽时显示自定义提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
