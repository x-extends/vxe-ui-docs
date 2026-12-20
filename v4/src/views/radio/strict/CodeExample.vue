<template>
  <div>
    <CodeLight path="radio/strict/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="取消选中">
          <div>支持取消，如果为选择状态，再次点击则取消</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="radio/strict/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="图标按钮">
          <div>通过 <ApiLink name="radio-group" prop="strict" /> 设置严格匹配</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
