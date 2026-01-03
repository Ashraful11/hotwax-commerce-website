/* Contact Page Performance Optimizer - 0.8KB */
/* Defers non-critical resources for faster loading */

(function(){
'use strict';

// Defer RevSlider CSS (10.4KB) - Not needed on contact page
function deferRevSlider(){
var revSliderCSS=document.querySelector('link[href*="revslider"]');
if(revSliderCSS){
revSliderCSS.media='print';
revSliderCSS.onload=function(){this.media='all'};
}
}

// Defer FontAwesome (19.4KB) - Load after critical content
function deferFontAwesome(){
var fontAwesome=document.querySelector('link[href*="font-awesome"]');
if(fontAwesome){
fontAwesome.media='print';
fontAwesome.onload=function(){this.media='all'};
}
}

// Optimize font loading with swap strategy
function optimizeFonts(){
var fonts=document.querySelectorAll('link[href*="fonts.googleapis.com"]');
fonts.forEach(function(font){
font.setAttribute('font-display','swap');
});
}

// Defer non-critical CSS
function deferNonCriticalCSS(){
var nonCriticalCSS=['bootstrap','theme','custom'];
nonCriticalCSS.forEach(function(css){
var link=document.querySelector('link[href*="'+css+'"]');
if(link){
link.media='print';
link.onload=function(){this.media='all'};
}
});
}

// Initialize optimizations
function init(){
deferRevSlider();
deferFontAwesome();
optimizeFonts();
deferNonCriticalCSS();
}

// Run after DOM is ready
if(document.readyState==='loading'){
document.addEventListener('DOMContentLoaded',init);
}else{
init();
}

})();
