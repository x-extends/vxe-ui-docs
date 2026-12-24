<template>
  <div>
    <CodeLight path="gantt/scales/monthWeek/Demo1">
      <template #tip>
        <!--周视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesMonthWeek')">
          <div>默认解析到周 yyyy-W，以周为维度进行渲染</div>
        </vxe-tip>
        <!--周视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesMonthWeekD12')">
          <div>当使用周视图时，应该控制好月份的限制，比如2个月内，当渲染月份数过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/monthWeek/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesMonthWeekD21')">
          <div>指定格式，精确到天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
