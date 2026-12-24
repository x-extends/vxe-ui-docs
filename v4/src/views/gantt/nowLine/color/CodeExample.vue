<template>
  <div>
    <CodeLight path="gantt/nowLine/color/Demo1">
      <template #tip>
        <!--线颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttNowLineColor')">
          <div>通过设置 <ApiLink name="gantt" prop="task-now-line-config" />.<ApiLink name="gantt" prop="bgColor" /> 自定义线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
