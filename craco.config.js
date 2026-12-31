module.exports = {
    webpack: {
        configure: (webpackConfig) => {
            webpackConfig.optimization.minimizer =
                webpackConfig.optimization.minimizer.filter(
                    (plugin) => plugin.constructor.name !== 'CssMinimizerPlugin'
                );

            return webpackConfig;
        },
    },
};
