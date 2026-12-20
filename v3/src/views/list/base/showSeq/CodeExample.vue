<template>
  <div>
    <CodeLight path="list/base/showSeq/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="显示序号">
          <div>通过 <ApiLink name="list" prop="show-seq" /> 显示行序号，需要配合 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="keyField" /> 设置唯一主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
