/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/demo/myfirstproj/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
