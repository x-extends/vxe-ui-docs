<template>
  <div>
    <CodeLight path="empty/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="空数据">
          <div>通过 <ApiLink name="empty" prop="content" /> 设置空数据提示文字，示例中显示为 没有更多数据了！</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="empty/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="默认文字">
          <div>未设置 <ApiLink name="empty" prop="content" /> 时使用默认提示文字，示例中显示为 暂无数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
