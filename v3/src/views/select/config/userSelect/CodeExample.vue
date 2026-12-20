<template>
  <div>
    <CodeLight path="select/config/userSelect/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现人员选择">
          <div>演示 <ApiLink name="select" /> 的实现人员选择</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>每一行都必须存在高度，当内容超出默认高度时，可以通过 <ApiLink name="select" prop="option-config" />.<ApiLink name="select" prop="height" /> 来自定义选项高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
