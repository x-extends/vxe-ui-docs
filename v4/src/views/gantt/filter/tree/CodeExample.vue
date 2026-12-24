<template>
  <div>
    <CodeLight path="gantt/filter/tree/Demo1">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterTree')">
          <div>通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="isDeep" />=true 设置深层筛选，树结构会同时对每个层级的子节点进行筛选，如果父节点被匹配则子节点也被匹配</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttFilterTreeD12')">
          <div>需要注意仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/filter/tree/Demo2">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttFilterTreeD21')">
          <div>通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="isDeep" />=false 设置只筛选第一级节点</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/filter/tree/Demo3" preview-path="/resource/docsImg/table_filter_tree.gif">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttFilterTreeD31')">
          <div>如果需要对每个层级的子节点进行筛选，通过设置 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="isEvery" /> 则会对每一级节点进行筛选，该模式下如果不存在子级，则父级就转为普通节点，不可展开。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttFilterTreeD32')">
          <div>需要注意仅支持 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
