sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "com/sap/feedbackapp/model/models"
], function (
    UIComponent,
    Device,
    models
) {
    "use strict";

    return UIComponent.extend("com.sap.feedbackapp.Component", {
        metadata: {
            manifest: "json"
        },

        init: function () {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // enable routing
            this.getRouter().initialize();

            // set the device model
            this.setModel(models.createDeviceModel(), "device");
        },

        /**
         * Returns the content density class for the current device.
         * @public
         * @returns {string} The content density class
         */
        getContentDensityClass: function () {
            if (this._sContentDensityClass === undefined) {
                // check whether FLP has already set the content density class; then we would do nothing
                // this is still a workaround to get the content density class from the FLP
                this._sContentDensityClass = "sapUiSizeCompact";
                if (Device.system.desktop && (Device.system.combi || Device.system.tablet)) {
                    this._sContentDensityClass = "sapUiSizeCozy";
                }
            }
            return this._sContentDensityClass;
        }
    });
});
