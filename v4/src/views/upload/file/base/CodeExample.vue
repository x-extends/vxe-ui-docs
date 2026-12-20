<template>
  <div>
    <CodeLight path="upload/file/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="文件上传">
          <div>默认单选模式下，新选择的文件将会替换旧的文件。</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>建议将上传方法配置成全局的，这样就可以实现全配置化</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
