<template>
  <div>
    <CodeLight path="notice-bar/loop/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="循环滚动">
          <div>通过设置 <ApiLink name="notice-bar" prop="loop" /> 是否循环滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="notice-bar/loop/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="向右滚动">
          <div>通过 <ApiLink name="notice-bar" prop="loop" /> 设置循环播放</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
