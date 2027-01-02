
function onBtnSettingMain()
{
	if ($("divRegister").style.display == "block") {
		return;
	}
	drawSettingPopup();
}

function onBtnSettingMenu(index)
{
	settingsMenuSelect(index);
}

function onBtnAutoRefreshOk()
{
	saveAutoRefresh(); 
}

function onBtnSettingsCancle()
{
	returnToMainWindow();
}

function onBtnSelectAutoRefresh(index)
{
	selectAutoRefresh(index);
}

function onBtnSaveDispalySetting()
{
	saveDisplaySetting();
	returnToMainWindow();
}


function onBtnToStatusUpdate() {
	if ($("divRegister").style.display == "block") {
		return;
	}
	g_scrollPosition = $("content").scrollTop;
	showStatusUpdate('update');
}


function onBtnUpdateClose() {
	hideStatusUpdate();
}


function onBtnAddCommentClose() {
	hideAddComment();
}


function onBtnToggleIcon(id) {
	if (id == null) {
		return;
	}
	displayToggleIcon(id);
}




function onBtnUpdateStatus() {
	
	if ( isValidText( $("updateText").value.trim() ) )
	{
		if (!checkTextSize('update')) {
			return;
		}
		createPopUp(getString('IDS_WGT_POP_POSTING_ING'));
		setUserStatus();
	}
	else
	{
		createPopUp(getString('IDS_WGT_POP_INSERT_TEXT'), getString('IDS_ST_BODY_OK'), removePopUp);
	}
}







function checkTextSize(mode, sp) {
	
	var text = $("updateText").value;
	if (text == null) {
		return false;
	}
	var txtCnt = text.length;
	
	if (mode == 'update') {
		if (txtCnt > 420 && g_facebookChecked) {
			createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_420_CHARACTERS_REACHED'));
			setTimeout(closeStatusPopup, 3000);
				return false;
		} else if (txtCnt > 140 && g_myspaceChecked) {
			createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED'));
			setTimeout(closeStatusPopup, 3000);
				return false;
		} else if (txtCnt > 140 && g_twitterChecked) {
			createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED'));
			setTimeout(closeStatusPopup, 3000);
				return false;				
		}
	} else if (mode == 'comment') {
		if (sp == 'facebook') {
			if (txtCnt > 8000) {
				createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_FACEBOOK_MAXIMUM_NUMBER_OF_8000_CHARACTERS_REACHED'));
				setTimeout(closeStatusPopup, 3000);
				return false;
			}
		} else if (sp == 'myspace') {
			if (txtCnt > 140) {
				createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_MYSPACE_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED'));
				setTimeout(closeStatusPopup, 3000);
				return false;
			}
		} else {
			return false;
		}
	} else if (mode == 'reply') {
		if (txtCnt + sp > 140) {
			createPopUp(getString('IDS_WGT_POP_UNABLE_TO_UPDATE_TO_TWITTER_MAXIMUM_NUMBER_OF_140_CHARACTERS_REACHED'));
			setTimeout(closeStatusPopup, 3000);
			return false;
		}
	}
	return true;
}


function onClickAddComment(sp, id, type, name, acID) {
	g_commentScrollPosition = $("commentContent").scrollTop;
	var param = new Array(5);
	param[0] = sp;
	param[1] = id;
	param[2] = type;
	param[3] = name;
	param[4] = acID;
	showStatusUpdate('comment', param);
}


function onClickReply(name) {
	g_scrollPosition = $("content").scrollTop;
	showStatusUpdate('reply', name);
}



function onBtnPost(sp, id, type, acID) {
	
	if ( isValidText( $("updateText").value.trim() ) )
	{
		if (!checkTextSize('comment', sp)) {
			return;
		}
		createPopUp(getString('IDS_WGT_POP_POSTING_ING'));
		if (sp == 'facebook') {
			addComment(sp, id, type, acID);
		} else if (sp == 'myspace') {
			addComment(sp, id, type, acID);
		}
	}
	else
	{
		createPopUp(getString('IDS_WGT_POP_INSERT_TEXT'), getString('IDS_ST_BODY_OK'), removePopUp);
	}
}


function onBtnReply(id) {
	
	if ( isValidText( $("updateText").value.trim() ) )
	{
		if (!checkTextSize('reply', id.length + 2)) {
			return;
		}
		createPopUp(getString('IDS_WGT_POP_POSTING_ING'));
		reply(id);
	}
	else
	{
		createPopUp(getString('IDS_WGT_POP_INSERT_TEXT'), getString('IDS_ST_BODY_OK'), removePopUp);
	}
}


function onBtnRefresh(){
	if ($("divRegister").style.display == "block") {
		return;
	}
	g_bAnimatingRefresh = true;
	startRefreshAnimation();
	g_showMoreFlag = 0;
	stopLoadingAnimation();
	
	updateLoginInfo();
	initNewsfeed();
	getNewsFeed();
}
function onBtnComment(sp, num, comID, comType, acID, name){
	g_commentShowMoreFlag = 0;
	g_commentCount=0;
	g_commentListCount=0;
	g_commentListHtml="";
	$("commentLoading").style.display = "none";
	$("commentShowMore").style.display = "none";	
	
	g_commentActorID = acID;
	g_commentSP = sp;
	g_commentID = comID;
	g_commentType = comType;
	g_commentName = name;

    g_newsFeedCommentCount = parseInt(num);
	g_scrollPosition = $("content").scrollTop;
	if(num == 0){
		if ((sp == "myspace") && (comType == "photo" || comType == "note")) {
			$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(0)';
			$("divCommentList").innerHTML = "";
			$("divMain").style.display = "none";
			$("divComment").style.display = "block";
			resize(g_fullscreenWidth, g_fullscreenHeight);
			createPopUp(getString('IDS_FB_POP_LOADING_ING'));
			getCommentList(g_commentSP, g_commentID, g_commentType);
		}
                else{
		onClickAddComment(sp, comID, comType, name, acID);
                }

	}
	else{
		$("commentNumber").innerHTML = getString('IDS_WGT_HEADER_COMMENTS') + '(0)';
		$("divCommentList").innerHTML = "";
		$("divMain").style.display = "none";
		$("divComment").style.display = "block";
		resize(g_fullscreenWidth, g_fullscreenHeight);
		createPopUp(getString('IDS_FB_POP_LOADING_ING'));
		getCommentList(g_commentSP, g_commentID, g_commentType);
	}
}
function onBtnRetweet(id){
	g_retweetID = id;
	createPopUp(getString('IDS_WGT_POP_POSTING_ING'));
	g_showMoreFlag = 0;
	stopLoadingAnimation()
	getRetweet(id);
}

function onBtnMyspaceProfileHome(acID){
	try {
		if (widget.openURL) 
			widget.openURL("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk="+globals.mKey+"&friendid="+acID+"&pathkey=ProfileHome");
	} 
	catch (e) {
		window.open("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk="+globals.mKey+"&friendid="+acID+"&pathkey=ProfileHome");
	}	
}


function onBtnMyspaceNote(acID, noteID){
	try {
		if (widget.openURL) 
			widget.openURL("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk="+globals.mKey+"&friendid="+acID+"&pathkey=BlogDetail&blogid="+noteID);
	} 
	catch (e) {
		window.open("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk="+globals.mKey+"&friendid="+acID+"&pathkey=BlogDetail&blogid="+noteID);
	}	
}

function onBtnMyspaceViewMore(){
	try {
		if (widget.openURL) 
			widget.openURL("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk=" + globals.mKey + "&friendid=" + globals.MSID + "&pathkey=ViewFriendStatus");
	} 
	catch (e) {
		window.open("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk=" + globals.mKey + "&friendid=" + globals.MSID + "&pathkey=ViewFriendStatus");
	}
}
function onClickMyspacePhoto(acID, alID)
{
	try {
		if (widget.openURL) 
			widget.openURL("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk=" + globals.mKey + "&friendid=" + acID + "&pathkey=PicturesHome&albumid=" + alID);
	} 
	catch (e) {
		window.open("http://m.myspace.com/redirect.wap?Jklaajkkjwioppznzknllkk=" + globals.mKey + "&friendid=" + acID + "&pathkey=PicturesHome&albumid=" + alID);
	}
}
function onBtnFacebookWapLink(value){
	try {
		if (widget.openURL) {
			if(value.indexOf("facebook.com") == -1)
				widget.openURL(value);
			else
				getDeepLinkURL("facebook", value);
		}
	} 
	catch (e) {
		window.open(value);
	}
}

function onBtnTwitterWapLink(value){
	try {
		if (widget.openURL) 
			widget.openURL(value);
	} 
	catch (e) {
		window.open(value);
	}
}

function onBtnTwitterReply(){
	try {
		if (widget.openURL) 
			widget.openURL("http://m.twitter.com");
	} 
	catch (e) {
		window.open("http://m.twitter.com");
	}
}
function onClickProfilePhoto_Facebook(peopleID, dName, ppURL)
{
	var tmpStr = dName + "|&&|" + ppURL;
	try{
		if (!widget.SNS.launchFacebook('profile', peopleID, tmpStr)) {
			createPopUp(getString('DOWNLOAD_FACEBOOK'), getString('IDS_ST_BODY_OK'), removePopUp);
		}
	}
	catch(e) {}
}

function onClickProfilePhoto_Twitter(peopleID)
{
	try
	{
		if (!widget.SNS.launchTwitter('profile',peopleID)) {
			createPopUp(getString('DOWNLOAD_TWITTER'), getString('IDS_ST_BODY_OK'), removePopUp);
		}
	}
	catch(e) {}
}
function onClickPhoto(peopleID,albumID)
{
	try
	{
		if (!widget.SNS.launchFacebook('album',peopleID,albumID)) {
			createPopUp(getString('DOWNLOAD_FACEBOOK'), getString('IDS_ST_BODY_OK'), removePopUp);
		}
	}
	catch(e) {}
}
function onClickComment_Facebook(peopleID,activityID)
{
	try
	{
		if (!widget.SNS.launchFacebook('home','','')) {
			createPopUp(getString('DOWNLOAD_FACEBOOK'), getString('IDS_ST_BODY_OK'), removePopUp);
		}
	}
	catch(e) {}
}
function onBtnCommentClose(){
	goCancel();
	g_commentShowMoreFlag = 0;
	g_commentCount=0;
	g_commentListCount=0;
	g_commentListHtml="";
	stopLoadingAnimation();
	stopCommentLoadingAnimation();
	$("divComment").style.display = "none";
	$("divMain").style.display = "block";
	rememberScrollPosition('content');
	resize(g_idleWidth, g_idleHeight);
}

function onBtnShowMore(){
	if(g_newsFeedCount < 1)
		return;
	g_showMoreFlag = 1;
	startLoadingAnimation();
	getNewsFeed();
}

function onBtnCommentShowMore(){
	startCommentLoadingAnimation();
	getCommentList(g_commentSP, g_commentID, g_commentType);
}
function onClickToMyAccount()
{
	try
	{
		widget.SNS.launchMyAccount();
	}
	catch(e) {}
}

function startLoadingAnimation()
{
	if(g_loadingAnimationTimer != null)
		return;

	$("showMore").style.display = "none";
	$("loading").style.display = "block";

	g_animationImageIndex = 1;
	g_loadingAnimationTimer = setInterval(changeLoadingAnimationImage, 150);
}

function stopLoadingAnimation()
{
	if(g_loadingAnimationTimer != null)
	{
		clearInterval(g_loadingAnimationTimer);
		g_loadingAnimationTimer = null;
		$("loading").style.display = "none";
		$("showMore").style.display = "block";
	}
}

function changeLoadingAnimationImage()
{
	if(++g_animationImageIndex > 9)
		g_animationImageIndex = 2;
	$("loadingImg").style.backgroundImage = 'url("images/00_processing_processing_ani0' + (g_animationImageIndex-2) + '_bg.png")';
}

function startCommentLoadingAnimation()
{
	if(g_commentLoadingAnimationTimer != null)
		return;

	$("commentShowMore").style.display = "none";
	$("commentLoading").style.display = "block";
	g_commentAnimationImageIndex = 1;
	g_commentLoadingAnimationTimer = setInterval(changeCommentLoadingAnimationImage, 150);
}

function stopCommentLoadingAnimation()
{
	if(g_commentLoadingAnimationTimer != null)
	{
		clearInterval(g_commentLoadingAnimationTimer);
		g_commentLoadingAnimationTimer = null;
		$("commentLoading").style.display = "none";
		$("commentShowMore").style.display = "block";
	}
}
function changeCommentLoadingAnimationImage()
{
	if(++g_commentAnimationImageIndex > 9)
		g_commentAnimationImageIndex = 2;
	$("commentLoadingImg").style.backgroundImage = 'url("images/winset_loading_ani' + (g_commentAnimationImageIndex-2) + '.png")';
}
function startRefreshAnimation()
{
	if(g_refreshAnimationTimer != null)
		return;

	g_refreshAnimationImageIndex = 1;
	g_refreshAnimationTimer = setInterval(changeRefreshAnimationImage, 300);
}
function stopRefreshAnimation()
{
	if(g_refreshAnimationTimer != null)
	{
		clearInterval(g_refreshAnimationTimer);
		g_refreshAnimationTimer = null;
		$("refreshAnimation").className = "refresh_1";
	}
}
function changeRefreshAnimationImage()
{
	if(++g_refreshAnimationImageIndex > 6)
		g_refreshAnimationImageIndex = 1;
	
	$("refreshAnimation").className = "refresh_" + g_refreshAnimationImageIndex;
}

function tapCancelBtn(){
	removePopUp();
	stopLoadingAnimation();
	stopCommentLoadingAnimation();
	stopRefreshAnimation();
	
}

ÿÿÿÿÿÿÿÿÿÿÿÿÿDCB:   Ö  
   