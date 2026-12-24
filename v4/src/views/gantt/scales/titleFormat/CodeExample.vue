<template>
  <div>
    <CodeLight path="gantt/scales/titleFormat/Demo1">
      <template #tip>
        <!--格式化列头标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesTitleFormat')">
          <div>可以通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" />.<ApiLink name="gantt" prop="titleFormat" /> 格式化标题日期</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
