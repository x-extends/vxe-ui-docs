<template>
  <div>
    <CodeLight path="pulldown/options/Demo1">
      <template #tip>
        <!--配置列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownOptions')">
          <div>通过 <ApiLink name="pulldown" prop="options" /> 配置下拉选项列表，配合 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置触发方式与 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，点击选项触发 <ApiLink name="pulldown" prop="option-click" /> 事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
