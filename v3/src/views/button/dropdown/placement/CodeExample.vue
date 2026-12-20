<template>
  <div>
    <CodeLight path="button/dropdown/placement/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="固定方向">
          <div>通过 <ApiLink name="button" prop="placement" /> 设置弹出方向</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/placement/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="placement" /> 设置弹出方向，通过 <ApiLink name="button" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/placement/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="弹出面板">
          <div>通过 <ApiLink name="button" prop="popup-config" /> 配置弹出面板，示例设置弹出方向为 top 并自定义面板类名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
