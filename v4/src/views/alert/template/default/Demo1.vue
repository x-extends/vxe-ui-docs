<template>
  <div>
    <div>
      <vxe-alert status="info">
        <template #default>
          <span>
            自定义内容插槽模板，
            <a href="https://vxeui.com/" target="_blank">自定义链接</a>
          </span>
        </template>
      </vxe-alert>
    </div>

    <div>
      <vxe-alert title="标题" status="error" show-icon>
        <template #default>
          <span>
            <vxe-icon name="question-circle-fill"></vxe-icon>
            默认插槽可以放置复杂的自定义内容
          </span>
        </template>
      </vxe-alert>
    </div>
  </div>
</template>
