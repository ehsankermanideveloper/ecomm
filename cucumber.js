module.exports = {
    default: {
        // Tells Cucumber where to find feature files
        paths: ['test/*/*.feature'],
        // Tells Cucumber where to find step definitions
        require: ['test/*/*.*.ts'],
        // Use ts-node for TypeScript
        requireModule: ['ts-node/register'],
        // Format output
        format: ['pretty', 'json:reports/cucumber-report.json'],
    },
}
