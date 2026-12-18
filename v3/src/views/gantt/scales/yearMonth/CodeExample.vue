<template>
  <div>
    <CodeLight path="gantt/scales/yearMonth/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="月视图">
          <div>默认解析到月 yyyy-MM，以月为维度进行渲染</div>
        </vxe-tip>
        <vxe-tip status="error" title="月视图注意事项">
          <div>当使用月视图时，应该控制好年的范围，比如2年内，当渲染年份跨度过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/yearMonth/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="指定格式">
          <div>指定格式，精确到天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
