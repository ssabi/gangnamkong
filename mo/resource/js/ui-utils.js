var MoUIUtils = {
	isDefaultSelect: function(value) {
		return value === "default";
	},

	calculateQuantity: function(currentValue, operation) {
		var val = parseInt(currentValue, 10) || 0;
		if (operation === "minus") {
			val = val - 1;
			if (val <= 0) {
				val = 0;
			}
		} else if (operation === "plus") {
			val = val + 1;
		}
		return val;
	}
};

if (typeof module !== 'undefined' && module.exports) {
	module.exports = MoUIUtils;
}
