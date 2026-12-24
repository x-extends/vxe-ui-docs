<template>
  <div>
    <CodeLight path="gantt/menu/prefixConfig/Demo1">
      <template #tip>
        <!--自定义前缀-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMenuPrefixConfig')">
          <div>通过 <ApiLink name="gantt" prop="prefix-config" /> 参数来配置</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttMenuPrefixConfigD12')">
          <div>当表格被放置在滚动条的容器中，可能会导致菜单面板被遮挡，可以通过设置 <ApiLink name="gantt" prop="menu-config" />.<ApiLink name="gantt" prop="transfer" /> 参数解决</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/menu/prefixConfig/Demo2">
      <template #tip>
        <!--自定义前缀-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttMenuPrefixConfigD21')">
          <div>通过 <ApiLink name="gantt" prop="prefix-config" />.<ApiLink name="gantt" prop="icon" /> 使用 SVG 渲染自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
