# EchoBox Project Reorganization

This document tracks the steps to reorganize the EchoBox project into a standard SAP UI5 CAP project structure.

## Completed Tasks

- [x] Move `package.json`, `package-lock.json`, `node_modules`, `eslint.config.mjs`, `README.md`, `db.sqlite` from `feedback-app/` to `EchoBox/`
- [x] Move `db/schema.cds` from `feedback-app/db/` to `EchoBox/db/`
- [x] Move `srv/feedback-service.cds` and `srv/feedback-service.js` from `feedback-app/srv/` to `EchoBox/srv/`
- [x] Delete `feedback-app/app/ui5-feedback/`
- [x] Move contents of `EchoBox/webapp` to `EchoBox/app/ui5-feedback/webapp` and rename the `webapp` folder to `app`
- [x] Clean up `feedback-app` directory
- [x] Fix missing model type and define data source in manifest.json
- [x] Update `package.json` paths and configuration
- [x] Add getContentDensityClass to Component.js
- [x] Run `npm install` in the new root directory
- [x] Run `npm start` in the new root directory

## In Progress Tasks

## Future Tasks

## Implementation Plan

1. Move all root-level project files from `feedback-app/` to `EchoBox/`.
2. Consolidate `db/schema.cds` into `EchoBox/db/`.
3. Consolidate `srv/feedback-service.cds` and `srv/feedback-service.js` into `EchoBox/srv/`.
4. Remove the redundant UI5 app at `feedback-app/app/ui5-feedback/`.
5. Move the primary UI5 app from `EchoBox/webapp` to `EchoBox/app/ui5-feedback/webapp`.
6. Delete the now-empty `feedback-app` directory.
7. Adjust paths in `package.json` and other configuration files.
8. Reinstall dependencies in the new root.
9. Start the application to verify.

### Relevant Files

- package.json - Contains project dependencies and start script.
- db/schema.cds - Contains the database schema definition for the Feedback entity.
- srv/feedback-service.cds - Defines the CAP service for Feedback.
- srv/feedback-service.js - CAP service implementation.
- app/ui5-feedback/webapp/index.html - Main UI5 application entry point.
- app/ui5-feedback/webapp/manifest.json - UI5 application manifest with model and routing configuration.
- app/ui5-feedback/webapp/Component.js - UI5 application component with content density class utility.

# EchoBox Project Troubleshooting: Web App Not Found (404/MIME Type Error)

This document tracks the steps to resolve the "404 Not Found" and "MIME type ('text/html') is not executable" errors for the UI5 application.

## Completed Tasks

## In Progress Tasks

- [ ] Verify paths in `index.html` and `manifest.json` are correct for the UI5 build output.

## Future Tasks

- [ ] Ensure UI5 application is built correctly into the `dist` directory.
- [ ] Update `package.json` or `cds` configuration if necessary to serve `dist`.
- [ ] Run `npm start` again.

## Implementation Plan

1. Read `index.html` to check script references.
2. Read `manifest.json` to verify UI5 module paths.
3. Trigger a UI5 build to generate the `dist` folder.
4. Adjust `package.json` `cds` configuration to serve the `dist` folder.
5. Restart the CAP application.

### Relevant Files

- app/ui5-feedback/webapp/index.html - Main HTML page for the UI5 application.
- app/ui5-feedback/webapp/manifest.json - UI5 application manifest file.
- package.json - Project dependencies and CAP/UI5 configuration.
