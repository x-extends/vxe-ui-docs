<template>
  <div>
    <CodeLight path="notice-bar/speed/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="滚动速度">
          <div>低速模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/speed/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="默认速度">
          <div>演示 <ApiLink name="notice-bar" /> 的默认速度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/speed/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="快速模式">
          <div>通过 <ApiLink name="notice-bar" prop="speed" /> 设置播放速度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
