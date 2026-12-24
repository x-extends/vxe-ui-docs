<template>
  <div>
    <CodeLight path="gantt/dimension/date/Demo1">
      <template #tip>
        <!--日期多维度切换-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttDimensionDate')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 可以灵活的切换显示模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/dimension/date/Demo2" preview-path="/resource/docsImg/gantt_dimension_date.gif">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttDimensionDateD21')">
          <div>指定格式，精确到天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
