$(document).ready(function(){
	//Main Visual Swiper
	if ($('.visual_swiper .swiper-container').length) {
		var visualSwiper = new Swiper('.visual_swiper .swiper-container', {
			loop: true,
			pagination: {
				el: '.swiper-pagination',
				type: 'fraction',
			},
			autoplay: {
				delay: 5000,
				disableOnInteraction: false,
			},
		});
	}

	//New Product Swiper
	if ($('.new_swiper .swiper-container').length) {
		var newSwiper = new Swiper('.new_swiper .swiper-container', {
			slidesPerView: 'auto',
		});
	}

	//Recipe Product Swiper
	if ($('.recipe_swiper .swiper-container').length) {
		var recipeSwiper = new Swiper('.recipe_swiper .swiper-container', {
			slidesPerView: 'auto',
		});
	}

	//Related Product Swiper
	if ($('.related_swiper .swiper-container').length) {
		var relatedSwiper = new Swiper('.related_swiper .swiper-container', {
			slidesPerView: 'auto',
		});
	}

	//Content Tab
	/*
	$(".scTab li").on({
		click : function(e){
			e.preventDefault();
			$(this).addClass("on").siblings("li").removeClass("on");
		}
	});
	*/

	//Selectbox
	$("select").on({
		change : function(){
			var selVal = $(this).val();
			$(this).removeClass("default");
			if(selVal == "default"){
				$(this).addClass("default");
			}
		}
	});

	//category menu
	/*
	$(".sub-menu").hide();
	$(".category .menu li>a").click(function(){
		$(this).parent().addClass('on').siblings().removeClass('on');

		var submenu = $(this).next(".sub-menu");
		if( submenu.is(":visible") ){
				submenu.slideUp();
		}else{
				submenu.slideDown();
				submenu.parent().siblings('li').find('.sub-menu').slideUp();
		}
	});
	*/
	$(".category .menu > li > a").on({
		click : function(e){
			e.preventDefault();

			$(this).parent().toggleClass('on').siblings("li").removeClass("on");

			var dropdown = $(this).next(".sub-menu");

			//$con.not(dropdown).removeClass("show");
			//dropdown.toggleClass("show");
			$(".sub-menu").not(dropdown).slideUp(200);

			dropdown.slideToggle(200);
		}
	});

	$(".ico_btm_category").on({
		click : function(e){
			e.preventDefault();
			$(this).closest("li").addClass("on");
			var $target = $(".category-menu-wrap");
			var $html = $("html");
			$target.addClass("active");
			$html.addClass("ovf");
			

			$(".category-menu-wrap .close-menu").off("click").on({
				click : function(e){
					e.preventDefault();
					$(".ico_btm_category").closest("li").removeClass("on");
					$(this).closest(".category-menu-wrap").removeClass("active");
					$html.removeClass("ovf");
				}
			});
		}
	});

	//수량 선택
	$(".btn-minus").on({
		click : function(){
			var $target = $(this).closest(".btn-quantity").find("input");
			if (!$target.length) return;
			var value = parseInt($target.val(), 10);
			if (isNaN(value)) value = 1;

			var exp = value - 1;
			if(exp < 1){
				exp = 1;
			}
			$target.val(exp);
		}
	});
	$(".btn-plus").on({
		click : function(){
			var $target = $(this).closest(".btn-quantity").find("input");
			if (!$target.length) return;
			var value = parseInt($target.val(), 10);
			if (isNaN(value)) value = 0;

			var exp = value + 1;
			$target.val(exp);
		}
	});

	//
	$(".btn_accord").on({
		click : function(){
			$(this).toggleClass("fold");
			var $target = $(this).closest(".accord_wrap").find(".accord_con");
			$target.slideToggle(200);
		}
	});

	$(".layer_close").on({
		click : function(){
			$(this).closest(".layer_pop").fadeOut(200, function(){
				$(this).removeClass("show").removeAttr("style");
			});
		}
	});

	$(document).on('mousedown touchstart focusin', function(e){
		if($(e.target).closest(".layer_box").length === 0) {
			$(".layer_pop").fadeOut(200, function(){
				$(this).removeClass("show").removeAttr("style");
			});
		}
	});

	$(".btn_layer").on({
		click : function(){
			var layer = $(this).data("layer");
			if (!layer) return;
			var $layer = $(layer);
			if (!$layer.length) return;
			$layer.addClass("show");
		}
	});

	$(".file_wrap").each(function(){
		$(this).find('input[type="file"').on({
			change : function(){
				var $target = $(this).closest(".file_wrap").find('input[type="text"]');
				var $value = $(this).val();
				$target.val($value);
			}
		});
	});
});