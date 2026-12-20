<template>
  <div>
    <CodeLight path="list/base/autoResize/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="响应式高度">
          <div>通过 <ApiLink name="list" prop="height" /> 设置列表整体高度，支持数字与字符串格式，示例中通过单选按钮动态切换高度，变化后列表会自动重新计算可视渲染区域来适配新的高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="list/base/autoResize/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自动调整高度">
          <div>开启 <ApiLink name="list" prop="auto-resize" /> 后，列表会跟随父容器尺寸变化重新计算可视区域，示例中通过单选按钮动态切换父容器高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
