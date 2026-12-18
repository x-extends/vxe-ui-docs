<template>
  <div>
    <CodeLight path="gantt/scales/date/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="天视图">
          <div>精度解析到天，默认填充满单元格</div>
        </vxe-tip>
        <vxe-tip status="error" title="scales/date注意事项">
          <div>当使用天视图时，应该控制好月份的限制，比如一个月内，当渲染月份数过大时，渲染的复杂度将会以倍数增长，渲染越多将会越慢</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/date/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="指定格式">
          <div>指定格式，精确到时分秒，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
