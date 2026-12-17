<template>
  <div>
    <div>
      <vxe-alert status="success" show-icon>
        <template #icon>
          <vxe-icon name="star-fill"></vxe-icon>
        </template>
        自定义图标插槽模板
      </vxe-alert>
    </div>

    <div>
      <vxe-alert status="info">
        <template #icon>
          <vxe-icon name="star-fill"></vxe-icon>
        </template>
        未设置 show-icon 时，通过图标插槽同样可以显示图标
      </vxe-alert>
    </div>
  </div>
</template>
