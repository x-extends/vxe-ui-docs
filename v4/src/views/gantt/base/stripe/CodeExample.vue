<template>
  <div>
    <CodeLight path="gantt/base/stripe/Demo1">
      <template #tip>
        <!--斑马线样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseStripe')">
          <div>通过设置 <ApiLink name="gantt" prop="stripe" /> 斑马线样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
