<template>
  <div>
    <CodeLight path="switch/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          <div>通过 <ApiLink name="switch" prop="model-value" /> 绑定开关值，点击开关即可切换状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="switch/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="只读状态">
          <div>通过 <ApiLink name="switch" prop="readonly" /> 设置只读，只显示文字内容且不能切换</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="switch/base/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="开关事件">
          <div>点击开关会触发 <ApiLink name="switch" prop="change" /> 事件，示例中切换后弹出提示信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
