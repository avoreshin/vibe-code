const pkg = require("./package");

module.exports = {
  apiPath: "stubs/api",
  webpackConfig: {
    output: {
      publicPath: `/static/${pkg.name}/${process.env.VERSION || pkg.version}/`,
    },
  },
  /* use https://admin.bro-js.ru/ to create config, navigations and features */
  navigations: {
    "vibe-code.main": "/vibe-code",
  },
  features: {
    "vibe-code": {
      // add your features here in the format [featureName]: { value: string }
    },
  },
  config: {
    "vibe-code.api": "/api",
  },
};
