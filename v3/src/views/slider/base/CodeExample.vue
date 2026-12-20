<template>
  <div>
    <CodeLight path="slider/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="滑动输入">
          <div>演示 <ApiLink name="slider" /> 的滑动输入</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="slider/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="最小值与最大值">
          <div>通过 <ApiLink name="slider" prop="min" /> 设置最小值，通过 <ApiLink name="slider" prop="max" /> 设置最大值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
