<template>
  <div>
    <CodeLight path="gantt/other/doubleBar/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现双进度条">
          <div>通过构建结构数据，用行内展示子任务来实现双进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/other/doubleBar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="混合模式">
          <div>混合模式，同时利用子任务和行内展示子任务实现双进度条</div>
        </vxe-tip>
        <vxe-tip status="error" title="小提示">
          <div>该方式实现的父级任务无法显示双进度条，子任务可以完整显示双进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
