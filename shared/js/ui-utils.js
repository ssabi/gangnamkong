/**
 * Shared UI utility functions for web and mobile versions.
 * Requires jQuery.
 */
var UIUtils = (function($) {

	/**
	 * Initializes file input wrappers so the selected filename
	 * is displayed in the companion text input.
	 * @param {string} wrapSelector - CSS selector for the wrapper element
	 *        (e.g. ".file-wrap" for web, ".file_wrap" for mobile)
	 */
	function initFileUpload(wrapSelector) {
		$(wrapSelector).each(function(){
			$(this).find('input[type="file"').on({
				change : function(){
					var $target = $(this).closest(wrapSelector).find('input[type="text"]');
					var $value = $(this).val();
					$target.val($value);
				}
			});
		});
	}

	/**
	 * Initializes a section toggle controlled by radio inputs.
	 * Adds/removes a class on the closest ancestor section based on which
	 * radio is selected.
	 *
	 * @param {string} containerId  - ID of the radio group container (e.g. "cashType", "taxType")
	 * @param {string} onId         - ID of the radio that activates the section
	 * @param {string} offId        - ID of the radio that deactivates the section
	 * @param {string} sectionSelector - Selector for the ancestor to toggle (default: ".inner-section")
	 * @param {string} activeClass  - Class name to toggle (default: "on")
	 */
	function initSectionToggle(containerId, onId, offId, sectionSelector, activeClass) {
		sectionSelector = sectionSelector || ".inner-section";
		activeClass = activeClass || "on";

		$("#" + containerId + " input").on({
			click : function(){
				var $value = $(this).attr("id");
				var $section = $(this).closest(sectionSelector);

				switch ($value) {
					case onId:
						$section.addClass(activeClass);
					break;
					case offId:
						$section.removeClass(activeClass);
					break;
					default:
						$section.addClass(activeClass);
					break;
				}
			}
		});
	}

	/**
	 * Initializes quantity +/- buttons.
	 * Expects .btn-minus and .btn-plus inside a .btn-quantity container
	 * with an input for the value.
	 */
	function initQuantityButtons() {
		$(".btn-minus").on({
			click : function(){
				var $target = $(this).closest(".btn-quantity").find("input");
				var $value = $target.val();

				var exp = parseInt($value, 10) - 1;
				if(exp <= 0){
					exp = 0;
				}
				$target.val(exp);
			}
		});
		$(".btn-plus").on({
			click : function(){
				var $target = $(this).closest(".btn-quantity").find("input");
				var $value = $target.val();

				var exp = parseInt($value, 10) + 1;
				$target.val(exp);
			}
		});
	}

	return {
		initFileUpload: initFileUpload,
		initSectionToggle: initSectionToggle,
		initQuantityButtons: initQuantityButtons
	};

})(jQuery);
