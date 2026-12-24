<template>
  <div>
    <CodeLight path="gantt/pager/template/pager/Demo1">
      <template #tip>
        <!--自定义分页模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttPagerTemplatePager')">
          <div>通过 <ApiLink name="gantt" prop="pager" /> 插槽来自定义分页模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
