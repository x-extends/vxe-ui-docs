<template>
  <div>
    <CodeLight path="gantt/checkbox/reserve/Demo1">
      <template #tip>
        <!--分页保留选中状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCheckboxReserve')">
          <div>当使用数据分页与复选框多页选中时，可以通过 <ApiLink name="gantt" prop="checkbox-config" />.<ApiLink name="gantt" prop="reserve" /> 启用，将不会自动清除勾选数据，如果清除，可以调用 <ApiLink name="gantt" prop="clearCheckboxReserve" /> 方法手动清除已保留的选中数据</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/checkbox/reserve/Demo2">
      <template #tip>
        <!--分页保留选中状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCheckboxReserveD21')">
          <div>给分页的复选项赋值，支持给未知数据赋值，比如第二页之后的数据，可以调用 <ApiLink name="gantt" prop="setCheckboxRowByKey" /> 按主键设置勾选状态</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttCheckboxReserveD22')">
          <div>当调用 <ApiLink name="gantt" prop="setCheckboxRowByKey" /> 设置未加载的数据时，由于未知数据只有主键、不存在具体数据，通过 <ApiLink name="gantt" prop="getCheckboxReserveRecords" /> 获取的数据也只有主键，例如 { id: 10006 }；只有当对应数据加载过之后，才会自动转换成实际行数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
