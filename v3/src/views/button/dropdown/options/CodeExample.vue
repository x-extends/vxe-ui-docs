<template>
  <div>
    <CodeLight path="button/dropdown/options/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="下拉按钮"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮"></vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="下拉按钮图标">
          通过 <ApiLink name="button" prop="show-dropdown-icon" /> 设置是否显示下拉按钮图标
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="自定义下拉图标">
          通过 <ApiLink name="button" prop="dropdown-open-icon" />、<ApiLink name="button" prop="dropdown-close-icon" /> 自定义下拉图标
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
