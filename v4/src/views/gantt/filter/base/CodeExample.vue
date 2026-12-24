<template>
  <div>
    <CodeLight path="gantt/filter/base/Demo1">
      <template #tip>
        <!--数据筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterBase')">
          <div>通过 <ApiLink name="column" prop="filters" /> 开启筛选功能</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttFilterBaseD12')">
          <div>当表格被放置在滚动条的容器中，可能会导致筛选面板被遮挡，可以通过设置 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
