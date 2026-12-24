<template>
  <div>
    <CodeLight path="gantt/scales/yearQuartery/Demo1">
      <template #tip>
        <!--季视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesYearQuartery')">
          <div>默认解析到季 yyyy-q，以季为维度进行渲染</div>
        </vxe-tip>
        <!--季视图注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttScalesYearQuarteryD12')">
          <div>当使用季视图时，应该控制好年的范围，比如2年内，当渲染年份跨度过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/yearQuartery/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesYearQuarteryD21')">
          <div>指定格式，精确到月或天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
