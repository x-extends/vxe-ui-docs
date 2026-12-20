<template>
  <div>
    <CodeLight path="anchor/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="点击事件">
          <div>点击链接会触发 <ApiLink name="anchor" prop="click" /> 事件，示例中点击链接后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="anchor/events/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="切换事件">
          <div>锚点切换时会触发 <ApiLink name="anchor" prop="change" /> 事件，示例中切换后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
