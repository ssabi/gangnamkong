/**
 * @jest-environment jsdom
 */

var $ = require('jquery');
var WebUIUtils = require('../web/resource/js/ui-utils');
var webUIInit = require('../web/resource/js/ui-common');

global.Swiper = function() {};
global.WebUIUtils = WebUIUtils;

describe('Web UI Common - DOM interactions', function() {
	beforeEach(function() {
		document.body.innerHTML = '';
		$(document).off();
		$(window).off();
	});

	describe('Header fixed on scroll', function() {
		beforeEach(function() {
			document.body.innerHTML = '<div id="header"></div>';
			webUIInit($);
		});

		it('adds "fixed" class when scrollTop >= 80', function() {
			var $header = $('#header');
			var origScrollTop = $.fn.scrollTop;
			$.fn.scrollTop = function() {
				if (this[0] === window) return 100;
				return origScrollTop.apply(this, arguments);
			};

			$(window).trigger('scroll');
			expect($header.hasClass('fixed')).toBe(true);

			$.fn.scrollTop = origScrollTop;
		});

		it('removes "fixed" class when scrollTop < 80', function() {
			var $header = $('#header');
			$header.addClass('fixed');

			var origScrollTop = $.fn.scrollTop;
			$.fn.scrollTop = function() {
				if (this[0] === window) return 30;
				return origScrollTop.apply(this, arguments);
			};

			$(window).trigger('scroll');
			expect($header.hasClass('fixed')).toBe(false);

			$.fn.scrollTop = origScrollTop;
		});

		it('keeps "fixed" class at exactly scrollTop 80', function() {
			var $header = $('#header');
			var origScrollTop = $.fn.scrollTop;
			$.fn.scrollTop = function() {
				if (this[0] === window) return 80;
				return origScrollTop.apply(this, arguments);
			};

			$(window).trigger('scroll');
			expect($header.hasClass('fixed')).toBe(true);

			$.fn.scrollTop = origScrollTop;
		});
	});

	describe('Search wrap focus behavior', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="search-wrap"><input type="text" /></div>' +
				'<div class="search-ext" style="display:none;"></div>';
			webUIInit($);
		});

		it('adds "ext" class on input focus', function() {
			$('.search-wrap input').trigger('focusin');
			expect($('.search-wrap').hasClass('ext')).toBe(true);
		});
	});

	describe('Wishlist heart toggle', function() {
		beforeEach(function() {
			document.body.innerHTML = '<button class="ico-heart"></button>';
			webUIInit($);
		});

		it('toggles "on" class on click', function() {
			var $heart = $('.ico-heart');
			expect($heart.hasClass('on')).toBe(false);

			$heart.trigger('click');
			expect($heart.hasClass('on')).toBe(true);

			$heart.trigger('click');
			expect($heart.hasClass('on')).toBe(false);
		});
	});

	describe('Left menu click', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<ul class="left-menu">' +
					'<li class="on">Menu 1</li>' +
					'<li>Menu 2</li>' +
					'<li>Menu 3</li>' +
				'</ul>';
			webUIInit($);
		});

		it('activates clicked item and deactivates others', function() {
			var $items = $('.left-menu li');
			expect($items.eq(0).hasClass('on')).toBe(true);

			$items.eq(1).trigger('click');
			expect($items.eq(0).hasClass('on')).toBe(false);
			expect($items.eq(1).hasClass('on')).toBe(true);
			expect($items.eq(2).hasClass('on')).toBe(false);
		});

		it('allows re-clicking the same item', function() {
			var $items = $('.left-menu li');
			$items.eq(0).trigger('click');
			expect($items.eq(0).hasClass('on')).toBe(true);
		});
	});

	describe('Accordion toggle', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="accordion"><a href="#" class="accor-down">Toggle</a></div>' +
				'<div class="accordion-content">Content</div>';
			webUIInit($);
		});

		it('toggles "on" class on accordion link click', function() {
			var $link = $('.accordion > a.accor-down');
			expect($link.hasClass('on')).toBe(false);

			$link.trigger('click');
			expect($link.hasClass('on')).toBe(true);
		});
	});

	describe('File input change handler', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="file-wrap">' +
					'<input type="text" />' +
					'<input type="file" />' +
				'</div>';
			webUIInit($);
		});

		it('copies file input value to text input on change', function() {
			var $fileInput = $('.file-wrap input[type="file"]');
			var $textInput = $('.file-wrap input[type="text"]');

			Object.defineProperty($fileInput[0], 'value', {
				get: function() { return 'C:\\fakepath\\test.jpg'; },
				configurable: true
			});
			$fileInput.trigger('change');

			expect($textInput.val()).toBe('C:\\fakepath\\test.jpg');
		});
	});

	describe('Cash receipt type switching', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div id="cashType">' +
					'<div class="inner-section">' +
						'<input type="radio" id="cash05" name="cashType" />' +
						'<input type="radio" id="cash06" name="cashType" />' +
					'</div>' +
				'</div>';
			webUIInit($);
		});

		it('adds "on" class when cash05 is clicked', function() {
			$('#cash05').trigger('click');
			expect($('.inner-section').hasClass('on')).toBe(true);
		});

		it('removes "on" class when cash06 is clicked', function() {
			$('.inner-section').addClass('on');
			$('#cash06').trigger('click');
			expect($('.inner-section').hasClass('on')).toBe(false);
		});
	});

	describe('Individual/business type selection', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div id="chkType">' +
					'<input type="radio" id="type01" name="chkType" />' +
					'<input type="radio" id="type02" name="chkType" />' +
				'</div>' +
				'<div class="type-individual"></div>' +
				'<div class="type-business"></div>';
			webUIInit($);
		});

		it('shows individual, hides business when type01 clicked', function() {
			$('#type01').trigger('click');
			expect($('.type-individual').hasClass('show')).toBe(true);
			expect($('.type-business').hasClass('show')).toBe(false);
		});

		it('shows business, hides individual when type02 clicked', function() {
			$('#type02').trigger('click');
			expect($('.type-individual').hasClass('show')).toBe(false);
			expect($('.type-business').hasClass('show')).toBe(true);
		});
	});

	describe('Tax invoice type switching', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div id="taxType">' +
					'<div class="inner-section">' +
						'<input type="radio" id="tax05" name="taxType" />' +
						'<input type="radio" id="tax06" name="taxType" />' +
					'</div>' +
				'</div>';
			webUIInit($);
		});

		it('adds "on" class when tax05 is clicked', function() {
			$('#tax05').trigger('click');
			expect($('.inner-section').hasClass('on')).toBe(true);
		});

		it('removes "on" class when tax06 is clicked', function() {
			$('.inner-section').addClass('on');
			$('#tax06').trigger('click');
			expect($('.inner-section').hasClass('on')).toBe(false);
		});
	});
});
