<template>
  <div>
    <CodeLight path="notice-bar/direction/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="滚动方向">
          <div>向左滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/direction/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="向右滚动">
          <div>通过 <ApiLink name="notice-bar" prop="direction" /> 设置排列方向</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
