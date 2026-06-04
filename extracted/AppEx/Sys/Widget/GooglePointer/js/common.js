0

function resizeWindow( width, height ) {
	try {
		widget.window.resizeWindow( width, height ); //device
	} catch (e) {
		window.resizeTo( width, height ); //browser
	}
}


function getLanguage(){
	try {
		var languageOrganization = /^(en)$/;
		var language = window.widget.sysInfo.getLanguage();
		return ( languageOrganization.test( language ) ) ? language : "en";
	} catch(e) {
		return "en"; 	
	}
}



var procBtnReverse = {
	
	delayTime		:	500,
	runningBtn		:	null,
	runningMethod	:	null,
	runningBtnFlag	:	false,
	
	returnClickBtn	:	null,
	returnClick		:	null,
	
	
	init : function(btnObj){
		
		if(!btnObj){
			return;
		}
		
		if(this.runningBtnFlag){
			
			try{
			
				// 같은 버튼 클릭
				if(btnObj.getAttribute("onclick") == ""){
					return;
				}
				
				this.returnClickBtn = btnObj;
				this.returnClick = btnObj.getAttribute("onclick");
				btnObj.setAttribute("onclick","");
			
				return;
			}catch(e){
				return;
			}
    	}
    
    	this.runningBtnFlag = true;
		
		this.runningBtn = btnObj;
		this.runningMethod = btnObj.getAttribute("onclick");
		btnObj.setAttribute("onclick","");
		
		this.reverseStyle();
		
	},
	
	reverseStyle : function(){
		
		switch(this.runningBtn.tagName){
			
			case "img"	: 
			case "IMG"	:
				var imgsrc = this.runningBtn.getAttribute("src");
            	imgsrc = imgsrc.replace("off.png","on.png");
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;
            	
            default		:
            	var objClassName = this.runningBtn.getAttribute("class");    
            	objClassName += " on"; 
            	this.runningBtn.setAttribute("class",objClassName);
            	break;
		}
        
        setTimeout(this.runningMethod, this.delayTime);
        
        setTimeout(function () {procBtnReverse.returnStyle();}, this.delayTime);
        
	},
	
	returnStyle : function(){
		
		switch(this.runningBtn.tagName){
			
			case "img"	: 
			case "IMG"	:
				var imgsrc = this.runningBtn.getAttribute("src");
            	imgsrc = imgsrc.replace("on.png","off.png");
            	this.runningBtn.setAttribute("src",imgsrc);
            	break;
            
            default		:
            	var objClassName = this.runningBtn.getAttribute("class");    
	            objClassName = objClassName.replace(" on","");
	            this.runningBtn.setAttribute("class",objClassName);
            	break;
			
		}
	    
	    
	    this.runningBtn.setAttribute("onclick",this.runningMethod);
	    
	    if(this.returnClickBtn != null){
		
			this.returnClickBtn.setAttribute("onclick",this.returnClick);
			this.returnClickBtn = null;
		}
	    
	    this.runningBtnFlag = false;
	}
}

function pressReverseBtn(btnObj){
	
	procBtnReverse.init(btnObj);
	
}

function getMcc(){
	
	var mcc = ""; 
		
	try{
		var mccMnc = widget.sysInfo.SIM.getMccMnc();
		mcc = mccMnc.substr(0,3);
	}catch(e){}
	
	return mcc;
}
