<template>
  <div>
    <CodeLight path="gantt/other/multiSubBar/Demo1">
      <template #tip>
        <!--实现子任务拆分多个任务条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttOtherMultiSubBar')">
          <div>实现支持子级多个任务条，对于需要实现多层级子任务也要同时展示计划日期和实际日期，同时父级行汇总子任务的进度同样显示也要双进度场景就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
