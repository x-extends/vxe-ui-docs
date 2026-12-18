<template>
  <div>
    <CodeLight path="gantt/proxy/pager/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="配置分页查询接口">
          <div>分页查询跟列表查询的配置是一模一样的，区别就是多加一个分页配置项 <ApiLink name="gantt" prop="pager-config" />，以及接口响应结果带分页信息</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
