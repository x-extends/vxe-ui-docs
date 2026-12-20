<template>
  <div>
    <CodeLight path="pulldown/events/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="事件监听">
          点击下拉容器会触发 <ApiLink name="pulldown" q="click" prop="click" /> 事件，展开面板触发 <ApiLink name="pulldown" q="show-panel" prop="show-panel" /> 事件，关闭面板触发 <ApiLink name="pulldown" q="hide-panel" prop="hide-panel" /> 事件，示例中触发后弹出提示信息
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="pulldown/events/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="事件监听">
          面板展开与隐藏时触发 <ApiLink name="pulldown" q="visible-change" prop="visible-change" /> 事件，点击选项时触发 <ApiLink name="pulldown" q="option-click" prop="option-click" /> 事件，示例中触发后弹出提示信息
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
