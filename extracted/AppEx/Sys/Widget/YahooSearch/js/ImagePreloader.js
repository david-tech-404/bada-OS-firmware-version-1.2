/*
 * Preload a list of images, firing an event when complete.
 */
var WidgetImagePreloader = function()
{
	this._Images = new Array() ;
}

WidgetImagePreloader.prototype =
{
	AddImages : function( images )
	{
		if ( typeof( images ) == 'string' )
			images = images.split( ';' ) ;

		this._Images = this._Images.concat( images ) ;
	},

	Start : function()
	{
		var aImages = this._Images ;
		this._PreloadCount = aImages.length ;

		for ( var i = 0 ; i < aImages.length ; i++ )
		{
			var eImg = document.createElement( 'img' ) ;
			eImg.onload = eImg.onerror = _WidgetImagePreloader_OnImage;
			eImg._WidgetImagePreloader = this ;
			eImg.src = aImages[i] ;

			_WidgetImagePreloader_ImageCache.push( eImg ) ;
			
		}
	}
};

// All preloaded images must be placed in a global array, otherwise the preload
// magic will not happen.
var _WidgetImagePreloader_ImageCache = new Array();

function _WidgetImagePreloader_OnImage()
{
    var oImagePreloader = this._WidgetImagePreloader ;

	if ( (--oImagePreloader._PreloadCount) == 0 && oImagePreloader.OnComplete ) {
		oImagePreloader.OnComplete();
	}
    
	this._WidgetImagePreloader = null ;
}