<template>
  <div>
    <CodeLight path="gantt/edit/taskBar/Demo1">
      <template #tip>
        <!--编辑任务条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditTaskBar')">
          <div>支持通过拖拽任务条调整任务日期与进度，数据会实时同步到左侧表格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
