<template>
  <div>
    <CodeLight path="breadcrumb/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbBase')">
          <div>通过 <ApiLink name="breadcrumb-item" prop="title" /> 设置每个面包屑条目的标题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
