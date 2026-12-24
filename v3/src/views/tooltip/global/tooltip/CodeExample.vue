<template>
  <div>
    <CodeLight path="tooltip/global/tooltip/Demo1">
      <template #tip>
        <!--单例模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tooltipGlobalTooltip')">
          <div>高性能的单例提示，全局共享一个实例，渲染性能达到最高优化</div>
        </vxe-tip>
        <!--调用方式-->
        <vxe-tip status="success" :title="$t('app.compTips.tooltipGlobalTooltipD12')">
          <div>打开：VxeUI.tooltip.open(target, options)</div>
          <div>关闭：VxeUI.tooltip.close()</div>
          <div>销毁：VxeUI.tooltip.destroy()</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tooltip/global/tooltip/Demo2">
      <template #tip>
        <!--更多参数-->
        <vxe-tip status="primary" :title="$t('app.compTips.tooltipGlobalTooltipD21')">
          <div>演示 <ApiLink name="tooltip" /> 的更多参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
