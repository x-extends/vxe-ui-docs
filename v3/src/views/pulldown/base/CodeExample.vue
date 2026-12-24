<template>
  <div>
    <CodeLight path="pulldown/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownBase')">
          <div>使用 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置点击触发，点击容器展开下拉菜单，展开与隐藏时触发 <ApiLink name="pulldown" prop="visible-change" /> 事件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
