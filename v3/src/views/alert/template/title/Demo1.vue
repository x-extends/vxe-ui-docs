<template>
  <div>
    <div>
      <vxe-alert status="success" show-icon>
        <template #title>
          <span>自定义标题插槽模板</span>
        </template>
        自定义内容
      </vxe-alert>
    </div>

    <div>
      <vxe-alert status="warning" show-close>
        <template #title>
          <span>
            <vxe-icon name="question-circle-fill"></vxe-icon>
            自定义图标标题
          </span>
        </template>
        自定义内容
      </vxe-alert>
    </div>

    <div>
      <vxe-alert status="info">
        <template #title>
          <a href="https://vxeui.com/" target="_blank">自定义链接标题</a>
        </template>
        自定义内容
      </vxe-alert>
    </div>
  </div>
</template>
