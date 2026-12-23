<template>
  <div>
    <CodeLight path="list/base/className/Demo1">
      <template #tip>
        <!--自定义类名-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseClassName')">
          <div>通过 <ApiLink name="list" prop="class-name" /> 为列表容器设置自定义类名，示例中通过 CSS 为容器添加边框和背景色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
