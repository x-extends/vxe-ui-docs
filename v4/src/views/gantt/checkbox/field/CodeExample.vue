<template>
  <div>
    <CodeLight path="gantt/checkbox/field/Demo1">
      <template #tip>
        <!--绑定字段-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxField')">
          <div>使用 <ApiLink name="gantt" prop="checkField" /> 属性绑定方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
