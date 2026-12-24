<template>
  <div>
    <CodeLight path="list-design/formAndList/Demo1">
      <template #tip>
        <!--集成表单设计器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listDesignFormAndList')">
          <div>表单与列表设计器联动，拖拽创建表单 JSON 并生成表单视图，再通过 <ApiLink name="list-design" prop="loadFormDesignConfig" /> 加载表单 JSON 创建可视化列表，最后生成列表视图</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
