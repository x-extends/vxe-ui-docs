<template>
  <div>
    <CodeLight path="gantt/scales/default/Demo1">
      <template #tip>
        <!--自定义日期轴-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesDefault')">
          <div>默认是月份和天,可以通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 自定义日期轴,支持列头单行或者多行</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/default/Demo2">
      <template #tip>
        <!--单行日期轴-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesDefaultD21')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 配置单行日期轴，仅显示日期刻度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/default/Demo3">
      <template #tip>
        <!--多行日期轴-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesDefaultD31')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 配置季度、月、天、日期多行日期轴</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
