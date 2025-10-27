/**
 * 常用正则表达式工具库
 * 包含50+个常用的正则表达式
 */

const RegexUtils = {
  // ==================== 基础验证 ====================

  // 1. 邮箱验证
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

  // 2. 手机号（中国大陆）
  phone: /^1[3-9]\d{9}$/,

  // 3. 固定电话
  telephone: /^0\d{2,3}-?\d{7,8}$/,

  // 4. 身份证号（18位）
  idCard: /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{3}[\dXx]$/,

  // 5. 身份证号（15位或18位）
  idCardAll: /(^\d{15}$)|(^\d{17}[\dXx]$)/,

  // 6. 邮政编码
  postalCode: /^[1-9]\d{5}$/,

  // 7. QQ号
  qq: /^[1-9]\d{4,10}$/,

  // 8. 微信号（6-20位，字母开头，字母数字下划线减号）
  wechat: /^[a-zA-Z][\w-]{5,19}$/,


  // ==================== 数字相关 ====================

  // 9. 纯数字
  number: /^\d+$/,

  // 10. 正整数
  positiveInteger: /^[1-9]\d*$/,

  // 11. 负整数
  negativeInteger: /^-[1-9]\d*$/,

  // 12. 整数（包括正负）
  integer: /^-?[1-9]\d*$/,

  // 13. 正浮点数
  positiveFloat: /^[1-9]\d*\.\d+|0\.\d*[1-9]\d*$/,

  // 14. 负浮点数
  negativeFloat: /^-([1-9]\d*\.\d+|0\.\d*[1-9]\d*)$/,

  // 15. 浮点数
  float: /^-?([1-9]\d*\.\d+|0\.\d*[1-9]\d*|0?\.0+|0)$/,

  // 16. 数字和小数点
  numberWithDot: /^[\d.]+$/,

  // 17. 金额格式（保留两位小数）
  money: /^(0|[1-9]\d*)(\.\d{1,2})?$/,

  // 18. 百分比
  percent: /^(100(\.0{1,2})?|[1-9]?\d(\.\d{1,2})?)%$/,


  // ==================== 字符串相关 ====================

  // 19. 纯中文
  chinese: /^[\u4e00-\u9fa5]+$/,

  // 20. 中文名字（2-4个字符）
  chineseName: /^[\u4e00-\u9fa5]{2,4}$/,

  // 21. 英文字母
  english: /^[a-zA-Z]+$/,

  // 22. 大写字母
  upperCase: /^[A-Z]+$/,

  // 23. 小写字母
  lowerCase: /^[a-z]+$/,

  // 24. 字母和数字
  alphaNumeric: /^[a-zA-Z0-9]+$/,

  // 25. 字母、数字和下划线
  alphaNumericUnderscore: /^\w+$/,

  // 26. 用户名（字母开头，4-16位字母数字下划线）
  username: /^[a-zA-Z]\w{3,15}$/,

  // 27. 强密码（至少8位，包含大小写字母、数字和特殊字符）
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,

  // 28. 中等密码（6-16位，包含字母和数字）
  mediumPassword: /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{6,16}$/,

  // 29. 空白字符
  whitespace: /^\s+$/,

  // 30. 不包含空格
  noSpace: /^\S+$/,


  // ==================== 日期时间 ====================

  // 31. 日期格式（YYYY-MM-DD）
  date: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,

  // 32. 日期格式（YYYY/MM/DD）
  dateSlash: /^\d{4}\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])$/,

  // 33. 时间格式（HH:MM:SS）
  time: /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/,

  // 34. 时间格式（HH:MM）
  timeShort: /^([01]\d|2[0-3]):[0-5]\d$/,

  // 35. 日期时间格式（YYYY-MM-DD HH:MM:SS）
  datetime: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\s([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/,


  // ==================== 网络相关 ====================

  // 36. URL
  url: /^https?:\/\/([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/,

  // 37. HTTP/HTTPS协议
  httpUrl: /^https?:\/\/.+/,

  // 38. IPv4地址
  ipv4: /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/,

  // 39. IPv6地址
  ipv6: /^([\da-fA-F]{1,4}:){7}[\da-fA-F]{1,4}$/,

  // 40. 域名
  domain: /^([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,

  // 41. 端口号
  port: /^([1-9]\d{0,3}|[1-5]\d{4}|6[0-4]\d{3}|65[0-4]\d{2}|655[0-2]\d|6553[0-5])$/,

  // 42. MAC地址
  mac: /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/,


  // ==================== 特殊格式 ====================

  // 43. 十六进制颜色
  hexColor: /^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/,

  // 44. 车牌号（新能源+普通）
  licensePlate: /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/,

  // 45. 信用卡号（13-19位）
  creditCard: /^[1-9]\d{12,18}$/,

  // 46. 银行卡号（16或19位）
  bankCard: /^[1-9]\d{15}$|^[1-9]\d{18}$/,

  // 47. 统一社会信用代码
  socialCreditCode: /^[0-9A-HJ-NPQRTUWXY]{2}\d{6}[0-9A-HJ-NPQRTUWXY]{10}$/,

  // 48. HTML标签
  htmlTag: /<\/?[a-z][\s\S]*>/i,

  // 49. Base64编码
  base64: /^[A-Za-z0-9+/]+=*$/,

  // 50. UUID
  uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,

  // 51. 经度
  longitude: /^-?((0|[1-9]\d?|1[0-7]\d)(\.\d{1,6})?|180(\.0{1,6})?)$/,

  // 52. 纬度
  latitude: /^-?((0|[1-8]?\d)(\.\d{1,6})?|90(\.0{1,6})?)$/,


  // ==================== 工具方法 ====================

  /**
   * 验证字符串是否匹配正则
   * @param {string} str - 要验证的字符串
   * @param {string} type - 正则类型
   * @returns {boolean}
   */
  test(str, type) {
    if (!this[type]) {
      console.error(`正则类型 "${type}" 不存在`);
      return false;
    }
    return this[type].test(str);
  },

  /**
   * 批量验证
   * @param {string} str - 要验证的字符串
   * @param {Array<string>} types - 正则类型数组
   * @returns {Object} - 返回各类型的验证结果
   */
  testBatch(str, types) {
    const result = {};
    types.forEach(type => {
      result[type] = this.test(str, type);
    });
    return result;
  },

  /**
   * 提取匹配内容
   * @param {string} str - 源字符串
   * @param {string} type - 正则类型
   * @returns {Array|null}
   */
  extract(str, type) {
    if (!this[type]) {
      console.error(`正则类型 "${type}" 不存在`);
      return null;
    }
    return str.match(this[type]);
  }
};

// Node.js 环境导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RegexUtils;
}

// 使用示例
if (typeof window === 'undefined' && require.main === module) {
  console.log('=== 正则表达式工具库测试 ===\n');

  // 测试邮箱
  console.log('邮箱验证:');
  console.log('test@example.com:', RegexUtils.test('test@example.com', 'email'));
  console.log('invalid-email:', RegexUtils.test('invalid-email', 'email'));

  // 测试手机号
  console.log('\n手机号验证:');
  console.log('13812345678:', RegexUtils.test('13812345678', 'phone'));
  console.log('12345678901:', RegexUtils.test('12345678901', 'phone'));

  // 测试URL
  console.log('\nURL验证:');
  console.log('https://www.example.com:', RegexUtils.test('https://www.example.com', 'url'));
  console.log('not-a-url:', RegexUtils.test('not-a-url', 'url'));

  // 测试身份证
  console.log('\n身份证验证:');
  console.log('110101199001011234:', RegexUtils.test('110101199001011234', 'idCard'));

  // 测试IPv4
  console.log('\nIPv4验证:');
  console.log('192.168.1.1:', RegexUtils.test('192.168.1.1', 'ipv4'));
  console.log('256.1.1.1:', RegexUtils.test('256.1.1.1', 'ipv4'));

  // 批量测试
  console.log('\n批量验证示例:');
  const batchResult = RegexUtils.testBatch('test@example.com', ['email', 'phone', 'url']);
  console.log(batchResult);
}
