<template>
  <div>
    <CodeLight path="button/dropdown/options/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="下拉按钮">
          <div>通过 <ApiLink name="button" prop="options" /> 设置选项配置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="options" /> 设置选项配置，通过 <ApiLink name="button" prop="mode" /> 设置显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="下拉按钮图标">
          <div>通过 <ApiLink name="button" prop="show-dropdown-icon" /> 设置是否显示下拉按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/dropdown/options/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="自定义下拉图标">
          <div>通过 <ApiLink name="button" prop="dropdown-open-icon" />、<ApiLink name="button" prop="dropdown-close-icon" /> 自定义下拉图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
