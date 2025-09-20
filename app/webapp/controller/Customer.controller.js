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

    return Controller.extend("com.sap.feedbackapp.controller.Customer", {
        formatter: formatter,
        onInit: function () {
            var oViewModel = new JSONModel({
                Name: "",
                Subject: "",
                Message: ""
            });
            this.getView().setModel(oViewModel, "local");
            this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this));
        },

        _onMetadataLoaded: function () {
            // Refresh the model to load existing feedback
            this.getView().getModel().refresh(true);
        },

        onLiveChange: function (oEvent) {
            // Basic validation feedback on live change
            var oInput = oEvent.getSource();
            if (oInput.getValue()) {
                oInput.setValueState(sap.ui.core.ValueState.None);
            } else {
                oInput.setValueState(sap.ui.core.ValueState.Error);
            }
        },

        onSubmitFeedback: function () {
            var oLocalModel = this.getView().getModel("local");
            var oFeedbackData = oLocalModel.getData();
            var oResourceBundle = this.getView().getModel("i18n").getResourceBundle();

            if (!oFeedbackData.Name || !oFeedbackData.Subject || !oFeedbackData.Message) {
                MessageToast.show(oResourceBundle.getText("invalidInputError"));
                if (!oFeedbackData.Name) {
                    this.byId("nameInput").setValueState(sap.ui.core.ValueState.Error);
                }
                if (!oFeedbackData.Subject) {
                    this.byId("subjectInput").setValueState(sap.ui.core.ValueState.Error);
                }
                if (!oFeedbackData.Message) {
                    this.byId("messageInput").setValueState(sap.ui.core.ValueState.Error);
                }
                return;
            }

            var oModel = this.getView().getModel();
            oModel.create("/Feedback", oFeedbackData, {
                success: function () {
                    MessageToast.show(oResourceBundle.getText("feedbackSubmitSuccess"));
                    oLocalModel.setData({
                        Name: "",
                        Subject: "",
                        Message: ""
                    });
                    // Refresh the model to show the new feedback
                    oModel.refresh(true);
                }.bind(this),
                error: function (oError) {
                    MessageBox.error(oResourceBundle.getText("feedbackSubmitError") + "\n" + oError.message);
                }.bind(this)
            });
        }
    });
});
