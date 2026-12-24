<template>
  <div>
    <CodeLight path="gantt/other/multiBar/Demo1">
      <template #tip>
        <!--实现拆分多个任务条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttOtherMultiBar')">
          <div>实现计划进度和实际进度多个任务条，以此为例，不管是三层进度、四层进度都能轻松实现；该方式只能对一级任务进行拆分，无法再拆分子级</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttOtherMultiBarD12')">
          <div>该方式只能实现一级任务拆分，无法继续拆分更细层级的子任务</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/other/multiBar/Demo2">
      <template #tip>
        <!--实现支持子级多个任务条-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttOtherMultiBarD21')">
          <div>实现支持子级多个任务条，对于需要实现多层级子任务也要同时展示计划日期和实际日期，同时父级行汇总子任务的进度同样显示也要双进度场景就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/other/multiBar/Demo3">
      <template #tip>
        <!--实现拆分多个任务条-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttOtherMultiBarD31')">
          <div>还可以自定义在父任务中精确控制显示哪些子任务，例如在父级行内的只显示计划的任务条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
