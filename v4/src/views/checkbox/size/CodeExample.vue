<template>
  <div>
    <CodeLight path="checkbox/size/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="尺寸大小">
          <div>通过 <ApiLink name="checkbox" prop="size" /> 设置尺寸</div>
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
  </div>
</template>
