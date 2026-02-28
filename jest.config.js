module.exports = {
  testEnvironment: "jsdom", // 浏览器环境（适配 SVG/Canvas 测试）
  transform: {
    "^.+\\.js$": "babel-jest",
  },
  testMatch: ["**/__tests__/**/*.spec.js"],
};
