<template>
  <div>
    <CodeLight path="list-design/base/Demo1">
      <template #tip>
        <!--基础功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDesignBase')">
          <div>点击按钮，通过 <ApiLink name="list-design" prop="loadFormDesignConfig" /> 加载表单设计器的 JSON 数据，自动解析生成列表列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
