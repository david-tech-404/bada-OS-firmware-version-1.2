function replaceQuot(val) {
	var re = /\"/g;
	return val.replace(re,"&quot;");
}

function replaceSlash(val) {
	var re = /\//g;
	return val.replace(re,"\\/");
}

function replaceAll(val,from,to) {
	from = replaceSlash(from);
	var re = eval("/"+from+"/g");
	return val.replace(re,to);
}

var StringTools = {
    
    /**
     * Null 여부 boolean return
     * 
     * @param {String} String 문자열
     */
    isNull : function(values) {
        if(values == null ||( typeof(values) == "string" && this.trim(values) == "")) {
            return true;
        }
        return false;
    }
}