<template>
  <div>
    <CodeLight path="alert/close/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示关闭按钮">
          <div>通过 <ApiLink name="alert" prop="show-close" /> 显示关闭按钮，通过开关控制显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/close/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="状态颜色">
          <div>同时显示状态，通过 <ApiLink name="alert" prop="status" /> 设置状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="alert/close/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="关闭事件">
          <div>监听 <ApiLink name="alert" prop="close" /> 事件，通过开关控制显示隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
