<template>
  <div>
    <CodeLight path="gantt/nowLine/width/Demo1">
      <template #tip>
        <!--线宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttNowLineWidth')">
          <div>通过设置 <ApiLink name="gantt" prop="task-now-line-config" />.<ApiLink name="gantt" prop="width" /> 自定义线宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
