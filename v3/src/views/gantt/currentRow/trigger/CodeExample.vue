<template>
  <div>
    <CodeLight path="gantt/currentRow/trigger/Demo1">
      <template #tip>
        <!--手动触发-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCurrentTrigger')">
          <div>使用 <ApiLink name="gantt" prop="current-row-config" />.<ApiLink name="gantt" prop="trigger" /> 来设置手动模式。配合 <ApiLink name="gantt" prop="setCurrentRow" /> 方法来手动控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
