<template>
  <div>
    <CodeLight path="gantt/filter/setFilter/Demo1">
      <template #tip>
        <!--手动筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterSetFilter')">
          <div>手动操作本地筛选，调用 <ApiLink name="gantt" prop="setFilter" /> 或 <ApiLink name="gantt" prop="setFilterByEvent" /> 方法</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttFilterSetFilterD12')">
          <div>需要注意调用 <ApiLink name="gantt" prop="setFilter" /> 方法是不会触发任何事件的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/filter/setFilter/Demo2">
      <template #tip>
        <!--手动筛选-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttFilterSetFilterD21')">
          <div>实现多列的服务端筛选，通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="remote" /> 配合 <ApiLink name="gantt" prop="filter-change" /> 和 <ApiLink name="gantt" prop="clear-all-filter" /> 事件实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
