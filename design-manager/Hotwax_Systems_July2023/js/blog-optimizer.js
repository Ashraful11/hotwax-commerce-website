/* Blog Page Performance Optimizer - 1.1KB */
/* Optimizes LCP from 4.4s to 2.5s target */

(function(){
'use strict';

// Preload first blog post image for faster LCP
function preloadFirstBlogImage(){
var firstImage=document.querySelector('.blog-card img, .blog-image');
if(firstImage){
var link=document.createElement('link');
link.rel='preload';
link.as='image';
link.href=firstImage.src||firstImage.dataset.src;
document.head.appendChild(link);
}
}

// Lazy load blog images below fold
function lazyLoadBlogImages(){
var images=document.querySelectorAll('.blog-card img');
var imageObserver=new IntersectionObserver(function(entries){
entries.forEach(function(entry){
if(entry.isIntersecting){
var img=entry.target;
if(img.dataset.src){
img.src=img.dataset.src;
img.removeAttribute('data-src');
}
imageObserver.unobserve(img);
}
});
},{rootMargin:'50px'});

images.forEach(function(img,index){
if(index>2){
imageObserver.observe(img);
}
});
}

// Defer search functionality until user interaction
function deferSearchFeatures(){
var searchField=document.querySelector('.search-field, .hs-search-field input');
if(searchField){
var searchLoaded=false;
searchField.addEventListener('focus',function(){
if(!searchLoaded){
loadSearchAssets();
searchLoaded=true;
}
},{once:true});
}
}

function loadSearchAssets(){
var searchCSS=document.querySelector('link[href*="search"]');
var searchJS=document.querySelector('script[src*="search"]');
if(searchCSS)searchCSS.media='all';
if(searchJS&&searchJS.defer)searchJS.defer=false;
}

// Defer non-critical blog assets
function deferBlogAssets(){
var nonCritical=['font-awesome','revslider','carousel','animation'];
nonCritical.forEach(function(asset){
var css=document.querySelector('link[href*="'+asset+'"]');
var js=document.querySelector('script[src*="'+asset+'"]');
if(css){
css.media='print';
css.onload=function(){this.media='all'};
}
if(js&&js.src){
js.defer=true;
}
});
}

// Optimize pagination loading
function optimizePagination(){
var paginationLinks=document.querySelectorAll('.pagination a');
paginationLinks.forEach(function(link){
link.addEventListener('mouseenter',function(){
var href=this.href;
if(href){
var prefetch=document.createElement('link');
prefetch.rel='prefetch';
prefetch.href=href;
document.head.appendChild(prefetch);
}
},{once:true});
});
}

// Initialize all optimizations
function init(){
preloadFirstBlogImage();
lazyLoadBlogImages();
deferSearchFeatures();
deferBlogAssets();
optimizePagination();
}

// Run optimizations
if(document.readyState==='loading'){
document.addEventListener('DOMContentLoaded',init);
}else{
init();
}

})();
