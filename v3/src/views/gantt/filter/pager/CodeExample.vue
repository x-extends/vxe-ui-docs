<template>
  <div>
    <CodeLight path="gantt/filter/pager/Demo1" preview-path="/resource/docsImg/table_filter_remote_pager.gif">
      <template #tip>
        <!--服务端分页筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterPager')">
          <div>配置 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="remote" /> 和 <ApiLink name="gantt" prop="filter-change" /> 与 <ApiLink name="gantt" prop="clear-all-filter" /> 事件，实现服务端筛选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
