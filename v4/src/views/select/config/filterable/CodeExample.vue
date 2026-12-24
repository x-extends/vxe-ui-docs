<template>
  <div>
    <CodeLight path="select/config/filterable/Demo1">
      <template #tip>
        <!--本地搜索-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigFilterable')">
          <div>通过 <ApiLink name="select" prop="filterable" /> 开启本地搜索功能</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="select/config/filterable/Demo2">
      <template #tip>
        <!--自定义搜索-->
        <vxe-tip status="primary" :title="$t('app.compTips.selectConfigFilterableD21')">
          <div>通过 <ApiLink name="select" prop="filter-config" />.<ApiLink name="select" prop="filterMethod" /> 自定义搜索方法的处理逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
