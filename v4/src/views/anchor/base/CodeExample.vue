<template>
  <div>
    <CodeLight path="anchor/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="基础">
          <div>通过 <ApiLink name="anchor" prop="container" /> 指定滚动容器，点击 <ApiLink name="anchor" prop="href" /> 链接定位到对应内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="anchor/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="双向绑定">
          <div>通过 v-model 绑定当前激活项，点击链接后会同步更新绑定值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
