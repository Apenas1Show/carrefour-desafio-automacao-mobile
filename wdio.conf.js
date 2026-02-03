exports.config = {
    runner: 'local',
    port: 4723,
    
    specs: [
        './test/specs/**/*.js'
    ],
    
    exclude: [],
    
    maxInstances: 1,
    
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Pixel_6_API_33',
        'appium:platformVersion': '13.0',
        'appium:automationName': 'UiAutomator2',
        'appium:app': './apps/app-android.apk',
        'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
        'appium:autoGrantPermissions': true,
        'appium:noReset': false,
        'appium:fullReset': false,
    }],
    
    logLevel: 'info',
    bail: 0,
    baseUrl: '',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    
    services: ['appium'],
    
    framework: 'mocha',
    
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: false,
            disableWebdriverScreenshotsReporting: false,
        }]
    ],
    
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    beforeTest: function (test, context) {
        console.log(`\n🧪 Iniciando teste: ${test.title}\n`);
    },

    afterTest: async function(test, context, { error, result, duration, passed, retries }) {
        if (!passed) {
            await driver.saveScreenshot(`./screenshots/${test.title.replace(/\s/g, '_')}_FAILED.png`);
        }
    },

    onComplete: function(exitCode, config, capabilities, results) {
        console.log('\n✅ Todos os testes finalizados!\n');
    }
}