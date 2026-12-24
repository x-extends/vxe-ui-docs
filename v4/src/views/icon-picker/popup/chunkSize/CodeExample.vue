<template>
  <div>
    <CodeLight path="icon-picker/popup/chunkSize/Demo1">
      <template #tip>
        <!--展示数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerPopupChunkSize')">
          <div>通过 <ApiLink name="icon-picker" prop="popup-config" />.<ApiLink name="icon-picker" prop="chunkSize" /> 来设置每行显示数量</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="icon-picker/popup/chunkSize/Demo2">
      <template #tip>
        <!--图标宽度-->
        <vxe-tip status="primary" :title="$t('app.compTips.iconPickerPopupChunkSizeD21')">
          <div>通过 <ApiLink name="icon-picker" prop="popup-config" />.<ApiLink name="icon-picker" prop="chunkWidth" /> 设置图标宽度来控制显示数量</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
