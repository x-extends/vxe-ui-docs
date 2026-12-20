<template>
  <div>
    <CodeLight path="textarea/resize/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="可调节元素的高度">
          <div>关闭调节元素</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="可以调节元素的高度">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="可以调节元素的宽度">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="textarea/resize/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="可以调节元素的宽度和高度">
          <div>通过 <ApiLink name="textarea" prop="resize" /> 设置可调整尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
