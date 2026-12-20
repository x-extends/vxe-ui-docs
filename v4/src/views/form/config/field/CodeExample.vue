<template>
  <div>
    <CodeLight path="form/config/field/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="标准结构">
          <div>使用对象形式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="form/config/field/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="深层结构">
          <div>可用于带有复杂层级的场景</div>
        </vxe-tip>
        <vxe-tip status="error" title="数据类型注意事项">
          <div>需要注意字段名的 "." 关键字，该关键字用于层深层结构的数据，层级越深越影响性能，具体取决于数据量大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
