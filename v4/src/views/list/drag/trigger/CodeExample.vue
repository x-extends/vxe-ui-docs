<template>
  <div>
    <CodeLight path="list/drag/trigger/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>设置 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="trigger" /> 为 row 后，拖拽整行即可调整顺序，无需按住拖拽按钮，示例中同时开启了 <ApiLink name="list" prop="drag-config" />.<ApiLink name="list" prop="showGuidesStatus" /> 显示拖拽辅助状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
