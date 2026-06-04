





function showStatusUpdate(mode, param) {
	
	$('updateText').value = "";
	if (mode == 'update') {
		$("lblHeaderStatusUpdate").innerHTML = getString('IDS_WGT_HEADER_STATUS_UPDATE');
		$("btnClose").onclick = onBtnUpdateClose;
		$("iconBg").style.display = "block" ;
		$("infoTxt").style.display = "none";
		initStatusUpdate();
		$("updateBtn").onclick = onBtnUpdateStatus;
		$("updateBtn").innerHTML = getString('IDS_WGT_SK_UPDATE');
		
	} else if (mode == 'comment') {		
		if (param == null || param.length < 5) {
			return;
		}
		var sp = param[0];
		var id = param[1];
		var type = param[2];
		var name = param[3];
		var acID = param[4];
		$("lblHeaderStatusUpdate").innerHTML = getString('IDS_WGT_HEADER_ADD_COMMENT');
		if ($("divMain").style.display == "block") {
			$("btnClose").onclick = onBtnUpdateClose;
		} else {
			$("btnClose").onclick = onBtnAddCommentClose;
		}
		$("iconBg").style.display = "none" ;
		$("infoTxt").style.display = "block";
		$("infoTxt").innerHTML = name;
		$("updateBtn").onclick = function() { onBtnPost(sp, id, type, acID) };
		$("updateBtn").innerHTML = getString('IDS_WGT_BUTTON_POST');
	} else if (mode == 'reply') {
		if (param == null || param.trim().length == 0) {
			return;
		}
		$("lblHeaderStatusUpdate").innerHTML = getString('IDS_TW_HEADER_REPLY');
		$("btnClose").onclick = onBtnUpdateClose;
		$("iconBg").style.display = "none" ;
		$("infoTxt").style.display = "block";
		$("infoTxt").innerHTML = "@" + param;
		$("updateBtn").onclick = function() { onBtnReply(param) };
		$("updateBtn").innerHTML = getString('IDS_TW_HEADER_REPLY');
	}
	$("divMain").style.display = "none";
	$("divComment").style.display = "none";
	$("divUpdate").style.display = "block";
	resize(g_fullscreenWidth, g_fullscreenHeight);
}


function hideStatusUpdate() {
	$("divUpdate").style.display = "none";
	$("divMain").style.display = "block";
	rememberScrollPosition('content');
	resize(g_idleWidth, g_idleHeight);
}


function hideAddComment() {
	$("divUpdate").style.display = "none";
	$("divComment").style.display = "block";				
	rememberScrollPosition('commentContent');
	locatedBtnMessage ('commentShowMore','lblCommentShowMore');
}

function initStatusUpdate() {
	if (!g_isShownFacebook) {
		$("facebookIcon").style.display = "none";
		g_facebookChecked = false;
	} else {
		$("facebookIcon").style.display = "block";
		$("fcheck").style.display = "block";
		g_facebookChecked = true;
	}
	if (!g_isShownMyspace) {
		$("myspaceIcon").style.display = "none";
		g_myspaceChecked = false;
	} else {
		$("myspaceIcon").style.display = "block";
		$("mcheck").style.display = "block";
		g_myspaceChecked = true;
	}
	if (!g_isShownTwitter) {
		$("twitterIcon").style.display = "none";
		g_twitterChecked = false;
	} else {
		$("twitterIcon").style.backgroundImage = 'url("images/SNS_list_twitter_icon.png")';
		$("twitterIcon").style.display = "block" ;
		$("tcheck").style.display = "block";
		g_twitterChecked = true;
	}

}


function displayToggleIcon(id) {
	if (id == "facebookIcon") {
		if (g_facebookChecked) {
			if (!g_myspaceChecked && !g_twitterChecked) {
				createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE'));
				setTimeout(removePopUp, 3000);
				return;
			}
			g_facebookChecked = false;
			$("fcheck").style.display = "none";
		} else {
			g_facebookChecked = true;
			$("fcheck").style.display = "block";
		}
	}
	else if (id == "myspaceIcon") {
		if (g_myspaceChecked) {
			if (!g_facebookChecked && !g_twitterChecked) {
				createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE'));
				setTimeout(removePopUp, 3000);
				return;
			}
			g_myspaceChecked = false;
			$("mcheck").style.display = "none";
		} else {
			g_myspaceChecked = true;
			$("mcheck").style.display = "block";
		}
	}
	else if (id == "twitterIcon") {
		if (g_twitterChecked) {
			if (!g_facebookChecked && !g_myspaceChecked) {
				createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UNCHECK_ALL_SERVICES_SELECT_AT_LEAST_ONE_SERVICE'));
				setTimeout(removePopUp, 3000);
				return;
			}
			g_twitterChecked = false;
			$("tcheck").style.display = "none";
		} else {
			
			g_twitterChecked = true;
			$("tcheck").style.display = "block";
		}
	}

}




function closeStatusPopup() {
	removePopUp();
	$("updateText").focus();
}


function showCommentShowMore (_bShow,_sMessage)
{

	if( _bShow.toString() == "true")
	{
		if(_sMessage == "IDS_TW_SK3_SHOW_MORE")
		{
			$("commentShowMore").onclick = onBtnCommentShowMore ;
		}
		else if(_sMessage == "IDS_WGT_HEADER_NOTE_ME2DAY_KOR"){
			_sMessage = "IDS_TW_SK3_SHOW_MORE";
			$("commentShowMore").onclick = onBtnMessageShowMore ;
		}
		else{
			$("commentShowMore").onclick = "";
		}

		$("commentShowMore").style.display = "block";
		$("lblCommentShowMore").innerHTML = getString(_sMessage);
		locatedBtnMessage ('commentShowMore','lblCommentShowMore');

	}else{
		$("commentShowMore").style.display = "none";
	}
}
function locatedBtnMessage( _btnObj , _lblObj )
{	
	$(_lblObj).style.paddingTop= "0px";
	
	var btnHeight = $(_btnObj).offsetHeight;
	var lblHeight = $(_lblObj).scrollHeight;
	var lblTop = Math.ceil(parseInt((btnHeight-lblHeight)) / 2) ;
	
	if (lblTop  < 0 ) lblTop  = 0 ;

	$(_lblObj).style.paddingTop= lblTop +"px";
}
