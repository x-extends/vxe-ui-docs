<template>
  <div>
    <p>
      <vxe-card title="标题" :loading="loading" :height="200" :width="300">
        <template #extra>
          <vxe-button mode="text" icon="vxe-icon-refresh" :loading="loading" @click="loadList()"></vxe-button>
        </template>

        <template #default>
          <div class="demo-item">内容1</div>
          <div class="demo-item">内容2</div>
          <div class="demo-item">内容3</div>
        </template>
      </vxe-card>
    </p>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data () {
    return {
      loading: false
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    loadList () {
      this.loading = true
      setTimeout(() => {
        this.loading = false
      }, 500)
    }
  }
})
</script>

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
