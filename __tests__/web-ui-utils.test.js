/**
 * @jest-environment jsdom
 */

var WebUIUtils = require('../web/resource/js/ui-utils');

describe('WebUIUtils', function() {
	describe('shouldFixHeader', function() {
		it('returns true when scrollTop is exactly 80', function() {
			expect(WebUIUtils.shouldFixHeader(80)).toBe(true);
		});

		it('returns true when scrollTop is greater than 80', function() {
			expect(WebUIUtils.shouldFixHeader(150)).toBe(true);
			expect(WebUIUtils.shouldFixHeader(1000)).toBe(true);
		});

		it('returns false when scrollTop is less than 80', function() {
			expect(WebUIUtils.shouldFixHeader(0)).toBe(false);
			expect(WebUIUtils.shouldFixHeader(79)).toBe(false);
		});

		it('returns false when scrollTop is 0', function() {
			expect(WebUIUtils.shouldFixHeader(0)).toBe(false);
		});
	});

	describe('getCashReceiptAction', function() {
		it('returns "add" for cash05 (apply)', function() {
			expect(WebUIUtils.getCashReceiptAction('cash05')).toBe('add');
		});

		it('returns "remove" for cash06 (do not apply)', function() {
			expect(WebUIUtils.getCashReceiptAction('cash06')).toBe('remove');
		});

		it('returns "add" for unknown input id (default)', function() {
			expect(WebUIUtils.getCashReceiptAction('cash99')).toBe('add');
			expect(WebUIUtils.getCashReceiptAction('')).toBe('add');
			expect(WebUIUtils.getCashReceiptAction(undefined)).toBe('add');
		});
	});

	describe('getCheckTypeAction', function() {
		it('returns phone:add, business:remove for type01 (individual)', function() {
			var result = WebUIUtils.getCheckTypeAction('type01');
			expect(result.phone).toBe('add');
			expect(result.business).toBe('remove');
		});

		it('returns phone:remove, business:add for type02 (business)', function() {
			var result = WebUIUtils.getCheckTypeAction('type02');
			expect(result.phone).toBe('remove');
			expect(result.business).toBe('add');
		});

		it('defaults to individual for unknown input id', function() {
			var result = WebUIUtils.getCheckTypeAction('type99');
			expect(result.phone).toBe('add');
			expect(result.business).toBe('remove');
		});

		it('defaults to individual for undefined', function() {
			var result = WebUIUtils.getCheckTypeAction(undefined);
			expect(result.phone).toBe('add');
			expect(result.business).toBe('remove');
		});
	});

	describe('getTaxAction', function() {
		it('returns "add" for tax05 (apply)', function() {
			expect(WebUIUtils.getTaxAction('tax05')).toBe('add');
		});

		it('returns "remove" for tax06 (do not apply)', function() {
			expect(WebUIUtils.getTaxAction('tax06')).toBe('remove');
		});

		it('returns "add" for unknown input id (default)', function() {
			expect(WebUIUtils.getTaxAction('tax99')).toBe('add');
			expect(WebUIUtils.getTaxAction('')).toBe('add');
		});
	});
});
