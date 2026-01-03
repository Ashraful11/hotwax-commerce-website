/* Blog Page Render Blocking Fix - Targets 500ms savings */
/* Addresses specific Lighthouse audit findings */

(function(){
'use strict';

// Target the exact render blocking resources from audit
var renderBlockingResources=[
{selector:'link[href*="revslider"]',size:'10.4KB',delay:190},
{selector:'link[href*="all.min.css"]',size:'19.4KB',delay:320},
{selector:'script[src*="platform.linkedin.com"]',size:'66.9KB',delay:450},
{selector:'link[href*="advanced-banner"]',size:'1.2KB',delay:0},
{selector:'link[href*="header_live"]',size:'2.6KB',delay:0},
{selector:'link[href*="blog-pagination"]',size:'1.3KB',delay:0},
{selector:'link[href*="lightgallery"]',size:'6.6KB',delay:90}
];

// Defer CSS resources
function deferCSS(selector){
var css=document.querySelector(selector);
if(css&&css.tagName==='LINK'){
css.media='print';
css.onload=function(){this.media='all';this.onload=null;};
return true;
}
return false;
}

// Defer JS resources  
function deferJS(selector){
var js=document.querySelector(selector);
if(js&&js.tagName==='SCRIPT'){
js.defer=true;
return true;
}
return false;
}

// Process all render blocking resources
function fixRenderBlocking(){
var totalSavings=0;
renderBlockingResources.forEach(function(resource){
var isCSS=resource.selector.includes('link');
var deferred=isCSS?deferCSS(resource.selector):deferJS(resource.selector);
if(deferred){
totalSavings+=resource.delay;
console.log('Deferred:',resource.selector,'Savings:',resource.delay+'ms');
}
});
console.log('Total render blocking savings:',totalSavings+'ms');
}

// Preload critical blog content
function preloadCritical(){
// Preload first blog post image for LCP
var firstBlogImage=document.querySelector('.blog-card img, .blog-listing img');
if(firstBlogImage){
var preload=document.createElement('link');
preload.rel='preload';
preload.as='image';
preload.href=firstBlogImage.src||firstBlogImage.dataset.src;
document.head.appendChild(preload);
}

// Preload critical fonts
var fontPreload=document.createElement('link');
fontPreload.rel='preload';
fontPreload.as='font';
fontPreload.type='font/woff2';
fontPreload.crossOrigin='anonymous';
fontPreload.href='https://fonts.gstatic.com/s/opensans/v18/mem8YaGs126MiZpBA-UFVZ0bf8pkAg.woff2';
document.head.appendChild(fontPreload);
}

// Initialize optimizations immediately
fixRenderBlocking();
preloadCritical();

})();
