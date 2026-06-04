var timeoutSecs = 180;
var reqCnt = 0;

	function cRequest (posValue, url, callback, startRefresh, method, body) {
		this.posValue = posValue;
		this.url = url;
		this.callback = callback;
		this.body = body;
		this.method = method;
		this.startRefresh = startRefresh;
		this.req;
		this.send();
		this.tempTimerId;
	}
	
	cRequest.prototype.getXMLHttpRequest = function() {
		var xmlHttp = null;
		try {
			xmlHttp = new XMLHttpRequest();
		} catch(e) {
			try {
				xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
			} catch(e) {
				try {
					xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
				} catch(e1) { }
			}
		}

		return xmlHttp;
	}
	// *************** SEND **************
	cRequest.prototype.send = function() {
		try{
			globals.isNetwork = window.widget.sysInfo.network.getIsNetworkAvailable();
		} catch(e){
			globals.isNetwork = true;
		}

		
		if(!globals.isNetwork) {
			showAccessError(this.posValue);
			return;
		}
		
		try {	
			var tReq = this.getXMLHttpRequest();
			this.req = tReq;
			var httpMethod = this.method ? this.method : 'GET'; 
			this.req.open(httpMethod, this.url, true);
			var cRequest = this;
			this.req.onreadystatechange = function() { cRequest.onStateChange.call(cRequest); }
			if(httpMethod == 'POST'){
				this.req.setRequestHeader("Content-type", "text/xml");
				this.req.setRequestHeader("Cache-Control", "no-cache");
				/*
				this.req.setRequestHeader("Host", "samsung-finance.api.mobile.yahoo.com");
				this.req.setRequestHeader("Accept-Language", "en, *");
				this.req.setRequestHeader("Accept-Encoding", "gzip, deflate");
				this.req.setRequestHeader("Connection", "keep-alive");
				*/
			}
			this.req.send(httpMethod == 'POST' ? this.body : null);
			
			if(globals.timerId == null){
				globals.timerId = setTimeout(function () {cRequest.timeOut(tReq);}, timeoutSecs*1000);
			}
			
		} catch(e) {
			this.tempTimerId = setTimeout(function () {cRequest.shotTimerId();},10);//running timer kill	
			if(this.startRefresh == "OFF"){ 
				showNetworkError_back();
			}else{
				showNetworkError(this.posValue);
			}
			mustCallAfterNotify();
			return;	
		}	
			
	}
	
	cRequest.prototype.onStateChange = function() {		
		this.onReqChage(this);
	}
	
	cRequest.prototype.onReqChage = function(cReq) {
		
		   result = new RequestResult();

		   /*
		   if(this.posValue == 3){
				showNetworkError(this.posValue);
				return;
			}
			*/
		   
			if(cReq.req.readyState <= 0) {
				// response speed >> very High >> abnormal timeOut timer = null >> setTimeout 10   
				this.tempTimerId = setTimeout(function () {cReq.shotTimerId();},10);//running timer kill
				if(this.startRefresh == "OFF"){ 
					showNetworkError_back();
				}else{
					showNetworkError(this.posValue);
				}
				mustCallAfterNotify();
				return;	
			}else if(cReq.req.readyState == 4) {
				this.tempTimerId = setTimeout(function () {cReq.shotTimerId();},10);//running timer kill
				if (cReq.req.status == 200) {
					result.status ="ok";
					result.resText = cReq.req.responseText;
					result.xmldom = this.getXmlDOM(cReq.req.responseText);
					result.cReq = cReq;
					this.callback(result);
					
				}else if (cReq.req.status > 200 || cReq.req.status <= 0) {
					if(this.startRefresh == "OFF"){ 
						showNetworkError_back();
					}else{
						showNetworkError(this.posValue);
					}
					mustCallAfterNotify();
					return;	
					
				}
			}
	}

	cRequest.prototype.getXmlDOM = function (xmlval) {
		
		var xmlDoc = null;
		try{
			if(window.DOMParser) {
				var parser = new DOMParser();
				xmlDoc= parser.parseFromString(xmlval,"text/xml");
			} else if(window.ActiveXObject) {
				xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
				xmlDoc.async = "false";
				xmlDoc.loadXML(xmlval);
			} 
		} catch(e){
		}
		return xmlDoc;
	}
	
	cRequest.prototype.shotTimerId = function(){
		if(globals.timerId) {
			clearTimeout(globals.timerId);
			globals.timerId= null;
		}

		if(this.tempTimerId){
			clearTimeout(this.tempTimerId);
			this.tempTimerId= null;
		}	
	}
	
	cRequest.prototype.timeOut = function (req) {
		
		this.shotTimerId();//running timer kill
		if(req.readyStatus < 0) {
			if(this.startRefresh == "OFF"){ 
				showNetworkError_back();
			}else{
				showNetworkError(this.posValue);
			}
			return;		
		}else  if(req.readyStatus != 4) {
			req.abort();
			if(this.startRefresh == "OFF"){ 
				showNetworkError_back();
			}else{
				showNetworkError(this.posValue);
			}
			return;		
		}				

		try	{
			window.widget.error.notify(2);
		}catch(E){}
			
		mustCallAfterNotify();

	}
	
//Request Result
	function RequestResult () {
		var status;//ok,error
		var resText;
		var xmldom;
		var cReq;
	}
	
	function  getTextToXmlDOM(xmlval) {
		
		var xmlDoc = null;
		try{
			if(window.DOMParser) {
				var parser = new DOMParser();
				xmlDoc= parser.parseFromString(xmlval,"text/xml");
			} else if(window.ActiveXObject) {
				xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
				xmlDoc.async = "false";
				xmlDoc.loadXML(xmlval);
			} 
		} catch(e){
		}
		return xmlDoc;
	}
	

