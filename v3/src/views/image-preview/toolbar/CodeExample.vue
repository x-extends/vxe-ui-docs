<template>
  <div>
    <CodeLight path="image-preview/toolbar/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="隐藏打印按钮">
          <div>通过 <ApiLink name="image-preview" prop="show-print-button" /> 控制打印按钮显隐，默认显示</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="image-preview/toolbar/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示下载按钮">
          <div>通过 <ApiLink name="image-preview" prop="show-download-button" /> 控制下载按钮显隐，默认隐藏</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
