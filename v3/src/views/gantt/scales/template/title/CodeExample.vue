<template>
  <div>
    <CodeLight path="gantt/scales/template/title/Demo1">
      <template #tip>
        <!--自定义标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesTemplateTitle')">
          <div>通过 title 插槽自定义时间轴表头标题，可以展示更丰富的日期信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
