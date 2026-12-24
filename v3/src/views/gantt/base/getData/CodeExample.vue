<template>
  <div>
    <CodeLight path="gantt/base/getData/Demo1">
      <template #tip>
        <!--获取表格数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseGetData')">
          <div>可以通过调用 <ApiLink name="table" prop="getData" />, <ApiLink name="table" prop="getTableData" /> 等方法获取当前数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
