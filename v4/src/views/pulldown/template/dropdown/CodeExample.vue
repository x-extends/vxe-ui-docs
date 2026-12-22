<template>
  <div>
    <CodeLight path="pulldown/template/dropdown/Demo1">
      <template #tip>
        <!--自定义面板插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownTemplateDropdown')">
          <div>使用 dropdown 插槽自定义面板内容，通过 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置点击触发，配合 <ApiLink name="pulldown" prop="show-popup-shadow" /> 显示面板阴影，示例中面板内容为人员投票列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
