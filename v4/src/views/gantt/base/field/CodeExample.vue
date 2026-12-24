<template>
  <div>
    <CodeLight path="gantt/base/field/Demo1">
      <template #tip>
        <!--自定义字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseField')">
          <div>通过指定 <ApiLink name="gantt" prop="task-config" />.<ApiLink name="gantt" prop="startField" />, <ApiLink name="gantt" prop="task-config" />.<ApiLink name="gantt" prop="endField" />, <ApiLink name="gantt" prop="task-config" />.<ApiLink name="gantt" prop="progressField" /> 来自定义字段名</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
