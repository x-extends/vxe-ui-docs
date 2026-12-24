<template>
  <div>
    <CodeLight path="gantt/other/doubleBar/Demo1">
      <template #tip>
        <!--实现任务拆分双进度条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttOtherDoubleBar')">
          <div>通过构建结构数据，用行内展示子任务来实现双进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/other/doubleBar/Demo2">
      <template #tip>
        <!--混合模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttOtherDoubleBarD21')">
          <div>混合模式，同时利用子任务和行内展示子任务实现双进度条</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttOtherDoubleBarD22')">
          <div>该方式实现的父级任务无法显示双进度条，子任务可以完整显示双进度条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
