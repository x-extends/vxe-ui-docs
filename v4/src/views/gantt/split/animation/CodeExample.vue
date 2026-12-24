<template>
  <div>
    <CodeLight path="gantt/split/animation/Demo1">
      <template #tip>
        <!--显示动画效果-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTaskSplitAnimation')">
          <div>通过设置 <ApiLink name="gantt" prop="task-split-config" />.<ApiLink name="gantt" prop="animation" /> 是否显示动画效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
