<template>
  <div>
    <CodeLight path="gantt/scales/headerCellStyle/Demo1">
      <template #tip>
        <!--自定义列头样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesHeaderCellStyle')">
          <div>可以通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" />.<ApiLink name="gantt" prop="headerCellStyle" /> 自定义列头样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
