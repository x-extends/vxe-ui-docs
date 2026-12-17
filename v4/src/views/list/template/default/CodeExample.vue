<template>
  <div>
    <CodeLight path="list/template/default/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义默认插槽模板">
          <div>通过 default 插槽自定义列表内容的渲染方式，插槽参数 items 为当前可视区域的行数据，结合虚拟滚动只渲染可视区域的行，示例中自定义了每一行的头像、标题与描述</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
