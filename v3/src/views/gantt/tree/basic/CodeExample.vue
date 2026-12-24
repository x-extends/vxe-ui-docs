<template>
  <div>
    <CodeLight path="gantt/tree/basic/Demo1">
      <template #tip>
        <!--基础使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeBasic')">
          <div>子任务，通过配置 <ApiLink name="gantt" prop="tree-config" /> 和指定列 <ApiLink name="column" prop="tree-node" /> 属性来开启子任务</div>
          <div>子任务支持两种结构：</div>
          <div>1.父子层级列表，设置 <ApiLink name="gantt" prop="transform" /> 开启自动将列表转成树结构，通过 <ApiLink name="gantt" prop="rowField" /> 和 <ApiLink name="gantt" prop="parentField" />指定字段名</div>
          <div>2.树层级列表，带有树层级的结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/basic/Demo2">
      <template #tip>
        <!--树层级列表-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeBasicD21')">
          <div>树层级列表，数据本身已带有树层级结构，无需开启 <ApiLink name="gantt" prop="transform" />，通过 <ApiLink name="gantt" prop="tree-config" /> 和列 <ApiLink name="column" prop="tree-node" /> 属性即可开启子任务</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/basic/Demo3">
      <template #tip>
        <!--默认展开树节点-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeBasicD31')">
          <div>默认展开树节点，通过 <ApiLink name="gantt" prop="tree-config" />={<ApiLink name="gantt" prop="expandRowKeys" />: []} 设置默认展开树节点的主键</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/basic/Demo4">
      <template #tip>
        <!--默认展开所有树节点-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeBasicD41')">
          <div>默认展开所有树节点，通过 <ApiLink name="gantt" prop="tree-config" />={<ApiLink name="gantt" prop="expandAll" />: true} 设置默认展开所有树节点</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
