<template>
  <div>
    <CodeLight path="list/drag/tooltipMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示">
          <div>通过 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="tooltipMethod" /> 自定义拖拽过程中显示的提示内容，示例中根据行数据返回「正在移动行：主键」</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
