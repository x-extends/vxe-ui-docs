<template>
  <div>
    <CodeLight path="gantt/scales/hourToDate/Demo1">
      <template #tip>
        <!--按天来显示小时-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttScalesHourToDate')">
          <div>当需要显示小时视图时，可能小时跨度较大，小时视图看不全，这时候就可以使用天视图来渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
