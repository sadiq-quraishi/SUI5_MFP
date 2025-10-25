sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.demo.myfirstproj.controller.View1", {
        onInit() {
        },
        onPress: function () {
            this.getOwnerComponent().getRouter().navTo("RouteView2");
        },
        onSubmit: function (){
        var name =  this.getView().byId("idIpName").getValue();
        var msg  = "Welcome " + name;
        this.getView().byId("idTxtWelcome").setText(msg);
        this.getView().byId("idBtnSubmit").setType("Accept");
        this.getView().byId("idTxtWelcome").setTextAlign("Left");
        this.getView().byId("idLablName").setRequired(false);
        this.getView().byId("idIpName").setEnabled(false);


        }
    });

});