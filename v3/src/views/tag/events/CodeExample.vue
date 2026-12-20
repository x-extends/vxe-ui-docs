<template>
  <div>
    <CodeLight path="tag/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="点击事件">
          监听 <ApiLink name="tag" prop="click" /> 事件
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tag/events/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="双击事件">
          监听 <ApiLink name="tag" prop="dblclick" /> 事件，双击标签触发
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
