<template>
  <div>
    <CodeLight path="gantt/dimension/time/Demo1">
      <template #tip>
        <!--时间多维度切换-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttDimensionTime')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 可以灵活的切换显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
