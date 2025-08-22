sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/m/MessageBox",
	"sap/m/MessageToast"
], (Controller, MessageBox, MessageToast) => {
    "use strict";

    return Controller.extend("com.cssmark.com.css.controller.MainView", {
        onInit() {
        },

        onAcceptMessageBoxPress: function () {
            MessageBox.success("Transaction is now being process. This might take a while.");
		},

        onDeclineMessageBoxPress: function () {
            //MessageBox.warning("Unfortunately, this transaction has been declined. Please coordinate with our helpdesk. Thank you!");
            sap.m.onDeclineMessageBoxPress.show("Unfortunately, this transaction has been declined. Please coordinate with our helpdesk. Thank you", {
                Title: "Custom Header",
                Icon: sap.m.onDeclineMessageBoxPress.Icon.success,
                actions: [sap.m.onDeclineMessageBoxPress.actions.OK],
                styleClass: "myCustomMessageBox"
        });            
		},


    });
});

