//# sourceURL=device_PhonePortrait/page2.js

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
text3.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 434px; min-height: 128px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 5px; top: 5px; width: 424px; min-height: 118px;\"><p style=\"text-align:left\"><strong><span style=\"font-size:36pt; color: rgb(255, 255, 255); font-family: Arial, sans-serif;\">Beyond the Controls</span></strong></p></div></div>",
	cssText:	"visibility: inherit; position: absolute; left: 46px; top: 25px; width: 434px; height: 128px; z-index: 0;",
	cssClasses:	"",
	id:		"3",
	htmlId:		"tobj3",
	bInsAnc:	0,
	cwObj:		{
		"name":	"Text Block 1"
	},
	objData:	{"a":[0,32,0,[46,25,434,128]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":248,"y":44,"width":514,"height":64},"dwTextFlags":0,"bgColor":"transparent","marginSize":5,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
text4.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 431px; min-height: 85px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 5px; top: 5px; width: 421px; min-height: 75px;\"><p style=\"text-align:left\"><span style=\"font-size:20pt; color: rgb(255, 255, 255); font-family: Arial, sans-serif;\">Understanding Industrial Hydraulic Systems</span></p></div></div>",
	cssText:	"visibility: inherit; position: absolute; left: 49px; top: 148px; width: 431px; height: 85px; z-index: 1;",
	cssClasses:	"",
	id:		"4",
	htmlId:		"tobj4",
	bInsAnc:	0,
	cwObj:		{
		"name":	"Text Block 2"
	},
	objData:	{"a":[0,32,0,[49,148,431,85]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":237,"y":130,"width":536,"height":42},"dwTextFlags":0,"bgColor":"transparent","marginSize":5,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
image6.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<img id=\"tobj6Img\" src=\"images/Hydraulic%20Cylinder.png\" alt=\"Hydraulic Cylinder\" title=\"Hydraulic Cylinder\" style=\"border-radius: 0px; position: absolute; border-style: none; left: 0px; top: 0px; width: 397px; height: 223px;\">",
	cssText:	"visibility: inherit; position: absolute; left: 46px; top: 371px; width: 397px; height: 223px; z-index: 2; border-radius: 0px;",
	cssClasses:	"",
	id:		"6",
	htmlId:		"tobj6",
	bInsAnc:	0,
	cwObj:		{
		"name":	"Hydraulic Cylinder"
	},
	objData:	{"a":[0,288,0,[46,371,397,223]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":201,"y":253,"width":608,"height":341}}
};
text768.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div name=\"dCon\" style=\"position: absolute; left: 0px; top: 0px; width: 415px; min-height: 140px;\"><div name=\"dCon2\" class=\"ttxt\" style=\"left: 5px; top: 5px; width: 405px; min-height: 130px;\"><p style=\"text-align:left\"><strong><span style=\"font-size:16pt; color: rgb(255, 255, 255);\">Designed and developed by Evelyn Marcel</span></strong></p>\n\n<p><span style=\"font-size:16pt; color: rgb(255, 255, 255); font-family: undefined, sans-serif;\">Instructional Designer | Technical Training</span></p></div></div>",
	cssText:	"visibility: inherit; position: absolute; left: 46px; top: 249px; width: 415px; height: 140px; z-index: 3;",
	cssClasses:	"",
	id:		"768",
	htmlId:		"tobj768",
	bInsAnc:	0,
	cwObj:		{
		"name":	"Text Block 3"
	},
	objData:	{"a":[0,32,0,[46,249,415,140]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":267,"y":182,"width":477,"height":61},"dwTextFlags":0,"bgColor":"transparent","marginSize":5,"textPublishLang":"Inherit","bHideFromScrRdr":false,"bTriggerScreenRdrOnShow":false,"bTriggerScreenRdrOnShowDelay":0,"vertAlign":"top"}
};
textbutton8.rcdData.att_PhonePortrait = 
{
	innerHtml:	"<div id=\"tobj8inner\"><svg viewBox=\"0 0 107 38\" preserveAspectRatio=\"none\" focusable=\"false\" style=\"pointer-events: none; left: 0px; top: 0px; width: 100%; height: 100%; position: absolute;\" aria-hidden=\"true\"><g transform=\"translate(53.5 19)\" style=\"\">\n	<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(245, 184, 0); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100); pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n	<g transform=\"translate(53.5 19)\">\n		<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity:1;filter:alpha(opacity=100);\">\n			<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n			<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n		</text>\n	</g>\n</svg></div>",
	cssText:	"visibility: inherit; position: absolute; left: 186.5px; top: 637.5px; width: 107px; height: 38px; z-index: 4; cursor: pointer; overflow: visible; pointer-events: none;",
	cssClasses:	"",
	id:		"8",
	htmlId:		"tobj8",
	bInsAnc:	false,
	cwObj:		{
		"name":	"Start Course",
		"overEnabled":	true,
		"downEnabled":	true,
		"visitedEnabled":	false,
		"selectedEnabled":	false,
		"arChld":
	[
		{ type: 6, on:2, delay:0, name:'OnMClkGoTo',action:0,condition:true,actItem:function(cbFn, actObj) { trivExitPage('page113.html',true,false);
		if ( typeof cbFn == 'function' ) cbFn(); } }
	]
	},
	objData:	{"a":[4,33587296,0,[186.5,637.5,107,38]],"rcdOvr":{"res":0},"borderEffect":{"outline":0,"outlineColor":"#000000","borderWeight":0,"lineStyle":0,"borderColor":"#000000","borderRadius":"square"},"rotateEffect":{"angle":0,"anchorX":50,"anchorY":50},"desktopRect":{"x":431,"y":617,"width":149,"height":41},"bTriggerScreenRdrOnShow":false,"svgDataNormal":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(245, 184, 0); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateNormal":{"outlineWidth":1},"svgDataOver":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(255, 201, 38); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateOver":{"outlineWidth":1},"svgDataDown":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(176, 137, 19); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateDown":{"outlineWidth":1},"svgDataDisabled":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(245, 184, 0); fill-rule: nonzero; opacity: 0.6; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateDisabled":{"outlineWidth":1},"svgDataVisited":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(245, 184, 0); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateVisited":{"outlineWidth":1},"svgDataSelected":"<g transform=\"translate(53.5 19)\" style=\"\">\n\t<path d=\"M 9.25 0 L 96.75 0 A 9.25 9.25 0 0 1 106 9.25 L 106 27.75 A 9.25 9.25 0 0 1 96.75 37 L 9.25 37 A 9.25 9.25 0 0 1 0 27.75 L 0 9.25 A 9.25 9.25 0 0 1 9.25 0 Z\" style=\"stroke: rgb(9, 99, 177); stroke-width: 1; stroke-dasharray: none; stroke-linecap: round; stroke-linejoin: round; stroke-miterlimit: 10; fill: rgb(245, 184, 0); fill-rule: nonzero; opacity: 1; pointer-events: auto;\" transform=\"translate(0 0) translate(-53, -18.5) \" stroke-linecap=\"round\"></path>\n</g>\n\t<g transform=\"translate(53.5 19)\">\n\t\t<text font-family=\"Arial,sans-serif\" font-size=\"16.36628889901887\" font-weight=\"bold\" style=\"stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(23,33,43); fill-rule: nonzero; opacity: 1;\">\n\t\t\t<tspan x=\"-18.64\" y=\"-5.57\" fill=\"#17212B\">Start</tspan>\n\t\t\t<tspan x=\"-28.18\" y=\"15.88\" fill=\"#17212B\">Course</tspan>\n\t\t</text>\n\t</g>\n","stateSelected":{"outlineWidth":1},"btnState":"normal","bDiscoverable":true,"altValue":"Start Course","titleValue":"Start Course"}
};
rcdObj.rcdData.att_PhonePortrait = 
{
	font:	{"bold":0,"italic":0,"underline":0,"size":"12","color":null,"bgColor":null,"name":"'Arial',sans-serif","lineHeight":"1.15","marginTop":"0px","marginBottom":"0px"},
	pageIdx:	26
};
rcdObj.pgWidth_PhonePortrait = pgWidth_phonePort;
rcdObj.preload_PhonePortrait = ["images/Hydraulic%20Cylinder.png"];
rcdObj.pgStyle_PhonePortrait = 'position: absolute; left: 0px; top: 0px; width: 480px; height: 763px; print-color-adjust: exact; overflow: hidden; visibility: hidden; background-size: auto;'
rcdObj.backgrd_PhonePortrait = ["#18232D","",0,0,1];
