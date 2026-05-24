(globalThis["webpackChunk_canva_web"] = globalThis["webpackChunk_canva_web"] || []).push([[65297],{

/***/ 91988:
function(_, __, __webpack_require__) {__webpack_require__.n_x = __webpack_require__.n;const __web_req__ = __webpack_require__;__web_req__(905716);__web_req__(644902);globalThis._5f74ec40302898c5a55451c9fbd04240 = globalThis._5f74ec40302898c5a55451c9fbd04240 || {};(function(__c) {var nGc,oGc;nGc=function(a,b,c){return __c.y(a.Gi).r9(b,c)};oGc=function(a,b){if(a===""||b.length===0)return[];const c=[];let d=0;for(const e of b)b=a.slice(d,d+e),c.push(b),d+=e;return c};
__c.tY=class{og({store:a,text:b,nb:c,textAlign:d,constraint:e}){var f=__c.kGc(a,b);a={fontSize:a.fontSize,fontFamily:a.kh,fontWeight:a.fontWeight,textAlign:d,textBaseline:"alphabetic"};if(c==null||b!==""&&c.length===0){switch(e.type){case "size":c=e.maxWidth;break;case "aspectRatio":c=this.Va.measureText({text:b,...a});if(c.width/c.height<=e.sYb)return{lines:[b],og:[c],lineHeight:c.fontBoundingBoxAscent+c.fontBoundingBoxDescent};c=Math.sqrt(c.width*c.height*e.O9b);break;default:throw new __c.z(e);
}c=nGc(this,f,c)}f=c.length;if(f===0)return{lines:[],og:[],lineHeight:0};b=f>1?oGc(b,c):[b];c=b.map(l=>l.trimEnd());d=this.Va.pj({zs:c,...a});const g=d[0].fontBoundingBoxAscent+d[0].fontBoundingBoxDescent;if(e.type!=="size"||e.maxHeight==null||f===1||g*f<=e.maxHeight)return{lines:c,og:d,lineHeight:g};f=Math.max(0,Math.floor(e.maxHeight/g)-1);const {text:h,...k}=this.Va.qg({text:`${b[f]}${c[f+1]}`,...a,maxWidth:e.maxWidth});return{lines:[...c.slice(0,f),h],og:[...d.slice(0,f),k],lineHeight:g}}constructor(a,
b){this.Va=a;this.Gi=b}};
}).call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240);}

}])
//# sourceMappingURL=sourcemaps/7ef94b868209ed9e.js.map