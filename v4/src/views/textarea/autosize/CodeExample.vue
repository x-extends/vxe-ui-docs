<template>
  <div>
    <CodeLight path="textarea/autosize/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自适应文本高度">
          <div>可以<ApiLink name="textarea" prop="auto-size" /> 设置默认行高以及最大最小行高</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/autosize/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="最小2行最大6行高度">
          <div>演示 <ApiLink name="textarea" /> 的最小2行最大6行高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
