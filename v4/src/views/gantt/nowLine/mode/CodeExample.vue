<template>
  <div>
    <CodeLight path="gantt/nowLine/mode/Demo1">
      <template #tip>
        <!--显示方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttNowLineMode')">
          <div>通过 <ApiLink name="gantt" prop="task-now-line-config" />.<ApiLink name="gantt" prop="mode" /> 来设置此刻线的显示方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
