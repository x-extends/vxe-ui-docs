<template>
  <div>
    <CodeLight path="list/checkbox/checkMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="禁用选择">
          <div>开启 <ApiLink name="list" prop="show-checkbox" />，通过 <ApiLink name="list" prop="checkbox-config" />.<ApiLink name="list" prop="checkMethod" /> 自定义复选框是否允许被选择，示例中只有主键为 10004、10005 的行允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
