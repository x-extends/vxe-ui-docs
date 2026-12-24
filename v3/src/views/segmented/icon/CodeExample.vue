<template>
  <div>
    <CodeLight path="segmented/icon/Demo1">
      <template #tip>
        <!--图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.segmentedIcon')">
          <div>通过设置 <ApiLink name="segmented" prop="options" />.<ApiLink name="segmented" prop="icon" /> 设置每一项的图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
