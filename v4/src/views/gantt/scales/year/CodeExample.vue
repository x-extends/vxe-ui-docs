<template>
  <div>
    <CodeLight path="gantt/scales/year/Demo1">
      <template #tip>
        <!--年视图-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesYear')">
          <div>默认解析到年 yyyy，以年为维度进行渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/year/Demo2">
      <template #tip>
        <!--指定格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesYearD21')">
          <div>指定格式，精确到月或天，自动在单元格内按实际进度显示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
