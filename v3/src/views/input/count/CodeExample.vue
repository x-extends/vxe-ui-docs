<template>
  <div>
    <CodeLight path="input/count/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示字数统计">
          <div>演示 <ApiLink name="input" /> 的显示字数统计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="input/count/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义字数计算逻辑">
          <div>通过自定义插槽实现字数计算逻辑，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
