<template>
  <div>
    <CodeLight path="gantt/subview/barColor/Demo1">
      <template #tip>
        <!--总览任务条样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeSubviewBarColor')">
          <div>通过 <ApiLink name="gantt" prop="task-bar-config" />.<ApiLink name="gantt" prop="barStyle" />.<ApiLink name="gantt" prop="overviewBgColor" /> 自定义总览任务条颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
