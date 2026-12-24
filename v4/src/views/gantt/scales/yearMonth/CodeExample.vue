<template>
  <div>
    <CodeLight path="gantt/scales/yearMonth/Demo1">
      <template #tip>
        <!--月视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesYearMonth')">
          <div>精度解析到月，默认填充满单元格</div>
        </vxe-tip>
        <!--月视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesYearMonthD12')">
          <div>当使用月视图时，应该控制好月份的限制，比如一个年内，当渲染年份数过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/yearMonth/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesYearMonthD21')">
          <div>指定格式，精确到天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
