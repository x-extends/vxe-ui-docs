<template>
  <div>
    <CodeLight path="form/basics/field/Demo1">
      <template #tip>
        <!--数据类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.formBasicsField')">
          <div>使用对象形式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/basics/field/Demo2">
      <template #tip>
        <!--深层结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.formBasicsFieldD21')">
          <div>可用于带有复杂层级的场景</div>
        </vxe-tip>
        <!--数据类型注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.formBasicsFieldD22')">
          <div>需要注意字段名的 "." 关键字，该关键字用于层深层结构的数据，层级越深越影响性能，具体取决于数据量大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
