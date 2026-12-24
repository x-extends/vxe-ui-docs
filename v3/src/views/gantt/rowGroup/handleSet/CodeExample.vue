<template>
  <div>
    <CodeLight path="gantt/rowGroup/handleSet/Demo1">
      <template #tip>
        <!--手动操作-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRowGroupHandleSet')">
          <div>通过配置 <ApiLink name="gantt" prop="setRowGroups" /> 设置分组与<ApiLink name="gantt" prop="clearRowGroups" /> 取消分组</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
