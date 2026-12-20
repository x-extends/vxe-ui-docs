<template>
  <div>
    <CodeLight path="password-input/showTip/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示 Tooltip 提示">
          <div>通过 <ApiLink name="password-input" prop="show-tooltip" /> 启用工具提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="password-input/showTip/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义提示">
          <div>使用 <ApiLink name="password-input" prop="tooltip-config" />.<ApiLink name="password-input" prop="contentMethod" /> 来自定义提示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
