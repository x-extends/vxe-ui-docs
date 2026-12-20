<template>
  <div>
    <CodeLight path="drawer/button/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示操作按钮">
          <div>显示确认按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="drawer/button/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示取消按钮">
          <div>演示 <ApiLink name="drawer" /> 的显示取消按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="drawer/button/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="不显示关闭按钮">
          <div>演示 <ApiLink name="drawer" /> 的不显示关闭按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
