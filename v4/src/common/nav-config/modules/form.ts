import { NavVO, otherUrl } from '@/common/nav'

export const formNavConfig: NavVO = {
  // Form 表单
  i18nKey: 'app.compNames.form',
  showCount: true,
  children: [
    { title: 'Form API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'form' } }, keywords: 'vxe-form' },
    { title: 'Form Group API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'form-group' } }, keywords: 'vxe-form-group' },
    { title: 'Form Item API', isSelfAPI: true, routerLink: { name: 'DocsApi', params: { name: 'form-item' } }, keywords: 'vxe-form-item' },
    {
      // 基础表单
      i18nKey: 'app.compMenu.formBaseTitle',
      children: [
        // 基础功能
        { i18nKey: 'app.compMenu.formBasicsBase', routerLink: { name: 'ComponentFormBasicsBase' } },
        // 尺寸大小
        { i18nKey: 'app.compMenu.formBasicsSize', routerLink: { name: 'ComponentFormBasicsSize' } },
        // 数据类型
        { i18nKey: 'app.compMenu.formBasicsField', routerLink: { name: 'ComponentFormBasicsField' } },
        // 横向排列
        { i18nKey: 'app.compMenu.formBasicsHorizontal', routerLink: { name: 'ComponentFormBasicsHorizontal' } },
        // 上下布局
        { i18nKey: 'app.compMenu.formBasicsVertical', routerLink: { name: 'ComponentFormBasicsVertical' } },
        // 边距
        { i18nKey: 'app.compMenu.formBasicsPadding', routerLink: { name: 'ComponentFormBasicsPadding' } },
        // 标题冒号
        { i18nKey: 'app.compMenu.formBasicsColon', routerLink: { name: 'ComponentFormBasicsColon' } },
        // 标题加粗
        { i18nKey: 'app.compMenu.formBasicsBold', routerLink: { name: 'ComponentFormBasicsBold' } },
        // 标题宽度
        { i18nKey: 'app.compMenu.formBasicsWidth', routerLink: { name: 'ComponentFormBasicsWidth' } },
        // 标题对齐方式
        { i18nKey: 'app.compMenu.formBasicsTitleAlign', routerLink: { name: 'ComponentFormBasicsTitleAlign' } },
        // 内容对齐方式
        { i18nKey: 'app.compMenu.formBasicsAlign', routerLink: { name: 'ComponentFormBasicsAlign' } },
        // 溢出隐藏
        { i18nKey: 'app.compMenu.formBasicsOverflow', routerLink: { name: 'ComponentFormBasicsOverflow' } },
        // 标题前缀图标
        { i18nKey: 'app.compMenu.formBasicsTitlePrefix', routerLink: { name: 'ComponentFormBasicsTitlePrefix' } },
        // 标题后缀图标
        { i18nKey: 'app.compMenu.formBasicsTitleSuffix', routerLink: { name: 'ComponentFormBasicsTitleSuffix' } },
        // 边框
        { i18nKey: 'app.compMenu.formBasicsBorder', routerLink: { name: 'ComponentFormBasicsBorder' } },
        // 标题背景
        { i18nKey: 'app.compMenu.formBasicsTitleBackground', routerLink: { name: 'ComponentFormBasicsTitleBackground' } },
        // 格式化内容
        { i18nKey: 'app.compMenu.formBasicsFormat', routerLink: { name: 'ComponentFormBasicsFormat' } },
        // 分行/分列
        { i18nKey: 'app.compMenu.formBasicsChildren', routerLink: { name: 'ComponentFormBasicsChildren' } },
        // 分组
        { i18nKey: 'app.compMenu.formBasicsGroup', routerLink: { name: 'ComponentFormBasicsGroup' } },
        // 显示与隐藏项
        { i18nKey: 'app.compMenu.formBasicsVisible', routerLink: { name: 'ComponentFormBasicsVisible' } },
        // 权限码
        { i18nKey: 'app.compMenu.formBasicsPermissionCode', routerLink: { name: 'ComponentFormBasicsPermissionCode' } },
        // 自定义布局
        { i18nKey: 'app.compMenu.formBasicsCustomLayout', routerLink: { name: 'ComponentFormBasicsCustomLayout' } },
        {
          // 折叠表单
          i18nKey: 'app.compMenu.formCollapseForm',
          children: [
            // 展开与收起
            { i18nKey: 'app.compMenu.formBasicsCollapseBase', routerLink: { name: 'ComponentFormBasicsCollapseBase' } },
            // 自定义按钮文字
            { i18nKey: 'app.compMenu.formBasicsCollapseButtonText', routerLink: { name: 'ComponentFormBasicsCollapseButtonText' } },
            // 自定义按钮图标
            { i18nKey: 'app.compMenu.formBasicsCollapseButtonIcon', routerLink: { name: 'ComponentFormBasicsCollapseButtonIcon' } }
          ]
        },
        {
          // 数据校验
          i18nKey: 'app.compMenu.formDataValidation',
          children: [
            // 校验规则配置
            { i18nKey: 'app.compMenu.formBasicsValidateRules', routerLink: { name: 'ComponentFormBasicsValidateRules' } },
            // 字符串校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateString', routerLink: { name: 'ComponentFormBasicsValidateString' } },
            // 数值校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateNumber', routerLink: { name: 'ComponentFormBasicsValidateNumber' } },
            // 正则校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateRegexp', routerLink: { name: 'ComponentFormBasicsValidateRegexp' } },
            // 数组校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateArray', routerLink: { name: 'ComponentFormBasicsValidateArray' } },
            // 多关联字段校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateField', routerLink: { name: 'ComponentFormBasicsValidateField' } },
            // 自定义校验规则
            { i18nKey: 'app.compMenu.formBasicsValidateCustom', routerLink: { name: 'ComponentFormBasicsValidateCustom' } },
            // 显示提示消息
            { i18nKey: 'app.compMenu.formBasicsValidateShowMessage', routerLink: { name: 'ComponentFormBasicsValidateShowMessage' } },
            // 显示提示图标
            { i18nKey: 'app.compMenu.formBasicsValidateShowErrorIcon', routerLink: { name: 'ComponentFormBasicsValidateShowErrorIcon' } },
            // 错误提示样式
            { i18nKey: 'app.compMenu.formBasicsValidateTheme', routerLink: { name: 'ComponentFormBasicsValidateTheme' } },
            // { title: '值改变时自动提交', routerLink: { name: 'ComponentFormBasicsValidateChangeToSubmit' } },
            // 手动调用
            { i18nKey: 'app.compMenu.formBasicsValidateManual', routerLink: { name: 'ComponentFormBasicsValidateManual' } }
          ]
        },
        {
          // 渲染 - 配置式
          i18nKey: 'app.compMenu.formRenderConfig',
          children: [
            // input 原生-输入框
            { i18nKey: 'app.compMenu.formBasicsItemRenderInput', routerLink: { name: 'ComponentFormBasicsItemRenderInput' } },
            // textarea 原生-文本域
            { i18nKey: 'app.compMenu.formBasicsItemRenderTextarea', routerLink: { name: 'ComponentFormBasicsItemRenderTextarea' } },
            // select 原生-下拉框
            { i18nKey: 'app.compMenu.formBasicsItemRenderSelect', routerLink: { name: 'ComponentFormBasicsItemRenderSelect' } },
            // VxeButtonGroup 按钮组
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeButtonGroup', routerLink: { name: 'ComponentFormBasicsItemRenderVxeButtonGroup' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeInput', routerLink: { name: 'ComponentFormBasicsItemRenderVxeInput' } },
            // VxeNumberInput 数值输入框
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeNumberInput', routerLink: { name: 'ComponentFormBasicsItemRenderVxeNumberInput' } },
            // VxeTextarea 文本域
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeTextarea', routerLink: { name: 'ComponentFormBasicsItemRenderVxeTextarea' } },
            // VxeSelect 下拉框
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeSelect', routerLink: { name: 'ComponentFormBasicsItemRenderVxeSelect' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeDatePicker', routerLink: { name: 'ComponentFormBasicsItemRenderVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeDateRangePicker', routerLink: { name: 'ComponentFormBasicsItemRenderVxeDateRangePicker' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeCascader', routerLink: { name: 'ComponentFormBasicsItemRenderVxeCascader' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeTreeSelect', routerLink: { name: 'ComponentFormBasicsItemRenderVxeTreeSelect' } },
            // VxeTableSelect 下拉表格选择
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeTableSelect', routerLink: { name: 'ComponentFormBasicsItemRenderVxeTableSelect' } },
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeSwitch', routerLink: { name: 'ComponentFormBasicsItemRenderVxeSwitch' } },
            // VxeRadioGroup 单选组
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeRadioGroup', routerLink: { name: 'ComponentFormBasicsItemRenderVxeRadioGroup' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeCheckboxGroup', routerLink: { name: 'ComponentFormBasicsItemRenderVxeCheckboxGroup' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeRate', routerLink: { name: 'ComponentFormBasicsItemRenderVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeSlider', routerLink: { name: 'ComponentFormBasicsItemRenderVxeSlider' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.formBasicsItemRenderVxeUpload', routerLink: { name: 'ComponentFormBasicsItemRenderVxeUpload' } },
            // { title: 'WangEditor 第三方扩展-富文本', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-wangeditor/form/itemTemplate/wang-editor`, linkTarget: '_blank' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.formIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form/itemTemplate/el-input`, linkTarget: '_blank' },
            // 只读模式
            { i18nKey: 'app.compMenu.formBasicsItemRenderReadonly', routerLink: { name: 'ComponentFormBasicsItemRenderReadonly' } },
            // 禁用模式
            { i18nKey: 'app.compMenu.formBasicsItemRenderDisabled', routerLink: { name: 'ComponentFormBasicsItemRenderDisabled' } },
            // 实现联动禁用
            { i18nKey: 'app.compMenu.formBasicsItemRenderLinkageDisabled', routerLink: { name: 'ComponentFormBasicsItemRenderLinkageDisabled' } }
          ]
        },
        {
          // 渲染 - 插槽式
          i18nKey: 'app.compMenu.formRenderSlot',
          children: [
            // VxeButton 按钮
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeButton', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeButton' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeInput', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeInput' } },
            // VxeNumberInput 数值输入框
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeNumberInput', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeNumberInput' } },
            // VxeTextarea 文本域
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeTextarea', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeTextarea' } },
            // VxeSelect 下拉框
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeSelect', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeSelect' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeDatePicker', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeDateRangePicker', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeDateRangePicker' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeCascader', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeCascader' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeTreeSelect', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeTreeSelect' } },
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeSwitch', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeSwitch' } },
            // VxeRadioGroup 单选组
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeRadioGroup', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeRadioGroup' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeCheckboxGroup', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeCheckboxGroup' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeRate', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeSlider', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeSlider' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.formBasicsItemTemplateVxeUpload', routerLink: { name: 'ComponentFormBasicsItemTemplateVxeUpload' } },
            // 只读模式
            { i18nKey: 'app.compMenu.formBasicsItemTemplateReadonly', routerLink: { name: 'ComponentFormBasicsItemTemplateReadonly' } },
            // { title: 'WangEditor 第三方扩展-富文本', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-wangeditor/form/itemTemplate/wang-editor`, linkTarget: '_blank' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.formIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form/itemTemplate/el-input`, linkTarget: '_blank' }
          ]
        },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.formCustomSlotTemplate',
          children: [
            // 自定义标题模板
            { i18nKey: 'app.compMenu.formBasicsTemplateTitle', routerLink: { name: 'ComponentFormBasicsTemplateTitle' } },
            // 自定义标题前缀模板
            { i18nKey: 'app.compMenu.formBasicsTemplatePrefix', routerLink: { name: 'ComponentFormBasicsTemplatePrefix' } },
            // 自定义标题后缀模板
            { i18nKey: 'app.compMenu.formBasicsTemplateSuffix', routerLink: { name: 'ComponentFormBasicsTemplateSuffix' } },
            // 自定义内容模板
            { i18nKey: 'app.compMenu.formBasicsTemplateContent', routerLink: { name: 'ComponentFormBasicsTemplateContent' } }
          ]
        },
        // 在页签中使用
        { i18nKey: 'app.compMenu.formBasicsTabs', routerLink: { name: 'ComponentFormBasicsTabs' } },
        // 实现简历模板
        { i18nKey: 'app.compMenu.formBasicsResumeTemplate', routerLink: { name: 'ComponentFormBasicsResumeTemplate' } }
      ]
    },
    {
      // 配置式表单
      i18nKey: 'app.compMenu.formConfigTitle',
      children: [
        // 基础功能
        { i18nKey: 'app.compMenu.formConfigBase', routerLink: { name: 'ComponentFormConfigBase' } },
        // 数据类型
        { i18nKey: 'app.compMenu.formConfigField', routerLink: { name: 'ComponentFormConfigField' } },
        // 横向排列
        { i18nKey: 'app.compMenu.formConfigHorizontal', routerLink: { name: 'ComponentFormConfigHorizontal' } },
        // 上下布局
        { i18nKey: 'app.compMenu.formConfigVertical', routerLink: { name: 'ComponentFormConfigVertical' } },
        // 边距
        { i18nKey: 'app.compMenu.formConfigPadding', routerLink: { name: 'ComponentFormConfigPadding' } },
        // 标题冒号
        { i18nKey: 'app.compMenu.formConfigColon', routerLink: { name: 'ComponentFormConfigColon' } },
        // 标题加粗
        { i18nKey: 'app.compMenu.formConfigBold', routerLink: { name: 'ComponentFormConfigBold' } },
        // 标题宽度
        { i18nKey: 'app.compMenu.formConfigWidth', routerLink: { name: 'ComponentFormConfigWidth' } },
        // 标题对齐方式
        { i18nKey: 'app.compMenu.formConfigTitleAlign', routerLink: { name: 'ComponentFormConfigTitleAlign' } },
        // 内容对齐方式
        { i18nKey: 'app.compMenu.formConfigAlign', routerLink: { name: 'ComponentFormConfigAlign' } },
        // 溢出隐藏
        { i18nKey: 'app.compMenu.formConfigOverflow', routerLink: { name: 'ComponentFormConfigOverflow' } },
        // 标题前缀图标
        { i18nKey: 'app.compMenu.formConfigTitlePrefix', routerLink: { name: 'ComponentFormConfigTitlePrefix' } },
        // 标题后缀图标
        { i18nKey: 'app.compMenu.formConfigTitleSuffix', routerLink: { name: 'ComponentFormConfigTitleSuffix' } },
        // 边框
        { i18nKey: 'app.compMenu.formConfigBorder', routerLink: { name: 'ComponentFormConfigBorder' } },
        // 标题背景
        { i18nKey: 'app.compMenu.formConfigTitleBackground', routerLink: { name: 'ComponentFormConfigTitleBackground' } },
        // 格式化内容
        { i18nKey: 'app.compMenu.formConfigFormat', routerLink: { name: 'ComponentFormConfigFormat' } },
        // 分行/分列
        { i18nKey: 'app.compMenu.formConfigChildren', routerLink: { name: 'ComponentFormConfigChildren' } },
        // 分组
        { i18nKey: 'app.compMenu.formConfigGroup', routerLink: { name: 'ComponentFormConfigGroup' } },
        // 显示与隐藏项
        { i18nKey: 'app.compMenu.formConfigVisible', routerLink: { name: 'ComponentFormConfigVisible' } },
        // 权限码
        { i18nKey: 'app.compMenu.formConfigPermissionCode', routerLink: { name: 'ComponentFormConfigPermissionCode' } },
        // 重置表单值
        { i18nKey: 'app.compMenu.formConfigReset', routerLink: { name: 'ComponentFormConfigReset' } },
        {
          // 折叠表单
          i18nKey: 'app.compMenu.formCollapseForm',
          children: [
            // 展开与收起
            { i18nKey: 'app.compMenu.formConfigCollapseBase', routerLink: { name: 'ComponentFormConfigCollapseBase' } },
            // 自定义按钮文字
            { i18nKey: 'app.compMenu.formConfigCollapseButtonText', routerLink: { name: 'ComponentFormConfigCollapseButtonText' } },
            // 自定义按钮图标
            { i18nKey: 'app.compMenu.formConfigCollapseButtonIcon', routerLink: { name: 'ComponentFormConfigCollapseButtonIcon' } }
          ]
        },
        {
          // 数据校验
          i18nKey: 'app.compMenu.formDataValidation',
          children: [
            // 校验规则配置
            { i18nKey: 'app.compMenu.formConfigValidateRules', routerLink: { name: 'ComponentFormConfigValidateRules' } },
            // 字符串校验规则
            { i18nKey: 'app.compMenu.formConfigValidateString', routerLink: { name: 'ComponentFormConfigValidateString' } },
            // 数值校验规则
            { i18nKey: 'app.compMenu.formConfigValidateNumber', routerLink: { name: 'ComponentFormConfigValidateNumber' } },
            // 正则校验规则
            { i18nKey: 'app.compMenu.formConfigValidateRegexp', routerLink: { name: 'ComponentFormConfigValidateRegexp' } },
            // 数组校验规则
            { i18nKey: 'app.compMenu.formConfigValidateArray', routerLink: { name: 'ComponentFormConfigValidateArray' } },
            // 多关联字段校验规则
            { i18nKey: 'app.compMenu.formConfigValidateField', routerLink: { name: 'ComponentFormConfigValidateField' } },
            // 自定义校验规则
            { i18nKey: 'app.compMenu.formConfigValidateCustom', routerLink: { name: 'ComponentFormConfigValidateCustom' } },
            // 显示提示消息
            { i18nKey: 'app.compMenu.formConfigValidateShowMessage', routerLink: { name: 'ComponentFormConfigValidateShowMessage' } },
            // 显示提示图标
            { i18nKey: 'app.compMenu.formConfigValidateShowErrorIcon', routerLink: { name: 'ComponentFormConfigValidateShowErrorIcon' } },
            // 错误提示样式
            { i18nKey: 'app.compMenu.formConfigValidateTheme', routerLink: { name: 'ComponentFormConfigValidateTheme' } },
            // 值改变时自动提交
            { i18nKey: 'app.compMenu.formConfigValidateChangeToSubmit', routerLink: { name: 'ComponentFormConfigValidateChangeToSubmit' } },
            // 手动调用
            { i18nKey: 'app.compMenu.formConfigValidateManual', routerLink: { name: 'ComponentFormConfigValidateManual' } }
          ]
        },
        {
          // 渲染 - 配置式
          i18nKey: 'app.compMenu.formRenderConfig',
          children: [
            // input 原生-输入框
            { i18nKey: 'app.compMenu.formConfigItemRenderInput', routerLink: { name: 'ComponentFormConfigItemRenderInput' } },
            // textarea 原生-文本域
            { i18nKey: 'app.compMenu.formConfigItemRenderTextarea', routerLink: { name: 'ComponentFormConfigItemRenderTextarea' } },
            // select 原生-下拉框
            { i18nKey: 'app.compMenu.formConfigItemRenderSelect', routerLink: { name: 'ComponentFormConfigItemRenderSelect' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeInput', routerLink: { name: 'ComponentFormConfigItemRenderVxeInput' } },
            // VxeButtonGroup 按钮组
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeButtonGroup', routerLink: { name: 'ComponentFormConfigItemRenderVxeButtonGroup' } },
            // VxeTextarea 文本域
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeTextarea', routerLink: { name: 'ComponentFormConfigItemRenderVxeTextarea' } },
            // VxeNumberInput 数值输入
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeNumberInput', routerLink: { name: 'ComponentFormConfigItemRenderVxeNumberInput' } },
            // VxeSelect 下拉框
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeSelect', routerLink: { name: 'ComponentFormConfigItemRenderVxeSelect' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeDatePicker', routerLink: { name: 'ComponentFormConfigItemRenderVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeDateRangePicker', routerLink: { name: 'ComponentFormConfigItemRenderVxeDateRangePicker' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeCascader', routerLink: { name: 'ComponentFormConfigItemRenderVxeCascader' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeTreeSelect', routerLink: { name: 'ComponentFormConfigItemRenderVxeTreeSelect' } },
            // VxeTableSelect 下拉表格选择
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeTableSelect', routerLink: { name: 'ComponentFormConfigItemRenderVxeTableSelect' } },
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeSwitch', routerLink: { name: 'ComponentFormConfigItemRenderVxeSwitch' } },
            // VxeRadioGroup 单选组件
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeRadioGroup', routerLink: { name: 'ComponentFormConfigItemRenderVxeRadioGroup' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeCheckboxGroup', routerLink: { name: 'ComponentFormConfigItemRenderVxeCheckboxGroup' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeRate', routerLink: { name: 'ComponentFormConfigItemRenderVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeSlider', routerLink: { name: 'ComponentFormConfigItemRenderVxeSlider' } },
            // VxeImage 图片
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeImage', routerLink: { name: 'ComponentFormConfigItemRenderVxeImage' } },
            // VxeImageGroup 图片组
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeImageGroup', routerLink: { name: 'ComponentFormConfigItemRenderVxeImageGroup' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.formConfigItemRenderVxeUpload', routerLink: { name: 'ComponentFormConfigItemRenderVxeUpload' } },
            // { title: 'WangEditor 第三方扩展-富文本', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-wangeditor/form/itemRender/wang-editor`, linkTarget: '_blank' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.formIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form/itemRender/el-input`, linkTarget: '_blank' },
            // 只读模式
            { i18nKey: 'app.compMenu.formConfigItemRenderReadonly', routerLink: { name: 'ComponentFormConfigItemRenderReadonly' } },
            // 禁用模式
            { i18nKey: 'app.compMenu.formConfigItemRenderDisabled', routerLink: { name: 'ComponentFormConfigItemRenderDisabled' } },
            // 实现联动禁用
            { i18nKey: 'app.compMenu.formConfigItemRenderLinkageDisabled', routerLink: { name: 'ComponentFormConfigItemRenderLinkageDisabled' } }
          ]
        },
        {
          // 渲染 - 插槽式
          i18nKey: 'app.compMenu.formRenderSlot',
          children: [
            // VxeButton 按钮
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeButton', routerLink: { name: 'ComponentFormConfigItemTemplateVxeButton' } },
            // VxeInput 单行输入框
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeInput', routerLink: { name: 'ComponentFormConfigItemTemplateVxeInput' } },
            // VxeTextarea 文本域
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeTextarea', routerLink: { name: 'ComponentFormConfigItemTemplateVxeTextarea' } },
            // VxeNumberInput 数值输入
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeNumberInput', routerLink: { name: 'ComponentFormConfigItemTemplateVxeNumberInput' } },
            // VxeSelect 下拉框
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeSelect', routerLink: { name: 'ComponentFormConfigItemTemplateVxeSelect' } },
            // VxeDatePicker 日期选择
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeDatePicker', routerLink: { name: 'ComponentFormConfigItemTemplateVxeDatePicker' } },
            // VxeDateRangePicker 日期范围选择
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeDateRangePicker', routerLink: { name: 'ComponentFormConfigItemTemplateVxeDateRangePicker' } },
            // VxeCascader 级联选择
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeCascader', routerLink: { name: 'ComponentFormConfigItemTemplateVxeCascader' } },
            // VxeTreeSelect 下拉树选择
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeTreeSelect', routerLink: { name: 'ComponentFormConfigItemTemplateVxeTreeSelect' } },
            // VxeSwitch 开关
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeSwitch', routerLink: { name: 'ComponentFormConfigItemTemplateVxeSwitch' } },
            // VxeRadioGroup 单选组
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeRadioGroup', routerLink: { name: 'ComponentFormConfigItemTemplateVxeRadioGroup' } },
            // VxeCheckboxGroup 复选组
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeCheckboxGroup', routerLink: { name: 'ComponentFormConfigItemTemplateVxeCheckboxGroup' } },
            // VxeRate 评分
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeRate', routerLink: { name: 'ComponentFormConfigItemTemplateVxeRate' } },
            // VxeSlider 滑块
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeSlider', routerLink: { name: 'ComponentFormConfigItemTemplateVxeSlider' } },
            // VxeImage 图片
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeImage', routerLink: { name: 'ComponentFormConfigItemTemplateVxeImage' } },
            // VxeImageGroup 图片组
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeImageGroup', routerLink: { name: 'ComponentFormConfigItemTemplateVxeImageGroup' } },
            // VxeUpload 上传
            { i18nKey: 'app.compMenu.formConfigItemTemplateVxeUpload', routerLink: { name: 'ComponentFormConfigItemTemplateVxeUpload' } },
            // 只读模式
            { i18nKey: 'app.compMenu.formConfigItemTemplateReadonly', routerLink: { name: 'ComponentFormConfigItemTemplateReadonly' } },
            // { title: 'WangEditor 第三方扩展-富文本', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-wangeditor/form/itemRender/wang-editor`, linkTarget: '_blank' },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.formIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form/itemRender/el-input`, linkTarget: '_blank' }
          ]
        },
        {
          // 自定义插槽模板
          i18nKey: 'app.compMenu.formCustomSlotTemplate',
          children: [
            // 自定义标题模板
            { i18nKey: 'app.compMenu.formConfigTemplateTitle', routerLink: { name: 'ComponentFormConfigTemplateTitle' } },
            // 自定义标题前缀模板
            { i18nKey: 'app.compMenu.formConfigTemplatePrefix', routerLink: { name: 'ComponentFormConfigTemplatePrefix' } },
            // 自定义标题后缀模板
            { i18nKey: 'app.compMenu.formConfigTemplateSuffix', routerLink: { name: 'ComponentFormConfigTemplateSuffix' } },
            // 自定义内容模板
            { i18nKey: 'app.compMenu.formConfigTemplateContent', routerLink: { name: 'ComponentFormConfigTemplateContent' } }
          ]
        },
        // 在页签中使用
        { i18nKey: 'app.compMenu.formConfigTabs', routerLink: { name: 'ComponentFormConfigTabs' } },
        // 实现简历模板
        { i18nKey: 'app.compMenu.formConfigResumeTemplate', routerLink: { name: 'ComponentFormConfigResumeTemplate' } }
      ]
    },
    {
      // Css 变量
      i18nKey: 'app.compMenu.formVar',
      children: [
        // 校验提示框
        { i18nKey: 'app.compMenu.cssVarFormValid', routerLink: { name: 'CssVarFormValid' } }
      ]
    },
    {
      // 校验（全局复用）
      i18nKey: 'app.compMenu.formGlobalValidators',
      children: [
        { title: 'API', routerLink: { name: 'GlobalValidatorsFormAPI' } },
        // 表单项校验
        { i18nKey: 'app.compMenu.globalValidatorsFormBase', routerLink: { name: 'GlobalValidatorsFormBase' } },
        // 便捷校验配置插件
        { i18nKey: 'app.compMenu.formConvenientValidationConfigPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-validator/form/base`, linkTarget: '_blank' }
      ]
    },
    {
      // 表单项 - 格式化（全局复用）
      i18nKey: 'app.compMenu.formGlobalFormats',
      children: [
        { title: 'API', routerLink: { name: 'GlobalFormatsFormAPI' } },
        // 表单项
        { i18nKey: 'app.compMenu.globalFormatsFormBase', routerLink: { name: 'GlobalFormatsFormBase' } }
      ]
    },
    {
      // 渲染器（高阶复用）
      i18nKey: 'app.compMenu.formGlobalRenderer',
      children: [
        { title: 'API', routerLink: { name: 'GlobalRendererFormAPI' } },
        {
          // 表单项
          i18nKey: 'app.compMenu.formFormItem',
          children: [
            // 实现一个金额输入
            { i18nKey: 'app.compMenu.globalRendererFormItemMyItemAmount', routerLink: { name: 'GlobalRendererFormItemMyItemAmount' } },
            // 实现一个附件上传
            { i18nKey: 'app.compMenu.globalRendererFormItemMyItemUpload', routerLink: { name: 'GlobalRendererFormItemMyItemUpload' } },
            // 集成第三方扩展插件
            { i18nKey: 'app.compMenu.formIntegrateThirdPartyPlugin', isPlugin: true, linkUrl: `${otherUrl}#/plugin-render-element/form/itemRender/el-input`, linkTarget: '_blank' }
          ]
        }
      ]
    }
  ]
}
