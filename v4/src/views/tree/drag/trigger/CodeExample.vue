<template>
  <div>
    <CodeLight path="tree/drag/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="trigger" /> 设置触发方式为图标按钮或节点，示例中同时开启了 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="showGuidesStatus" /> 显示拖拽辅助状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/drag/trigger/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="节点触发拖拽">
          <div>通过 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="trigger" /> 设置为 node 后拖拽整个节点即可调整顺序，示例中同时开启了 <ApiLink name="tree" prop="drag-config" />.<ApiLink name="tree" prop="showGuidesStatus" /> 显示拖拽辅助状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
