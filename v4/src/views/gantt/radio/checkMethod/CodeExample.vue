<template>
  <div>
    <CodeLight path="gantt/radio/checkMethod/Demo1">
      <template #tip>
        <!--禁用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttRadioCheckMethod')">
          <div>通过 <ApiLink name="gantt" prop="checkMethod" /> 方法控制 checkbox 是否允许用户手动勾选，如果被禁用，可以调用 <ApiLink name="gantt" prop="setRadioRow" /> 方法手动设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
