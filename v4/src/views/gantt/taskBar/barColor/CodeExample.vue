<template>
  <div>
    <CodeLight path="gantt/taskBar/barColor/Demo1">
      <template #tip>
        <!--颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskBarBarColor')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="bar-style" /> 自定义任务条颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/taskBar/barColor/Demo2">
      <template #tip>
        <!--颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTaskBarBarColorD21')">
          <div>也可以自定义每一行的任务条颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
