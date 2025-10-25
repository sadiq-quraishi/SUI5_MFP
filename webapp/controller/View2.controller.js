sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.demo.myfirstproj.controller.View2", {
        onInit() {
        },
        goBackToView1: function () {
               //this.getOwnerComponent().getRouter().navTo("RouteView1"); 
         history.go(-1);
        }
    });
});