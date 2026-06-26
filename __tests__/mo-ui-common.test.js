/**
 * @jest-environment jsdom
 */

var $ = require('jquery');
var MoUIUtils = require('../mo/resource/js/ui-utils');
var moUIInit = require('../mo/resource/js/ui-common');

global.Swiper = function() {};
global.MoUIUtils = MoUIUtils;

describe('Mobile UI Common - DOM interactions', function() {
	beforeEach(function() {
		document.body.innerHTML = '';
		$(document).off();
		$(window).off();
	});

	describe('Selectbox default class', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<select class="default">' +
					'<option value="default">Select</option>' +
					'<option value="option1">Option 1</option>' +
					'<option value="option2">Option 2</option>' +
				'</select>';
			moUIInit($);
		});

		it('removes "default" class when a non-default value is selected', function() {
			var $select = $('select');
			$select.val('option1').trigger('change');
			expect($select.hasClass('default')).toBe(false);
		});

		it('keeps "default" class when default value is re-selected', function() {
			var $select = $('select');
			$select.val('default').trigger('change');
			expect($select.hasClass('default')).toBe(true);
		});

		it('removes then re-adds "default" class on reset', function() {
			var $select = $('select');
			$select.val('option1').trigger('change');
			expect($select.hasClass('default')).toBe(false);

			$select.val('default').trigger('change');
			expect($select.hasClass('default')).toBe(true);
		});
	});

	describe('Category menu toggle', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="category">' +
					'<ul class="menu">' +
						'<li><a href="#">Category 1</a><div class="sub-menu" style="display:none;">Sub 1</div></li>' +
						'<li><a href="#">Category 2</a><div class="sub-menu" style="display:none;">Sub 2</div></li>' +
					'</ul>' +
				'</div>';
			moUIInit($);
		});

		it('toggles "on" class on category click', function() {
			var $firstLink = $('.category .menu > li > a').eq(0);
			$firstLink.trigger('click');
			expect($firstLink.parent().hasClass('on')).toBe(true);
		});

		it('removes "on" from sibling when another category is clicked', function() {
			var $links = $('.category .menu > li > a');
			$links.eq(0).trigger('click');
			expect($links.eq(0).parent().hasClass('on')).toBe(true);

			$links.eq(1).trigger('click');
			expect($links.eq(0).parent().hasClass('on')).toBe(false);
			expect($links.eq(1).parent().hasClass('on')).toBe(true);
		});

		it('toggles off when same category clicked again', function() {
			var $link = $('.category .menu > li > a').eq(0);
			$link.trigger('click');
			expect($link.parent().hasClass('on')).toBe(true);

			$link.trigger('click');
			expect($link.parent().hasClass('on')).toBe(false);
		});
	});

	describe('Category menu open/close', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<ul><li><a href="#" class="ico_btm_category">Category</a></li></ul>' +
				'<div class="category-menu-wrap"><a href="#" class="close-menu">Close</a></div>';
			moUIInit($);
		});

		it('opens category menu and adds "active" class', function() {
			$('.ico_btm_category').trigger('click');
			expect($('.category-menu-wrap').hasClass('active')).toBe(true);
		});

		it('adds "ovf" class to html on open', function() {
			$('.ico_btm_category').trigger('click');
			expect($('html').hasClass('ovf')).toBe(true);
		});

		it('adds "on" class to parent li', function() {
			$('.ico_btm_category').trigger('click');
			expect($('.ico_btm_category').closest('li').hasClass('on')).toBe(true);
		});

		it('closes menu when close button is clicked', function() {
			$('.ico_btm_category').trigger('click');
			$('.close-menu').trigger('click');
			expect($('.category-menu-wrap').hasClass('active')).toBe(false);
			expect($('html').hasClass('ovf')).toBe(false);
		});
	});

	describe('Quantity buttons', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="btn-quantity">' +
					'<button class="btn-minus">-</button>' +
					'<input type="text" value="3" />' +
					'<button class="btn-plus">+</button>' +
				'</div>';
			moUIInit($);
		});

		it('decrements quantity on minus click', function() {
			$('.btn-minus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('2');
		});

		it('increments quantity on plus click', function() {
			$('.btn-plus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('4');
		});

		it('does not go below 0', function() {
			$('.btn-quantity input').val('0');
			$('.btn-minus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('0');
		});

		it('handles increment from 0', function() {
			$('.btn-quantity input').val('0');
			$('.btn-plus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('1');
		});

		it('handles multiple increments', function() {
			$('.btn-quantity input').val('0');
			$('.btn-plus').trigger('click');
			$('.btn-plus').trigger('click');
			$('.btn-plus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('3');
		});

		it('handles multiple decrements', function() {
			$('.btn-quantity input').val('5');
			$('.btn-minus').trigger('click');
			$('.btn-minus').trigger('click');
			expect($('.btn-quantity input').val()).toBe('3');
		});
	});

	describe('Accordion fold/unfold', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="accord_wrap">' +
					'<button class="btn_accord">Toggle</button>' +
					'<div class="accord_con">Content</div>' +
				'</div>';
			moUIInit($);
		});

		it('toggles "fold" class on button click', function() {
			var $btn = $('.btn_accord');
			expect($btn.hasClass('fold')).toBe(false);

			$btn.trigger('click');
			expect($btn.hasClass('fold')).toBe(true);

			$btn.trigger('click');
			expect($btn.hasClass('fold')).toBe(false);
		});
	});

	describe('Layer popup', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<button class="btn_layer" data-layer="#testLayer">Open</button>' +
				'<div id="testLayer" class="layer_pop">' +
					'<div class="layer_box">' +
						'<button class="layer_close">Close</button>' +
						'<p>Content</p>' +
					'</div>' +
				'</div>';
			moUIInit($);
		});

		it('adds "show" class to layer popup on open', function() {
			$('.btn_layer').trigger('click');
			expect($('#testLayer').hasClass('show')).toBe(true);
		});
	});

	describe('File input change handler', function() {
		beforeEach(function() {
			document.body.innerHTML =
				'<div class="file_wrap">' +
					'<input type="text" />' +
					'<input type="file" />' +
				'</div>';
			moUIInit($);
		});

		it('copies file input value to text input on change', function() {
			var $fileInput = $('.file_wrap input[type="file"]');
			var $textInput = $('.file_wrap input[type="text"]');

			Object.defineProperty($fileInput[0], 'value', {
				get: function() { return 'C:\\fakepath\\document.pdf'; },
				configurable: true
			});
			$fileInput.trigger('change');

			expect($textInput.val()).toBe('C:\\fakepath\\document.pdf');
		});
	});
});
