<template>
  <div>
    <CodeLight path="gantt/nowLine/showNowLine/Demo1">
      <template #tip>
        <!--高亮此刻线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttNowLineShowNowLine')">
          <div>通过设置 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="showNowLine" /> 高亮此刻线</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
