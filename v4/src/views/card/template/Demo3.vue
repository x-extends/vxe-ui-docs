<template>
  <div>
    <p>
      <vxe-card title="标题">
        <template #header>
          <div class="bg1">自定义头部</div>
        </template>
        <template #default>
          <div class="bg3">内容1</div>
          <div class="bg3">内容2</div>
          <div class="bg3">内容3</div>
        </template>
      </vxe-card>
    </p>
  </div>
</template>

<style lang="scss" scoped>
.bg1 {
  background-color: #a6c9ed;
}
.bg3 {
  background-color: #dfedfb;
}
</style>
