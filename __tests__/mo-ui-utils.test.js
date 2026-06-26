/**
 * @jest-environment jsdom
 */

var MoUIUtils = require('../mo/resource/js/ui-utils');

describe('MoUIUtils', function() {
	describe('isDefaultSelect', function() {
		it('returns true when value is "default"', function() {
			expect(MoUIUtils.isDefaultSelect('default')).toBe(true);
		});

		it('returns false for a non-default value', function() {
			expect(MoUIUtils.isDefaultSelect('option1')).toBe(false);
			expect(MoUIUtils.isDefaultSelect('')).toBe(false);
		});

		it('returns false for undefined', function() {
			expect(MoUIUtils.isDefaultSelect(undefined)).toBe(false);
		});

		it('returns false for null', function() {
			expect(MoUIUtils.isDefaultSelect(null)).toBe(false);
		});

		it('is case-sensitive', function() {
			expect(MoUIUtils.isDefaultSelect('Default')).toBe(false);
			expect(MoUIUtils.isDefaultSelect('DEFAULT')).toBe(false);
		});
	});

	describe('calculateQuantity', function() {
		describe('minus operation', function() {
			it('decrements by 1', function() {
				expect(MoUIUtils.calculateQuantity('5', 'minus')).toBe(4);
			});

			it('clamps to 0 when result would be negative', function() {
				expect(MoUIUtils.calculateQuantity('0', 'minus')).toBe(0);
			});

			it('clamps to 0 from 1', function() {
				expect(MoUIUtils.calculateQuantity('1', 'minus')).toBe(0);
			});

			it('handles string number input', function() {
				expect(MoUIUtils.calculateQuantity('10', 'minus')).toBe(9);
			});

			it('treats non-numeric input as 0', function() {
				expect(MoUIUtils.calculateQuantity('abc', 'minus')).toBe(0);
				expect(MoUIUtils.calculateQuantity('', 'minus')).toBe(0);
			});
		});

		describe('plus operation', function() {
			it('increments by 1', function() {
				expect(MoUIUtils.calculateQuantity('5', 'plus')).toBe(6);
			});

			it('increments from 0', function() {
				expect(MoUIUtils.calculateQuantity('0', 'plus')).toBe(1);
			});

			it('handles string number input', function() {
				expect(MoUIUtils.calculateQuantity('99', 'plus')).toBe(100);
			});

			it('treats non-numeric input as 0 and increments to 1', function() {
				expect(MoUIUtils.calculateQuantity('abc', 'plus')).toBe(1);
				expect(MoUIUtils.calculateQuantity('', 'plus')).toBe(1);
			});
		});

		describe('unknown operation', function() {
			it('returns the current value unchanged', function() {
				expect(MoUIUtils.calculateQuantity('5', 'unknown')).toBe(5);
			});

			it('returns 0 for non-numeric input', function() {
				expect(MoUIUtils.calculateQuantity('abc', 'unknown')).toBe(0);
			});
		});
	});
});
