<template>
  <div>
    <CodeLight path="gantt/filter/footer/Demo1">
      <template #tip>
        <!--实现表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFooter')">
          <div>使用 <ApiLink name="gantt" prop="footer-data" /> 来实现表尾合计。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/filter/footer/Demo2">
      <template #tip>
        <!--实现表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttFilterFooterD21')">
          <div>旧方式，通过 <ApiLink name="gantt" prop="footer-method" /> 来实现表尾合计</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
