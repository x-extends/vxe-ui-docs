<template>
  <div>
    <CodeLight path="button/dropdown/placement/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="固定方向"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/placement/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/placement/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="弹出面板">
          通过 <ApiLink name="button" prop="popup-config" /> 配置弹出面板，示例设置弹出方向为 top 并自定义面板类名
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
