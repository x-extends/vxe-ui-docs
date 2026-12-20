<template>
  <div>
    <CodeLight path="text/clickToCopy/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="点击复制内容">
          <div>通过 <ApiLink name="text" prop="click-to-copy" /> 启用点击图标后可以将内容复制到剪贴板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义图标">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="icon" /> 自定义复制功能的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="图标位置">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="layout" /> 设置复制图标位置显示在右边</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo4">
      <template #tip>
        <vxe-tip status="primary" title="按钮状态颜色">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="status" /> 设置按钮状态颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="text/clickToCopy/Demo5">
      <template #tip>
        <vxe-tip status="primary" title="触发方式">
          <div>通过 <ApiLink name="text" prop="copy-config" />.<ApiLink name="text" prop="trigger" /> 设置单击还是双击触发</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
