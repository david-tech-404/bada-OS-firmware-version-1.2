Navi = function() {
 this.naviStack;
 this.naviTimerId;
}

Navi.prototype.init = function(divId){
  this.naviStack = new Array();
  this.pushArray(divId);
}

Navi.prototype.pushArray = function(divId){
 if(divId != null ){
  var arr = divId.split(",");
  for(var i=0; i<arr.length; i++) {
   this.naviStack.push(arr[i]);
  }
 }
}

Navi.prototype.add = function(divId){
 this.naviStack.push(divId);
}

Navi.prototype.del = function(cnt){
 if(cnt){
  for(var index=0; index < cnt; index++) {
   this.naviStack.pop();
  }
 }
}

/***************************************************
 * *************** Go Navigation *******************
 * *************************************************/
Navi.prototype.goWithDelay = function(divId, milsecs , refreshYN){
	this.go(divId, refreshYN,milsecs);
}

Navi.prototype.go = function(divId,refreshYN,milsecs){

	if (globals.isRunning) return;

	globals.isRunning = true;
	
	var beforePage = this.naviStack[this.naviStack.length-1];
	
	var initDivMethod;
	
	hideLayer(beforePage);
	
	initDivMethod = divId;

	this.naviStack.push(initDivMethod);
	
	//MR 버전에서 성능 이슈로 화면 깜박임 현상 방어 코드 삽입
	//if ( divId == "main" || divId == "detail" ) {
	//    toggleMainContextMenu("off"); //main contextmenu off
	//	document.getElementById( "refreshBg2" ).style.display = "block";
	//}
	toggleMainContextMenu("off");
	document.getElementById(divId).style.visibility = "hidden";
	
	showLayer(divId);
	
	if(divId == 'idle' || divId == 'main') showLayer("idleRefreshBg");
	
	setSize();
	
	if(milsecs){
		this.naviTimerId = setTimeout(function () { navi.go2(initDivMethod, refreshYN); },milsecs);//running timer kill
	}else{
		
		var initMethod = eval("divInitMethod."+initDivMethod);
		globals.isRunning = false;
		if(initMethod !=''){
			eval(initMethod)('GO');
		}		
	}
	
    //MR 버전에서 성능 이슈로 화면 깜박임 현상 방어 코드 삽입
    document.getElementById(divId).style.visibility = "visible";
	
}

Navi.prototype.go2 = function(divId,refreshYN){
	if(this.naviTimerId){
		clearTimeout(this.naviTimerId);
		this.naviTimerId = null;
	}	
	var initMethod = eval("divInitMethod."+divId);
	globals.isRunning = false;
	if(initMethod !=''){
		eval(initMethod)('GO');
	}
}


/***************************************************
 * *************** Back Navigation *******************
 * *************************************************/
Navi.prototype.backWithDelay = function(milsecs,refreshYN){
	this.back(refreshYN,milsecs);
}

Navi.prototype.back = function(refreshYN,milsecs) {
	if (globals.isRunning) return;

	globals.isRunning = true;
	
	var initDivMethod;	
	var curId = this.naviStack.pop();
	var backId = this.naviStack[this.naviStack.length-1];

	initDivMethod = backId;
	
	hideLayer(curId);
	
	if(backId != 'idle'){
		showLayer(backId+mode.getDirection());
	}else{
		showLayer(backId);
	}
	
	setSize();
	
	if(milsecs){
		this.naviTimerId = setTimeout(function () { navi.back2(refreshYN,initDivMethod); },milsecs);//running timer kill
	}else{
		var initMethod = eval("divInitMethod."+initDivMethod);
		globals.isRunning = false;
		if(initMethod !=''){
			eval(initMethod)('BACK');
			//resizeMe(backId);
		}		
	}
}

Navi.prototype.back2 = function(refreshYN,backId) {

	if(this.naviTimerId){
		clearTimeout(this.naviTimerId);
		this.naviTimerId = null;
	}
	
	var initMethod = eval("divInitMethod."+backId);
	if(initMethod !=''){
		globals.isRunning = false;
		eval(initMethod)('BACK');
		//resizeMe(backId);
	}
}

var navi = new Navi();//go, back