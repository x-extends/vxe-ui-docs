<template>
  <div>
    <CodeLight path="gantt/scales/yearWeekDate/Demo1">
      <template #tip>
        <!--年-周-日-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesYearWeekDate')">
          <div>精度解析到年-周-日，按年份、周次与日期分层展示时间轴</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
