<template>
  <div>
    <CodeLight path="gantt/proxy/filter/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="集成服务端筛选">
          <div>服务端筛选使用数据代理，通过设置参数 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="remote" /> 和 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="filter" /> 就可以实现自动调用 query 查询</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
