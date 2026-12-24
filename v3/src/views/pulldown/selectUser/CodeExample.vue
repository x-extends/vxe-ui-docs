<template>
  <div>
    <CodeLight path="pulldown/selectUser/Demo1">
      <template #tip>
        <!--实现人员选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownSelectUser')">
          <div>使用 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置点击触发，配合 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，下拉内容通过 dropdown 插槽自定义实现人员选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
