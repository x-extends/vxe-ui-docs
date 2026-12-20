<template>
  <div>
    <CodeLight path="tooltip/global/tooltip/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="全局单例工具提示">
          <div>高性能的单例提示，全局共享一个实例，渲染性能达到最高优化</div>
        </vxe-tip>
        <vxe-tip status="success" title="调用方式">
          <div>打开：VxeUI.tooltip.open(target, options)</div>
          <div>关闭：VxeUI.tooltip.close()</div>
          <div>销毁：VxeUI.tooltip.destroy()</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tooltip/global/tooltip/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="更多参数">
          <div>演示 <ApiLink name="tooltip" /> 的更多参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
