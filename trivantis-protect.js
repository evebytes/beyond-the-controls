
		/*
 * Copyright (C) 2025 ELB Learning
 */

	
function disableMiddleAndRightClick(e){var d=getDisplayDocument();if (!e||d.all) e=event;var k;if (d.all) k=event.button;if (d.layers||d.getElementById&&!d.all) k=e.which;if (k==2||k==3){return cancelEvent(e);}};function disableCtrlKeys(e){var d=getDisplayDocument();if (!e||d.all) e=event;var A=getKeyCode(e);var B=(window.event?A:e.charCode);var C=String.fromCharCode(B).toLowerCase();var D=(e.ctrlKey||e.metaKey);if ((D&&(C=='a'||C=='c'||C=='s'||C=='u'||C=='v'||C=='x'))||A==123){return cancelEvent(e);}};function trivProtectContent(){var d=getDisplayDocument();if (d.layers){d.captureEvents(Event.MOUSEDOWN);d.captureEvents(Event.KEYPRESS|Event.KEYDOWN);};d.onmousedown=disableMiddleAndRightClick;d.oncontextmenu=cancelEvent;if (d.onkeydown==u){d.onkeydown=disableCtrlKeys;}else{var A=d.onkeydown;var B=function(e) { return (disableCtrlKeys(e)===f?f:A(e));};d.onkeydown=B;}}
