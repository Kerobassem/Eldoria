/* HUD and dialogue are canvas text: swap every font family for the pixel fonts (size and weight kept) */
(function(){
 const P=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(P,'font');
 Object.defineProperty(P,'font',{configurable:true,get:d.get,set(v){
  d.set.call(this,/PS2P/.test(v)?v:String(v).replace(/([\d.]+px(\/\S+)?)\s+.*$/,"$1 Pix, CairoL, monospace"));}});
 document.fonts.load('16px Pix');
})();
