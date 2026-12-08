const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.projectRoot = projectRoot;
config.server = {
  ...config.server,
  unstable_serverRoot: projectRoot,
};
config.watchFolders = [
  path.resolve(workspaceRoot, 'packages'),
  path.resolve(workspaceRoot, 'node_modules/adhan'),
];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
config.resolver.extraNodeModules = {
  '@islamic/core': path.resolve(workspaceRoot, 'packages/core'),
  '@islamic/localization': path.resolve(workspaceRoot, 'packages/localization'),
  '@islamic/data': path.resolve(workspaceRoot, 'packages/data'),
  'adhan': path.resolve(workspaceRoot, 'node_modules/adhan'),
};

module.exports = config;
