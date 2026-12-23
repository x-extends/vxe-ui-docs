<template>
  <div>
    <CodeLight path="gantt/proxy/manualSort/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="实现单列的服务端排序">
          <div>手动设置排序条件实现单列服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/proxy/manualSort/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="手动调用 - 操作排序">
          <div>实现多列的服务端排序，通过 <ApiLink name="gantt" prop="sort-config" />.<ApiLink name="gantt" prop="multiple" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
