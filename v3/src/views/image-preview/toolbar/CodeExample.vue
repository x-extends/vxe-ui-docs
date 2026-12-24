<template>
  <div>
    <CodeLight path="image-preview/toolbar/Demo1">
      <template #tip>
        <!--工具栏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imagePreviewToolbar')">
          <div>通过 <ApiLink name="image-preview" prop="show-print-button" /> 控制打印按钮显隐，默认显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image-preview/toolbar/Demo2">
      <template #tip>
        <!--显示下载按钮-->
        <vxe-tip status="primary" :title="$t('app.compTips.imagePreviewToolbarD21')">
          <div>通过 <ApiLink name="image-preview" prop="show-download-button" /> 控制下载按钮显隐，默认隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
