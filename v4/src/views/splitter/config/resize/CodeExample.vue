<template>
  <div>
    <CodeLight path="splitter/config/resize/Demo1">
      <template #tip>
        <!--拖拽调整宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.splitterConfigResize')">
          <div>通过 <ApiLink name="splitter" prop="resize" /> 设置是否允许手动拖拽调整宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="splitter/config/resize/Demo2">
      <template #tip>
        <!--实时更新-->
        <vxe-tip status="primary" :title="$t('app.compTips.splitterConfigResizeD21')">
          <div>通过 <ApiLink name="splitter" prop="resize-config" />.<ApiLink name="splitter" prop="immediate" /> 设置是否实时更新</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.splitterConfigResizeD22')">
          <div>当渲染内容比较复杂时，实时更新可能会导致卡顿</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
