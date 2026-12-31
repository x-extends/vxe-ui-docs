<template>
  <div>
    <vxe-cascader placeholder="请选择" :options="[]" empty-text="暂无数据" style="margin-bottom: 8px;"></vxe-cascader>
    <vxe-cascader placeholder="请选择" :options="[]">
      <template #empty>
        <div>自定义空数据模板</div>
      </template>
    </vxe-cascader>
  </div>
</template>
