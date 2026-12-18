<template>
  <div>
    <div>
      <span>这是一段内容这是一段内容这是一段内容</span>
      <vxe-divider title-content="分类1">
        <template #title>
          <span>自定义标题内容</span>
        </template>
      </vxe-divider>
      <span>这是一段内容这是一段内容这是一段内容</span>
      <vxe-divider title-content="分类2">
        <template #title>
          <span>
            <vxe-icon name="star-fill"></vxe-icon>
            自定义图标标题
          </span>
        </template>
      </vxe-divider>
      <span>这是一段内容这是一段内容这是一段内容</span>
      <vxe-divider title-content="分类3">
        <template #title>
          <a href="https://vxeui.com/" target="_blank">自定义链接标题</a>
        </template>
      </vxe-divider>
      <span>这是一段内容这是一段内容这是一段内容</span>
    </div>
  </div>
</template>
