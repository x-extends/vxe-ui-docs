<template>
  <div>
    <CodeLight path="gantt/footer/showFooter/Demo1">
      <template #tip>
        <!--是否启用表尾-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFooterShowFooter')">
          <div>通过设置 <ApiLink name="gantt" prop="show-footer" /> 开启表尾或关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
