/**
  * 쿠키값 추출
  * @param cookieName 쿠키명
  */
 function getCookie(cookieName) {

	  var search = cookieName + "=";
	  var cookie = document.cookie;

	  if( cookie.length > 0 )
	  {
		   startIndex = cookie.indexOf( cookieName );

		   if( startIndex != -1 )
		   {
			    startIndex += cookieName.length;

			    endIndex = cookie.indexOf( ";", startIndex );

			    if( endIndex == -1) endIndex = cookie.length;

			    return unescape( cookie.substring( startIndex + 1, endIndex ) );
		   } else {
		    	return "";
		   }
	  } else {
	   return "";
	  }
 }



 /**
  * 쿠키 설정
  * @param cookieName 쿠키명
  * @param cookieValue 쿠키값
  * @param expireDay 쿠키 유효날짜
  */
 function setCookie(cookieName, cookieValue, expireDate)
 {
  var today = new Date();
  today.setDate( today.getDate() + parseInt( expireDate ) );
  document.cookie = cookieName + "=" + escape( cookieValue ) + "; path=/; expires=" + today.toGMTString() + ";";
 }
 
 
 function clearCookie(){
 	
    var cookie  = document.cookie.split(";");
    var today;
    
    for(i=0;i<cookie.length;i++){
    
        name = cookie[i].substring(0, cookie[i].indexOf("="));
        
        today   = new Date();
        today.setDate(today.getDate() - 1);
    	document.cookie = name + "=; path=/; expires=" + today.toGMTString() + ";";
    	
    }
}
