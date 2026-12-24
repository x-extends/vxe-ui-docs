<template>
  <div>
    <CodeLight path="gantt/base/fixedFull/Demo1">
      <template #tip>
        <!--冻结表头和列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseFixedFull')">
          <div>横纵内容过多时，同时固定列和表头</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/fixedFull/Demo2">
      <template #tip>
        <!--动态切换冻结列-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseFixedFullD21')">
          <div>通过调用 <ApiLink name="gantt" prop="setColumnFixed" /> 或 <ApiLink name="gantt" prop="clearColumnFixed" /> 动态切换列的冻结状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/fixedFull/Demo3">
      <template #tip>
        <!--冻结表头和列-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseFixedFullD31')">
          <div><span>分组表头<span class="red">（注：固定列必须按组进行设置）</span></span></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
