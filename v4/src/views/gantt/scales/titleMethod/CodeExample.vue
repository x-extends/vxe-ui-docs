<template>
  <div>
    <CodeLight path="gantt/scales/titleMethod/Demo1">
      <template #tip>
        <!--自定义列头标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesTitleMethod')">
          <div>可以通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" />.<ApiLink name="gantt" prop="titleMethod" /> 自定义标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/scales/titleMethod/Demo2">
      <template #tip>
        <!--自定义日期跨度时的标题-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttScalesTitleMethodD21')">
          <div>通过 <ApiLink name="gantt" prop="task-view-config" />.<ApiLink name="gantt" prop="scales" /> 中的 <code>titleMethod</code> 自定义不同日期跨度下的标题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
