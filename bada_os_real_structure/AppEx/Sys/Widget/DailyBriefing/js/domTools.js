/**
 * Utility functions to work with the DOM.
 */

var DOM_ELEMENT_NODE = 1;
var DOM_ATTRIBUTE_NODE = 2;
var DOM_TEXT_NODE = 3;
var DOM_CDATA_SECTION_NODE = 4;
var DOM_DOCUMENT_NODE = 9;
var DOM_DOCUMENT_FRAGMENT_NODE = 11;

var DomTools =
{

    /**
     * load Xml Dom Document(IE/Safari/Firefox/Opera)
     * 
     * @param (String) xml Text 문자열
     * @return (Object) Dom Object
     */
	loadXmlDom : function(strXml) {
	    if(window.ActiveXObject){
            var xmlDoc = new ActiveXObject('Microsoft.XMLDOM');
            xmlDoc.async = "false";
            return xmlDoc.loadXML(strXml);
        }else{
            var domParser = new DOMParser();
            var xmlDoc = domParser.parseFromString(strXml, 'application/xml');
            //var xmlDoc = domParser.parseFromString(strXml, 'text/xml');
            if(this.checkForParseError(xmlDoc).errorCode == 0){
                return null;
            }else{
                return xmlDoc;  
            }
        }
	},
	
	
	/**
	 * ParseError Check
	 * 
	 * @param (Object) Dom Object
	 * @return (Object) Json Object
	 */
	checkForParseError: function(xmlDocument) {
	    var errorNamespace = 'http://www.mozilla.org/newlayout/xml/parsererror.xml';
        var documentElement = xmlDocument.documentElement;
        var parseError = { errorCode : 0 };
        if (documentElement.nodeName == 'parsererror' && documentElement.namespaceURI == errorNamespace) {
            parseError.errorCode = 1;
            var sourceText =
                documentElement.getElementsByTagNameNS(errorNamespace, 'sourcetext')[0];
            if (sourceText != null) {
                parseError.srcText = sourceText.firstChild.data
            }
            parseError.reason = documentElement.firstChild.data;
        }
        return parseError;
	},
	
	/**
	 * 비 IE 계열 브라우져에서 selectNodes 사용하도록 정의.
	 */
	setXpathForNonIE: function() {
	    
	    if( document.implementation.hasFeature("XPath", "3.0") ) {
    		XMLDocument.prototype.selectNodes = function(cXPathString, xNode){
    	  		if( !xNode ) { xNode = this; } 
    	
    	  		var oNSResolver = this.createNSResolver(this.documentElement)
    	  		var aItems = this.evaluate(cXPathString, xNode, oNSResolver, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null)
    	  		var aResult = [];
    			for( var i = 0; i < aItems.snapshotLength; i++) {
    				aResult[i] =  aItems.snapshotItem(i);
    			}
    	  
    	  		return aResult;
    	 	}
    	 	XMLDocument.prototype.selectSingleNode = function(cXPathString, xNode) {
    	  		if( !xNode ) { xNode = this; } 
    	
    			var xItems = this.selectNodes(cXPathString, xNode);
    		  	if( xItems.length > 0 ) {
    		   		return xItems[0];
    		  	} else {
    		   		return null;
    		  	}
    		}
    	
    	 	Element.prototype.selectNodes = function(cXPathString) {
    	  		if(this.ownerDocument.selectNodes) {
    	   			return this.ownerDocument.selectNodes(cXPathString, this);
    	  		} else{throw "For XML Elements Only";}
    	 	}
    	
    	 	Element.prototype.selectSingleNode = function(cXPathString) { 
    	  		if(this.ownerDocument.selectSingleNode) {
    	   			return this.ownerDocument.selectSingleNode(cXPathString, this);
    	  		}
    	  		else{throw "For XML Elements Only";}
    	 	}
    	}
    	// end
	},
    
	MoveChildren : function( source, target ) {
		if ( source == target )
			return ;

		var eChild ;
		while ( (eChild = source.firstChild) )
			target.appendChild( source.removeChild( eChild ) ) ;
	},

	// Remove blank spaces from the beginning and the end of the contents of a node.
	TrimNode : function( node, ignoreEndBRs ) {
		this.LTrimNode( node ) ;
		this.RTrimNode( node, ignoreEndBRs ) ;
	},

	LTrimNode : function( node ) {
		var eChildNode ;

		while ( (eChildNode = node.firstChild) ) {
			if ( eChildNode.nodeType == 3 ) {
				var sTrimmed = eChildNode.nodeValue.LTrim() ;
				var iOriginalLength = eChildNode.nodeValue.length ;

				if ( sTrimmed.length == 0 ) {
					node.removeChild( eChildNode ) ;
					continue ;
				} else if ( sTrimmed.length < iOriginalLength ) {
					eChildNode.splitText( iOriginalLength - sTrimmed.length ) ;
					node.removeChild( node.firstChild ) ;
				}
			}
			break ;
		}
	},

	RTrimNode : function( node, ignoreEndBRs ) {
		var eChildNode ;

		while ( (eChildNode = node.lastChild) ) {
			switch ( eChildNode.nodeType ) {
				case 1 :
					if ( eChildNode.nodeName.toUpperCase() == 'BR' && ( ignoreEndBRs || eChildNode.getAttribute( 'type', 2 ) == '_moz' ) ) {
						// Use "eChildNode.parentNode" instead of "node" to avoid IE bug (#324).
						eChildNode.parentNode.removeChild( eChildNode ) ;
						continue ;
					}
					break ;

				case 3 :
					var sTrimmed = eChildNode.nodeValue.RTrim() ;
					var iOriginalLength = eChildNode.nodeValue.length ;

					if ( sTrimmed.length == 0 ) {
						// If the trimmed text node is empty, just remove it.
						
						// Use "eChildNode.parentNode" instead of "node" to avoid IE bug (#81).
						eChildNode.parentNode.removeChild( eChildNode ) ;
						continue ;
					} else if ( sTrimmed.length < iOriginalLength ) {
						// If the trimmed text lenght is less than the original
						// lenght, strip all spaces from the end by splitting
						// the text and removing the resulting useless node.

						eChildNode.splitText( sTrimmed.length ) ;
						// Use "node.lastChild.parentNode" instead of "node" to avoid IE bug (#81).
						node.lastChild.parentNode.removeChild( node.lastChild ) ;
					}
			}
			break ;
		}
	},

	RemoveNode : function( node, excludeChildren ) {
		if ( excludeChildren )
		{
			// Move all children before the node.
			var eChild ;
			while ( (eChild = node.firstChild) )
				node.parentNode.insertBefore( node.removeChild( eChild ), node ) ;
		}

		return node.parentNode.removeChild( node ) ;
	},

	GetFirstChild : function( node, childNames )
	{
		// If childNames is a string, transform it in a Array.
		if ( typeof ( childNames ) == 'string' )
			childNames = [ childNames ] ;

		var eChild = node.firstChild ;
		while( eChild )
		{
			if ( eChild.nodeType == 1 && eChild.tagName.Equals.apply( eChild.tagName, childNames ) )
				return eChild ;

			eChild = eChild.nextSibling ;
		}

		return null ;
	},

	GetLastChild : function( node, childNames )
	{
		// If childNames is a string, transform it in a Array.
		if ( typeof ( childNames ) == 'string' )
			childNames = [ childNames ] ;

		var eChild = node.lastChild ;
		while( eChild )
		{
			if ( eChild.nodeType == 1 && ( !childNames || eChild.tagName.Equals( childNames ) ) )
				return eChild ;

			eChild = eChild.previousSibling ;
		}

		return null ;
	},

	/*
	 * Gets the previous element (nodeType=1) in the source order. Returns
	 * "null" If no element is found.
	 *		@param {Object} currentNode The node to start searching from.
	 *		@param {Boolean} ignoreSpaceTextOnly Sets how text nodes will be
	 *				handled. If set to "true", only white spaces text nodes
	 *				will be ignored, while non white space text nodes will stop
	 *				the search, returning null. If "false" or ommitted, all
	 *				text nodes are ignored.
	 *		@param {string[]} stopSearchElements An array of element names that
	 *				will cause the search to stop when found, returning null.
	 *				May be ommitted (or null).
	 *		@param {string[]} ignoreElements An array of element names that
	 *				must be ignored during the search.
	 */
	GetPreviousSourceElement : function( currentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements )
	{
		if ( !currentNode )
			return null ;

		if ( stopSearchElements && currentNode.nodeType == 1 && currentNode.nodeName.IEquals( stopSearchElements ) )
			return null ;

		if ( currentNode.previousSibling )
			currentNode = currentNode.previousSibling ;
		else
			return this.GetPreviousSourceElement( currentNode.parentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements ) ;

		while ( currentNode )
		{
			if ( currentNode.nodeType == 1 )
			{
				if ( stopSearchElements && currentNode.nodeName.IEquals( stopSearchElements ) )
					break ;

				if ( !ignoreElements || !currentNode.nodeName.IEquals( ignoreElements ) )
					return currentNode ;
			}
			else if ( ignoreSpaceTextOnly && currentNode.nodeType == 3 && currentNode.nodeValue.RTrim().length > 0 )
				break ;

			if ( currentNode.lastChild )
				currentNode = currentNode.lastChild ;
			else
				return this.GetPreviousSourceElement( currentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements ) ;
		}

		return null ;
	},

	/*
	 * Gets the next element (nodeType=1) in the source order. Returns
	 * "null" If no element is found.
	 *		@param {Object} currentNode The node to start searching from.
	 *		@param {Boolean} ignoreSpaceTextOnly Sets how text nodes will be
	 *				handled. If set to "true", only white spaces text nodes
	 *				will be ignored, while non white space text nodes will stop
	 *				the search, returning null. If "false" or ommitted, all
	 *				text nodes are ignored.
	 *		@param {string[]} stopSearchElements An array of element names that
	 *				will cause the search to stop when found, returning null.
	 *				May be ommitted (or null).
	 *		@param {string[]} ignoreElements An array of element names that
	 *				must be ignored during the search.
	 */
	GetNextSourceElement : function( currentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements )
	{
		if ( !currentNode )
			return null ;

		if ( currentNode.nextSibling )
			currentNode = currentNode.nextSibling ;
		else
			return this.GetNextSourceElement( currentNode.parentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements ) ;

		while ( currentNode )
		{
			if ( currentNode.nodeType == 1 )
			{
				if ( stopSearchElements && currentNode.nodeName.IEquals( stopSearchElements ) )
					break ;

				if ( !ignoreElements || !currentNode.nodeName.IEquals( ignoreElements ) )
					return currentNode ;
			}
			else if ( ignoreSpaceTextOnly && currentNode.nodeType == 3 && currentNode.nodeValue.RTrim().length > 0 )
				break ;

			if ( currentNode.firstChild )
				currentNode = currentNode.firstChild ;
			else
				return this.GetNextSourceElement( currentNode, ignoreSpaceTextOnly, stopSearchElements, ignoreElements ) ;
		}

		return null ;
	},

	// Inserts a element after a existing one.
	InsertAfterNode : function( existingNode, newNode )
	{
		return existingNode.parentNode.insertBefore( newNode, existingNode.nextSibling ) ;
	},

	GetParents : function( node )
	{
		var parents = new Array() ;

		while ( node )
		{
			parents.splice( 0, 0, node ) ;
			node = node.parentNode ;
		}

		return parents ;
	},

	GetIndexOf : function( node )
	{
		var currentNode = node.parentNode ? node.parentNode.firstChild : null ;
		var currentIndex = -1 ;

		while ( currentNode )
		{
			currentIndex++ ;

			if ( currentNode == node )
				return currentIndex ;

			currentNode = currentNode.nextSibling ;
		}

		return -1 ;
	},
	
	/**
	 * Returns the text value if a node...
	 */
	getXmlValue : function(node) {
	    if (!node) {
            return '';
        }
    
        var ret = '';
        
        if (node.nodeType == DOM_TEXT_NODE ||
            node.nodeType == DOM_CDATA_SECTION_NODE ||
            node.nodeType == DOM_ATTRIBUTE_NODE) {
            ret += node.nodeValue;
        } else if (node.nodeType == DOM_ELEMENT_NODE ||
                 node.nodeType == DOM_DOCUMENT_NODE ||
                 node.nodeType == DOM_DOCUMENT_FRAGMENT_NODE) {
            for (var i = 0; i < node.childNodes.length; ++i) {
                //ret += arguments.callee(node.childNodes[i]);
                ret += this.getXmlValue(node.childNodes[i]);
            }
        }
        return ret;
	},
	
	/**
	 * Returns the representation of a node as XML text.
	 */
	getXmlText : function(node) {

	    var ret = '';
  
        if (node.nodeType == DOM_TEXT_NODE) {
            ret += this.xmlEscapeText(node.nodeValue);
        } else if (node.nodeType == DOM_ELEMENT_NODE) {
            ret += '<' + node.nodeName.toLowerCase();
            for (var i = 0; i < node.attributes.length; ++i) {
                var a = node.attributes[i];
                if (a && a.nodeName && a.nodeValue && a.nodeName!='contentEditable' ) {    
                    ret += ' ' + a.nodeName.toLowerCase();
                    ret += '="' + this.xmlEscapeAttr(a.nodeValue) + '"';
                }
            }
    
            if (node.childNodes.length == 0) {
                ret += '/>';
    
            } else {
                ret += '>';
                for (var i = 0; i < node.childNodes.length; ++i) {
                    ret += this.getXmlText(node.childNodes[i]);
                }
                ret += '</' + node.nodeName.toLowerCase() + '>';
            }
        
        } else if (node.nodeType == DOM_DOCUMENT_NODE ||
                 node.nodeType == DOM_DOCUMENT_FRAGMENT_NODE) {
            for (var i = 0; i < node.childNodes.length; ++i) {
                ret += this.getXmlText(node.childNodes[i]);
            }
        }
        return ret;
	},
	
	/**
	 * Escape XML special markup chracters: tag delimiter < > and entity
	 * reference start delimiter &. The escaped string can be used in XML
	 * text portions (i.e. between tags).
	 */
	xmlEscapeText : function(s) {
	    return s.replace(/&/g, '&').replace(/</g, '<;').replace(/>/g, '>');
	},
	
	/**
	 * Escape XML special markup characters: tag delimiter < > entity
	 * reference start delimiter & and quotes ". The escaped string can be
	 * used in double quoted XML attribute value portions (i.e. in
	 * attributes within start tags).
	 */
	xmlEscapeAttr : function(s) {
	    return this.xmlEscapeText(s).replace(/\"/g, '"');
	},
	
	/**
	 * Escape markup in XML text, but don't touch entity references. The
	 * escaped string can be used as XML text (i.e. between tags).
	 */
	xmlEscapeTags : function(s) {
	    return s.replace(/</g, '<;').replace(/>/g, '>');
	}
	
} ;����DCB:   }     