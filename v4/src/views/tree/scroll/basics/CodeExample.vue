<template>
  <div>
    <CodeLight path="tree/scroll/basics/Demo1">
      <template #tip>
        <!--纵向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeScrollBasics')">
          <div>通过 <ApiLink name="tree" prop="virtual-y-config" />.<ApiLink name="tree" prop="enabled" /> 与 <ApiLink name="tree" prop="virtual-y-config" />.<ApiLink name="tree" prop="gt" /> 组合开启，其中 <ApiLink name="tree" prop="enabled" /> 为总开关，<ApiLink name="tree" prop="gt" /> 是指当总行数大于指定节点数时自动开启。</div>
        </vxe-tip>
        <!--理论上限-->
        <vxe-tip status="success" :title="$t('app.compTips.treeScrollBasicsD12')">
          <div>理论上限：最大可以支持 80w 个节点，当 gt 为 0 时为总是启用。</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.treeScrollBasicsD13')">
          <div>启用纵向虚拟滚动必须要有 <ApiLink name="tree" prop="height" /> 或 <ApiLink name="tree" prop="max-height" /></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
