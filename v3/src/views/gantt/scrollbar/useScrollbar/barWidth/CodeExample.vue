<template>
  <div>
    <CodeLight path="gantt/scrollbar/useScrollbar/barWidth/Demo1">
      <template #tip>
        <!--滚动条宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScrollbarUseScrollbarBarWidth')">
          <div>通过 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="width" /> 或者 <ApiLink name="gantt" prop="scrollbar-config" />.<ApiLink name="gantt" prop="height" /> 设置任意一个都会同步滚动条宽度和高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
