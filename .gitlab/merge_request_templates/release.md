# Release Merge Request

## Title

<!-- Provide a clear and concise title for the release -->

## Description

<!-- Describe the release and its purpose in detail. Include any relevant background information and the version number. -->

## Related Issues

<!-- Link to any related issues, tasks, or other merge requests. Use keywords like "Closes", "Fixes", or "Resolves" followed by the issue number. -->

-   Closes # [issue number]
-   Fixes # [issue number]

## Changes

<!-- List the main changes and additions included in this release. Be specific and concise. -->

-   Feature: [description]
-   Enhancement: [description]
-   Bugfix: [description]
-   Other: [description]

## Release Notes

<!-- Summarize the key points of this release. This will be used for the changelog. -->

-   New Features:
    -   [Feature 1]
    -   [Feature 2]
-   Enhancements:
    -   [Enhancement 1]
    -   [Enhancement 2]
-   Bug Fixes:
    -   [Bugfix 1]
    -   [Bugfix 2]
-   Other Changes:
    -   [Other change 1]
    -   [Other change 2]

## How to Test

<!-- Provide detailed instructions on how to test the release. Include any prerequisites, setup steps, and test cases. -->

1. Checkout to the release branch: `git checkout release/branch-name`
2. Install dependencies: `npm install` or `yarn install`
3. Run the application: `npm start` or `yarn start`
4. Test the following scenarios:
    - [Test case 1]
    - [Test case 2]
    - [Test case 3]

## Deployment Notes

<!-- Provide any specific deployment instructions, if necessary. -->

-   Ensure [dependency or configuration] is in place before deployment.
-   Run [migration script or command] if applicable.

## Documentation

<!-- Indicate if any documentation has been added or updated. Include links if applicable. -->

-   [ ] Documentation has been updated
-   [ ] No documentation needed
-   [Link to documentation]()

## Additional Notes

<!-- Add any additional notes or information that reviewers should be aware of. -->

-   [Any additional context or comments]

## Checklist

<!-- Make sure to review and check all items before submitting the MR. -->

-   [ ] All features and fixes intended for the release are merged
-   [ ] Code is tested and all tests are passing
-   [ ] Documentation is updated where necessary
-   [ ] Release notes are prepared and reviewed
-   [ ] No sensitive information (e.g., credentials) is included in the code
-   [ ] MR title and description are clear and descriptive

## Reviewers

<!-- Suggest specific reviewers if applicable. -->

-   @reviewer1
-   @reviewer2

## Mentions

<!-- Mention any specific people or teams who should be aware of the MR. -->

-   @team1
-   @person1
