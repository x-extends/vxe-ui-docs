<template>
  <div>
    <CodeLight path="number-input/amount/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="金额输入框">
          <div>金额默认是2位小数</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>需要注意，输出是 Number 类型，支持 null</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
