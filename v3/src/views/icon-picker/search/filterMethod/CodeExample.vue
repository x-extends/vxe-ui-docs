<template>
  <div>
    <CodeLight path="icon-picker/search/filterMethod/Demo1">
      <template #tip>
        <!--自定义查找方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerSearchFilterMethod')">
          <div>通过 <ApiLink name="icon-picker" prop="filter-config" />.<ApiLink name="icon-picker" prop="filterMethod" /> 实现自定义搜索方法，可按需过滤图标列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
