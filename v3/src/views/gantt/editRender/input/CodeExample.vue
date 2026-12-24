<template>
  <div>
    <CodeLight path="gantt/editRender/input/Demo1">
      <template #tip>
        <!--input 原生-输入框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttEditRenderInput')">
          <div>使用原生 <code>input</code> 渲染编辑框，渲染性能最优</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
