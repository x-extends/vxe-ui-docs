<template>
  <div>
    <CodeLight path="button/group/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="按钮组">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/group/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="普通按钮组">
          <div>通过 <ApiLink name="button" prop="round" /> 开启圆角样式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/group/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="配置式按钮组">
          <div>通过 options 配置按钮组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
