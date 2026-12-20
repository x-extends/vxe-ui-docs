<template>
  <div>
    <CodeLight path="button/icon/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="图标">
          <div>图标参数 <ApiLink name="button" prop="icon" /> 是 <ApiLink name="button" prop="prefix-icon" /> 的简写</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="文本按钮">
          <div>通过 <ApiLink name="button" prop="mode" /> 设置显示模式，通过 <ApiLink name="button" prop="prefix-icon" /> 设置前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="普通按钮">
          <div>通过 <ApiLink name="button" prop="prefix-icon" /> 设置前缀图标，通过 <ApiLink name="button" prop="suffix-icon" /> 设置后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/icon/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="前后缀插槽">
          <div>通过 <ApiLink name="button" prop="prefix" />、<ApiLink name="button" prop="suffix" /> 插槽自定义前后缀内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
