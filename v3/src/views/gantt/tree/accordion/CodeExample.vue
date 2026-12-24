<template>
  <div>
    <CodeLight path="gantt/tree/accordion/Demo1">
      <template #tip>
        <!--手风琴效果-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeAccordion')">
          <div>手风琴展开效果，通过配置 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="accordion" /> 属性来开启同一级的节点，限制只能展开一个</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
