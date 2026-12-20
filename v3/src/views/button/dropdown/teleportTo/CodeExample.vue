<template>
  <div>
    <CodeLight path="button/dropdown/teleportTo/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="下拉面板挂载 Body">
          <div>通过 <ApiLink name="button" prop="transfer" /> 开启挂载到 Body</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/teleportTo/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="options" /> 设置选项配置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
