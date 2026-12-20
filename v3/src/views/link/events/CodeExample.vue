<template>
  <div>
    <CodeLight path="link/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="事件监听">
          <div>点击链接会触发 <ApiLink name="link" prop="click" /> 事件，示例中点击后弹出提示信息，禁用后不会触发点击事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
