<template>
  <div>
    <CodeLight path="button/dropdown/status/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="状态颜色">
          <div>演示 <ApiLink name="button" /> 的状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/status/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="options" /> 设置选项配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
