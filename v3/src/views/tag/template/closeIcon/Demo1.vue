<template>
  <div>
    <vxe-tag content="默认关闭图标" closable></vxe-tag>
    <vxe-tag content="自定义关闭图标" closable>
      <template #close-icon>
        <vxe-icon name="square-close"></vxe-icon>
      </template>
    </vxe-tag>
    <vxe-tag status="primary" content="自定义关闭图标" closable>
      <template #close-icon>
        <vxe-icon name="delete"></vxe-icon>
      </template>
    </vxe-tag>
  </div>
</template>
