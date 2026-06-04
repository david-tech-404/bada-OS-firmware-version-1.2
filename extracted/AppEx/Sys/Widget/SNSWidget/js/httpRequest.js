
  
var timeoutSecs = 50; 


function cRequest( url, callback, startRefresh, method, body ) 
{
	this.url = url;
	this.callback = callback;
	this.body = body;
	this.method = method;
	this.startRefresh;
	this.req;
	this.send();
	this.tempTimerId;
}
	
cRequest.prototype.getXMLHttpRequest = function()
{
	var xmlHttp = null;
	try
	{
		xmlHttp = new XMLHttpRequest();
	} 
	catch( e ) 
	{
		try
		{
			xmlHttp = new ActiveXObject("Msxml2.XMLHTTP");
		} 
		catch( e )
		{
			try
			{
				xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
			} 
			catch( e1 ) { }
		}
	}
	return xmlHttp;
}

cRequest.prototype.send = function()
{
	try
	{
		globals.isNetwork = window.widget.sysInfo.network.getIsNetworkAvailable();
	} 
	catch( e )
	{
		globals.isNetwork = true;
	}
		
	if( !globals.isNetwork ) 
	{
		showNetworkAccessError(true);
		return;
	}	

	try 
	{
		var tReq = this.getXMLHttpRequest();
		this.req = tReq;
		var httpMethod = this.method ? this.method : 'GET';
		this.req.open( httpMethod, this.url, true );
		var cRequest = this;
		this.req.onreadystatechange = function() { cRequest.onStateChange.call( cRequest ); }
		this.req.setRequestHeader( "Content-type", "text/xml" );
		try
		{
			var lang = widget.sysInfo.getLanguage();
		}
		catch ( e ) { lang ="en"; }
		
	    globals.isAborted = false;
		
		this.req.setRequestHeader( "Content-Language", lang );
		this.req.setRequestHeader( "Accept-Language", lang );
		this.req.setRequestHeader( "Cache-Control", "no-cache, no-store, no-transform" );
		
		this.req.send( httpMethod == 'POST' ? this.body : null );	
			
		if( globals.timerId == null )
		{
			globals.timerId = setTimeout( function () {cRequest.timeOut( tReq );}, timeoutSecs*1000 );
		}
	}
	catch( e )
	{
		this.tempTimerId = setTimeout( function () {cRequest.shotTimerId();},10 );
	    stopRefreshing();
		showNetworkConnectionError(globals.runningMethod);
		mustCallAfterNotify();
		return;
	}		
}
	
cRequest.prototype.onStateChange = function()
{
    if (!globals.isAborted) {
    	this.onReqChage( this );
    }
}

cRequest.prototype.onReqChage = function(cReq)
{
	var result = null;
	result = new RequestResult();

	if (cReq.req.readyState < 0)
	{
		this.tempTimerId = setTimeout(function() { cReq.shotTimerId(); }, 10);
		globals.isRunning = false;
	    stopRefreshing();
		showNetworkConnectionError(globals.runningMethod);
		mustCallAfterNotify();
		return;
	}
	else
	{
		if(cReq.req.readyState > 4)
		{
			showNetworkConnectionError(globals.runningMethod);
			return;
		}
		else if (cReq.req.readyState == 4)
		{
			this.tempTimerId = setTimeout(function(){ cReq.shotTimerId(); }, 10);
			
			if (cReq.req.status == 200)		
			{
			    globals.iAutoRetry=0;
				result.status = "ok";
				result.resText = cReq.req.responseText;
				result.xmldom = this.getXmlDOM(cReq.req.responseText);
				result.cReq = cReq;
				
		        if (!globals.isAborted) {
		        	this.callback(result);
		        }
			}
			else if (cReq.req.status == 0 || cReq.req.status >= 12000)
			{
				if (globals.needRetry) {
				   
					if( globals.iAutoRetry++ < 2 ) {
	                    this.send();
	                     return;
	                }
	                else {
				        globals.iAutoRetry=0;
					    showNetworkConnectionError(globals.runningMethod);
					    return;
		            }
				} else {
				
					showNetworkConnectionError();
				}
			}
			else if(cReq.req.status == 400 || cReq.req.status == 401)
			{
			    globals.iAutoRetry = 0;
				result.status = "" + cReq.req.status;
				result.resText = cReq.req.responseText;
				result.xmldom = this.getXmlDOM(cReq.req.responseText);
				result.cReq = cReq;
				var xmllist = result.xmldom.getElementsByTagName("Response");
				if (xmllist.length > 0)
				{
					for (var i = 0; i < xmllist.length; i++)
					{
						var dom = xmllist.item(i);
						var ErrCode = dom.getAttribute("ErrCode");
					}
					if (ErrCode == '8001' || ErrCode == '8005')
					{
                        globals.methodBefKeyResolve = globals.runningMethod;
						globals.isRunning = false;
						
						getHost();						
						getKeyResolve();	
						return;
					}
					else if (ErrCode == '9001' || ErrCode == '3131' )
					{
						globals.isRunning = false;
					    stopRefreshing();
	                    try
	                    {
		                    widget.setPreferenceForKey( "", "NewsFeed" );
	                    }
	                    catch ( e ) { }
	                    
	                    if (ErrCode == '9001') {
	                    	var errSP = dom.getAttribute("ErrSP");
	                    	handleLogout(ErrCode, errSP);
	                    }
						return;
					}
				}
		        if (!globals.isAborted) this.callback(result);
			}
			else if(cReq.req.status == 500)
			{
			    globals.iAutoRetry=0;
				result.xmldom = this.getXmlDOM(cReq.req.responseText);
				var xmllist = result.xmldom.getElementsByTagName("Response");
				if (xmllist.length > 0)
				{
					for (var i = 0; i < xmllist.length; i++)
					{
						var dom = xmllist.item(i);
						var errCode = dom.getAttribute("ErrCode");
					}
					if (errCode == '1100') {
						showCallLimitExceed();
						return;
					}
				}
                if( cReq.url.indexOf( globals.normalAddress ) >= 0 || cReq.url.indexOf( globals.secureAddress ) >= 0 ) {
                	showServiceNA(globals.runningMethod);
                	return;
                }
			}
			else
			{
				showServiceNA(globals.runningMethod);
			}
		}
	}
}


cRequest.prototype.getXmlDOM = function ( xmlval )
{
	var xmlDoc = null;
	try
	{
		if( window.DOMParser )
		{
			var parser = new DOMParser();
			xmlDoc= parser.parseFromString( xmlval,"text/xml" );
		}
		else if( window.ActiveXObject )
		{
			xmlDoc = new ActiveXObject( "Microsoft.XMLDOM" );
			xmlDoc.async = "false";
			xmlDoc.loadXML( xmlval );
		}
	}
	catch( e ) { 	
	}
	return xmlDoc;
}

cRequest.prototype.shotTimerId = function()
{
	if( globals.timerId )
	{
		clearTimeout( globals.timerId );
		globals.timerId= null;
	}

	if( this.tempTimerId )
	{
		clearTimeout( this.tempTimerId );
		this.tempTimerId= null;
	}
}

cRequest.prototype.timeOut = function ( req )
{
	this.shotTimerId();
	if( req.readyStatus < 0 )
	{
		showNetworkAccessError(true);
		return;
	}
	else if( req.readyStatus != 4 )
	{
		try
		{
			window.widget.error.notify( 1 );
		}
		catch( e ) { }
		showNetworkConnectionError(globals.runningMethod);
		return;
	}
	try
	{
		window.widget.error.notify( 1 );
	}
	catch( e ) { }
	mustCallAfterNotify();
}

function RequestResult()
{
	var status;
	var resText;
	var xmldom;
	var cReq;
}

