<template>
  <div>
    <div>
      <vxe-button title="这是原生标题提示" content="title 参数"></vxe-button>
    </div>
    <div style="margin-top: 16px;">
      <vxe-button class-name="demo-custom-button" content="自定义类名"></vxe-button>
      <vxe-button class-name="demo-custom-button" status="primary" content="主要颜色"></vxe-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.demo-custom-button {
  border-style: dashed;
}
</style>
