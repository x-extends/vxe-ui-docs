<template>
  <div>
    <CodeLight path="list/radio/visibleMethod/Demo1">
      <template #tip>
        <!--是否隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listRadioVisibleMethod')">
          <div>开启 <ApiLink name="list" prop="show-radio" />，通过 <ApiLink name="list" prop="radio-config" />.<ApiLink name="list" prop="visibleMethod" /> 自定义单选框是否显示，示例中只有主键为 10004、10005 的行显示单选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
