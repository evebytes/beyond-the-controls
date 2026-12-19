//# sourceURL=device_PhonePortrait/page597.js

if (window.VarCurrentView) VarCurrentView.set('PhonePortrait');
function init_PhonePortrait() {
	if ( rcdObj.view != 'PhonePortrait' ) return;
	if (!isOPAPub() || isLOPopup()) window.init_page();
	preload(rcdObj['preload_'+rcdObj.view]);
}
function defineFuncs_PhonePortrait() {
	if ( rcdObj.view != 'PhonePortrait' ) return;
	try {
		if ( window.initGEV ) {
			initGEV(0, swipeLeft, swipeRight);
		}
	}
	catch ( e ) { if ( window.console ) window.console.log(e); }

}
textbutton619.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div id=\"tobj619inner\"><svg viewBox=\"0 0 29 19\" preserveAspectRatio=\"none\" focusable=\"false\" style=\"pointer-events: none; left: 0px; top: 0px; width: 100%; height: 100%; position: absolute;\" aria-hidden=\"true\"><g transform=\"translate(14.5 9.5)\" style=\"\">\n	<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity:0;filter:alpha(opacity=0); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100); pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n	<pattern id=\"SVGID_597_876\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEzElEQVR4AXRVTUuVWxR+1lZT+xj0AUFBkBdS06N9jaImERFRVIMGF6JhTfoDEY2iPxA0yVk4EwwHigp+mzjQrpxz9HhEQW4ITiwQ9HjO0Xff51kevd3Bfc9e79rP2ms9a+/9rr1P+Pjx45+9vb0bQ0NDcXh4OI6MjMTR0dE4NjYWx8fHXSYmJqJkcnIy/i7fvv2LJyYm3Ud+ihtjrHjENzI84tx9fb0byhcaGho+pVKpU42NjWhsakRTUxOamy/j8mVJC1pbW13og9ZUCtKpVBva2trYlxzYUhxvRUtLy754PDmam8nbBPEz9lRDwx+fQm1t7Ukzg5khWECoogTiUNGyE/sY+zU1Naivr8PRo0dRV1cH4VDxdR/5UszIR7tRQgWbBcbUngzgoBkdaDANwmBGDEBkCjILqKmtwfHjxzE1NYWnT5/6ap48eYLp6WkcO3YMR44cgZJaqILR32PJY2ZwO21GfvBxZWaAt1BxMFjw+SCYcWX1+PH3D86yDnfv3gVrAPl8Hn19fbhz5w64W1hdXUUdd0D+ZoyviDDUD7SBwn4AHzOBACqKeSIzAxB8Bel0GpcuXUKpVMLAwABijIcyOzuLEydOeC1kMhn3NwuMNZgZcDB5WZiYCsHMfJDKNYxmAjPjIPy5ceMGTp8+7d/x1atX2Nrawu7uLsq7ZbS3t2N9fR3nz5/H9evXkSQJGAoLgPmP2kwvR2Z2yAs9xDAz6CdczaLp6elRF4ODg+BxwNraGu7fv4+9vT0GB19xCOZbbWaQfw3jDAGEqLyovUFPiBxhgyeKJhsI1HyrPnz4gDNnzuDq1au4cuUKOjs7wbOKly9f4qBYtN08Dr4b8vekpIokpgIVjL9o8CdYpBaSQULojZ4iXVpa8kKSbY9b9+zZM7x//x5fvnyBEsgHJASf+vp6LC4u+mQIK1b19sUqluDQ/P2fl+ai76NDXSgUfMxYQLK9ffsWL168wLt379DV1eVJOEfIr5mXgXw84H9egXUIF2U5dBKIXq1v3rzBxsYGVJlk928o0s8dn3Hr1i08f/4cc3Nz+P79L/fThMrlXTKJlarSOF+PFdxfqXIwNa1q7HHptKlCHz9+TFvEgwcPwA7MjCqiuqoa/f39OHfuHG7fvo179+65Xf6qaiUhkdu8L6CMFF8pR9yU0BBjQshZMmmktypTZ1FVe/bsWejMVldXo6qqym+ijo4ObG9v+ypnZmZ8UiRgEwEZyQGQ07n5YibWPKgINCgRSiKD6EhcKpV5saeQy+WwubmJa9euObGZudYKVa0quPb2Nv8kCeNIICYqcVX4adGQb288XN2+Q9QIJSo5ZWdnBxcvXnRC/gXi4cOH/CdqxqNHj/z8FotFXLhwAQX6eSxjlDghL9daSSzu/YUEckPkCR0V4I40JpSoIAmPSqlc8pvo5s2b+Nr91Quru7vbv6e2t1wuH/Lsx0bH+I1HebhmhGJx5xfzceGcBck1cJiMVmGRaFLSIi/sFFDYLmCHR0k44e2UMFaiWBfiyISyJUygPiGKxeKvsLKy8jqbzfxcyi8hl19EbjGHhYUF5OYXMJ+dR3Y+C44jy8s8w4tfR0eSzqSRlo1yoDPZDH2zmGfMPDmch7WgCyO/mKd/+ufy8vLrfwAAAP//mmTWkgAAAAZJREFUAwBgX9xKUSDXfQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_876&quot;); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100); pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n	<g transform=\"translate(14.5 9.5)\">\n		<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100);\">\n			<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n		</text>\n	</g>\n</svg></div>",
	cssText:	"visibility: inherit; position: absolute; left: 24px; top: 727px; width: 29px; height: 19px; z-index: 18; cursor: pointer; overflow: visible; pointer-events: none;",
	cssClasses:	"",
	id:		"619",
	htmlId:		"tobj619",
	bInsAnc:	false,
	cwObj:		{
		"name":	"Cancel",
		"overEnabled":	true,
		"downEnabled":	true,
		"visitedEnabled":	false,
		"selectedEnabled":	false,
		"arChld":
	[
		{ type: 6, on:2, delay:0, name:'OnMClkCancTestSurv',action:16,condition:true,actItem:function(cbFn, actObj) { cancelTest();
		if ( typeof cbFn == 'function' ) cbFn(); } }
	]
	},
	objData:	{"a":[4,33591392,0,[24,727,29,19]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":50,"y":75,"width":60,"height":40},"bTriggerScreenRdrOnShow":false,"svgDataNormal":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_876\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEzElEQVR4AXRVTUuVWxR+1lZT+xj0AUFBkBdS06N9jaImERFRVIMGF6JhTfoDEY2iPxA0yVk4EwwHigp+mzjQrpxz9HhEQW4ITiwQ9HjO0Xff51kevd3Bfc9e79rP2ms9a+/9rr1P+Pjx45+9vb0bQ0NDcXh4OI6MjMTR0dE4NjYWx8fHXSYmJqJkcnIy/i7fvv2LJyYm3Ud+ihtjrHjENzI84tx9fb0byhcaGho+pVKpU42NjWhsakRTUxOamy/j8mVJC1pbW13og9ZUCtKpVBva2trYlxzYUhxvRUtLy754PDmam8nbBPEz9lRDwx+fQm1t7Ukzg5khWECoogTiUNGyE/sY+zU1Naivr8PRo0dRV1cH4VDxdR/5UszIR7tRQgWbBcbUngzgoBkdaDANwmBGDEBkCjILqKmtwfHjxzE1NYWnT5/6ap48eYLp6WkcO3YMR44cgZJaqILR32PJY2ZwO21GfvBxZWaAt1BxMFjw+SCYcWX1+PH3D86yDnfv3gVrAPl8Hn19fbhz5w64W1hdXUUdd0D+ZoyviDDUD7SBwn4AHzOBACqKeSIzAxB8Bel0GpcuXUKpVMLAwABijIcyOzuLEydOeC1kMhn3NwuMNZgZcDB5WZiYCsHMfJDKNYxmAjPjIPy5ceMGTp8+7d/x1atX2Nrawu7uLsq7ZbS3t2N9fR3nz5/H9evXkSQJGAoLgPmP2kwvR2Z2yAs9xDAz6CdczaLp6elRF4ODg+BxwNraGu7fv4+9vT0GB19xCOZbbWaQfw3jDAGEqLyovUFPiBxhgyeKJhsI1HyrPnz4gDNnzuDq1au4cuUKOjs7wbOKly9f4qBYtN08Dr4b8vekpIokpgIVjL9o8CdYpBaSQULojZ4iXVpa8kKSbY9b9+zZM7x//x5fvnyBEsgHJASf+vp6LC4u+mQIK1b19sUqluDQ/P2fl+ai76NDXSgUfMxYQLK9ffsWL168wLt379DV1eVJOEfIr5mXgXw84H9egXUIF2U5dBKIXq1v3rzBxsYGVJlk928o0s8dn3Hr1i08f/4cc3Nz+P79L/fThMrlXTKJlarSOF+PFdxfqXIwNa1q7HHptKlCHz9+TFvEgwcPwA7MjCqiuqoa/f39OHfuHG7fvo179+65Xf6qaiUhkdu8L6CMFF8pR9yU0BBjQshZMmmktypTZ1FVe/bsWejMVldXo6qqym+ijo4ObG9v+ypnZmZ8UiRgEwEZyQGQ07n5YibWPKgINCgRSiKD6EhcKpV5saeQy+WwubmJa9euObGZudYKVa0quPb2Nv8kCeNIICYqcVX4adGQb288XN2+Q9QIJSo5ZWdnBxcvXnRC/gXi4cOH/CdqxqNHj/z8FotFXLhwAQX6eSxjlDghL9daSSzu/YUEckPkCR0V4I40JpSoIAmPSqlc8pvo5s2b+Nr91Quru7vbv6e2t1wuH/Lsx0bH+I1HebhmhGJx5xfzceGcBck1cJiMVmGRaFLSIi/sFFDYLmCHR0k44e2UMFaiWBfiyISyJUygPiGKxeKvsLKy8jqbzfxcyi8hl19EbjGHhYUF5OYXMJ+dR3Y+C44jy8s8w4tfR0eSzqSRlo1yoDPZDH2zmGfMPDmch7WgCyO/mKd/+ufy8vLrfwAAAP//mmTWkgAAAAZJREFUAwBgX9xKUSDXfQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_876&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateNormal":{"outlineWidth":0},"svgDataOver":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_878\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEz0lEQVR4AWRVS09TWxT+1i7PalRI1KiJURwoLa2JP0EH/gFNvBNMfMTEGB0QSJgwYAIBJpAYAgTiZcIEhgwYQIFyh0xoKfQGQiABEsiVRwTKo+fcb622cLm259vrsdf+1tr7rHOO6+rq+mN0dPSf8fFxf2Jiwo/FYv7k5KQ/NTXlT09PG+LxuK+YmZnxL+GvCzsen7GYeDy3Zmp6ynhikzE/NhEzbs2j+VxVVdX3SE2k8vHjx3jy5AmqiVB1NULhEBFGTU0NEUYkEjlHNBpBNBpFNKLI+6M1nK9BOKwIIxRShMhXbbzKzzWVjx5VfXelpaUV4gQieTgHUUDghD5H6QLUHYqKilBeXo5g8AquXr2KK5RltNXvxEEIp2tNiq0xmxwi5CJKSssqnEjOoAKRC92CaTvwT6LyoCYLYnV1FYODg+jo6MCPP39gbW2NRQStmIArJFYe6i4vySOm0wbIyEEd0AWccAxgdr0IgQs4I93d3UVjYyN6e3uxsLCA7e1tLC4uoqenx/w7OzsoDwYRYLwIE0IgQjhyqAR1lYQToaEOgBU4QBf8B3qcm5ubaGtrQzabxYcPH0xXW/Ht2zfwFqG9vR0aV1ZWBhHAOaEkwB8dIpLzAczDQUQsAAJQzUNQXFwE3/fBjrPdFhcXY2RkBCcnJ1aAFnHnzh00NTXh+vXrFqfxeo9FhDyXQXZekksK+wnAywD+qGuSVCpFA/j48SM+f/6M/f199Pf3m09E4Hme6e/evTM5Pz/PYovPacxpAwl5qcrzBESEoASlT6hNXe8Pn1/b5b1793D37l28efMGKysrGB4ehojYkfmeD91xkPdU4wOBAHzA5kXyfOJDkPvpyfMIc4aNhRkaIs4aRndMEx7v6dOnT/Hy5UvMzs6CLxM4FwB5ddp2uLW1RZskBafN6EAfFODxsgJ1/Q6fxXi4efMmTk9PbdrnmPWyeP78OZ49e4axsTHMzc1BnB2Yxd2+fZvr/Dw9F1y6fLMYLVQ0Qc5BjTbseLJZzxIcHh5aZzqS61Fqs7x+/RoPHz7E0NAQNjY2sL6+Do178eKFNVmOwajIVeDO2U4JcirD2Kmqm49xusNwOKwuDAwMmLTEjBMRvH//HteuXUN3dzf6+vpsPhQK4ezsFIXiClxcwgQWAu6Uinko9bJmZEb6zs7OICL4+vUr9vb20NzcbDsOsFE0eUlJCV69emWPkO5S40QEZ6dZsB9BCpCJrDoSdGgRtlOaDODBqpNhnko6NeDo6Mg6s76+HplMBp2dnWhoaDiH7lCLUJ92cCZzTAZysaM5gsR6EWaxAOR2quT/h+d7FuixAE1cUVmJ1tZWfPr0CdX8Ct26dYtfkpA9vy0tLbhxowIZFuix0TxNyHXKqetVXoBJC0ZhUiXOFzExH35982TYTJr8/v37eFv7FnV1daitrcWDBw+g/kzmyBrIZzy0YHKoBG3l9Gn71Ll1uOPj4x2tzCbp1AkLYqXq99RHkiztU97jDI/44PAAv34d4ICFZHiceu8L63Stxqr0mEhlbo4bIIfmc8vLy1+SycTPdPpvpBfT/IIsIrWQQoqvM32lKZKJJJKJBBJ8JhMqDXN5e47PagJz9FlcMon5+SRSqXkiRb4F+xql02mN+bm0tPTlXwAAAP//Yx79SwAAAAZJREFUAwDOxthMg1laBQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_878&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateOver":{"outlineWidth":0},"svgDataDown":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_880\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEsklEQVR4AWRVSWtUWRT+zq3YGUrRREV3SgkONQQScOtC6CwUcSGovXEnbvw1ggtx50ptXIgDtGBihl4FEsirSiohgZBVyNRZJFUVKvVuf9+pSpTuV/e8M3/nnju8Ci9evPjjy5cv29+/f4+jo6NxbGws/vjxI46Pj8eJiQmnycnJKJqamoq/0t+/6pNTHjPZyRmfGHecMWKNjY06tuqoXsjlci9LpeLAtWvXILp+/Tpu5G8gn88jX8ijWCiiWCyiVCo5DYoPDmKQVBJJJxVLRY8rFEsoFAoo5AsQxg3iCVPYzBnIXcm9DN3d3f1mAWaGEEKbrKOTh2AwknhXVxd6enuR7evDyZNZ9PVl0Utd9uPcACjWmGOhjWcWYGZO3b/19EtzJSjInTIZBKIks4BMyBC8j0X6sLGxgW/fvuH9+z/J/8Lm5qbbVVw5wTIw5hAFoVPI9WMZtAMwBlGkYgihTWYGDoRMcND9/X28fv0anz9/xtraGnZ3d51/+vTJ7Xt7ex5ngeU8sc2DBRCSWMSjwDfkoQGg3nkZ/MdEJaiDnZ0dvH37Fmma4u7du3j27NkxPXjwACdOnMC7d++guN7eHmL9LIQAgIVhRtEADq9lRonEN8joMHKD9gp8Pnz4gJ6eHtd5onF4eMgJtNBqtTAwMIAnT54gm81CcQz3OKgEwQz8GWDmL+cBlJ3AR7IUBnB4B6urqzAz7/D+/fvQMvPoe7CZsXhKGbhz547HKb6LndMFEE9cBD3UxYJeFkG/dUhyRKQWuD+zs7Pe5blz53D27Fncvn0b6+vr4D1G4DopJsboHfMmYGZmBplMgBnxogFok1mbg08AjVEG2cDHudEKggbs8sBkMhk6gLSVIpe7gps3b2JpaYkFZj3GnXxpOxRvZtQ4OoySDzUngUUj2Jbk/xC7ZQenT5/2PZSTkb6cQ0PDuHr1Kqanp7GysnJcWHvc398Pda74/1FnEqFdkHAcP4NU0PygDA8P4+DgwE+mljPGlKApbt26hYsXL4KfTmxvb2NrawuNRgNDQ0OeRwRCE5TDcck5XGSnzj0gsjMnN0U0m01cvnyZRSK+fv3q1hA4T8aZtQ+XTu3Hjx+hw6VcxTebhyCgU+SaMpwqS0ogStCMiMpBIw3+5ksAuho0QXdRp/bNmzfesfZYxbWH6lhx6lJxim+1VJTIKkISFgvQRRvfnLZPiCI5A+SM/Ai0xehLprv46NEj71x38dWrVzgidagJPH782E9wg1uhIikBOARH7HYx6TL48ipIiriTwnzvIlppC7V6DadOncTTp09x7949XLp0CWfOnHGuL5TsWf4B1Bt1nvAWoVJfTsdKWZDVjmV6gpSUBdIjh7h32glmkq5KrVZHvV7H+fPnMfL7CB4+fIiRkRFcuHDB7Q36FBeFxZwokgxOQJwkH2si8GT+Qzu8KIvp+yo5ZVJKXcmpEqg3D5u+3Pu1Gvb5ga/xT6Bx0OCVaiKlP+WExSN5VI647KSjGqoXeM+eJ0mys7i4iGp1EQsLC5ifnydVUKlUUK6UUU7KSMoJkjnRHJJkDnNJ4pTMzVFPnMq0lctlVMoVVCrzxJh3vGq1iupiVTE7y8vLz/8FAAD//3ji2OsAAAAGSURBVAMAlujZRzH6/msAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_880&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateDown":{"outlineWidth":0},"svgDataDisabled":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 0.6; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_882\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEzElEQVR4AXRVTUuVWxR+1lZT+xj0AUFBkBdS06N9jaImERFRVIMGF6JhTfoDEY2iPxA0yVk4EwwHigp+mzjQrpxz9HhEQW4ITiwQ9HjO0Xff51kevd3Bfc9e79rP2ms9a+/9rr1P+Pjx45+9vb0bQ0NDcXh4OI6MjMTR0dE4NjYWx8fHXSYmJqJkcnIy/i7fvv2LJyYm3Ud+ihtjrHjENzI84tx9fb0byhcaGho+pVKpU42NjWhsakRTUxOamy/j8mVJC1pbW13og9ZUCtKpVBva2trYlxzYUhxvRUtLy754PDmam8nbBPEz9lRDwx+fQm1t7Ukzg5khWECoogTiUNGyE/sY+zU1Naivr8PRo0dRV1cH4VDxdR/5UszIR7tRQgWbBcbUngzgoBkdaDANwmBGDEBkCjILqKmtwfHjxzE1NYWnT5/6ap48eYLp6WkcO3YMR44cgZJaqILR32PJY2ZwO21GfvBxZWaAt1BxMFjw+SCYcWX1+PH3D86yDnfv3gVrAPl8Hn19fbhz5w64W1hdXUUdd0D+ZoyviDDUD7SBwn4AHzOBACqKeSIzAxB8Bel0GpcuXUKpVMLAwABijIcyOzuLEydOeC1kMhn3NwuMNZgZcDB5WZiYCsHMfJDKNYxmAjPjIPy5ceMGTp8+7d/x1atX2Nrawu7uLsq7ZbS3t2N9fR3nz5/H9evXkSQJGAoLgPmP2kwvR2Z2yAs9xDAz6CdczaLp6elRF4ODg+BxwNraGu7fv4+9vT0GB19xCOZbbWaQfw3jDAGEqLyovUFPiBxhgyeKJhsI1HyrPnz4gDNnzuDq1au4cuUKOjs7wbOKly9f4qBYtN08Dr4b8vekpIokpgIVjL9o8CdYpBaSQULojZ4iXVpa8kKSbY9b9+zZM7x//x5fvnyBEsgHJASf+vp6LC4u+mQIK1b19sUqluDQ/P2fl+ai76NDXSgUfMxYQLK9ffsWL168wLt379DV1eVJOEfIr5mXgXw84H9egXUIF2U5dBKIXq1v3rzBxsYGVJlk928o0s8dn3Hr1i08f/4cc3Nz+P79L/fThMrlXTKJlarSOF+PFdxfqXIwNa1q7HHptKlCHz9+TFvEgwcPwA7MjCqiuqoa/f39OHfuHG7fvo179+65Xf6qaiUhkdu8L6CMFF8pR9yU0BBjQshZMmmktypTZ1FVe/bsWejMVldXo6qqym+ijo4ObG9v+ypnZmZ8UiRgEwEZyQGQ07n5YibWPKgINCgRSiKD6EhcKpV5saeQy+WwubmJa9euObGZudYKVa0quPb2Nv8kCeNIICYqcVX4adGQb288XN2+Q9QIJSo5ZWdnBxcvXnRC/gXi4cOH/CdqxqNHj/z8FotFXLhwAQX6eSxjlDghL9daSSzu/YUEckPkCR0V4I40JpSoIAmPSqlc8pvo5s2b+Nr91Quru7vbv6e2t1wuH/Lsx0bH+I1HebhmhGJx5xfzceGcBck1cJiMVmGRaFLSIi/sFFDYLmCHR0k44e2UMFaiWBfiyISyJUygPiGKxeKvsLKy8jqbzfxcyi8hl19EbjGHhYUF5OYXMJ+dR3Y+C44jy8s8w4tfR0eSzqSRlo1yoDPZDH2zmGfMPDmch7WgCyO/mKd/+ufy8vLrfwAAAP//mmTWkgAAAAZJREFUAwBgX9xKUSDXfQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_882&quot;); fill-rule: nonzero; opacity: 0.6; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateDisabled":{"outlineWidth":0},"svgDataVisited":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_884\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEzElEQVR4AXRVTUuVWxR+1lZT+xj0AUFBkBdS06N9jaImERFRVIMGF6JhTfoDEY2iPxA0yVk4EwwHigp+mzjQrpxz9HhEQW4ITiwQ9HjO0Xff51kevd3Bfc9e79rP2ms9a+/9rr1P+Pjx45+9vb0bQ0NDcXh4OI6MjMTR0dE4NjYWx8fHXSYmJqJkcnIy/i7fvv2LJyYm3Ud+ihtjrHjENzI84tx9fb0byhcaGho+pVKpU42NjWhsakRTUxOamy/j8mVJC1pbW13og9ZUCtKpVBva2trYlxzYUhxvRUtLy754PDmam8nbBPEz9lRDwx+fQm1t7Ukzg5khWECoogTiUNGyE/sY+zU1Naivr8PRo0dRV1cH4VDxdR/5UszIR7tRQgWbBcbUngzgoBkdaDANwmBGDEBkCjILqKmtwfHjxzE1NYWnT5/6ap48eYLp6WkcO3YMR44cgZJaqILR32PJY2ZwO21GfvBxZWaAt1BxMFjw+SCYcWX1+PH3D86yDnfv3gVrAPl8Hn19fbhz5w64W1hdXUUdd0D+ZoyviDDUD7SBwn4AHzOBACqKeSIzAxB8Bel0GpcuXUKpVMLAwABijIcyOzuLEydOeC1kMhn3NwuMNZgZcDB5WZiYCsHMfJDKNYxmAjPjIPy5ceMGTp8+7d/x1atX2Nrawu7uLsq7ZbS3t2N9fR3nz5/H9evXkSQJGAoLgPmP2kwvR2Z2yAs9xDAz6CdczaLp6elRF4ODg+BxwNraGu7fv4+9vT0GB19xCOZbbWaQfw3jDAGEqLyovUFPiBxhgyeKJhsI1HyrPnz4gDNnzuDq1au4cuUKOjs7wbOKly9f4qBYtN08Dr4b8vekpIokpgIVjL9o8CdYpBaSQULojZ4iXVpa8kKSbY9b9+zZM7x//x5fvnyBEsgHJASf+vp6LC4u+mQIK1b19sUqluDQ/P2fl+ai76NDXSgUfMxYQLK9ffsWL168wLt379DV1eVJOEfIr5mXgXw84H9egXUIF2U5dBKIXq1v3rzBxsYGVJlk928o0s8dn3Hr1i08f/4cc3Nz+P79L/fThMrlXTKJlarSOF+PFdxfqXIwNa1q7HHptKlCHz9+TFvEgwcPwA7MjCqiuqoa/f39OHfuHG7fvo179+65Xf6qaiUhkdu8L6CMFF8pR9yU0BBjQshZMmmktypTZ1FVe/bsWejMVldXo6qqym+ijo4ObG9v+ypnZmZ8UiRgEwEZyQGQ07n5YibWPKgINCgRSiKD6EhcKpV5saeQy+WwubmJa9euObGZudYKVa0quPb2Nv8kCeNIICYqcVX4adGQb288XN2+Q9QIJSo5ZWdnBxcvXnRC/gXi4cOH/CdqxqNHj/z8FotFXLhwAQX6eSxjlDghL9daSSzu/YUEckPkCR0V4I40JpSoIAmPSqlc8pvo5s2b+Nr91Quru7vbv6e2t1wuH/Lsx0bH+I1HebhmhGJx5xfzceGcBck1cJiMVmGRaFLSIi/sFFDYLmCHR0k44e2UMFaiWBfiyISyJUygPiGKxeKvsLKy8jqbzfxcyi8hl19EbjGHhYUF5OYXMJ+dR3Y+C44jy8s8w4tfR0eSzqSRlo1yoDPZDH2zmGfMPDmch7WgCyO/mKd/+ufy8vLrfwAAAP//mmTWkgAAAAZJREFUAwBgX9xKUSDXfQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_884&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateVisited":{"outlineWidth":0},"svgDataSelected":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_886\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEzElEQVR4AXRVTUuVWxR+1lZT+xj0AUFBkBdS06N9jaImERFRVIMGF6JhTfoDEY2iPxA0yVk4EwwHigp+mzjQrpxz9HhEQW4ITiwQ9HjO0Xff51kevd3Bfc9e79rP2ms9a+/9rr1P+Pjx45+9vb0bQ0NDcXh4OI6MjMTR0dE4NjYWx8fHXSYmJqJkcnIy/i7fvv2LJyYm3Ud+ihtjrHjENzI84tx9fb0byhcaGho+pVKpU42NjWhsakRTUxOamy/j8mVJC1pbW13og9ZUCtKpVBva2trYlxzYUhxvRUtLy754PDmam8nbBPEz9lRDwx+fQm1t7Ukzg5khWECoogTiUNGyE/sY+zU1Naivr8PRo0dRV1cH4VDxdR/5UszIR7tRQgWbBcbUngzgoBkdaDANwmBGDEBkCjILqKmtwfHjxzE1NYWnT5/6ap48eYLp6WkcO3YMR44cgZJaqILR32PJY2ZwO21GfvBxZWaAt1BxMFjw+SCYcWX1+PH3D86yDnfv3gVrAPl8Hn19fbhz5w64W1hdXUUdd0D+ZoyviDDUD7SBwn4AHzOBACqKeSIzAxB8Bel0GpcuXUKpVMLAwABijIcyOzuLEydOeC1kMhn3NwuMNZgZcDB5WZiYCsHMfJDKNYxmAjPjIPy5ceMGTp8+7d/x1atX2Nrawu7uLsq7ZbS3t2N9fR3nz5/H9evXkSQJGAoLgPmP2kwvR2Z2yAs9xDAz6CdczaLp6elRF4ODg+BxwNraGu7fv4+9vT0GB19xCOZbbWaQfw3jDAGEqLyovUFPiBxhgyeKJhsI1HyrPnz4gDNnzuDq1au4cuUKOjs7wbOKly9f4qBYtN08Dr4b8vekpIokpgIVjL9o8CdYpBaSQULojZ4iXVpa8kKSbY9b9+zZM7x//x5fvnyBEsgHJASf+vp6LC4u+mQIK1b19sUqluDQ/P2fl+ai76NDXSgUfMxYQLK9ffsWL168wLt379DV1eVJOEfIr5mXgXw84H9egXUIF2U5dBKIXq1v3rzBxsYGVJlk928o0s8dn3Hr1i08f/4cc3Nz+P79L/fThMrlXTKJlarSOF+PFdxfqXIwNa1q7HHptKlCHz9+TFvEgwcPwA7MjCqiuqoa/f39OHfuHG7fvo179+65Xf6qaiUhkdu8L6CMFF8pR9yU0BBjQshZMmmktypTZ1FVe/bsWejMVldXo6qqym+ijo4ObG9v+ypnZmZ8UiRgEwEZyQGQ07n5YibWPKgINCgRSiKD6EhcKpV5saeQy+WwubmJa9euObGZudYKVa0quPb2Nv8kCeNIICYqcVX4adGQb288XN2+Q9QIJSo5ZWdnBxcvXnRC/gXi4cOH/CdqxqNHj/z8FotFXLhwAQX6eSxjlDghL9daSSzu/YUEckPkCR0V4I40JpSoIAmPSqlc8pvo5s2b+Nr91Quru7vbv6e2t1wuH/Lsx0bH+I1HebhmhGJx5xfzceGcBck1cJiMVmGRaFLSIi/sFFDYLmCHR0k44e2UMFaiWBfiyISyJUygPiGKxeKvsLKy8jqbzfxcyi8hl19EbjGHhYUF5OYXMJ+dR3Y+C44jy8s8w4tfR0eSzqSRlo1yoDPZDH2zmGfMPDmch7WgCyO/mKd/+ufy8vLrfwAAAP//mmTWkgAAAAZJREFUAwBgX9xKUSDXfQAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_886&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateSelected":{"outlineWidth":0},"btnState":"normal","bDiscoverable":true,"altValue":"Cancel","titleValue":"Cancel"}
};
textbutton621.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div id=\"tobj621inner\"><svg viewBox=\"0 0 29 19\" preserveAspectRatio=\"none\" focusable=\"false\" style=\"pointer-events: none; left: 0px; top: 0px; width: 100%; height: 100%; position: absolute;\" aria-hidden=\"true\"><g transform=\"translate(14.5 9.5)\" style=\"\">\n	<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity:0;filter:alpha(opacity=0); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100); pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n	<pattern id=\"SVGID_597_888\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPUlEQVR4AXRVO0ukSRQ9t5zdVnHVMRPEwIXx0d0m/gQzMdcFNRADgxETwURUxMBAE2HBQARREH+AZj7b1KQfdveiBiIYbe+MvY7a4FdzbtXX2s4wZZ26jzr33Pqqv27N6urqX3t7e/8eHBzYw8NDe3R0ZI+Pj+3JyYk9PT11SCQSVnF2dmZ/icSZ4yQSvkbrVefo6Njpqrb20X6mra3t73g83tTe3o6Ojg6Hzq4udBFRRSyGGEEO4rE41HbH4+ju7naIx7tdLhaPIcZ8NBpDNBZFNBp1Gp1d1OzsRPunT8pv+pP9TCQS+SgiEPEwpgom9MUYNNTXo7GxEQ0NDahvqEc94z+Iuro6VFWRS44RA/ODFaFeORf6IoJIdfVHwy02NNAGIowEjMWJiHixiYkJ9PT0vMPs7CxqampgqOAaGmq4WrUCEWoQIt4XoSUXHGSABA8tFmGKmyICGjw8PICfg7t2VIz9/X2srKy4xkKiiMDXe3EJc07P7XEfAqhPQyvQP3AYJgVsTAsx0PH4+IjNzU3w89fwFTs7O1hfX0ckEoHWKcQIDNX0ykXoEyIGYBbqO885wtgDwiwhdFgPEWECeHl5wfb2NlpbW11cXtbW1rC7u4vf2BgsMMrXJixTF6FVX0QgIqQJAAUAxhD3B8AFGqmrJ4V7cba2ttDS0oLKsby8jP29PUR+j0C44UrpSQjQesANYy18SpnqCWP6NIwEYghhjpEluaa2BhsbG2hubkblmJ+fB7+L4NtJJiCs4eonfU4AfjUidBT4eVjhiRxROeE+U01NTVhcXAwTb2Z6ehpPT0+A06uoAQdDKOi6e6MO3R+mErihTwfQ0W3NUbBQKGBmZkYz77C0tITq6mpHDyve7Wu5JoxVQWXw6jThQF9TZRJD+OaCx2/fMDo6iru7O0ctL3Nzc+jt7cXz8zMVWc2p3bXWWSX6AIYMho5Bl0fghovU0vHNrLuZgG/w8PAwbm9vWfM2p6am0N/fj9JzifrU8EqghCdZGgZq6PmmnsaQG1w5maHPlb6fVR8+YGhoCDc3Nz4RruPj4xgYGECpVGITi4B5lkK4WDbnKVye6XBavF6vPhF5jhDokQjNKVM/p5GREVxfX2v4isHBQYyNjfmGLLJsaYMg1LCwmlOwQrU8wCd1CU/0SdeNZ/S52tpaTE5OIpfLkfk2+/r6oNeqb2vARoH1/LKGWmWzNdRXW+bwe8pQT8PHdCejDRRhTgX1t/f8/ByVWFhYgP486r4Tfa0JAB5Cc26PvuqpNp9EzwHDt+0/0qDJgNcTvAT0iVCkeF/El69fcH//FcXiPVHE/8Wi+0egoj/DQpto3jWmDtjYEgFvQ/uZq6urz+lUqpD/J498Lo9sPoeLiwtkLjLIZNJIK1JppIhkMoVkKkQyiSSRYpxi3ln66XQaGUI1FNlsFll+NLl8HuQVLi8vP38HAAD//+HktAAAAAAGSURBVAMA4AaBS6cGZ/YAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_888&quot;); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100); pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n	<g transform=\"translate(14.5 9.5)\">\n		<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100);\">\n			<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n		</text>\n	</g>\n</svg></div>",
	cssText:	"visibility: inherit; position: absolute; left: 428px; top: 727px; width: 29px; height: 19px; z-index: 19; cursor: pointer; overflow: visible; pointer-events: none;",
	cssClasses:	"",
	id:		"621",
	htmlId:		"tobj621",
	bInsAnc:	false,
	cwObj:		{
		"name":	"Next",
		"overEnabled":	true,
		"downEnabled":	true,
		"visitedEnabled":	false,
		"selectedEnabled":	false,
		"arChld":
	[
		{ type: 6, on:2, delay:0, name:'OnMClkGoTo',action:0,condition:true,actItem:function(cbFn, actObj) { trivExitPage('page687.html',true,false);
		if ( typeof cbFn == 'function' ) cbFn(); } }
	]
	},
	objData:	{"a":[4,33593440,0,[428,727,29,19]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":110,"y":75,"width":60,"height":40},"bTriggerScreenRdrOnShow":false,"svgDataNormal":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_888\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPUlEQVR4AXRVO0ukSRQ9t5zdVnHVMRPEwIXx0d0m/gQzMdcFNRADgxETwURUxMBAE2HBQARREH+AZj7b1KQfdveiBiIYbe+MvY7a4FdzbtXX2s4wZZ26jzr33Pqqv27N6urqX3t7e/8eHBzYw8NDe3R0ZI+Pj+3JyYk9PT11SCQSVnF2dmZ/icSZ4yQSvkbrVefo6Njpqrb20X6mra3t73g83tTe3o6Ojg6Hzq4udBFRRSyGGEEO4rE41HbH4+ju7naIx7tdLhaPIcZ8NBpDNBZFNBp1Gp1d1OzsRPunT8pv+pP9TCQS+SgiEPEwpgom9MUYNNTXo7GxEQ0NDahvqEc94z+Iuro6VFWRS44RA/ODFaFeORf6IoJIdfVHwy02NNAGIowEjMWJiHixiYkJ9PT0vMPs7CxqampgqOAaGmq4WrUCEWoQIt4XoSUXHGSABA8tFmGKmyICGjw8PICfg7t2VIz9/X2srKy4xkKiiMDXe3EJc07P7XEfAqhPQyvQP3AYJgVsTAsx0PH4+IjNzU3w89fwFTs7O1hfX0ckEoHWKcQIDNX0ykXoEyIGYBbqO885wtgDwiwhdFgPEWECeHl5wfb2NlpbW11cXtbW1rC7u4vf2BgsMMrXJixTF6FVX0QgIqQJAAUAxhD3B8AFGqmrJ4V7cba2ttDS0oLKsby8jP29PUR+j0C44UrpSQjQesANYy18SpnqCWP6NIwEYghhjpEluaa2BhsbG2hubkblmJ+fB7+L4NtJJiCs4eonfU4AfjUidBT4eVjhiRxROeE+U01NTVhcXAwTb2Z6ehpPT0+A06uoAQdDKOi6e6MO3R+mErihTwfQ0W3NUbBQKGBmZkYz77C0tITq6mpHDyve7Wu5JoxVQWXw6jThQF9TZRJD+OaCx2/fMDo6iru7O0ctL3Nzc+jt7cXz8zMVWc2p3bXWWSX6AIYMho5Bl0fghovU0vHNrLuZgG/w8PAwbm9vWfM2p6am0N/fj9JzifrU8EqghCdZGgZq6PmmnsaQG1w5maHPlb6fVR8+YGhoCDc3Nz4RruPj4xgYGECpVGITi4B5lkK4WDbnKVye6XBavF6vPhF5jhDokQjNKVM/p5GREVxfX2v4isHBQYyNjfmGLLJsaYMg1LCwmlOwQrU8wCd1CU/0SdeNZ/S52tpaTE5OIpfLkfk2+/r6oNeqb2vARoH1/LKGWmWzNdRXW+bwe8pQT8PHdCejDRRhTgX1t/f8/ByVWFhYgP486r4Tfa0JAB5Cc26PvuqpNp9EzwHDt+0/0qDJgNcTvAT0iVCkeF/El69fcH//FcXiPVHE/8Wi+0egoj/DQpto3jWmDtjYEgFvQ/uZq6urz+lUqpD/J498Lo9sPoeLiwtkLjLIZNJIK1JppIhkMoVkKkQyiSSRYpxi3ln66XQaGUI1FNlsFll+NLl8HuQVLi8vP38HAAD//+HktAAAAAAGSURBVAMA4AaBS6cGZ/YAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_888&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateNormal":{"outlineWidth":0},"svgDataOver":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_890\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPElEQVR4AXRVuy9sWxz+fhvH47iDQ6LQucnxHIWSUqJU4kZHJ4fSH6EkR0elQCfiFhJviU4xM8w4oVRIOOIVxmOv+31rzwxzk7Nmfev3/n5rrdmzJ5iZmflnfX39enNz021tbbnt7W23s7Pjdnd33d7entvb33f7wsG+Ozg4+CP2Gfd5zFWd6sUjvq2tbc/9L/uoX9Dc3PwzHo9/a/negtbWVo/2tja0t7d7dLZ3oLOzE/HOeIQ4ZVccXV1dBPV4F1gPxTsZ6+joQB7iaCOXeL+3tCDeFf/W3Pz3z6C8vLzOzGABYYYgCGBEYAGkx2piqK2tRU1NDaTHYjHE/oqhuroaQUkJEdUoN7C8TlnQxRPZZgEqKsrrlAejYQEDhKRZtAEz+QLMz89jamqqCMvLy6iqrII2Z8b83EY9lwVgAGZGsCllIG5KcDDKgFY6zKiDkGSSEh8fHzE6Ooqmpiamf8yjoyOsra2hsrISJSURsbHGg/UBYWbsbQClEPkAtpPP6JNqUCMzAx2wKIznpydMTEygsbERnwcfLPABxJcv5TAziNQjMNCCGaWBMoDxA9kw5ckUADMDYDAzBABMxWZwxOvrKyYnJ9HQ0IDPY2NjA4eHh+CzARZyGgBDvhZG3ejxMuISt/wAfIQrJTjYkCvMjBuIfGbmG9fX1+PzWF1dha67uDEzWMYZKVw1ZbOpBEhOgIMmuWH6GG1KTWnOOZSVlWF8fBx1dXVyFbCysoJUKoWK8uiqQRJzJJD0wuTy+TyPg4N5wy9e9QtNy0UoWYycpZ/L8PAw/j8WFxfx9vYGEsIco0YUzcjBk9KrBIGqCiR8JRVtKWJwbEmw+cPDA5aWlhgtniMjIygtLQUTCYc/jSAf8uQ5w+us0HVSsD89jDmyvby8YG5uDjc3Nz6UXwYHB6E3UzabRVQXncrlEiQFmdFJdTzmyKkCXQ2/PnmJqCHYkN3Bdyeur6/xeQwMDKC7uxvakOpZ4RtLp0IOZntCdQAfTLoU9D6EitJDeu+gzUknH6BS3/Dq6kpmAf39/ejp6fENQ9Zwqg/B1jR8G0cSKbRVGOSkuhCcdLiQBYxS1cr3ZQVmZ2dxeXlJ+2P29vair68PL68vuSYhpRpIKo+dSMLJg+Q5nU6aa8TIx4mZHKrQoerrVywsLODi4kIsBeg6da3Pz88I3x1CnUabFU/INNqc9DtupBj+pGEhOQqGLBS0iZDNx8bGMD09XYShoSE88fUYsjYku25Hupf8mryPfnaNmjJPfNwOgmz2+cYxyZFciSGldCWETLy7v8ft7S1u7+5wL9C+J/RHEL6/I8zlS4Z+s7wh1lFF3vYxXrBkNpu9Cc7Pz3+kEqnfp79+4TRzinQ6g5OTNI6PT4gUjvmWSSaTSBEJIplMIEmZSCRQsBNJ70sxpreSao6Pj3FCjnQ6jUwmQ+6Mcn6fnZ39+A8AAP//Ul2iGgAAAAZJREFUAwB5QoVJmr9I7AAAAABJRU5ErkJggg==\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_890&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateOver":{"outlineWidth":0},"svgDataDown":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_892\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEOElEQVR4AXRVzTJrWRT+1o7uhNbBLQ+g3NIikgyUERNKGTDCrJ/A5D6NqjvwEphgoEjib6QMkpNIClUeQF8liRLcnN3f2jsibtU9Wd9e3/rf+5zjMBsbG//u7u7+d3h4aI+Ojmw2m7W5XM7m83l7fHxMnNiTE4/T01P7W7Rzjqm1Lp8/trl8zmZzWZtlT+2tc3SeGR0d/Z5Op7/8Mz6OxHgCiUQCE8kJJJNJTCYnkZokUimk0mmkU0SGIM9kMsioJljPeAYp5qWZP+mQRHIiiYnEBPuOY5z9WfPl6+jX7yYajQ6JCAwhhtoYcgPlivhAHIODgxgcGIDy+N9xxONx9Pf3IxLpgUSYrzVaSy7kCiMCp9u2CG0iGvtziDEahsPEF4vQVg7V9LNob28Pm5ubn8Bbht6+XkQMN6j5rGMHiLCGIIGhFvG2iO8HCAx4iQg8ozICNcU1Ezw9PWFpaQnDw8PM/JDr62ucn58jFuuF0RrDVtRGDOsFhrYIe1FD6OvEAANeBuJ/0qWVawHjzecmVldXMTQ0ROtDgiDA5eUl+IggIjCEiNd0UHw/IyA3XMBLNI8eCEQ8SCjkgNf0g9fb2xvW1tYwwGdLsyMXFxcol8udwaITCEq7nqnsIU6J83G8WgRFHLhSGIUqsACOMEjRwfoikXbk7OwMerv1xJorurQh8mG9F7ih9NMWQIkqywV6id4K59bFWotITwQrKyvu7UXXxb9t3N3dIRaNQXMV2g56KWFLVWoaEYElo+LaFpcgWuccIuSOcWFyLBbDwsICjc9ycHCAVqsFoVtB1SXqUQDGcqSwUVe0Q3kw6OlUe6ewoaDZbIJfMO/qWhcXFxGJRHxNl/9XaoQey1bg8LbQ4yzwgI6rpcPV+Nn6iZ2dHTQaDTU7mJubw8jICF5eXrzPquJC8YykvXvjNc+rPo1ysvNxsSH9zmaQO6Bga2sLtVrNZb4vs7OzGBsbw8vrqzslSxhiLcu40nSEmm6Ke5H0JApNcBEbumJnczBg8EdPjxv4+PiI7mt6etp9p185EJrr+rOSm2YTl6qb1770Ulk+UwYpPk6it5F1tJmiRMCvThTb29t4eHhwTd4X/cBPTU1BB2pdCP7chsNOvfo1n930XA7upCF3qEEPFoQEB1rqvr6/sL+/j/v7e63tQG/nzMyMe6lC5oXaQ+E2zt7U7NIezpG0tT8d/qRK1BHqLkNwv5oU8m5Zh+XlZayvr3/C/Pw8np+fEXYGttjG56tP+8H18z77viFu2/Bte7AM+oGaEMK2d2Xpr9ceoc+xRl2r11FXNOr8R9D4GMi8kDVuGDfhBlCHHNRizCpnXLXOM7e3t9+KQfCjWqmiUq3i6uoK5VKZ39MSSqUSgqCEYrFIBCgWCigoLxRRcCigWCToL9IfBEXmB6wj+D3Wb3KF/SqVCqrVClj74+bm5tv/AAAA//+75gCVAAAABklEQVQDAHxShkd90mVqAAAAAElFTkSuQmCC\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_892&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateDown":{"outlineWidth":0},"svgDataDisabled":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 0.6; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_894\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPUlEQVR4AXRVO0ukSRQ9t5zdVnHVMRPEwIXx0d0m/gQzMdcFNRADgxETwURUxMBAE2HBQARREH+AZj7b1KQfdveiBiIYbe+MvY7a4FdzbtXX2s4wZZ26jzr33Pqqv27N6urqX3t7e/8eHBzYw8NDe3R0ZI+Pj+3JyYk9PT11SCQSVnF2dmZ/icSZ4yQSvkbrVefo6Njpqrb20X6mra3t73g83tTe3o6Ojg6Hzq4udBFRRSyGGEEO4rE41HbH4+ju7naIx7tdLhaPIcZ8NBpDNBZFNBp1Gp1d1OzsRPunT8pv+pP9TCQS+SgiEPEwpgom9MUYNNTXo7GxEQ0NDahvqEc94z+Iuro6VFWRS44RA/ODFaFeORf6IoJIdfVHwy02NNAGIowEjMWJiHixiYkJ9PT0vMPs7CxqampgqOAaGmq4WrUCEWoQIt4XoSUXHGSABA8tFmGKmyICGjw8PICfg7t2VIz9/X2srKy4xkKiiMDXe3EJc07P7XEfAqhPQyvQP3AYJgVsTAsx0PH4+IjNzU3w89fwFTs7O1hfX0ckEoHWKcQIDNX0ykXoEyIGYBbqO885wtgDwiwhdFgPEWECeHl5wfb2NlpbW11cXtbW1rC7u4vf2BgsMMrXJixTF6FVX0QgIqQJAAUAxhD3B8AFGqmrJ4V7cba2ttDS0oLKsby8jP29PUR+j0C44UrpSQjQesANYy18SpnqCWP6NIwEYghhjpEluaa2BhsbG2hubkblmJ+fB7+L4NtJJiCs4eonfU4AfjUidBT4eVjhiRxROeE+U01NTVhcXAwTb2Z6ehpPT0+A06uoAQdDKOi6e6MO3R+mErihTwfQ0W3NUbBQKGBmZkYz77C0tITq6mpHDyve7Wu5JoxVQWXw6jThQF9TZRJD+OaCx2/fMDo6iru7O0ctL3Nzc+jt7cXz8zMVWc2p3bXWWSX6AIYMho5Bl0fghovU0vHNrLuZgG/w8PAwbm9vWfM2p6am0N/fj9JzifrU8EqghCdZGgZq6PmmnsaQG1w5maHPlb6fVR8+YGhoCDc3Nz4RruPj4xgYGECpVGITi4B5lkK4WDbnKVye6XBavF6vPhF5jhDokQjNKVM/p5GREVxfX2v4isHBQYyNjfmGLLJsaYMg1LCwmlOwQrU8wCd1CU/0SdeNZ/S52tpaTE5OIpfLkfk2+/r6oNeqb2vARoH1/LKGWmWzNdRXW+bwe8pQT8PHdCejDRRhTgX1t/f8/ByVWFhYgP486r4Tfa0JAB5Cc26PvuqpNp9EzwHDt+0/0qDJgNcTvAT0iVCkeF/El69fcH//FcXiPVHE/8Wi+0egoj/DQpto3jWmDtjYEgFvQ/uZq6urz+lUqpD/J498Lo9sPoeLiwtkLjLIZNJIK1JppIhkMoVkKkQyiSSRYpxi3ln66XQaGUI1FNlsFll+NLl8HuQVLi8vP38HAAD//+HktAAAAAAGSURBVAMA4AaBS6cGZ/YAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_894&quot;); fill-rule: nonzero; opacity: 0.6; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateDisabled":{"outlineWidth":0},"svgDataVisited":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_896\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPUlEQVR4AXRVO0ukSRQ9t5zdVnHVMRPEwIXx0d0m/gQzMdcFNRADgxETwURUxMBAE2HBQARREH+AZj7b1KQfdveiBiIYbe+MvY7a4FdzbtXX2s4wZZ26jzr33Pqqv27N6urqX3t7e/8eHBzYw8NDe3R0ZI+Pj+3JyYk9PT11SCQSVnF2dmZ/icSZ4yQSvkbrVefo6Njpqrb20X6mra3t73g83tTe3o6Ojg6Hzq4udBFRRSyGGEEO4rE41HbH4+ju7naIx7tdLhaPIcZ8NBpDNBZFNBp1Gp1d1OzsRPunT8pv+pP9TCQS+SgiEPEwpgom9MUYNNTXo7GxEQ0NDahvqEc94z+Iuro6VFWRS44RA/ODFaFeORf6IoJIdfVHwy02NNAGIowEjMWJiHixiYkJ9PT0vMPs7CxqampgqOAaGmq4WrUCEWoQIt4XoSUXHGSABA8tFmGKmyICGjw8PICfg7t2VIz9/X2srKy4xkKiiMDXe3EJc07P7XEfAqhPQyvQP3AYJgVsTAsx0PH4+IjNzU3w89fwFTs7O1hfX0ckEoHWKcQIDNX0ykXoEyIGYBbqO885wtgDwiwhdFgPEWECeHl5wfb2NlpbW11cXtbW1rC7u4vf2BgsMMrXJixTF6FVX0QgIqQJAAUAxhD3B8AFGqmrJ4V7cba2ttDS0oLKsby8jP29PUR+j0C44UrpSQjQesANYy18SpnqCWP6NIwEYghhjpEluaa2BhsbG2hubkblmJ+fB7+L4NtJJiCs4eonfU4AfjUidBT4eVjhiRxROeE+U01NTVhcXAwTb2Z6ehpPT0+A06uoAQdDKOi6e6MO3R+mErihTwfQ0W3NUbBQKGBmZkYz77C0tITq6mpHDyve7Wu5JoxVQWXw6jThQF9TZRJD+OaCx2/fMDo6iru7O0ctL3Nzc+jt7cXz8zMVWc2p3bXWWSX6AIYMho5Bl0fghovU0vHNrLuZgG/w8PAwbm9vWfM2p6am0N/fj9JzifrU8EqghCdZGgZq6PmmnsaQG1w5maHPlb6fVR8+YGhoCDc3Nz4RruPj4xgYGECpVGITi4B5lkK4WDbnKVye6XBavF6vPhF5jhDokQjNKVM/p5GREVxfX2v4isHBQYyNjfmGLLJsaYMg1LCwmlOwQrU8wCd1CU/0SdeNZ/S52tpaTE5OIpfLkfk2+/r6oNeqb2vARoH1/LKGWmWzNdRXW+bwe8pQT8PHdCejDRRhTgX1t/f8/ByVWFhYgP486r4Tfa0JAB5Cc26PvuqpNp9EzwHDt+0/0qDJgNcTvAT0iVCkeF/El69fcH//FcXiPVHE/8Wi+0egoj/DQpto3jWmDtjYEgFvQ/uZq6urz+lUqpD/J498Lo9sPoeLiwtkLjLIZNJIK1JppIhkMoVkKkQyiSSRYpxi3ln66XQaGUI1FNlsFll+NLl8HuQVLi8vP38HAAD//+HktAAAAAAGSURBVAMA4AaBS6cGZ/YAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_896&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateVisited":{"outlineWidth":0},"svgDataSelected":"<g transform=\"translate(14.5 9.5)\" style=\"\">\n\t<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 255, 255); fill-opacity: 0; fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n\t<pattern id=\"SVGID_597_898\" x=\"0\" y=\"0\" width=\"1\" height=\"1\">\n<image x=\"0\" y=\"0\" width=\"29\" height=\"19\" xlink:href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAATCAYAAABsmQZ/AAAEPUlEQVR4AXRVO0ukSRQ9t5zdVnHVMRPEwIXx0d0m/gQzMdcFNRADgxETwURUxMBAE2HBQARREH+AZj7b1KQfdveiBiIYbe+MvY7a4FdzbtXX2s4wZZ26jzr33Pqqv27N6urqX3t7e/8eHBzYw8NDe3R0ZI+Pj+3JyYk9PT11SCQSVnF2dmZ/icSZ4yQSvkbrVefo6Njpqrb20X6mra3t73g83tTe3o6Ojg6Hzq4udBFRRSyGGEEO4rE41HbH4+ju7naIx7tdLhaPIcZ8NBpDNBZFNBp1Gp1d1OzsRPunT8pv+pP9TCQS+SgiEPEwpgom9MUYNNTXo7GxEQ0NDahvqEc94z+Iuro6VFWRS44RA/ODFaFeORf6IoJIdfVHwy02NNAGIowEjMWJiHixiYkJ9PT0vMPs7CxqampgqOAaGmq4WrUCEWoQIt4XoSUXHGSABA8tFmGKmyICGjw8PICfg7t2VIz9/X2srKy4xkKiiMDXe3EJc07P7XEfAqhPQyvQP3AYJgVsTAsx0PH4+IjNzU3w89fwFTs7O1hfX0ckEoHWKcQIDNX0ykXoEyIGYBbqO885wtgDwiwhdFgPEWECeHl5wfb2NlpbW11cXtbW1rC7u4vf2BgsMMrXJixTF6FVX0QgIqQJAAUAxhD3B8AFGqmrJ4V7cba2ttDS0oLKsby8jP29PUR+j0C44UrpSQjQesANYy18SpnqCWP6NIwEYghhjpEluaa2BhsbG2hubkblmJ+fB7+L4NtJJiCs4eonfU4AfjUidBT4eVjhiRxROeE+U01NTVhcXAwTb2Z6ehpPT0+A06uoAQdDKOi6e6MO3R+mErihTwfQ0W3NUbBQKGBmZkYz77C0tITq6mpHDyve7Wu5JoxVQWXw6jThQF9TZRJD+OaCx2/fMDo6iru7O0ctL3Nzc+jt7cXz8zMVWc2p3bXWWSX6AIYMho5Bl0fghovU0vHNrLuZgG/w8PAwbm9vWfM2p6am0N/fj9JzifrU8EqghCdZGgZq6PmmnsaQG1w5maHPlb6fVR8+YGhoCDc3Nz4RruPj4xgYGECpVGITi4B5lkK4WDbnKVye6XBavF6vPhF5jhDokQjNKVM/p5GREVxfX2v4isHBQYyNjfmGLLJsaYMg1LCwmlOwQrU8wCd1CU/0SdeNZ/S52tpaTE5OIpfLkfk2+/r6oNeqb2vARoH1/LKGWmWzNdRXW+bwe8pQT8PHdCejDRRhTgX1t/f8/ByVWFhYgP486r4Tfa0JAB5Cc26PvuqpNp9EzwHDt+0/0qDJgNcTvAT0iVCkeF/El69fcH//FcXiPVHE/8Wi+0egoj/DQpto3jWmDtjYEgFvQ/uZq6urz+lUqpD/J498Lo9sPoeLiwtkLjLIZNJIK1JppIhkMoVkKkQyiSSRYpxi3ln66XQaGUI1FNlsFll+NLl8HuQVLi8vP38HAAD//+HktAAAAAAGSURBVAMA4AaBS6cGZ/YAAAAASUVORK5CYII=\" preserveAspectRatio=\"none\"></image>\n</pattern>\n<path d=\"M 0 0 L 29 0 L 29 19 L 0 19 L 0 0\" style=\"stroke: rgb(9, 99, 177); stroke-width: 0; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: url(&quot;#SVGID_597_898&quot;); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-14.5, -9.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(14.5 9.5)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"7.9999998\" font-weight=\"normal\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(255,255,255); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"0\" y=\"2.52\" fill=\"#FFFFFF\"></tspan>\n\t\t</text>\n\t</g>\n","stateSelected":{"outlineWidth":0},"btnState":"normal","bDiscoverable":true,"altValue":"Next","titleValue":"Next"}
};
qu653.rcdData.att_PhonePortrait = 
{
	innerHtml:	"",
	cssText:	"",
	cssClasses:	"",
	id:		"null",
	htmlId:		"qu653",
	bInsAnc:	undefined,
	cwObj:		{
		"crLineColor":	"",
		"questType":	2,
		"dwQuestFlags":	0,
		"doImmFeedback":	0,
		"maxAllowedAttempts":	0,
		"isInTest":	true,
		"isInSurvey":	false,
		"isInSurveyOrTestWithNoFB":	false,
		"isGradable":	true,
		"arrAns":	["\\u0054\\u006F\\u0020\\u0067\\u0065\\u006E\\u0065\\u0072\\u0061\\u0074\\u0065\\u0020\\u0068\\u0079\\u0064\\u0072\\u0061\\u0075\\u006C\\u0069\\u0063\\u0020\\u006F\\u0069\\u006C\\u0020\\u0066\\u006C\\u006F\\u0077\\u002E"],
		"correctFeedbackFunc":	0,
		"incorrectFeedbackFunc":	0,
		"attemptsFeedbackFunc":	0,
		"varQuest":	VarQuestion_653
	},
	objData:	{"a":[0,32,0,[]]}
};
text660.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 386px; min-height: 60px;\"><legend><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 386px; min-height: 60px;\"><p align=\"left\"><span style=\"font-size:16pt; color: rgb(255, 255, 255);\">What is the primary function of a hydraulic pump?</span></p></div></legend></div>",
	cssText:	"visibility: inherit; position: absolute; left: 30px; top: 124px; width: 386px; height: 60px; z-index: 0;",
	cssClasses:	"",
	id:		"660",
	htmlId:		"tobj660",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Question Text"
	},
	objData:	{"a":[0,32,0,[30,124,386,60]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":50,"y":79,"width":534,"height":25},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
text661.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad662\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 165px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 165px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To store hydraulic oil.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 222px; width: 165px; height: 21px; z-index: 1;",
	cssClasses:	"",
	id:		"661",
	htmlId:		"tobj661",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 1 text"
	},
	objData:	{"a":[0,32,0,[74,222,165,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":131,"width":165,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio662.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad662\" name=\"rad653\" value=\"To store hydraulic oil.\" onclick=\"VarQuestion_653.set(this.value);qu653.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 39px; top: 224px; width: 19px; height: 19px; z-index: 2;",
	cssClasses:	"",
	id:		"662",
	htmlId:		"tobj662",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 1 button"
	},
	objData:	{"a":[0,32,0,[39,224,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":132,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text663.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad664\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 225px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 225px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To generate hydraulic oil flow.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 253px; width: 225px; height: 21px; z-index: 3;",
	cssClasses:	"",
	id:		"663",
	htmlId:		"tobj663",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 2 text"
	},
	objData:	{"a":[0,32,0,[74,253,225,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":162,"width":225,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio664.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad664\" name=\"rad653\" value=\"To generate hydraulic oil flow.\" onclick=\"VarQuestion_653.set(this.value);qu653.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 39px; top: 255px; width: 19px; height: 19px; z-index: 4;",
	cssClasses:	"",
	id:		"664",
	htmlId:		"tobj664",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 2 button"
	},
	objData:	{"a":[0,32,0,[39,255,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":163,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text665.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad666\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 337px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 337px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To control the direction of cylinder movement.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 286px; width: 337px; height: 21px; z-index: 5;",
	cssClasses:	"",
	id:		"665",
	htmlId:		"tobj665",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 3 text"
	},
	objData:	{"a":[0,32,0,[74,286,337,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":193,"width":337,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio666.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad666\" name=\"rad653\" value=\"To control the direction of cylinder movement.\" onclick=\"VarQuestion_653.set(this.value);qu653.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 39px; top: 286px; width: 19px; height: 19px; z-index: 6;",
	cssClasses:	"",
	id:		"666",
	htmlId:		"tobj666",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 3 button"
	},
	objData:	{"a":[0,32,0,[39,286,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":194,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text667.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad668\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 291px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 291px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To prevent excessive system pressure.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 315px; width: 291px; height: 21px; z-index: 7;",
	cssClasses:	"",
	id:		"667",
	htmlId:		"tobj667",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 4 text"
	},
	objData:	{"a":[0,32,0,[74,315,291,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":224,"width":291,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio668.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad668\" name=\"rad653\" value=\"To prevent excessive system pressure.\" onclick=\"VarQuestion_653.set(this.value);qu653.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 39px; top: 317px; width: 19px; height: 19px; z-index: 8;",
	cssClasses:	"",
	id:		"668",
	htmlId:		"tobj668",
	bInsAnc:	0,
	fieldsetId:	'fset653',
	cwObj:		{
		"name":	"Choice 4 button"
	},
	objData:	{"a":[0,32,0,[39,317,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":225,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
qu669.rcdData.att_PhonePortrait = 
{
	innerHtml:	"",
	cssText:	"",
	cssClasses:	"",
	id:		"null",
	htmlId:		"qu669",
	bInsAnc:	undefined,
	cwObj:		{
		"crLineColor":	"",
		"questType":	2,
		"dwQuestFlags":	0,
		"doImmFeedback":	0,
		"maxAllowedAttempts":	0,
		"isInTest":	true,
		"isInSurvey":	false,
		"isInSurveyOrTestWithNoFB":	false,
		"isGradable":	true,
		"arrAns":	["\\u0054\\u006F\\u0020\\u0070\\u0072\\u0065\\u0076\\u0065\\u006E\\u0074\\u0020\\u006F\\u0069\\u006C\\u0020\\u0066\\u0072\\u006F\\u006D\\u0020\\u006C\\u0065\\u0061\\u006B\\u0069\\u006E\\u0067\\u0020\\u0062\\u0065\\u0074\\u0077\\u0065\\u0065\\u006E\\u0020\\u0074\\u0068\\u0065\\u0020\\u0063\\u0079\\u006C\\u0069\\u006E\\u0064\\u0065\\u0072\\u0020\\u0063\\u0068\\u0061\\u006D\\u0062\\u0065\\u0072\\u0073\\u002E"],
		"correctFeedbackFunc":	0,
		"incorrectFeedbackFunc":	0,
		"attemptsFeedbackFunc":	0,
		"varQuest":	VarQuestion_669
	},
	objData:	{"a":[0,32,0,[]]}
};
text678.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 398px; min-height: 55px;\"><legend><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 398px; min-height: 55px;\"><p align=\"left\"><span style=\"font-size:16pt; color: rgb(255, 255, 255);\">What is the primary function of the piston seal in a hydraulic cylinder?</span></p></div></legend></div>",
	cssText:	"visibility: inherit; position: absolute; left: 30px; top: 439px; width: 398px; height: 55px; z-index: 9;",
	cssClasses:	"",
	id:		"678",
	htmlId:		"tobj678",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Question Text"
	},
	objData:	{"a":[0,32,0,[30,439,398,55]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":60,"y":323,"width":661,"height":38},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
text679.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad680\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 305px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 305px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To prevent dirt from entering the cylinder.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 514px; width: 305px; height: 21px; z-index: 10;",
	cssClasses:	"",
	id:		"679",
	htmlId:		"tobj679",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 1 text"
	},
	objData:	{"a":[0,32,0,[74,514,305,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":371,"width":305,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio680.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad680\" name=\"rad669\" value=\"To prevent dirt from entering the cylinder.\" onclick=\"VarQuestion_669.set(this.value);qu669.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 35px; top: 516px; width: 19px; height: 19px; z-index: 11;",
	cssClasses:	"",
	id:		"680",
	htmlId:		"tobj680",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 1 button"
	},
	objData:	{"a":[0,32,0,[35,516,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":373,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text681.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad682\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 270px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 270px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To guide and support the piston rod.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 552px; width: 270px; height: 21px; z-index: 12;",
	cssClasses:	"",
	id:		"681",
	htmlId:		"tobj681",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 2 text"
	},
	objData:	{"a":[0,32,0,[74,552,270,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":406,"width":270,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio682.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad682\" name=\"rad669\" value=\"To guide and support the piston rod.\" onclick=\"VarQuestion_669.set(this.value);qu669.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 35px; top: 549px; width: 19px; height: 19px; z-index: 13;",
	cssClasses:	"",
	id:		"682",
	htmlId:		"tobj682",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 2 button"
	},
	objData:	{"a":[0,32,0,[35,549,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":408,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text683.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad684\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 376px; min-height: 40px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 376px; min-height: 40px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To prevent oil from leaking between the cylinder chambers.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 592px; width: 376px; height: 40px; z-index: 14;",
	cssClasses:	"",
	id:		"683",
	htmlId:		"tobj683",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 3 text"
	},
	objData:	{"a":[0,32,0,[74,592,376,40]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":440,"width":432,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio684.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad684\" name=\"rad669\" value=\"To prevent oil from leaking between the cylinder chambers.\" onclick=\"VarQuestion_669.set(this.value);qu669.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 35px; top: 600px; width: 19px; height: 19px; z-index: 15;",
	cssClasses:	"",
	id:		"684",
	htmlId:		"tobj684",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 3 button"
	},
	objData:	{"a":[0,32,0,[35,600,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":442,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
text685.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<label for=\"rad686\"><div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 369px; min-height: 21px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 0px; top: 0px; width: 369px; min-height: 21px;\"><p align=\"left\"><span style=\"font-family: Arial, sans-serif; color: rgb(255, 255, 255); font-size:12pt;\">To reduce impact at the end of the cylinder stroke.</span></p></div></div></label>",
	cssText:	"visibility: inherit; position: absolute; left: 74px; top: 650px; width: 369px; height: 21px; z-index: 16;",
	cssClasses:	"",
	id:		"685",
	htmlId:		"tobj685",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 4 text"
	},
	objData:	{"a":[0,32,0,[74,650,369,21]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":79,"y":476,"width":369,"height":21},"dwTextFlags":0,"bgColor":"transparent","marginSize":0,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
radio686.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div style=\"white-space: nowrap; position: absolute; left: 0px; top: 0px; width: 19px; height: 19px;\"><input type=\"radio\" id=\"rad686\" name=\"rad669\" value=\"To reduce impact at the end of the cylinder stroke.\" onclick=\"VarQuestion_669.set(this.value);qu669.questionUpdated();\" style=\"cursor: pointer; background-image: url(&quot;images/trivantis-blank.gif&quot;);\"></div>",
	cssText:	"visibility: inherit; position: absolute; left: 35px; top: 652px; width: 19px; height: 19px; z-index: 17;",
	cssClasses:	"",
	id:		"686",
	htmlId:		"tobj686",
	bInsAnc:	0,
	fieldsetId:	'fset669',
	cwObj:		{
		"name":	"Choice 4 button"
	},
	objData:	{"a":[0,32,0,[35,652,19,19]],"rcdOvr":{"res":0},"desktopRect":{"x":50,"y":478,"width":19,"height":19},"formType":1,"dwFormFlags":0}
};
rcdObj.rcdData.att_PhonePortrait = 
{
	font:	{"bold":0,"italic":0,"underline":0,"size":"12","color":null,"bgColor":null,"name":"'Arial',sans-serif","lineHeight":"1.15","marginTop":"0px","marginBottom":"0px"},
	pageIdx:	26
};
rcdObj.pgWidth_PhonePortrait = pgWidth_phonePort;
rcdObj.preload_PhonePortrait = ["images/black1_cancel_619_normal.gif","images/black1_cancel_619_over.gif","images/black1_cancel_619_clicked.gif","images/black1_next_621_normal.gif","images/black1_next_621_over.gif","images/black1_next_621_clicked.gif"];
rcdObj.pgStyle_PhonePortrait = 'position: absolute; left: 0px; top: 0px; width: 480px; height: 763px; print-color-adjust: exact; overflow: hidden; visibility: hidden; background-size: auto;'
rcdObj.backgrd_PhonePortrait = ["#18232d","",0,0,1];
