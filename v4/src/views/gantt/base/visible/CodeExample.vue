<template>
  <div>
    <CodeLight path="gantt/base/visible/Demo1">
      <template #tip>
        <!--隐藏列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseVisible')">
          <div>通过 <ApiLink name="column" prop="visible" /> 设置列是否显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
