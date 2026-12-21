<template>
  <div>
    <CodeLight path="breadcrumb/separator/Demo1">
      <template #tip>
        <!--分隔符-->
        <vxe-tip status="primary" :title="$t('app.compMenu.breadcrumbSeparator')">
          <div>通过 <ApiLink name="breadcrumb" prop="separator" /> 自定义分隔符</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
