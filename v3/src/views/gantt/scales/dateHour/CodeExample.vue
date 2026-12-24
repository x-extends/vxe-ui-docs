<template>
  <div>
    <CodeLight path="gantt/scales/dateHour/Demo1">
      <template #tip>
        <!--小时视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesDateHour')">
          <div>默认解析到小时 yyyy-MM-dd HH，以小时为维度进行渲染</div>
        </vxe-tip>
        <!--小时视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesDateHourD12')">
          <div>当使用小时视图时，应该控制好天数的限制，比如一天内，当渲染天数过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/dateHour/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesDateHourD21')">
          <div>指定格式，精确到分秒，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
