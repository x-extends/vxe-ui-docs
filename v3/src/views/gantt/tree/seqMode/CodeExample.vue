<template>
  <div>
    <CodeLight path="gantt/tree/seqMode/Demo1">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeSeqMode')">
          <div>树形结构默认的序号显示模式为层级序号，即按树节点的层级依次编号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/seqMode/Demo2">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeSeqModeD21')">
          <div>通过 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="seqMode" />='increasing' 设置为自增序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/seqMode/Demo3">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeSeqModeD31')">
          <div>通过 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="seqMode" />='fixed' 设置为固定序号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
