<template>
  <div>
    <CodeLight path="breadcrumb/options/Demo1">
      <template #tip>
        <!--配置式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbOptions')">
          <div>通过 <ApiLink name="breadcrumb" prop="options" /> 配置面包屑条目</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
