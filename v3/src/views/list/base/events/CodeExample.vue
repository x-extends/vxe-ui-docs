<template>
  <div>
    <CodeLight path="list/base/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="行事件">
          <div>点击行会触发 <ApiLink name="list" prop="row-click" /> 事件，双击行会触发 <ApiLink name="list" prop="row-dblclick" /> 事件，示例中点击后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
