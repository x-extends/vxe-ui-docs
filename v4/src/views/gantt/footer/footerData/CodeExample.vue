<template>
  <div>
    <CodeLight path="gantt/footer/footerData/Demo1">
      <template #tip>
        <!--标准结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFooterFooterData')">
          <div>通过设置 <ApiLink name="gantt" prop="show-footer" /> 开启表尾和 <ApiLink name="gantt" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <!--响应式参数-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttFooterFooterDataD12')">
          <div>参数 <ApiLink name="gantt" prop="footer-data" /> 和 <ApiLink name="gantt" prop="data" /> 一样都是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/footer/footerData/Demo2">
      <template #tip>
        <!--多行表尾数据-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttFooterFooterDataD21')">
          <div>多行表尾数据，如果需要展示多行，传数组格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
