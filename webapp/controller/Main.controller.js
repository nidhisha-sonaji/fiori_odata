sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment",



], (Controller, JSONModel,Fragment) => {
    "use strict";

    return Controller.extend("nidh.fiori.fioriodata.controller.Main", {
        onInit() {

            var that = this;
            var oModel = this.getOwnerComponent().getModel();
            oModel.read("/SO_HEADERSet",{
                success: function(oData, response){
                    var oSoModel = new JSONModel();
                    oSoModel.setData(oData);

                    that.getView().setModel(oSoModel,"orders");
                },
                error: function(err){
                }
            })
        },

        onDoSomething(){
            alert("Ok Button CLicked");
        },

        onValueHelp: function () {
            var that = this;
            if (!this.pDialog) {

                this.pDialog = Fragment.load({
                    name: "nidh.fiori.fioriodata.view.fragments.ValueHelp",
                    controller: this
                }).then(function (oDialog) {

                    that.getView().addDependent(oDialog);

                    return oDialog;
                
                })
            }

            this.pDialog.then(function (oDialog) {
                oDialog.open();
            });
        },

        // onValueHelp: function(){

        // },

        onCloseDialog: function () {

            this.pDialog.then(function (oDialog) {
                oDialog.close();
            });
        },

        onGoDialog: function(oEvent){
            
            

            var oList = this.getView().byId("listid");
            var oSelectedItem = oList.getSelectedItem();

        
            debugger;

        }
        


    });
});