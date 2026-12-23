<template>
  <div>
    <CodeLight path="list/scroll/basics/Demo1">
      <template #tip>
        <!--纵向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listScrollBasics')">
          <div>通过 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="enabled" /> 启用虚拟滚动，<ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="gt" /> 指定大于指定行数时自动启用虚拟滚动，设置为 0 表示总是启用，示例中点击顶部按钮加载不同数量的数据对比渲染耗时</div>
        </vxe-tip>
        <!--数据上限-->
        <vxe-tip status="error" :title="$t('app.compTips.listScrollBasicsD12')">
          <div>最大可以支持 80w 行，不同浏览器不同版本理论上限行数不一样</div>
        </vxe-tip>
        <!--高度固定-->
        <vxe-tip status="error" :title="$t('app.compTips.listScrollBasicsD13')">
          <div>需要固定容器高度和每行的高度，渲染性能达到极致流畅</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
