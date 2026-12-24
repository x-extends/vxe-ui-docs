<template>
  <div>
    <CodeLight path="pulldown/popup-config/Demo1">
      <template #tip>
        <!--弹出面板配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.pulldownPopupConfig')">
          <div>通过 <ApiLink name="pulldown" prop="popup-config" /> 统一配置弹出面板，支持 <ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="trigger" /> 设置触发方式、<ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="placement" /> 设置面板方向、<ApiLink name="pulldown" prop="popup-config" />.<ApiLink name="pulldown" prop="className" /> 设置面板样式类，示例中左侧为点击触发并自定义面板边框，右侧为手动触发并配合方法切换面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
