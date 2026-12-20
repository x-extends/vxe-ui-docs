<template>
  <div>
    <CodeLight path="checkbox/button/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="复选按钮">
          <div>演示 <ApiLink name="checkbox" /> 的复选按钮</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Tab | 切换到上一个 |
            | Shift + Tab | 切换到下一个 |
            | Spacebar | 按下勾选 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="checkbox/button/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用垂直布局">
          <div>演示 <ApiLink name="checkbox" /> 的使用垂直布局</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
