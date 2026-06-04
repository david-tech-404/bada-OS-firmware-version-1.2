
function openURL( url ) {
    try {
        widget.openURL( url );
    } catch(e) {
        window.location.href = url;
    }
}

function resizeWindow( width, height ) {

	try {
		widget.window.resizeWindow( width, height ); //device
	} catch (e) {
		window.resizeTo( width+8, height+140 ); //browser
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

/**
 * 기기의 유효사이즈를 추출한다
 * 
 * @param rqMethod 추출범위 ( hw, hh, ww, wh )
 * @return 유효사이즈
 */
function getWidgetFullmodeSize( rqMethod ) {
    
    var sizeArr = new Array();
    try {
        sizeArr = widget.getFullmodeSize().split(",");
    } catch (e) {
        sizeArr = "480,762,0,0".split(",");
    }
    
    var method = ( rqMethod && rqMethod != "" ) ? rqMethod : "full" ;
    
    if ( sizeArr && sizeArr.length == 4 ) {
        
        if ( method == "full" ) {
            return sizeArr.toString();
        } else if ( method == "hw" ) {
            return sizeArr[0];
        } else if ( method == "hh" ) {
            return sizeArr[1];
        } else if ( method == "ww" ) {
            return sizeArr[2];
        } else if ( method == "wh" ) {
            return sizeArr[3];
        } else {
            return sizeArr.toString();
        }
    } else {
        return "";
    }
}



/**
 * 기기의 indicator 색상을 추출한다
 * 
 * @param rqMethod 추출범위 ( r,g,b,a )
 * @return indicator 색상값
 */
function getIndicatorColor( rqMethod ) {
    
    var colorArr = new Array();
    try {
        colorArr = widget.getIndicatorColor().split(",");
    } catch (e) {
    	colorArr = "80,80,80,1".split(",");
    }
    
    var method = ( rqMethod && rqMethod != "" ) ? rqMethod : "full" ;
    
    if ( colorArr && colorArr.length == 4 ) {
        
        if ( method == "full" ) {
            return colorArr.toString();
        } else if ( method == "r" ) {
            return colorArr[0];
        } else if ( method == "g" ) {
            return colorArr[1];
        } else if ( method == "b" ) {
            return colorArr[2];
        } else if ( method == "a" ) {
            return colorArr[3];
        } else {
            return colorArr.toString();
        }
    } else {
        return "";
    }
    
}