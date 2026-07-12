# HBTI 正式版数据字典（中文）

## 文档用途

本文件用于统一 HBTI 验证研究中的变量定义、命名方式、数据类型、录入规则和衍生逻辑，目的是：

- 保证问卷、表单、数据库、统计脚本口径一致
- 降低录入错误与后期清洗成本
- 为统计分析和论文方法部分提供标准变量说明

建议本文件在正式启动主研究前冻结一个版本，并在数据锁定前避免频繁改动。

## 使用规则

- 每个变量使用唯一变量名
- 变量名尽量使用英文小写加下划线
- 单位必须明确
- 缺失值编码规则必须统一
- 衍生变量应单独标注，不与原始变量混淆

## 缺失值与特殊值约定

建议统一使用以下逻辑：

- 空白：未填写
- `not_available`：受试者没有该项数据，例如没有化验单
- `refused`：受试者拒绝回答
- `invalid`：录入后经质量控制判定为无效

如果实际进入表格或数据库，建议不要用中文直接编码，可映射为：

- `NA_UNK`
- `NA_NOT_AVAILABLE`
- `NA_REFUSED`
- `NA_INVALID`

---

## 一、样本识别与流程变量

### 1. participant_id

- 中文名：参与者唯一编号
- 类型：字符串
- 来源：系统生成
- 示例：`P20260001`
- 说明：去标识化编号，不得使用手机号、姓名拼接

### 2. recruitment_source

- 中文名：招募来源
- 类型：分类变量
- 来源：研究记录
- 建议取值：
  - `social_media`
  - `community_group`
  - `clinic_referral`
  - `friend_referral`
  - `other`

### 3. consent_completed

- 中文名：是否完成知情同意
- 类型：二分类
- 取值：
  - `1` = 是
  - `0` = 否

### 4. survey_completion_status

- 中文名：问卷完成状态
- 类型：分类变量
- 取值建议：
  - `complete`
  - `partial`
  - `withdrawn`
  - `invalid`

### 5. survey_date

- 中文名：问卷完成日期
- 类型：日期
- 格式：`YYYY-MM-DD`

### 6. retest_eligible

- 中文名：是否进入重测样本池
- 类型：二分类
- 取值：
  - `1` = 是
  - `0` = 否

### 7. retest_completed

- 中文名：是否完成重测
- 类型：二分类
- 取值：
  - `1` = 是
  - `0` = 否

### 8. retest_date

- 中文名：重测日期
- 类型：日期
- 格式：`YYYY-MM-DD`

---

## 二、人口学变量

### 9. age

- 中文名：年龄
- 类型：数值
- 单位：岁
- 合理范围：18 至 80

### 10. sex_at_birth

- 中文名：生理性别
- 类型：分类变量
- 建议取值：
  - `male`
  - `female`
  - `intersex`
  - `prefer_not_to_say`

### 11. gender_identity

- 中文名：性别认同
- 类型：分类变量
- 可选
- 建议根据研究语境决定是否采集

### 12. education_level

- 中文名：教育水平
- 类型：分类变量
- 取值建议：
  - `middle_or_below`
  - `high_school`
  - `college`
  - `bachelor`
  - `master_or_above`

### 13. occupation_category

- 中文名：职业类别
- 类型：分类变量
- 取值建议：
  - `student`
  - `office_work`
  - `manual_work`
  - `healthcare`
  - `self_employed`
  - `unemployed`
  - `other`

### 14. region

- 中文名：地区
- 类型：字符串或分类变量
- 说明：可按省份或城市等级分类

---

## 三、生活方式与背景变量

### 15. current_weight_management_goal

- 中文名：当前体重管理目标
- 类型：分类变量
- 取值建议：
  - `fat_loss`
  - `weight_maintenance`
  - `muscle_gain`
  - `health_management`
  - `no_specific_goal`

### 16. diet_history_last_3m

- 中文名：近 3 个月是否有明显饮食控制
- 类型：二分类
- 取值：
  - `1` = 是
  - `0` = 否

### 17. training_frequency_per_week

- 中文名：每周训练频率
- 类型：数值
- 单位：次 / 周
- 合理范围：0 至 14

### 18. sleep_hours

- 中文名：平均睡眠时长
- 类型：数值
- 单位：小时 / 夜
- 合理范围：0 至 16

### 19. daily_steps

- 中文名：平均每日步数
- 类型：数值
- 单位：步 / 日
- 合理范围：0 至 50000

### 20. meal_timing_regular

- 中文名：进餐时间是否规律
- 类型：有序分类
- 取值建议：
  - `1` = 非常不规律
  - `2` = 比较不规律
  - `3` = 一般
  - `4` = 比较规律
  - `5` = 非常规律

### 21. snack_frequency

- 中文名：加餐 / 零食频率
- 类型：有序分类或数值
- 说明：根据问卷设计决定

---

## 四、人体测量变量

### 22. height_cm

- 中文名：身高
- 类型：数值
- 单位：cm
- 合理范围：120 至 220

### 23. weight_kg

- 中文名：体重
- 类型：数值
- 单位：kg
- 合理范围：30 至 250

### 24. waist_cm

- 中文名：腰围
- 类型：数值
- 单位：cm
- 合理范围：40 至 200

### 25. bmi

- 中文名：体质指数
- 类型：衍生变量
- 公式：`weight_kg / (height_m ^ 2)`
- 单位：kg/m²
- 说明：由 `height_cm` 与 `weight_kg` 换算

---

## 五、日常生理变量

### 26. resting_hr

- 中文名：静息心率
- 类型：数值
- 单位：bpm
- 合理范围：35 至 140

### 27. resting_hr_source

- 中文名：静息心率来源
- 类型：分类变量
- 取值建议：
  - `self_estimate`
  - `device_measurement`
  - `clinical_measurement`

---

## 六、实验室指标变量

### 28. fasting_glucose

- 中文名：空腹血糖
- 类型：数值
- 单位：mmol/L
- 合理范围：2 至 20

### 29. triglycerides

- 中文名：甘油三酯
- 类型：数值
- 单位：mmol/L
- 合理范围：0.2 至 20

### 30. hdl_c

- 中文名：高密度脂蛋白胆固醇
- 类型：数值
- 单位：mmol/L
- 合理范围：0.2 至 5

### 31. hba1c

- 中文名：糖化血红蛋白
- 类型：数值
- 单位：%
- 合理范围：3 至 20

### 32. biomarker_report_date

- 中文名：化验日期
- 类型：日期
- 格式：`YYYY-MM-DD`

### 33. biomarker_source_type

- 中文名：化验来源类型
- 类型：分类变量
- 取值建议：
  - `hospital_lab`
  - `commercial_lab`
  - `self_report_no_document`
  - `other`

---

## 七、HBTI 问卷题项变量

## 统一规则

- 类型：有序分类
- 建议编码：
  - `1` = 非常不同意
  - `2` = 不同意
  - `3` = 不确定
  - `4` = 同意
  - `5` = 非常同意

### 34. hbti_q1 至 hbti_qn

- 中文名：HBTI 单题作答
- 类型：有序分类
- 来源：问卷
- 说明：`n` 取决于最终冻结版题项数

建议配套建立单独题项映射表：

| 变量名 | 题号 | 维度 | 方向 | 题干 |
|--------|------|------|------|------|
| hbti_q1 | FS-01 | F/S | F | 两餐之间，我通常能维持比较稳定的精力，不太需要频繁加餐。 |
| hbti_q2 | FS-03 | F/S | S | 高碳水一餐后，我很容易犯困、发懒，或者脑子不清醒。 |
| ... | ... | ... | ... | ... |

---

## 八、对照量表变量

实际变量名按最终选用量表决定，这里给出建议命名框架。

### 35. comparator_emotional_eating_total

- 中文名：情绪性进食总分
- 类型：数值
- 来源：对照量表

### 36. comparator_reward_eating_total

- 中文名：奖励性进食总分
- 类型：数值
- 来源：对照量表

### 37. comparator_sleep_quality_total

- 中文名：睡眠质量总分
- 类型：数值
- 来源：对照量表

### 38. comparator_stress_total

- 中文名：感知压力量表总分
- 类型：数值
- 来源：对照量表

### 39. comparator_physical_activity_total

- 中文名：身体活动总分
- 类型：数值
- 来源：对照量表

---

## 九、HBTI 衍生变量

### 40. hbti_fs_score

- 中文名：`F/S` 连续维度分数
- 类型：数值
- 来源：衍生
- 说明：表示个体在 `F` 与 `S` 维度上的连续倾向

### 41. hbti_hc_score

- 中文名：`H/C` 连续维度分数
- 类型：数值
- 来源：衍生

### 42. hbti_rw_score

- 中文名：`R/W` 连续维度分数
- 类型：数值
- 来源：衍生

### 43. hbti_nd_score

- 中文名：`N/D` 连续维度分数
- 类型：数值
- 来源：衍生

### 44. hbti_fs_side

- 中文名：`F/S` 主导方向
- 类型：分类变量
- 取值：
  - `F`
  - `S`

### 45. hbti_hc_side

- 中文名：`H/C` 主导方向
- 类型：分类变量
- 取值：
  - `H`
  - `C`

### 46. hbti_rw_side

- 中文名：`R/W` 主导方向
- 类型：分类变量
- 取值：
  - `R`
  - `W`

### 47. hbti_nd_side

- 中文名：`N/D` 主导方向
- 类型：分类变量
- 取值：
  - `N`
  - `D`

### 48. hbti_type_code

- 中文名：HBTI 四字母类型编码
- 类型：字符串
- 示例：`FHRN`

### 49. hbti_type_nickname

- 中文名：HBTI 类型外号
- 类型：字符串
- 示例：`自律永动机`

### 50. hbti_scoring_version

- 中文名：评分规则版本
- 类型：字符串
- 示例：`v1.0`
- 说明：必须记录，以便后续版本迭代可追溯

---

## 十、增强版评分相关变量

如研究比较“纯问卷版”和“问卷 + 指标修正版”，建议增加：

> 研究边界：以下变量仅供未来预注册后的离线探索分析。当前公开原型不启用指标修正，客观指标不会改变用户的问卷类型。

### 51. hbti_base_fs_score

- 中文名：纯问卷版 `F/S` 分数
- 类型：数值

### 52. hbti_augmented_fs_score

- 中文名：增强版 `F/S` 分数
- 类型：数值

### 53. hbti_base_rw_score

- 中文名：纯问卷版 `R/W` 分数
- 类型：数值

### 54. hbti_augmented_rw_score

- 中文名：增强版 `R/W` 分数
- 类型：数值

### 55. hbti_base_nd_score

- 中文名：纯问卷版 `N/D` 分数
- 类型：数值

### 56. hbti_augmented_nd_score

- 中文名：增强版 `N/D` 分数
- 类型：数值

### 57. biomarker_modifier_used

- 中文名：是否启用指标修正
- 类型：二分类
- 取值：
  - `1` = 是
  - `0` = 否

---

## 十一、数据质量控制变量

### 58. completion_time_seconds

- 中文名：完成问卷耗时
- 类型：数值
- 单位：秒

### 59. attention_check_passed

- 中文名：是否通过注意力检测
- 类型：二分类

### 60. data_quality_flag

- 中文名：数据质量标记
- 类型：分类变量
- 取值建议：
  - `clean`
  - `review_needed`
  - `exclude`

### 61. exclusion_reason

- 中文名：排除原因
- 类型：字符串或分类变量
- 示例：
  - `duplicate`
  - `implausible_values`
  - `incomplete`
  - `failed_attention_check`

---

## 十二、衍生逻辑记录要求

所有衍生变量应在单独的评分说明文件中明确：

- 题项反向计分规则
- 维度汇总方式
- 标准化方法
- 类型编码生成逻辑
- 生物标志物修正规则

建议未来补充一个单独文件，例如：

- `hbti-scoring-spec.zh-CN.md`

---

## 十三、正式冻结前建议确认的事项

在主研究开始前，建议冻结以下内容：

1. 最终保留题项数量
2. 每道题所属维度与方向
3. 缺失值编码规则
4. 异常值判定范围
5. 纯问卷版与增强版的评分规则
6. 类型编码是否作为主输出还是次输出

## 十四、建议配套文件

本文件建议与以下研究材料配套使用：

- `hbti-validation-study-plan.zh-CN.md`
- `hbti-item-bank.zh-CN.md`
- `hbti-expert-review-form.zh-CN.md`
- `hbti-cognitive-interview-guide.zh-CN.md`

如果后续你要进入正式数据采集阶段，还应补：

- 电子问卷字段映射表
- 数据清洗规则表
- 统计脚本变量映射表
