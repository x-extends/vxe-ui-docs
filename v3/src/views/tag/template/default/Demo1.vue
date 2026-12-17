<template>
  <div>
    <vxe-tag>
      <template #default>
        <span>默认标签自定义内容</span>
      </template>
    </vxe-tag>
    <vxe-tag status="primary">
      <template #default>
        <span>主要标签自定义内容</span>
      </template>
    </vxe-tag>
    <vxe-tag status="success">
      <template #default>
        <span>成功标签自定义内容</span>
      </template>
    </vxe-tag>
    <vxe-tag status="info">
      <template #default>
        <span>信息标签自定义内容</span>
      </template>
    </vxe-tag>
    <vxe-tag status="warning">
      <template #default>
        <span>警告标签自定义内容</span>
      </template>
    </vxe-tag>
    <vxe-tag status="error">
      <template #default>
        <span>危险标签自定义内容</span>
      </template>
    </vxe-tag>
  </div>
</template>
