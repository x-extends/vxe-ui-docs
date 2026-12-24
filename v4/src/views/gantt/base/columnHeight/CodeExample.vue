<template>
  <div>
    <CodeLight path="gantt/base/columnHeight/Demo1">
      <template #tip>
        <!--设置列高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseColumnHeight')">
          <div>列头默认是自适应高度的，内容多高就多高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
