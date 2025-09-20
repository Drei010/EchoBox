sap.ui.define([], function () {
    "use strict";

    return {
        /**
         * Rounds the currency value to 2 decimal places
         *
         * @public
         * @param {string} sValue a currency value read from the model
         * @returns {string} the rounded currency value
         */
        currencyValue: function (sValue) {
            if (!sValue) {
                return "";
            }

            return parseFloat(sValue).toFixed(2);
        },

        formatTimestamp: function (sTimestamp) {
            if (!sTimestamp) {
                return "";
            }
            var oDate = new Date(sTimestamp);
            return oDate.toLocaleString();
        }
    };
});
