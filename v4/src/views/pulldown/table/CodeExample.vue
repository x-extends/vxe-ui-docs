<template>
  <div>
    <CodeLight path="pulldown/table/Demo1">
      <template #tip>
        <!--实现下拉表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownTable')">
          <div>使用 <ApiLink name="pulldown" prop="transfer" /> 将面板插入 body 内避免被遮挡，配合 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影与 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="className" /> 设置面板样式，下拉内容通过 dropdown 插槽自定义实现分页表格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
