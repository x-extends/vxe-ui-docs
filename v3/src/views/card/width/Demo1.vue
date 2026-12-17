<template>
  <div>
    <p>
      <vxe-card title="标题" :width="300">
        <div class="demo-item">内容1</div>
        <div class="demo-item">内容2</div>
      </vxe-card>
    </p>
  </div>
</template>

<style lang="scss" scoped>
.demo-item {
  padding: 8px 12px;
  margin-bottom: 8px;
  background-color: #dfedfb;
  &:last-child {
    margin-bottom: 0;
  }
}
</style>
