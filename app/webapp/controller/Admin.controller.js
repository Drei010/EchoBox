sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "../model/formatter"
], function (
    Controller,
    JSONModel,
    MessageToast,
    MessageBox,
    formatter
) {
    "use strict";

    // Simple hardcoded admin password for demonstration purposes
    const ADMIN_PASSWORD = "admin123"; 

    return Controller.extend("com.sap.feedbackapp.controller.Admin", {
        formatter: formatter,

        onInit: function () {
            var oViewModel = new JSONModel({
                loggedIn: false,
                password: ""
            });
            this.getView().setModel(oViewModel, "local");
            this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this));
        },

        _onMetadataLoaded: function () {
            // Refresh the model to load existing feedback (including hidden ones for admin)
            this.getView().getModel().refresh(true);
        },

        onNavBack: function () {
            this.getOwnerComponent().getRouter().navTo("Customer", {}, true);
        },

        onLiveChange: function (oEvent) {
            var oInput = oEvent.getSource();
            if (oInput.getValue()) {
                oInput.setValueState(sap.ui.core.ValueState.None);
            } else {
                oInput.setValueState(sap.ui.core.ValueState.Error);
            }
        },

        onLogin: function () {
            var oLocalModel = this.getView().getModel("local");
            var sPassword = oLocalModel.getProperty("/password");
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            if (sPassword === ADMIN_PASSWORD) {
                oLocalModel.setProperty("/loggedIn", true);
                oLocalModel.setProperty("/password", ""); // Clear password after login
                MessageToast.show("Logged in as Admin!");
                // Refresh the model to ensure all feedback (including hidden) is loaded
                this.getView().getModel().refresh(true);
            } else {
                MessageBox.error("Incorrect password!");
                this.byId("passwordInput").setValueState(sap.ui.core.ValueState.Error);
            }
        },

        onHideFeedback: function (oEvent) {
            var oBindingContext = oEvent.getSource().getBindingContext();
            var oFeedback = oBindingContext.getObject();
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            this._updateFeedbackHiddenStatus(oFeedback, true, oResourceBundle.getText("hideFeedbackSuccess"), oResourceBundle.getText("hideFeedbackError"));
        },

        onShowFeedback: function (oEvent) {
            var oBindingContext = oEvent.getSource().getBindingContext();
            var oFeedback = oBindingContext.getObject();
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            this._updateFeedbackHiddenStatus(oFeedback, false, "Feedback shown successfully!", "Error showing feedback.");
        },

        _updateFeedbackHiddenStatus: function (oFeedback, bHidden, sSuccessMsg, sErrorMsg) {
            var oModel = this.getView().getModel();
            var sPath = oModel.createKey("/Feedback", {
                ID: oFeedback.ID
            });

            oModel.update(sPath, { Hidden: bHidden }, {
                success: function () {
                    MessageToast.show(sSuccessMsg);
                    oModel.refresh(true);
                }.bind(this),
                error: function (oError) {
                    MessageBox.error(sErrorMsg + "\n" + oError.message);
                }.bind(this)
            });
        },

        onDeleteFeedback: function (oEvent) {
            var oBindingContext = oEvent.getSource().getBindingContext();
            var oFeedback = oBindingContext.getObject();
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
            var oModel = this.getView().getModel();

            MessageBox.confirm("Are you sure you want to delete this feedback?", {
                onClose: function (sAction) {
                    if (sAction === MessageBox.Action.OK) {
                        var sPath = oModel.createKey("/Feedback", {
                            ID: oFeedback.ID
                        });
                        oModel.remove(sPath, {
                            success: function () {
                                MessageToast.show(oResourceBundle.getText("deleteFeedbackSuccess"));
                                oModel.refresh(true);
                            }.bind(this),
                            error: function (oError) {
                                MessageBox.error(oResourceBundle.getText("deleteFeedbackError") + "\n" + oError.message);
                            }.bind(this)
                        });
                    }
                }.bind(this)
            });
        }
    });
});
