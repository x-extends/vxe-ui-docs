<template>
  <div>
    <CodeLight path="gantt/filter/iconVisibleMethod/Demo1">
      <template #tip>
        <!--显示隐藏图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterIconVisibleMethod')">
          <div>通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="iconVisibleMethod" /> 可以精确控制指定列的显示与隐藏筛选按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
