<template>
  <div>
    <CodeLight path="splitter/config/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterConfigBase')">
          <div>演示 <ApiLink name="splitter" /> 的分割面板</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.splitterConfigBaseD12')">
          <div>建议使用2个面板支持响应式布局，多个面板应该通过嵌套布局实现</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/config/base/Demo2">
      <template #tip>
        <!--支持多个面板-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterConfigBaseD21')">
          <div>演示 <ApiLink name="splitter" /> 的支持多个面板</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.splitterConfigBaseD22')">
          <div>仅支持部分功能，不建议使用，必须存在一个未设置 width 的面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
