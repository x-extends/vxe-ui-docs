<template>
  <div>
    <CodeLight path="gantt/pager/template/left/Demo1">
      <template #tip>
        <!--自定义左侧模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttPagerTemplateLeft')">
          <div>通过插槽 pagerLeft 自定义分页左侧内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
