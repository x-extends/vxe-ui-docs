<template>
  <div>
    <CodeLight path="gantt/proxy/filter/Demo1">
      <template #tip>
        <!--集成筛选查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyFilter')">
          <div>服务端筛选使用数据代理，通过设置参数 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="remote" /> 和 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="filter" /> 就可以实现自动调用 query 查询</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
