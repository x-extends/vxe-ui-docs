<template>
  <div>
    <CodeLight path="gantt/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseLoading')">
          <div>通过设置 <ApiLink name="gantt" prop="loading" /> 属性可以使用自带的加载效果</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/loading/Demo2">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseLoadingD21')">
          <div>通过 <ApiLink name="gantt" prop="loading-config" /> 的 <code>icon</code>、<code>text</code> 自定义加载中的图标和提示文字</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/loading/Demo3">
      <template #tip>
        <!--自定义加载中插槽-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseLoadingD31')">
          <div>通过 <code>#loading</code> 插槽自定义加载中的展示内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
