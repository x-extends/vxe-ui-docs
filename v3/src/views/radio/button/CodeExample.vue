<template>
  <div>
    <CodeLight path="radio/button/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="单选按钮"></vxe-tip>
        <vxe-tip status="error" title="重要提示">
          参数 <ApiLink name="radio-button" prop="label" /> 已不建议使用，最新版本统一 <ApiLink name="radio-button" prop="checked-value" />
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Tab | 切换到上一个 |
            | Shift + Tab | 切换到下一个 |
            | Arrow Up ↑ | 如果在分组内则移动到上一个选项 |
            | Arrow Left ← | 如果在分组内则移动到上一个选项 |
            | Arrow Down ↓ | 如果在分组内则移动到下一个选项 |
            | Arrow Right → | 如果在分组内则移动到下一个选项 |
            | Spacebar | 按下勾选 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="radio/button/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="使用垂直布局"></vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
