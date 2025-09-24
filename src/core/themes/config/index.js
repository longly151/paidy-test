const DefaultTheme = require("./default/index");

module.exports = {
  extend: {
    colors: Object.keys(DefaultTheme.Light.colors).reduce(
      (result, currentKey) => {
        result[currentKey] = `var(--color-${currentKey})`;
        return result;
      },
      {}
    ),
    ...require("./ViewConfig"),
  },
};
