<template>
  <div>
    <p>
      <vxe-card title="标题" :height="200" :width="300" :use-scrollbar="false">
        <div style="width: 600px;" class="demo-item">内容1</div>
        <div class="demo-item">内容2</div>
        <div class="demo-item">内容3</div>
        <div class="demo-item">内容4</div>
        <div class="demo-item">内容5</div>
        <div class="demo-item">内容6</div>
        <div class="demo-item">内容7</div>
        <div class="demo-item">内容8</div>
        <div class="demo-item">内容9</div>
        <div class="demo-item">内容10</div>
        <div class="demo-item">内容11</div>
        <div class="demo-item">内容12</div>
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
