<template>
  <div>
    <CodeLight path="gantt/footer/footerData/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标准结构">
          <div>通过设置 <ApiLink name="gantt" prop="show-footer" /> 开启表尾和 <ApiLink name="gantt" prop="footer-data" /> 设置表尾数据，结构和 data 一致</div>
        </vxe-tip>
        <vxe-tip status="success" title="参数 和 一样都是响应式的">
          <div>参数 <ApiLink name="gantt" prop="footer-data" /> 和 <ApiLink name="gantt" prop="data" /> 一样都是响应式的</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/footer/footerData/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="多行表尾数据">
          <div>多行表尾数据，如果需要展示多行，传数组格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
