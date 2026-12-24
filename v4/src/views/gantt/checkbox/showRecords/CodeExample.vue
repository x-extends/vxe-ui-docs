<template>
  <div>
    <CodeLight path="gantt/checkbox/showRecords/Demo1">
      <template #tip>
        <!--显示已选数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxShowRecords')">
          <div>通过调用 <ApiLink name="gantt" prop="getCheckboxRecords" /> 获取当前已选数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
