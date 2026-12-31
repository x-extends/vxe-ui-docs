<template>
  <div>
    <CodeLight path="upload/file/className/Demo1">
      <template #tip>
        <!--附加类名-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileClassName')">
          <div>通过 <ApiLink name="upload" prop="class-name" /> 给上传组件根容器附加类名，支持字符串或函数，示例分别演示字符串与函数写法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
