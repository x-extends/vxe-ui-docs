<template>
  <div>
    <CodeLight path="gantt/tree/checkbox/strictlyHeader/Demo1">
      <template #tip>
        <!--父子不关联与全选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeCheckboxStrictlyHeader')">
          <div>通过 showHeader 启用列头全选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
