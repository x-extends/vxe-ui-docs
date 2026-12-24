<template>
  <div>
    <CodeLight path="gantt/tree/checkbox/defaultCheck/Demo1">
      <template #tip>
        <!--默认选中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeCheckboxDefaultCheck')">
          <div>通过指定 <ApiLink name="gantt" prop="checkRowKeys" /> 设置默认选中的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
