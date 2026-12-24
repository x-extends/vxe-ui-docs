<template>
  <div>
    <CodeLight path="gantt/base/titlePrefix/Demo1">
      <template #tip>
        <!--标题前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseTitlePrefix')">
          <div>通过 <ApiLink name="gantt" prop="title-prefix" /> 设置列头标题的前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
