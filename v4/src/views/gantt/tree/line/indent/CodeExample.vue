<template>
  <div>
    <CodeLight path="gantt/tree/line/indent/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="节点缩进">
          <div>通过 css 变量来全局设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/line/indent/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="配合 . 来设置节点缩进">
          <div>配合 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="table" prop="indent" /> 来设置节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
