<template>
  <div>
    <CodeLight path="gantt/base/fixedFull/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="冻结表头和列">
          <div>横纵内容过多时，同时固定列和表头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/fixedFull/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="动态切换冻结列">
          <div>通过调用 <ApiLink name="gantt" prop="setColumnFixed" /> 或 <ApiLink name="gantt" prop="clearColumnFixed" /> 动态切换列的冻结状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/fixedFull/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="冻结表头和列">
          <div><span>分组表头<span class="red">（注：固定列必须按组进行设置）</span></span></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
