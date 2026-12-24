<template>
  <div>
    <CodeLight path="gantt/scales/step/hourMinute/Demo1">
      <template #tip>
        <!--分钟视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesStepHourMinute')">
          <div>通过 <ApiLink name="gantt" prop="scales" />.<ApiLink name="gantt" prop="step" /> 来设置日期跨度。对于数据日期列较多的场景，通过设置跨度间可以隔更好的显示日期的密度，使显示效果更紧凑更直观。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
