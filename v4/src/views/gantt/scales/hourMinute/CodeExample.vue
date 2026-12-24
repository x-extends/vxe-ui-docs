<template>
  <div>
    <CodeLight path="gantt/scales/hourMinute/Demo1">
      <template #tip>
        <!--分钟视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesHourMinute')">
          <div>默认解析到分钟 yyyy-MM-dd HH:mm，以分钟为维度进行渲染</div>
        </vxe-tip>
        <!--分钟视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesHourMinuteD12')">
          <div>当使用分钟视图时，应该控制好天数的限制，比如小时内，当渲染小时过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/hourMinute/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesHourMinuteD21')">
          <div>指定格式，精确到秒，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
