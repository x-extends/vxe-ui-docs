<template>
  <div>
    <CodeLight path="gantt/radio/visibleMethod/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRadioVisibleMethod')">
          <div>通过 <ApiLink name="gantt" prop="visibleMethod" /> 是否显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
