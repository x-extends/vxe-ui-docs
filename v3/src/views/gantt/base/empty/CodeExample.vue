<template>
  <div>
    <CodeLight path="gantt/base/empty/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="空数据提示">
          <div>当数据为空时，通过 <ApiLink name="table" prop="empty-text" /> 设置空数据提示文本，可以使用 渲染器 实现全局复用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/empty/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="空数据提示">
          <div>可以通过 slot=<ApiLink name="table" prop="empty" /> 自定义提示语</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/empty/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="出现滚动条">
          <div>数据为空且甘特图出现滚动条时，空状态内容依然会在可视区域内正常显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
