module.exports = {
    default: {
        paths: [
            "src/tests/features"
        ],
        tags: "@ui or @api",
        dryRun: false,
        timeout: 30000,
        format: [
            "progress-bar",
            "summary",
            "json:reports/cucumber-report.json", // Generates a JSON report
            "html:reports/cucumber-report.html"
        ],
        formatOptions: {
            colorsEnabled: true,
            snippetInterface: "async-await"
        },
        require: [
            "src/tests/step-definitions/*.ts", "src/tests/world.ts", "src/tests/hooks.ts"
        ],
        requireModule: [
            "ts-node/register"
        ]
    }
}