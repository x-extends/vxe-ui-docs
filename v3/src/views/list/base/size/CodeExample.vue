<template>
  <div>
    <CodeLight path="list/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseSize')">
          <div>通过 <ApiLink name="list" prop="size" /> 设置列表尺寸，示例中通过单选按钮动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
