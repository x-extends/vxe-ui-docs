<template>
  <div>
    <CodeLight path="pulldown/select/Demo1">
      <template #tip>
        <!--可搜索的下拉框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownSelect')">
          <div>配合 <ApiLink name="pulldown" prop="model-value" /> 控制面板展开与 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，聚焦输入框展开面板、输入关键字过滤选项，下拉内容通过 dropdown 插槽自定义实现搜索选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
