<template>
  <div>
    <CodeLight path="button/tipIcon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="前缀、后缀提示">
          <div>演示 <ApiLink name="button" /> 的前缀、后缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/tipIcon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="prefix-tooltip" /> 设置前缀提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
