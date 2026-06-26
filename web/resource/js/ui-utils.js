var WebUIUtils = {
	shouldFixHeader: function(scrollTop) {
		return scrollTop >= 80;
	},

	getCashReceiptAction: function(inputId) {
		switch (inputId) {
			case "cash05":
				return "add";
			case "cash06":
				return "remove";
			default:
				return "add";
		}
	},

	getCheckTypeAction: function(inputId) {
		switch (inputId) {
			case "type01":
				return { phone: "add", business: "remove" };
			case "type02":
				return { phone: "remove", business: "add" };
			default:
				return { phone: "add", business: "remove" };
		}
	},

	getTaxAction: function(inputId) {
		switch (inputId) {
			case "tax05":
				return "add";
			case "tax06":
				return "remove";
			default:
				return "add";
		}
	}
};

if (typeof module !== 'undefined' && module.exports) {
	module.exports = WebUIUtils;
}
