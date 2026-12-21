
/* ========================================
   POOLPLAY ADVERTISING INTEGRATION
   Provider-ready adapter
======================================== */

window.PoolPlayAds = {

    provider: null,

    initialized: false,

    initialize: function (providerAdapter) {

        if (!providerAdapter ||
            typeof providerAdapter.showRewarded !== "function") {

            console.error(
                "PoolPlay Ads: Invalid advertising provider."
            );

            return false;
        }

        this.provider = providerAdapter;
        this.initialized = true;

        console.log("PoolPlay Ads initialized.");

        return true;
    },

    isReady: function () {

        return Boolean(
            this.initialized &&
            this.provider &&
            typeof this.provider.isReady === "function" &&
            this.provider.isReady()
        );
    },

    showRewarded: async function () {

        if (!this.isReady()) {
            throw new Error(
                "Rewarded advertising is not currently available."
            );
        }

        const result = await this.provider.showRewarded();

        if (!result || result.completed !== true) {
            return {
                completed: false
            };
        }

        if (!result.verificationData) {
            throw new Error(
                "The advertising provider did not return verification data."
            );
        }

        return {
            completed: true,
            verificationData: result.verificationData
        };
    }

};
