/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/

!function(e){if("object"==typeof exports&&"undefined"!=typeof module)module.exports=e();else if("function"==typeof define&&define.amd)define([],e);else{("undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:this).JSZip=e()}}(function(){return function s(a,o,h){function u(r,e){if(!o[r]){if(!a[r]){var t="function"==typeof require&&require;if(!e&&t)return t(r,!0);if(l)return l(r,!0);var n=new Error("Cannot find module '"+r+"'");throw n.code="MODULE_NOT_FOUND",n}var i=o[r]={exports:{}};a[r][0].call(i.exports,function(e){var t=a[r][1][e];return u(t||e)},i,i.exports,s,a,o,h)}return o[r].exports}for(var l="function"==typeof require&&require,e=0;e<h.length;e++)u(h[e]);return u}({1:[function(e,t,r){"use strict";var d=e("./utils"),c=e("./support"),p="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";r.encode=function(e){for(var t,r,n,i,s,a,o,h=[],u=0,l=e.length,f=l,c="string"!==d.getTypeOf(e);u<e.length;)f=l-u,n=c?(t=e[u++],r=u<l?e[u++]:0,u<l?e[u++]:0):(t=e.charCodeAt(u++),r=u<l?e.charCodeAt(u++):0,u<l?e.charCodeAt(u++):0),i=t>>2,s=(3&t)<<4|r>>4,a=1<f?(15&r)<<2|n>>6:64,o=2<f?63&n:64,h.push(p.charAt(i)+p.charAt(s)+p.charAt(a)+p.charAt(o));return h.join("")},r.decode=function(e){var t,r,n,i,s,a,o=0,h=0,u="data:";if(e.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var l,f=3*(e=e.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(e.charAt(e.length-1)===p.charAt(64)&&f--,e.charAt(e.length-2)===p.charAt(64)&&f--,f%1!=0)throw new Error("Invalid base64 input, bad content length.");for(l=c.uint8array?new Uint8Array(0|f):new Array(0|f);o<e.length;)t=p.indexOf(e.charAt(o++))<<2|(i=p.indexOf(e.charAt(o++)))>>4,r=(15&i)<<4|(s=p.indexOf(e.charAt(o++)))>>2,n=(3&s)<<6|(a=p.indexOf(e.charAt(o++))),l[h++]=t,64!==s&&(l[h++]=r),64!==a&&(l[h++]=n);return l}},{"./support":30,"./utils":32}],2:[function(e,t,r){"use strict";var n=e("./external"),i=e("./stream/DataWorker"),s=e("./stream/Crc32Probe"),a=e("./stream/DataLengthProbe");function o(e,t,r,n,i){this.compressedSize=e,this.uncompressedSize=t,this.crc32=r,this.compression=n,this.compressedContent=i}o.prototype={getContentWorker:function(){var e=new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")),t=this;return e.on("end",function(){if(this.streamInfo.data_length!==t.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),e},getCompressedWorker:function(){return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},o.createWorkerFrom=function(e,t,r){return e.pipe(new s).pipe(new a("uncompressedSize")).pipe(t.compressWorker(r)).pipe(new a("compressedSize")).withStreamInfo("compression",t)},t.exports=o},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,t,r){"use strict";var n=e("./stream/GenericWorker");r.STORE={magic:"\0\0",compressWorker:function(){return new n("STORE compression")},uncompressWorker:function(){return new n("STORE decompression")}},r.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,t,r){"use strict";var n=e("./utils");var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t){return void 0!==e&&e.length?"string"!==n.getTypeOf(e)?function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}(0|t,e,e.length,0):function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t.charCodeAt(a))];return-1^e}(0|t,e,e.length,0):0}},{"./utils":32}],5:[function(e,t,r){"use strict";r.base64=!1,r.binary=!1,r.dir=!1,r.createFolders=!0,r.date=null,r.compression=null,r.compressionOptions=null,r.comment=null,r.unixPermissions=null,r.dosPermissions=null},{}],6:[function(e,t,r){"use strict";var n=null;n="undefined"!=typeof Promise?Promise:e("lie"),t.exports={Promise:n}},{lie:37}],7:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Uint32Array,i=e("pako"),s=e("./utils"),a=e("./stream/GenericWorker"),o=n?"uint8array":"array";function h(e,t){a.call(this,"FlateWorker/"+e),this._pako=null,this._pakoAction=e,this._pakoOptions=t,this.meta={}}r.magic="\b\0",s.inherits(h,a),h.prototype.processChunk=function(e){this.meta=e.meta,null===this._pako&&this._createPako(),this._pako.push(s.transformTo(o,e.data),!1)},h.prototype.flush=function(){a.prototype.flush.call(this),null===this._pako&&this._createPako(),this._pako.push([],!0)},h.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this._pako=null},h.prototype._createPako=function(){this._pako=new i[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var t=this;this._pako.onData=function(e){t.push({data:e,meta:t.meta})}},r.compressWorker=function(e){return new h("Deflate",e)},r.uncompressWorker=function(){return new h("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,t,r){"use strict";function A(e,t){var r,n="";for(r=0;r<t;r++)n+=String.fromCharCode(255&e),e>>>=8;return n}function n(e,t,r,n,i,s){var a,o,h=e.file,u=e.compression,l=s!==O.utf8encode,f=I.transformTo("string",s(h.name)),c=I.transformTo("string",O.utf8encode(h.name)),d=h.comment,p=I.transformTo("string",s(d)),m=I.transformTo("string",O.utf8encode(d)),_=c.length!==h.name.length,g=m.length!==d.length,b="",v="",y="",w=h.dir,k=h.date,x={crc32:0,compressedSize:0,uncompressedSize:0};t&&!r||(x.crc32=e.crc32,x.compressedSize=e.compressedSize,x.uncompressedSize=e.uncompressedSize);var S=0;t&&(S|=8),l||!_&&!g||(S|=2048);var z=0,C=0;w&&(z|=16),"UNIX"===i?(C=798,z|=function(e,t){var r=e;return e||(r=t?16893:33204),(65535&r)<<16}(h.unixPermissions,w)):(C=20,z|=function(e){return 63&(e||0)}(h.dosPermissions)),a=k.getUTCHours(),a<<=6,a|=k.getUTCMinutes(),a<<=5,a|=k.getUTCSeconds()/2,o=k.getUTCFullYear()-1980,o<<=4,o|=k.getUTCMonth()+1,o<<=5,o|=k.getUTCDate(),_&&(v=A(1,1)+A(B(f),4)+c,b+="up"+A(v.length,2)+v),g&&(y=A(1,1)+A(B(p),4)+m,b+="uc"+A(y.length,2)+y);var E="";return E+="\n\0",E+=A(S,2),E+=u.magic,E+=A(a,2),E+=A(o,2),E+=A(x.crc32,4),E+=A(x.compressedSize,4),E+=A(x.uncompressedSize,4),E+=A(f.length,2),E+=A(b.length,2),{fileRecord:R.LOCAL_FILE_HEADER+E+f+b,dirRecord:R.CENTRAL_FILE_HEADER+A(C,2)+E+A(p.length,2)+"\0\0\0\0"+A(z,4)+A(n,4)+f+b+p}}var I=e("../utils"),i=e("../stream/GenericWorker"),O=e("../utf8"),B=e("../crc32"),R=e("../signature");function s(e,t,r,n){i.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=t,this.zipPlatform=r,this.encodeFileName=n,this.streamFiles=e,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}I.inherits(s,i),s.prototype.push=function(e){var t=e.meta.percent||0,r=this.entriesCount,n=this._sources.length;this.accumulate?this.contentBuffer.push(e):(this.bytesWritten+=e.data.length,i.prototype.push.call(this,{data:e.data,meta:{currentFile:this.currentFile,percent:r?(t+100*(r-n-1))/r:100}}))},s.prototype.openedSource=function(e){this.currentSourceOffset=this.bytesWritten,this.currentFile=e.file.name;var t=this.streamFiles&&!e.file.dir;if(t){var r=n(e,t,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:r.fileRecord,meta:{percent:0}})}else this.accumulate=!0},s.prototype.closedSource=function(e){this.accumulate=!1;var t=this.streamFiles&&!e.file.dir,r=n(e,t,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(r.dirRecord),t)this.push({data:function(e){return R.DATA_DESCRIPTOR+A(e.crc32,4)+A(e.compressedSize,4)+A(e.uncompressedSize,4)}(e),meta:{percent:100}});else for(this.push({data:r.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},s.prototype.flush=function(){for(var e=this.bytesWritten,t=0;t<this.dirRecords.length;t++)this.push({data:this.dirRecords[t],meta:{percent:100}});var r=this.bytesWritten-e,n=function(e,t,r,n,i){var s=I.transformTo("string",i(n));return R.CENTRAL_DIRECTORY_END+"\0\0\0\0"+A(e,2)+A(e,2)+A(t,4)+A(r,4)+A(s.length,2)+s}(this.dirRecords.length,r,e,this.zipComment,this.encodeFileName);this.push({data:n,meta:{percent:100}})},s.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},s.prototype.registerPrevious=function(e){this._sources.push(e);var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.closedSource(t.previous.streamInfo),t._sources.length?t.prepareNextSource():t.end()}),e.on("error",function(e){t.error(e)}),this},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},s.prototype.error=function(e){var t=this._sources;if(!i.prototype.error.call(this,e))return!1;for(var r=0;r<t.length;r++)try{t[r].error(e)}catch(e){}return!0},s.prototype.lock=function(){i.prototype.lock.call(this);for(var e=this._sources,t=0;t<e.length;t++)e[t].lock()},t.exports=s},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,t,r){"use strict";var u=e("../compressions"),n=e("./ZipFileWorker");r.generateWorker=function(e,a,t){var o=new n(a.streamFiles,t,a.platform,a.encodeFileName),h=0;try{e.forEach(function(e,t){h++;var r=function(e,t){var r=e||t,n=u[r];if(!n)throw new Error(r+" is not a valid compression method !");return n}(t.options.compression,a.compression),n=t.options.compressionOptions||a.compressionOptions||{},i=t.dir,s=t.date;t._compressWorker(r,n).withStreamInfo("file",{name:e,dir:i,date:s,comment:t.comment||"",unixPermissions:t.unixPermissions,dosPermissions:t.dosPermissions}).pipe(o)}),o.entriesCount=h}catch(e){o.error(e)}return o}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,t,r){"use strict";function n(){if(!(this instanceof n))return new n;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var e=new n;for(var t in this)"function"!=typeof this[t]&&(e[t]=this[t]);return e}}(n.prototype=e("./object")).loadAsync=e("./load"),n.support=e("./support"),n.defaults=e("./defaults"),n.version="3.10.1",n.loadAsync=function(e,t){return(new n).loadAsync(e,t)},n.external=e("./external"),t.exports=n},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,t,r){"use strict";var u=e("./utils"),i=e("./external"),n=e("./utf8"),s=e("./zipEntries"),a=e("./stream/Crc32Probe"),l=e("./nodejsUtils");function f(n){return new i.Promise(function(e,t){var r=n.decompressed.getContentWorker().pipe(new a);r.on("error",function(e){t(e)}).on("end",function(){r.streamInfo.crc32!==n.decompressed.crc32?t(new Error("Corrupted zip : CRC32 mismatch")):e()}).resume()})}t.exports=function(e,o){var h=this;return o=u.extend(o||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:n.utf8decode}),l.isNode&&l.isStream(e)?i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):u.prepareContent("the loaded zip file",e,!0,o.optimizedBinaryString,o.base64).then(function(e){var t=new s(o);return t.load(e),t}).then(function(e){var t=[i.Promise.resolve(e)],r=e.files;if(o.checkCRC32)for(var n=0;n<r.length;n++)t.push(f(r[n]));return i.Promise.all(t)}).then(function(e){for(var t=e.shift(),r=t.files,n=0;n<r.length;n++){var i=r[n],s=i.fileNameStr,a=u.resolve(i.fileNameStr);h.file(a,i.decompressed,{binary:!0,optimizedBinaryString:!0,date:i.date,dir:i.dir,comment:i.fileCommentStr.length?i.fileCommentStr:null,unixPermissions:i.unixPermissions,dosPermissions:i.dosPermissions,createFolders:o.createFolders}),i.dir||(h.file(a).unsafeOriginalName=s)}return t.zipComment.length&&(h.comment=t.zipComment),h})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../stream/GenericWorker");function s(e,t){i.call(this,"Nodejs stream input adapter for "+e),this._upstreamEnded=!1,this._bindStream(t)}n.inherits(s,i),s.prototype._bindStream=function(e){var t=this;(this._stream=e).pause(),e.on("data",function(e){t.push({data:e,meta:{percent:0}})}).on("error",function(e){t.isPaused?this.generatedError=e:t.error(e)}).on("end",function(){t.isPaused?t._upstreamEnded=!0:t.end()})},s.prototype.pause=function(){return!!i.prototype.pause.call(this)&&(this._stream.pause(),!0)},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},t.exports=s},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,t,r){"use strict";var i=e("readable-stream").Readable;function n(e,t,r){i.call(this,t),this._helper=e;var n=this;e.on("data",function(e,t){n.push(e)||n._helper.pause(),r&&r(t)}).on("error",function(e){n.emit("error",e)}).on("end",function(){n.push(null)})}e("../utils").inherits(n,i),n.prototype._read=function(){this._helper.resume()},t.exports=n},{"../utils":32,"readable-stream":16}],14:[function(e,t,r){"use strict";t.exports={isNode:"undefined"!=typeof Buffer,newBufferFrom:function(e,t){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(e,t);if("number"==typeof e)throw new Error('The "data" argument must not be a number');return new Buffer(e,t)},allocBuffer:function(e){if(Buffer.alloc)return Buffer.alloc(e);var t=new Buffer(e);return t.fill(0),t},isBuffer:function(e){return Buffer.isBuffer(e)},isStream:function(e){return e&&"function"==typeof e.on&&"function"==typeof e.pause&&"function"==typeof e.resume}}},{}],15:[function(e,t,r){"use strict";function s(e,t,r){var n,i=u.getTypeOf(t),s=u.extend(r||{},f);s.date=s.date||new Date,null!==s.compression&&(s.compression=s.compression.toUpperCase()),"string"==typeof s.unixPermissions&&(s.unixPermissions=parseInt(s.unixPermissions,8)),s.unixPermissions&&16384&s.unixPermissions&&(s.dir=!0),s.dosPermissions&&16&s.dosPermissions&&(s.dir=!0),s.dir&&(e=g(e)),s.createFolders&&(n=_(e))&&b.call(this,n,!0);var a="string"===i&&!1===s.binary&&!1===s.base64;r&&void 0!==r.binary||(s.binary=!a),(t instanceof c&&0===t.uncompressedSize||s.dir||!t||0===t.length)&&(s.base64=!1,s.binary=!0,t="",s.compression="STORE",i="string");var o=null;o=t instanceof c||t instanceof l?t:p.isNode&&p.isStream(t)?new m(e,t):u.prepareContent(e,t,s.binary,s.optimizedBinaryString,s.base64);var h=new d(e,o,s);this.files[e]=h}var i=e("./utf8"),u=e("./utils"),l=e("./stream/GenericWorker"),a=e("./stream/StreamHelper"),f=e("./defaults"),c=e("./compressedObject"),d=e("./zipObject"),o=e("./generate"),p=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),_=function(e){"/"===e.slice(-1)&&(e=e.substring(0,e.length-1));var t=e.lastIndexOf("/");return 0<t?e.substring(0,t):""},g=function(e){return"/"!==e.slice(-1)&&(e+="/"),e},b=function(e,t){return t=void 0!==t?t:f.createFolders,e=g(e),this.files[e]||s.call(this,e,null,{dir:!0,createFolders:t}),this.files[e]};function h(e){return"[object RegExp]"===Object.prototype.toString.call(e)}var n={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(e){var t,r,n;for(t in this.files)n=this.files[t],(r=t.slice(this.root.length,t.length))&&t.slice(0,this.root.length)===this.root&&e(r,n)},filter:function(r){var n=[];return this.forEach(function(e,t){r(e,t)&&n.push(t)}),n},file:function(e,t,r){if(1!==arguments.length)return e=this.root+e,s.call(this,e,t,r),this;if(h(e)){var n=e;return this.filter(function(e,t){return!t.dir&&n.test(e)})}var i=this.files[this.root+e];return i&&!i.dir?i:null},folder:function(r){if(!r)return this;if(h(r))return this.filter(function(e,t){return t.dir&&r.test(e)});var e=this.root+r,t=b.call(this,e),n=this.clone();return n.root=t.name,n},remove:function(r){r=this.root+r;var e=this.files[r];if(e||("/"!==r.slice(-1)&&(r+="/"),e=this.files[r]),e&&!e.dir)delete this.files[r];else for(var t=this.filter(function(e,t){return t.name.slice(0,r.length)===r}),n=0;n<t.length;n++)delete this.files[t[n].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(e){var t,r={};try{if((r=u.extend(e||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:i.utf8encode})).type=r.type.toLowerCase(),r.compression=r.compression.toUpperCase(),"binarystring"===r.type&&(r.type="string"),!r.type)throw new Error("No output type specified.");u.checkSupport(r.type),"darwin"!==r.platform&&"freebsd"!==r.platform&&"linux"!==r.platform&&"sunos"!==r.platform||(r.platform="UNIX"),"win32"===r.platform&&(r.platform="DOS");var n=r.comment||this.comment||"";t=o.generateWorker(this,r,n)}catch(e){(t=new l("error")).error(e)}return new a(t,r.type||"string",r.mimeType)},generateAsync:function(e,t){return this.generateInternalStream(e).accumulate(t)},generateNodeStream:function(e,t){return(e=e||{}).type||(e.type="nodebuffer"),this.generateInternalStream(e).toNodejsStream(t)}};t.exports=n},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,t,r){"use strict";t.exports=e("stream")},{stream:void 0}],17:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e);for(var t=0;t<this.data.length;t++)e[t]=255&e[t]}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data[this.zero+e]},i.prototype.lastIndexOfSignature=function(e){for(var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.length-4;0<=s;--s)if(this.data[s]===t&&this.data[s+1]===r&&this.data[s+2]===n&&this.data[s+3]===i)return s-this.zero;return-1},i.prototype.readAndCheckSignature=function(e){var t=e.charCodeAt(0),r=e.charCodeAt(1),n=e.charCodeAt(2),i=e.charCodeAt(3),s=this.readData(4);return t===s[0]&&r===s[1]&&n===s[2]&&i===s[3]},i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return[];var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],18:[function(e,t,r){"use strict";var n=e("../utils");function i(e){this.data=e,this.length=e.length,this.index=0,this.zero=0}i.prototype={checkOffset:function(e){this.checkIndex(this.index+e)},checkIndex:function(e){if(this.length<this.zero+e||e<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+e+"). Corrupted zip ?")},setIndex:function(e){this.checkIndex(e),this.index=e},skip:function(e){this.setIndex(this.index+e)},byteAt:function(){},readInt:function(e){var t,r=0;for(this.checkOffset(e),t=this.index+e-1;t>=this.index;t--)r=(r<<8)+this.byteAt(t);return this.index+=e,r},readString:function(e){return n.transformTo("string",this.readData(e))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var e=this.readInt(4);return new Date(Date.UTC(1980+(e>>25&127),(e>>21&15)-1,e>>16&31,e>>11&31,e>>5&63,(31&e)<<1))}},t.exports=i},{"../utils":32}],19:[function(e,t,r){"use strict";var n=e("./Uint8ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,t,r){"use strict";var n=e("./DataReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.byteAt=function(e){return this.data.charCodeAt(this.zero+e)},i.prototype.lastIndexOfSignature=function(e){return this.data.lastIndexOf(e)-this.zero},i.prototype.readAndCheckSignature=function(e){return e===this.readData(4)},i.prototype.readData=function(e){this.checkOffset(e);var t=this.data.slice(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./DataReader":18}],21:[function(e,t,r){"use strict";var n=e("./ArrayReader");function i(e){n.call(this,e)}e("../utils").inherits(i,n),i.prototype.readData=function(e){if(this.checkOffset(e),0===e)return new Uint8Array(0);var t=this.data.subarray(this.zero+this.index,this.zero+this.index+e);return this.index+=e,t},t.exports=i},{"../utils":32,"./ArrayReader":17}],22:[function(e,t,r){"use strict";var n=e("../utils"),i=e("../support"),s=e("./ArrayReader"),a=e("./StringReader"),o=e("./NodeBufferReader"),h=e("./Uint8ArrayReader");t.exports=function(e){var t=n.getTypeOf(e);return n.checkSupport(t),"string"!==t||i.uint8array?"nodebuffer"===t?new o(e):i.uint8array?new h(n.transformTo("uint8array",e)):new s(n.transformTo("array",e)):new a(e)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,t,r){"use strict";r.LOCAL_FILE_HEADER="PK",r.CENTRAL_FILE_HEADER="PK",r.CENTRAL_DIRECTORY_END="PK",r.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK",r.ZIP64_CENTRAL_DIRECTORY_END="PK",r.DATA_DESCRIPTOR="PK\b"},{}],24:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../utils");function s(e){n.call(this,"ConvertWorker to "+e),this.destType=e}i.inherits(s,n),s.prototype.processChunk=function(e){this.push({data:i.transformTo(this.destType,e.data),meta:e.meta})},t.exports=s},{"../utils":32,"./GenericWorker":28}],25:[function(e,t,r){"use strict";var n=e("./GenericWorker"),i=e("../crc32");function s(){n.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(s,n),s.prototype.processChunk=function(e){this.streamInfo.crc32=i(e.data,this.streamInfo.crc32||0),this.push(e)},t.exports=s},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataLengthProbe for "+e),this.propName=e,this.withStreamInfo(e,0)}n.inherits(s,i),s.prototype.processChunk=function(e){if(e){var t=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=t+e.data.length}i.prototype.processChunk.call(this,e)},t.exports=s},{"../utils":32,"./GenericWorker":28}],27:[function(e,t,r){"use strict";var n=e("../utils"),i=e("./GenericWorker");function s(e){i.call(this,"DataWorker");var t=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,e.then(function(e){t.dataIsReady=!0,t.data=e,t.max=e&&e.length||0,t.type=n.getTypeOf(e),t.isPaused||t._tickAndRepeat()},function(e){t.error(e)})}n.inherits(s,i),s.prototype.cleanUp=function(){i.prototype.cleanUp.call(this),this.data=null},s.prototype.resume=function(){return!!i.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,n.delay(this._tickAndRepeat,[],this)),!0)},s.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(n.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},s.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var e=null,t=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":e=this.data.substring(this.index,t);break;case"uint8array":e=this.data.subarray(this.index,t);break;case"array":case"nodebuffer":e=this.data.slice(this.index,t)}return this.index=t,this.push({data:e,meta:{percent:this.max?this.index/this.max*100:0}})},t.exports=s},{"../utils":32,"./GenericWorker":28}],28:[function(e,t,r){"use strict";function n(e){this.name=e||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}n.prototype={push:function(e){this.emit("data",e)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(e){this.emit("error",e)}return!0},error:function(e){return!this.isFinished&&(this.isPaused?this.generatedError=e:(this.isFinished=!0,this.emit("error",e),this.previous&&this.previous.error(e),this.cleanUp()),!0)},on:function(e,t){return this._listeners[e].push(t),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(e,t){if(this._listeners[e])for(var r=0;r<this._listeners[e].length;r++)this._listeners[e][r].call(this,t)},pipe:function(e){return e.registerPrevious(this)},registerPrevious:function(e){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=e.streamInfo,this.mergeStreamInfo(),this.previous=e;var t=this;return e.on("data",function(e){t.processChunk(e)}),e.on("end",function(){t.end()}),e.on("error",function(e){t.error(e)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var e=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),e=!0),this.previous&&this.previous.resume(),!e},flush:function(){},processChunk:function(e){this.push(e)},withStreamInfo:function(e,t){return this.extraStreamInfo[e]=t,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var e in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,e)&&(this.streamInfo[e]=this.extraStreamInfo[e])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var e="Worker "+this.name;return this.previous?this.previous+" -> "+e:e}},t.exports=n},{}],29:[function(e,t,r){"use strict";var h=e("../utils"),i=e("./ConvertWorker"),s=e("./GenericWorker"),u=e("../base64"),n=e("../support"),a=e("../external"),o=null;if(n.nodestream)try{o=e("../nodejs/NodejsStreamOutputAdapter")}catch(e){}function l(e,o){return new a.Promise(function(t,r){var n=[],i=e._internalType,s=e._outputType,a=e._mimeType;e.on("data",function(e,t){n.push(e),o&&o(t)}).on("error",function(e){n=[],r(e)}).on("end",function(){try{var e=function(e,t,r){switch(e){case"blob":return h.newBlob(h.transformTo("arraybuffer",t),r);case"base64":return u.encode(t);default:return h.transformTo(e,t)}}(s,function(e,t){var r,n=0,i=null,s=0;for(r=0;r<t.length;r++)s+=t[r].length;switch(e){case"string":return t.join("");case"array":return Array.prototype.concat.apply([],t);case"uint8array":for(i=new Uint8Array(s),r=0;r<t.length;r++)i.set(t[r],n),n+=t[r].length;return i;case"nodebuffer":return Buffer.concat(t);default:throw new Error("concat : unsupported type '"+e+"'")}}(i,n),a);t(e)}catch(e){r(e)}n=[]}).resume()})}function f(e,t,r){var n=t;switch(t){case"blob":case"arraybuffer":n="uint8array";break;case"base64":n="string"}try{this._internalType=n,this._outputType=t,this._mimeType=r,h.checkSupport(n),this._worker=e.pipe(new i(n)),e.lock()}catch(e){this._worker=new s("error"),this._worker.error(e)}}f.prototype={accumulate:function(e){return l(this,e)},on:function(e,t){var r=this;return"data"===e?this._worker.on(e,function(e){t.call(r,e.data,e.meta)}):this._worker.on(e,function(){h.delay(t,arguments,r)}),this},resume:function(){return h.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(e){if(h.checkSupport("nodestream"),"nodebuffer"!==this._outputType)throw new Error(this._outputType+" is not supported by this method");return new o(this,{objectMode:"nodebuffer"!==this._outputType},e)}},t.exports=f},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,t,r){"use strict";if(r.base64=!0,r.array=!0,r.string=!0,r.arraybuffer="undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array,r.nodebuffer="undefined"!=typeof Buffer,r.uint8array="undefined"!=typeof Uint8Array,"undefined"==typeof ArrayBuffer)r.blob=!1;else{var n=new ArrayBuffer(0);try{r.blob=0===new Blob([n],{type:"application/zip"}).size}catch(e){try{var i=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);i.append(n),r.blob=0===i.getBlob("application/zip").size}catch(e){r.blob=!1}}}try{r.nodestream=!!e("readable-stream").Readable}catch(e){r.nodestream=!1}},{"readable-stream":16}],31:[function(e,t,s){"use strict";for(var o=e("./utils"),h=e("./support"),r=e("./nodejsUtils"),n=e("./stream/GenericWorker"),u=new Array(256),i=0;i<256;i++)u[i]=252<=i?6:248<=i?5:240<=i?4:224<=i?3:192<=i?2:1;u[254]=u[254]=1;function a(){n.call(this,"utf-8 decode"),this.leftOver=null}function l(){n.call(this,"utf-8 encode")}s.utf8encode=function(e){return h.nodebuffer?r.newBufferFrom(e,"utf-8"):function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=h.uint8array?new Uint8Array(o):new Array(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t}(e)},s.utf8decode=function(e){return h.nodebuffer?o.transformTo("nodebuffer",e).toString("utf-8"):function(e){var t,r,n,i,s=e.length,a=new Array(2*s);for(t=r=0;t<s;)if((n=e[t++])<128)a[r++]=n;else if(4<(i=u[n]))a[r++]=65533,t+=i-1;else{for(n&=2===i?31:3===i?15:7;1<i&&t<s;)n=n<<6|63&e[t++],i--;1<i?a[r++]=65533:n<65536?a[r++]=n:(n-=65536,a[r++]=55296|n>>10&1023,a[r++]=56320|1023&n)}return a.length!==r&&(a.subarray?a=a.subarray(0,r):a.length=r),o.applyFromCharCode(a)}(e=o.transformTo(h.uint8array?"uint8array":"array",e))},o.inherits(a,n),a.prototype.processChunk=function(e){var t=o.transformTo(h.uint8array?"uint8array":"array",e.data);if(this.leftOver&&this.leftOver.length){if(h.uint8array){var r=t;(t=new Uint8Array(r.length+this.leftOver.length)).set(this.leftOver,0),t.set(r,this.leftOver.length)}else t=this.leftOver.concat(t);this.leftOver=null}var n=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}(t),i=t;n!==t.length&&(h.uint8array?(i=t.subarray(0,n),this.leftOver=t.subarray(n,t.length)):(i=t.slice(0,n),this.leftOver=t.slice(n,t.length))),this.push({data:s.utf8decode(i),meta:e.meta})},a.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:s.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},s.Utf8DecodeWorker=a,o.inherits(l,n),l.prototype.processChunk=function(e){this.push({data:s.utf8encode(e.data),meta:e.meta})},s.Utf8EncodeWorker=l},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,t,a){"use strict";var o=e("./support"),h=e("./base64"),r=e("./nodejsUtils"),u=e("./external");function n(e){return e}function l(e,t){for(var r=0;r<e.length;++r)t[r]=255&e.charCodeAt(r);return t}e("setimmediate"),a.newBlob=function(t,r){a.checkSupport("blob");try{return new Blob([t],{type:r})}catch(e){try{var n=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return n.append(t),n.getBlob(r)}catch(e){throw new Error("Bug : can't construct the Blob.")}}};var i={stringifyByChunk:function(e,t,r){var n=[],i=0,s=e.length;if(s<=r)return String.fromCharCode.apply(null,e);for(;i<s;)"array"===t||"nodebuffer"===t?n.push(String.fromCharCode.apply(null,e.slice(i,Math.min(i+r,s)))):n.push(String.fromCharCode.apply(null,e.subarray(i,Math.min(i+r,s)))),i+=r;return n.join("")},stringifyByChar:function(e){for(var t="",r=0;r<e.length;r++)t+=String.fromCharCode(e[r]);return t},applyCanBeUsed:{uint8array:function(){try{return o.uint8array&&1===String.fromCharCode.apply(null,new Uint8Array(1)).length}catch(e){return!1}}(),nodebuffer:function(){try{return o.nodebuffer&&1===String.fromCharCode.apply(null,r.allocBuffer(1)).length}catch(e){return!1}}()}};function s(e){var t=65536,r=a.getTypeOf(e),n=!0;if("uint8array"===r?n=i.applyCanBeUsed.uint8array:"nodebuffer"===r&&(n=i.applyCanBeUsed.nodebuffer),n)for(;1<t;)try{return i.stringifyByChunk(e,r,t)}catch(e){t=Math.floor(t/2)}return i.stringifyByChar(e)}function f(e,t){for(var r=0;r<e.length;r++)t[r]=e[r];return t}a.applyFromCharCode=s;var c={};c.string={string:n,array:function(e){return l(e,new Array(e.length))},arraybuffer:function(e){return c.string.uint8array(e).buffer},uint8array:function(e){return l(e,new Uint8Array(e.length))},nodebuffer:function(e){return l(e,r.allocBuffer(e.length))}},c.array={string:s,array:n,arraybuffer:function(e){return new Uint8Array(e).buffer},uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(e)}},c.arraybuffer={string:function(e){return s(new Uint8Array(e))},array:function(e){return f(new Uint8Array(e),new Array(e.byteLength))},arraybuffer:n,uint8array:function(e){return new Uint8Array(e)},nodebuffer:function(e){return r.newBufferFrom(new Uint8Array(e))}},c.uint8array={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return e.buffer},uint8array:n,nodebuffer:function(e){return r.newBufferFrom(e)}},c.nodebuffer={string:s,array:function(e){return f(e,new Array(e.length))},arraybuffer:function(e){return c.nodebuffer.uint8array(e).buffer},uint8array:function(e){return f(e,new Uint8Array(e.length))},nodebuffer:n},a.transformTo=function(e,t){if(t=t||"",!e)return t;a.checkSupport(e);var r=a.getTypeOf(t);return c[r][e](t)},a.resolve=function(e){for(var t=e.split("/"),r=[],n=0;n<t.length;n++){var i=t[n];"."===i||""===i&&0!==n&&n!==t.length-1||(".."===i?r.pop():r.push(i))}return r.join("/")},a.getTypeOf=function(e){return"string"==typeof e?"string":"[object Array]"===Object.prototype.toString.call(e)?"array":o.nodebuffer&&r.isBuffer(e)?"nodebuffer":o.uint8array&&e instanceof Uint8Array?"uint8array":o.arraybuffer&&e instanceof ArrayBuffer?"arraybuffer":void 0},a.checkSupport=function(e){if(!o[e.toLowerCase()])throw new Error(e+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(e){var t,r,n="";for(r=0;r<(e||"").length;r++)n+="\\x"+((t=e.charCodeAt(r))<16?"0":"")+t.toString(16).toUpperCase();return n},a.delay=function(e,t,r){setImmediate(function(){e.apply(r||null,t||[])})},a.inherits=function(e,t){function r(){}r.prototype=t.prototype,e.prototype=new r},a.extend=function(){var e,t,r={};for(e=0;e<arguments.length;e++)for(t in arguments[e])Object.prototype.hasOwnProperty.call(arguments[e],t)&&void 0===r[t]&&(r[t]=arguments[e][t]);return r},a.prepareContent=function(r,e,n,i,s){return u.Promise.resolve(e).then(function(n){return o.blob&&(n instanceof Blob||-1!==["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(n)))&&"undefined"!=typeof FileReader?new u.Promise(function(t,r){var e=new FileReader;e.onload=function(e){t(e.target.result)},e.onerror=function(e){r(e.target.error)},e.readAsArrayBuffer(n)}):n}).then(function(e){var t=a.getTypeOf(e);return t?("arraybuffer"===t?e=a.transformTo("uint8array",e):"string"===t&&(s?e=h.decode(e):n&&!0!==i&&(e=function(e){return l(e,o.uint8array?new Uint8Array(e.length):new Array(e.length))}(e))),e):u.Promise.reject(new Error("Can't read the data of '"+r+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),i=e("./utils"),s=e("./signature"),a=e("./zipEntry"),o=e("./support");function h(e){this.files=[],this.loadOptions=e}h.prototype={checkSignature:function(e){if(!this.reader.readAndCheckSignature(e)){this.reader.index-=4;var t=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+i.pretty(t)+", expected "+i.pretty(e)+")")}},isSignature:function(e,t){var r=this.reader.index;this.reader.setIndex(e);var n=this.reader.readString(4)===t;return this.reader.setIndex(r),n},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var e=this.reader.readData(this.zipCommentLength),t=o.uint8array?"uint8array":"array",r=i.transformTo(t,e);this.zipComment=this.loadOptions.decodeFileName(r)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var e,t,r,n=this.zip64EndOfCentralSize-44;0<n;)e=this.reader.readInt(2),t=this.reader.readInt(4),r=this.reader.readData(t),this.zip64ExtensibleData[e]={id:e,length:t,value:r}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var e,t;for(e=0;e<this.files.length;e++)t=this.files[e],this.reader.setIndex(t.localHeaderOffset),this.checkSignature(s.LOCAL_FILE_HEADER),t.readLocalPart(this.reader),t.handleUTF8(),t.processAttributes()},readCentralDir:function(){var e;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER);)(e=new a({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(e);if(this.centralDirRecords!==this.files.length&&0!==this.centralDirRecords&&0===this.files.length)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var e=this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);if(e<0)throw!this.isSignature(0,s.LOCAL_FILE_HEADER)?new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html"):new Error("Corrupted zip: can't find end of central directory");this.reader.setIndex(e);var t=e;if(this.checkSignature(s.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===i.MAX_VALUE_16BITS||this.diskWithCentralDirStart===i.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===i.MAX_VALUE_16BITS||this.centralDirRecords===i.MAX_VALUE_16BITS||this.centralDirSize===i.MAX_VALUE_32BITS||this.centralDirOffset===i.MAX_VALUE_32BITS){if(this.zip64=!0,(e=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(e),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,s.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var r=this.centralDirOffset+this.centralDirSize;this.zip64&&(r+=20,r+=12+this.zip64EndOfCentralSize);var n=t-r;if(0<n)this.isSignature(t,s.CENTRAL_FILE_HEADER)||(this.reader.zero=n);else if(n<0)throw new Error("Corrupted zip: missing "+Math.abs(n)+" bytes.")},prepareReader:function(e){this.reader=n(e)},load:function(e){this.prepareReader(e),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},t.exports=h},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,t,r){"use strict";var n=e("./reader/readerFor"),s=e("./utils"),i=e("./compressedObject"),a=e("./crc32"),o=e("./utf8"),h=e("./compressions"),u=e("./support");function l(e,t){this.options=e,this.loadOptions=t}l.prototype={isEncrypted:function(){return 1==(1&this.bitFlag)},useUTF8:function(){return 2048==(2048&this.bitFlag)},readLocalPart:function(e){var t,r;if(e.skip(22),this.fileNameLength=e.readInt(2),r=e.readInt(2),this.fileName=e.readData(this.fileNameLength),e.skip(r),-1===this.compressedSize||-1===this.uncompressedSize)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if(null===(t=function(e){for(var t in h)if(Object.prototype.hasOwnProperty.call(h,t)&&h[t].magic===e)return h[t];return null}(this.compressionMethod)))throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new i(this.compressedSize,this.uncompressedSize,this.crc32,t,e.readData(this.compressedSize))},readCentralPart:function(e){this.versionMadeBy=e.readInt(2),e.skip(2),this.bitFlag=e.readInt(2),this.compressionMethod=e.readString(2),this.date=e.readDate(),this.crc32=e.readInt(4),this.compressedSize=e.readInt(4),this.uncompressedSize=e.readInt(4);var t=e.readInt(2);if(this.extraFieldsLength=e.readInt(2),this.fileCommentLength=e.readInt(2),this.diskNumberStart=e.readInt(2),this.internalFileAttributes=e.readInt(2),this.externalFileAttributes=e.readInt(4),this.localHeaderOffset=e.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");e.skip(t),this.readExtraFields(e),this.parseZIP64ExtraField(e),this.fileComment=e.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var e=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),0==e&&(this.dosPermissions=63&this.externalFileAttributes),3==e&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||"/"!==this.fileNameStr.slice(-1)||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var e=n(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=e.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=e.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=e.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=e.readInt(4))}},readExtraFields:function(e){var t,r,n,i=e.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});e.index+4<i;)t=e.readInt(2),r=e.readInt(2),n=e.readData(r),this.extraFields[t]={id:t,length:r,value:n};e.setIndex(i)},handleUTF8:function(){var e=u.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=o.utf8decode(this.fileName),this.fileCommentStr=o.utf8decode(this.fileComment);else{var t=this.findExtraFieldUnicodePath();if(null!==t)this.fileNameStr=t;else{var r=s.transformTo(e,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(r)}var n=this.findExtraFieldUnicodeComment();if(null!==n)this.fileCommentStr=n;else{var i=s.transformTo(e,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(i)}}},findExtraFieldUnicodePath:function(){var e=this.extraFields[28789];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileName)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null},findExtraFieldUnicodeComment:function(){var e=this.extraFields[25461];if(e){var t=n(e.value);return 1!==t.readInt(1)?null:a(this.fileComment)!==t.readInt(4)?null:o.utf8decode(t.readData(e.length-5))}return null}},t.exports=l},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,t,r){"use strict";function n(e,t,r){this.name=e,this.dir=r.dir,this.date=r.date,this.comment=r.comment,this.unixPermissions=r.unixPermissions,this.dosPermissions=r.dosPermissions,this._data=t,this._dataBinary=r.binary,this.options={compression:r.compression,compressionOptions:r.compressionOptions}}var s=e("./stream/StreamHelper"),i=e("./stream/DataWorker"),a=e("./utf8"),o=e("./compressedObject"),h=e("./stream/GenericWorker");n.prototype={internalStream:function(e){var t=null,r="string";try{if(!e)throw new Error("No output type specified.");var n="string"===(r=e.toLowerCase())||"text"===r;"binarystring"!==r&&"text"!==r||(r="string"),t=this._decompressWorker();var i=!this._dataBinary;i&&!n&&(t=t.pipe(new a.Utf8EncodeWorker)),!i&&n&&(t=t.pipe(new a.Utf8DecodeWorker))}catch(e){(t=new h("error")).error(e)}return new s(t,r,"")},async:function(e,t){return this.internalStream(e).accumulate(t)},nodeStream:function(e,t){return this.internalStream(e||"nodebuffer").toNodejsStream(t)},_compressWorker:function(e,t){if(this._data instanceof o&&this._data.compression.magic===e.magic)return this._data.getCompressedWorker();var r=this._decompressWorker();return this._dataBinary||(r=r.pipe(new a.Utf8EncodeWorker)),o.createWorkerFrom(r,e,t)},_decompressWorker:function(){return this._data instanceof o?this._data.getContentWorker():this._data instanceof h?this._data:new i(this._data)}};for(var u=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],l=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},f=0;f<u.length;f++)n.prototype[u[f]]=l;t.exports=n},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,l,t){(function(t){"use strict";var r,n,e=t.MutationObserver||t.WebKitMutationObserver;if(e){var i=0,s=new e(u),a=t.document.createTextNode("");s.observe(a,{characterData:!0}),r=function(){a.data=i=++i%2}}else if(t.setImmediate||void 0===t.MessageChannel)r="document"in t&&"onreadystatechange"in t.document.createElement("script")?function(){var e=t.document.createElement("script");e.onreadystatechange=function(){u(),e.onreadystatechange=null,e.parentNode.removeChild(e),e=null},t.document.documentElement.appendChild(e)}:function(){setTimeout(u,0)};else{var o=new t.MessageChannel;o.port1.onmessage=u,r=function(){o.port2.postMessage(0)}}var h=[];function u(){var e,t;n=!0;for(var r=h.length;r;){for(t=h,h=[],e=-1;++e<r;)t[e]();r=h.length}n=!1}l.exports=function(e){1!==h.push(e)||n||r()}}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}],37:[function(e,t,r){"use strict";var i=e("immediate");function u(){}var l={},s=["REJECTED"],a=["FULFILLED"],n=["PENDING"];function o(e){if("function"!=typeof e)throw new TypeError("resolver must be a function");this.state=n,this.queue=[],this.outcome=void 0,e!==u&&d(this,e)}function h(e,t,r){this.promise=e,"function"==typeof t&&(this.onFulfilled=t,this.callFulfilled=this.otherCallFulfilled),"function"==typeof r&&(this.onRejected=r,this.callRejected=this.otherCallRejected)}function f(t,r,n){i(function(){var e;try{e=r(n)}catch(e){return l.reject(t,e)}e===t?l.reject(t,new TypeError("Cannot resolve promise with itself")):l.resolve(t,e)})}function c(e){var t=e&&e.then;if(e&&("object"==typeof e||"function"==typeof e)&&"function"==typeof t)return function(){t.apply(e,arguments)}}function d(t,e){var r=!1;function n(e){r||(r=!0,l.reject(t,e))}function i(e){r||(r=!0,l.resolve(t,e))}var s=p(function(){e(i,n)});"error"===s.status&&n(s.value)}function p(e,t){var r={};try{r.value=e(t),r.status="success"}catch(e){r.status="error",r.value=e}return r}(t.exports=o).prototype.finally=function(t){if("function"!=typeof t)return this;var r=this.constructor;return this.then(function(e){return r.resolve(t()).then(function(){return e})},function(e){return r.resolve(t()).then(function(){throw e})})},o.prototype.catch=function(e){return this.then(null,e)},o.prototype.then=function(e,t){if("function"!=typeof e&&this.state===a||"function"!=typeof t&&this.state===s)return this;var r=new this.constructor(u);this.state!==n?f(r,this.state===a?e:t,this.outcome):this.queue.push(new h(r,e,t));return r},h.prototype.callFulfilled=function(e){l.resolve(this.promise,e)},h.prototype.otherCallFulfilled=function(e){f(this.promise,this.onFulfilled,e)},h.prototype.callRejected=function(e){l.reject(this.promise,e)},h.prototype.otherCallRejected=function(e){f(this.promise,this.onRejected,e)},l.resolve=function(e,t){var r=p(c,t);if("error"===r.status)return l.reject(e,r.value);var n=r.value;if(n)d(e,n);else{e.state=a,e.outcome=t;for(var i=-1,s=e.queue.length;++i<s;)e.queue[i].callFulfilled(t)}return e},l.reject=function(e,t){e.state=s,e.outcome=t;for(var r=-1,n=e.queue.length;++r<n;)e.queue[r].callRejected(t);return e},o.resolve=function(e){if(e instanceof this)return e;return l.resolve(new this(u),e)},o.reject=function(e){var t=new this(u);return l.reject(t,e)},o.all=function(e){var r=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var n=e.length,i=!1;if(!n)return this.resolve([]);var s=new Array(n),a=0,t=-1,o=new this(u);for(;++t<n;)h(e[t],t);return o;function h(e,t){r.resolve(e).then(function(e){s[t]=e,++a!==n||i||(i=!0,l.resolve(o,s))},function(e){i||(i=!0,l.reject(o,e))})}},o.race=function(e){var t=this;if("[object Array]"!==Object.prototype.toString.call(e))return this.reject(new TypeError("must be an array"));var r=e.length,n=!1;if(!r)return this.resolve([]);var i=-1,s=new this(u);for(;++i<r;)a=e[i],t.resolve(a).then(function(e){n||(n=!0,l.resolve(s,e))},function(e){n||(n=!0,l.reject(s,e))});var a;return s}},{immediate:36}],38:[function(e,t,r){"use strict";var n={};(0,e("./lib/utils/common").assign)(n,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),t.exports=n},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,t,r){"use strict";var a=e("./zlib/deflate"),o=e("./utils/common"),h=e("./utils/strings"),i=e("./zlib/messages"),s=e("./zlib/zstream"),u=Object.prototype.toString,l=0,f=-1,c=0,d=8;function p(e){if(!(this instanceof p))return new p(e);this.options=o.assign({level:f,method:d,chunkSize:16384,windowBits:15,memLevel:8,strategy:c,to:""},e||{});var t=this.options;t.raw&&0<t.windowBits?t.windowBits=-t.windowBits:t.gzip&&0<t.windowBits&&t.windowBits<16&&(t.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new s,this.strm.avail_out=0;var r=a.deflateInit2(this.strm,t.level,t.method,t.windowBits,t.memLevel,t.strategy);if(r!==l)throw new Error(i[r]);if(t.header&&a.deflateSetHeader(this.strm,t.header),t.dictionary){var n;if(n="string"==typeof t.dictionary?h.string2buf(t.dictionary):"[object ArrayBuffer]"===u.call(t.dictionary)?new Uint8Array(t.dictionary):t.dictionary,(r=a.deflateSetDictionary(this.strm,n))!==l)throw new Error(i[r]);this._dict_set=!0}}function n(e,t){var r=new p(t);if(r.push(e,!0),r.err)throw r.msg||i[r.err];return r.result}p.prototype.push=function(e,t){var r,n,i=this.strm,s=this.options.chunkSize;if(this.ended)return!1;n=t===~~t?t:!0===t?4:0,"string"==typeof e?i.input=h.string2buf(e):"[object ArrayBuffer]"===u.call(e)?i.input=new Uint8Array(e):i.input=e,i.next_in=0,i.avail_in=i.input.length;do{if(0===i.avail_out&&(i.output=new o.Buf8(s),i.next_out=0,i.avail_out=s),1!==(r=a.deflate(i,n))&&r!==l)return this.onEnd(r),!(this.ended=!0);0!==i.avail_out&&(0!==i.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(h.buf2binstring(o.shrinkBuf(i.output,i.next_out))):this.onData(o.shrinkBuf(i.output,i.next_out)))}while((0<i.avail_in||0===i.avail_out)&&1!==r);return 4===n?(r=a.deflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===l):2!==n||(this.onEnd(l),!(i.avail_out=0))},p.prototype.onData=function(e){this.chunks.push(e)},p.prototype.onEnd=function(e){e===l&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=o.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Deflate=p,r.deflate=n,r.deflateRaw=function(e,t){return(t=t||{}).raw=!0,n(e,t)},r.gzip=function(e,t){return(t=t||{}).gzip=!0,n(e,t)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,t,r){"use strict";var c=e("./zlib/inflate"),d=e("./utils/common"),p=e("./utils/strings"),m=e("./zlib/constants"),n=e("./zlib/messages"),i=e("./zlib/zstream"),s=e("./zlib/gzheader"),_=Object.prototype.toString;function a(e){if(!(this instanceof a))return new a(e);this.options=d.assign({chunkSize:16384,windowBits:0,to:""},e||{});var t=this.options;t.raw&&0<=t.windowBits&&t.windowBits<16&&(t.windowBits=-t.windowBits,0===t.windowBits&&(t.windowBits=-15)),!(0<=t.windowBits&&t.windowBits<16)||e&&e.windowBits||(t.windowBits+=32),15<t.windowBits&&t.windowBits<48&&0==(15&t.windowBits)&&(t.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new i,this.strm.avail_out=0;var r=c.inflateInit2(this.strm,t.windowBits);if(r!==m.Z_OK)throw new Error(n[r]);this.header=new s,c.inflateGetHeader(this.strm,this.header)}function o(e,t){var r=new a(t);if(r.push(e,!0),r.err)throw r.msg||n[r.err];return r.result}a.prototype.push=function(e,t){var r,n,i,s,a,o,h=this.strm,u=this.options.chunkSize,l=this.options.dictionary,f=!1;if(this.ended)return!1;n=t===~~t?t:!0===t?m.Z_FINISH:m.Z_NO_FLUSH,"string"==typeof e?h.input=p.binstring2buf(e):"[object ArrayBuffer]"===_.call(e)?h.input=new Uint8Array(e):h.input=e,h.next_in=0,h.avail_in=h.input.length;do{if(0===h.avail_out&&(h.output=new d.Buf8(u),h.next_out=0,h.avail_out=u),(r=c.inflate(h,m.Z_NO_FLUSH))===m.Z_NEED_DICT&&l&&(o="string"==typeof l?p.string2buf(l):"[object ArrayBuffer]"===_.call(l)?new Uint8Array(l):l,r=c.inflateSetDictionary(this.strm,o)),r===m.Z_BUF_ERROR&&!0===f&&(r=m.Z_OK,f=!1),r!==m.Z_STREAM_END&&r!==m.Z_OK)return this.onEnd(r),!(this.ended=!0);h.next_out&&(0!==h.avail_out&&r!==m.Z_STREAM_END&&(0!==h.avail_in||n!==m.Z_FINISH&&n!==m.Z_SYNC_FLUSH)||("string"===this.options.to?(i=p.utf8border(h.output,h.next_out),s=h.next_out-i,a=p.buf2string(h.output,i),h.next_out=s,h.avail_out=u-s,s&&d.arraySet(h.output,h.output,i,s,0),this.onData(a)):this.onData(d.shrinkBuf(h.output,h.next_out)))),0===h.avail_in&&0===h.avail_out&&(f=!0)}while((0<h.avail_in||0===h.avail_out)&&r!==m.Z_STREAM_END);return r===m.Z_STREAM_END&&(n=m.Z_FINISH),n===m.Z_FINISH?(r=c.inflateEnd(this.strm),this.onEnd(r),this.ended=!0,r===m.Z_OK):n!==m.Z_SYNC_FLUSH||(this.onEnd(m.Z_OK),!(h.avail_out=0))},a.prototype.onData=function(e){this.chunks.push(e)},a.prototype.onEnd=function(e){e===m.Z_OK&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=d.flattenChunks(this.chunks)),this.chunks=[],this.err=e,this.msg=this.strm.msg},r.Inflate=a,r.inflate=o,r.inflateRaw=function(e,t){return(t=t||{}).raw=!0,o(e,t)},r.ungzip=o},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,t,r){"use strict";var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;r.assign=function(e){for(var t=Array.prototype.slice.call(arguments,1);t.length;){var r=t.shift();if(r){if("object"!=typeof r)throw new TypeError(r+"must be non-object");for(var n in r)r.hasOwnProperty(n)&&(e[n]=r[n])}}return e},r.shrinkBuf=function(e,t){return e.length===t?e:e.subarray?e.subarray(0,t):(e.length=t,e)};var i={arraySet:function(e,t,r,n,i){if(t.subarray&&e.subarray)e.set(t.subarray(r,r+n),i);else for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){var t,r,n,i,s,a;for(t=n=0,r=e.length;t<r;t++)n+=e[t].length;for(a=new Uint8Array(n),t=i=0,r=e.length;t<r;t++)s=e[t],a.set(s,i),i+=s.length;return a}},s={arraySet:function(e,t,r,n,i){for(var s=0;s<n;s++)e[i+s]=t[r+s]},flattenChunks:function(e){return[].concat.apply([],e)}};r.setTyped=function(e){e?(r.Buf8=Uint8Array,r.Buf16=Uint16Array,r.Buf32=Int32Array,r.assign(r,i)):(r.Buf8=Array,r.Buf16=Array,r.Buf32=Array,r.assign(r,s))},r.setTyped(n)},{}],42:[function(e,t,r){"use strict";var h=e("./common"),i=!0,s=!0;try{String.fromCharCode.apply(null,[0])}catch(e){i=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(e){s=!1}for(var u=new h.Buf8(256),n=0;n<256;n++)u[n]=252<=n?6:248<=n?5:240<=n?4:224<=n?3:192<=n?2:1;function l(e,t){if(t<65537&&(e.subarray&&s||!e.subarray&&i))return String.fromCharCode.apply(null,h.shrinkBuf(e,t));for(var r="",n=0;n<t;n++)r+=String.fromCharCode(e[n]);return r}u[254]=u[254]=1,r.string2buf=function(e){var t,r,n,i,s,a=e.length,o=0;for(i=0;i<a;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),o+=r<128?1:r<2048?2:r<65536?3:4;for(t=new h.Buf8(o),i=s=0;s<o;i++)55296==(64512&(r=e.charCodeAt(i)))&&i+1<a&&56320==(64512&(n=e.charCodeAt(i+1)))&&(r=65536+(r-55296<<10)+(n-56320),i++),r<128?t[s++]=r:(r<2048?t[s++]=192|r>>>6:(r<65536?t[s++]=224|r>>>12:(t[s++]=240|r>>>18,t[s++]=128|r>>>12&63),t[s++]=128|r>>>6&63),t[s++]=128|63&r);return t},r.buf2binstring=function(e){return l(e,e.length)},r.binstring2buf=function(e){for(var t=new h.Buf8(e.length),r=0,n=t.length;r<n;r++)t[r]=e.charCodeAt(r);return t},r.buf2string=function(e,t){var r,n,i,s,a=t||e.length,o=new Array(2*a);for(r=n=0;r<a;)if((i=e[r++])<128)o[n++]=i;else if(4<(s=u[i]))o[n++]=65533,r+=s-1;else{for(i&=2===s?31:3===s?15:7;1<s&&r<a;)i=i<<6|63&e[r++],s--;1<s?o[n++]=65533:i<65536?o[n++]=i:(i-=65536,o[n++]=55296|i>>10&1023,o[n++]=56320|1023&i)}return l(o,n)},r.utf8border=function(e,t){var r;for((t=t||e.length)>e.length&&(t=e.length),r=t-1;0<=r&&128==(192&e[r]);)r--;return r<0?t:0===r?t:r+u[e[r]]>t?r:t}},{"./common":41}],43:[function(e,t,r){"use strict";t.exports=function(e,t,r,n){for(var i=65535&e|0,s=e>>>16&65535|0,a=0;0!==r;){for(r-=a=2e3<r?2e3:r;s=s+(i=i+t[n++]|0)|0,--a;);i%=65521,s%=65521}return i|s<<16|0}},{}],44:[function(e,t,r){"use strict";t.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,t,r){"use strict";var o=function(){for(var e,t=[],r=0;r<256;r++){e=r;for(var n=0;n<8;n++)e=1&e?3988292384^e>>>1:e>>>1;t[r]=e}return t}();t.exports=function(e,t,r,n){var i=o,s=n+r;e^=-1;for(var a=n;a<s;a++)e=e>>>8^i[255&(e^t[a])];return-1^e}},{}],46:[function(e,t,r){"use strict";var h,c=e("../utils/common"),u=e("./trees"),d=e("./adler32"),p=e("./crc32"),n=e("./messages"),l=0,f=4,m=0,_=-2,g=-1,b=4,i=2,v=8,y=9,s=286,a=30,o=19,w=2*s+1,k=15,x=3,S=258,z=S+x+1,C=42,E=113,A=1,I=2,O=3,B=4;function R(e,t){return e.msg=n[t],t}function T(e){return(e<<1)-(4<e?9:0)}function D(e){for(var t=e.length;0<=--t;)e[t]=0}function F(e){var t=e.state,r=t.pending;r>e.avail_out&&(r=e.avail_out),0!==r&&(c.arraySet(e.output,t.pending_buf,t.pending_out,r,e.next_out),e.next_out+=r,t.pending_out+=r,e.total_out+=r,e.avail_out-=r,t.pending-=r,0===t.pending&&(t.pending_out=0))}function N(e,t){u._tr_flush_block(e,0<=e.block_start?e.block_start:-1,e.strstart-e.block_start,t),e.block_start=e.strstart,F(e.strm)}function U(e,t){e.pending_buf[e.pending++]=t}function P(e,t){e.pending_buf[e.pending++]=t>>>8&255,e.pending_buf[e.pending++]=255&t}function L(e,t){var r,n,i=e.max_chain_length,s=e.strstart,a=e.prev_length,o=e.nice_match,h=e.strstart>e.w_size-z?e.strstart-(e.w_size-z):0,u=e.window,l=e.w_mask,f=e.prev,c=e.strstart+S,d=u[s+a-1],p=u[s+a];e.prev_length>=e.good_match&&(i>>=2),o>e.lookahead&&(o=e.lookahead);do{if(u[(r=t)+a]===p&&u[r+a-1]===d&&u[r]===u[s]&&u[++r]===u[s+1]){s+=2,r++;do{}while(u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&u[++s]===u[++r]&&s<c);if(n=S-(c-s),s=c-S,a<n){if(e.match_start=t,o<=(a=n))break;d=u[s+a-1],p=u[s+a]}}}while((t=f[t&l])>h&&0!=--i);return a<=e.lookahead?a:e.lookahead}function j(e){var t,r,n,i,s,a,o,h,u,l,f=e.w_size;do{if(i=e.window_size-e.lookahead-e.strstart,e.strstart>=f+(f-z)){for(c.arraySet(e.window,e.window,f,f,0),e.match_start-=f,e.strstart-=f,e.block_start-=f,t=r=e.hash_size;n=e.head[--t],e.head[t]=f<=n?n-f:0,--r;);for(t=r=f;n=e.prev[--t],e.prev[t]=f<=n?n-f:0,--r;);i+=f}if(0===e.strm.avail_in)break;if(a=e.strm,o=e.window,h=e.strstart+e.lookahead,u=i,l=void 0,l=a.avail_in,u<l&&(l=u),r=0===l?0:(a.avail_in-=l,c.arraySet(o,a.input,a.next_in,l,h),1===a.state.wrap?a.adler=d(a.adler,o,l,h):2===a.state.wrap&&(a.adler=p(a.adler,o,l,h)),a.next_in+=l,a.total_in+=l,l),e.lookahead+=r,e.lookahead+e.insert>=x)for(s=e.strstart-e.insert,e.ins_h=e.window[s],e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+1])&e.hash_mask;e.insert&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[s+x-1])&e.hash_mask,e.prev[s&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=s,s++,e.insert--,!(e.lookahead+e.insert<x)););}while(e.lookahead<z&&0!==e.strm.avail_in)}function Z(e,t){for(var r,n;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!==r&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r)),e.match_length>=x)if(n=u._tr_tally(e,e.strstart-e.match_start,e.match_length-x),e.lookahead-=e.match_length,e.match_length<=e.max_lazy_match&&e.lookahead>=x){for(e.match_length--;e.strstart++,e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart,0!=--e.match_length;);e.strstart++}else e.strstart+=e.match_length,e.match_length=0,e.ins_h=e.window[e.strstart],e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+1])&e.hash_mask;else n=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++;if(n&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function W(e,t){for(var r,n,i;;){if(e.lookahead<z){if(j(e),e.lookahead<z&&t===l)return A;if(0===e.lookahead)break}if(r=0,e.lookahead>=x&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),e.prev_length=e.match_length,e.prev_match=e.match_start,e.match_length=x-1,0!==r&&e.prev_length<e.max_lazy_match&&e.strstart-r<=e.w_size-z&&(e.match_length=L(e,r),e.match_length<=5&&(1===e.strategy||e.match_length===x&&4096<e.strstart-e.match_start)&&(e.match_length=x-1)),e.prev_length>=x&&e.match_length<=e.prev_length){for(i=e.strstart+e.lookahead-x,n=u._tr_tally(e,e.strstart-1-e.prev_match,e.prev_length-x),e.lookahead-=e.prev_length-1,e.prev_length-=2;++e.strstart<=i&&(e.ins_h=(e.ins_h<<e.hash_shift^e.window[e.strstart+x-1])&e.hash_mask,r=e.prev[e.strstart&e.w_mask]=e.head[e.ins_h],e.head[e.ins_h]=e.strstart),0!=--e.prev_length;);if(e.match_available=0,e.match_length=x-1,e.strstart++,n&&(N(e,!1),0===e.strm.avail_out))return A}else if(e.match_available){if((n=u._tr_tally(e,0,e.window[e.strstart-1]))&&N(e,!1),e.strstart++,e.lookahead--,0===e.strm.avail_out)return A}else e.match_available=1,e.strstart++,e.lookahead--}return e.match_available&&(n=u._tr_tally(e,0,e.window[e.strstart-1]),e.match_available=0),e.insert=e.strstart<x-1?e.strstart:x-1,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}function M(e,t,r,n,i){this.good_length=e,this.max_lazy=t,this.nice_length=r,this.max_chain=n,this.func=i}function H(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=v,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*w),this.dyn_dtree=new c.Buf16(2*(2*a+1)),this.bl_tree=new c.Buf16(2*(2*o+1)),D(this.dyn_ltree),D(this.dyn_dtree),D(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(k+1),this.heap=new c.Buf16(2*s+1),D(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*s+1),D(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function G(e){var t;return e&&e.state?(e.total_in=e.total_out=0,e.data_type=i,(t=e.state).pending=0,t.pending_out=0,t.wrap<0&&(t.wrap=-t.wrap),t.status=t.wrap?C:E,e.adler=2===t.wrap?0:1,t.last_flush=l,u._tr_init(t),m):R(e,_)}function K(e){var t=G(e);return t===m&&function(e){e.window_size=2*e.w_size,D(e.head),e.max_lazy_match=h[e.level].max_lazy,e.good_match=h[e.level].good_length,e.nice_match=h[e.level].nice_length,e.max_chain_length=h[e.level].max_chain,e.strstart=0,e.block_start=0,e.lookahead=0,e.insert=0,e.match_length=e.prev_length=x-1,e.match_available=0,e.ins_h=0}(e.state),t}function Y(e,t,r,n,i,s){if(!e)return _;var a=1;if(t===g&&(t=6),n<0?(a=0,n=-n):15<n&&(a=2,n-=16),i<1||y<i||r!==v||n<8||15<n||t<0||9<t||s<0||b<s)return R(e,_);8===n&&(n=9);var o=new H;return(e.state=o).strm=e,o.wrap=a,o.gzhead=null,o.w_bits=n,o.w_size=1<<o.w_bits,o.w_mask=o.w_size-1,o.hash_bits=i+7,o.hash_size=1<<o.hash_bits,o.hash_mask=o.hash_size-1,o.hash_shift=~~((o.hash_bits+x-1)/x),o.window=new c.Buf8(2*o.w_size),o.head=new c.Buf16(o.hash_size),o.prev=new c.Buf16(o.w_size),o.lit_bufsize=1<<i+6,o.pending_buf_size=4*o.lit_bufsize,o.pending_buf=new c.Buf8(o.pending_buf_size),o.d_buf=1*o.lit_bufsize,o.l_buf=3*o.lit_bufsize,o.level=t,o.strategy=s,o.method=r,K(e)}h=[new M(0,0,0,0,function(e,t){var r=65535;for(r>e.pending_buf_size-5&&(r=e.pending_buf_size-5);;){if(e.lookahead<=1){if(j(e),0===e.lookahead&&t===l)return A;if(0===e.lookahead)break}e.strstart+=e.lookahead,e.lookahead=0;var n=e.block_start+r;if((0===e.strstart||e.strstart>=n)&&(e.lookahead=e.strstart-n,e.strstart=n,N(e,!1),0===e.strm.avail_out))return A;if(e.strstart-e.block_start>=e.w_size-z&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):(e.strstart>e.block_start&&(N(e,!1),e.strm.avail_out),A)}),new M(4,4,8,4,Z),new M(4,5,16,8,Z),new M(4,6,32,32,Z),new M(4,4,16,16,W),new M(8,16,32,32,W),new M(8,16,128,128,W),new M(8,32,128,256,W),new M(32,128,258,1024,W),new M(32,258,258,4096,W)],r.deflateInit=function(e,t){return Y(e,t,v,15,8,0)},r.deflateInit2=Y,r.deflateReset=K,r.deflateResetKeep=G,r.deflateSetHeader=function(e,t){return e&&e.state?2!==e.state.wrap?_:(e.state.gzhead=t,m):_},r.deflate=function(e,t){var r,n,i,s;if(!e||!e.state||5<t||t<0)return e?R(e,_):_;if(n=e.state,!e.output||!e.input&&0!==e.avail_in||666===n.status&&t!==f)return R(e,0===e.avail_out?-5:_);if(n.strm=e,r=n.last_flush,n.last_flush=t,n.status===C)if(2===n.wrap)e.adler=0,U(n,31),U(n,139),U(n,8),n.gzhead?(U(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),U(n,255&n.gzhead.time),U(n,n.gzhead.time>>8&255),U(n,n.gzhead.time>>16&255),U(n,n.gzhead.time>>24&255),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(U(n,255&n.gzhead.extra.length),U(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(e.adler=p(e.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=69):(U(n,0),U(n,0),U(n,0),U(n,0),U(n,0),U(n,9===n.level?2:2<=n.strategy||n.level<2?4:0),U(n,3),n.status=E);else{var a=v+(n.w_bits-8<<4)<<8;a|=(2<=n.strategy||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(a|=32),a+=31-a%31,n.status=E,P(n,a),0!==n.strstart&&(P(n,e.adler>>>16),P(n,65535&e.adler)),e.adler=1}if(69===n.status)if(n.gzhead.extra){for(i=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending!==n.pending_buf_size));)U(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=73)}else n.status=73;if(73===n.status)if(n.gzhead.name){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.gzindex=0,n.status=91)}else n.status=91;if(91===n.status)if(n.gzhead.comment){i=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),F(e),i=n.pending,n.pending===n.pending_buf_size)){s=1;break}s=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,U(n,s)}while(0!==s);n.gzhead.hcrc&&n.pending>i&&(e.adler=p(e.adler,n.pending_buf,n.pending-i,i)),0===s&&(n.status=103)}else n.status=103;if(103===n.status&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&F(e),n.pending+2<=n.pending_buf_size&&(U(n,255&e.adler),U(n,e.adler>>8&255),e.adler=0,n.status=E)):n.status=E),0!==n.pending){if(F(e),0===e.avail_out)return n.last_flush=-1,m}else if(0===e.avail_in&&T(t)<=T(r)&&t!==f)return R(e,-5);if(666===n.status&&0!==e.avail_in)return R(e,-5);if(0!==e.avail_in||0!==n.lookahead||t!==l&&666!==n.status){var o=2===n.strategy?function(e,t){for(var r;;){if(0===e.lookahead&&(j(e),0===e.lookahead)){if(t===l)return A;break}if(e.match_length=0,r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++,r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):3===n.strategy?function(e,t){for(var r,n,i,s,a=e.window;;){if(e.lookahead<=S){if(j(e),e.lookahead<=S&&t===l)return A;if(0===e.lookahead)break}if(e.match_length=0,e.lookahead>=x&&0<e.strstart&&(n=a[i=e.strstart-1])===a[++i]&&n===a[++i]&&n===a[++i]){s=e.strstart+S;do{}while(n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&n===a[++i]&&i<s);e.match_length=S-(s-i),e.match_length>e.lookahead&&(e.match_length=e.lookahead)}if(e.match_length>=x?(r=u._tr_tally(e,1,e.match_length-x),e.lookahead-=e.match_length,e.strstart+=e.match_length,e.match_length=0):(r=u._tr_tally(e,0,e.window[e.strstart]),e.lookahead--,e.strstart++),r&&(N(e,!1),0===e.strm.avail_out))return A}return e.insert=0,t===f?(N(e,!0),0===e.strm.avail_out?O:B):e.last_lit&&(N(e,!1),0===e.strm.avail_out)?A:I}(n,t):h[n.level].func(n,t);if(o!==O&&o!==B||(n.status=666),o===A||o===O)return 0===e.avail_out&&(n.last_flush=-1),m;if(o===I&&(1===t?u._tr_align(n):5!==t&&(u._tr_stored_block(n,0,0,!1),3===t&&(D(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),F(e),0===e.avail_out))return n.last_flush=-1,m}return t!==f?m:n.wrap<=0?1:(2===n.wrap?(U(n,255&e.adler),U(n,e.adler>>8&255),U(n,e.adler>>16&255),U(n,e.adler>>24&255),U(n,255&e.total_in),U(n,e.total_in>>8&255),U(n,e.total_in>>16&255),U(n,e.total_in>>24&255)):(P(n,e.adler>>>16),P(n,65535&e.adler)),F(e),0<n.wrap&&(n.wrap=-n.wrap),0!==n.pending?m:1)},r.deflateEnd=function(e){var t;return e&&e.state?(t=e.state.status)!==C&&69!==t&&73!==t&&91!==t&&103!==t&&t!==E&&666!==t?R(e,_):(e.state=null,t===E?R(e,-3):m):_},r.deflateSetDictionary=function(e,t){var r,n,i,s,a,o,h,u,l=t.length;if(!e||!e.state)return _;if(2===(s=(r=e.state).wrap)||1===s&&r.status!==C||r.lookahead)return _;for(1===s&&(e.adler=d(e.adler,t,l,0)),r.wrap=0,l>=r.w_size&&(0===s&&(D(r.head),r.strstart=0,r.block_start=0,r.insert=0),u=new c.Buf8(r.w_size),c.arraySet(u,t,l-r.w_size,r.w_size,0),t=u,l=r.w_size),a=e.avail_in,o=e.next_in,h=e.input,e.avail_in=l,e.next_in=0,e.input=t,j(r);r.lookahead>=x;){for(n=r.strstart,i=r.lookahead-(x-1);r.ins_h=(r.ins_h<<r.hash_shift^r.window[n+x-1])&r.hash_mask,r.prev[n&r.w_mask]=r.head[r.ins_h],r.head[r.ins_h]=n,n++,--i;);r.strstart=n,r.lookahead=x-1,j(r)}return r.strstart+=r.lookahead,r.block_start=r.strstart,r.insert=r.lookahead,r.lookahead=0,r.match_length=r.prev_length=x-1,r.match_available=0,e.next_in=o,e.input=h,e.avail_in=a,r.wrap=s,m},r.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,t,r){"use strict";t.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,t,r){"use strict";t.exports=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C;r=e.state,n=e.next_in,z=e.input,i=n+(e.avail_in-5),s=e.next_out,C=e.output,a=s-(t-e.avail_out),o=s+(e.avail_out-257),h=r.dmax,u=r.wsize,l=r.whave,f=r.wnext,c=r.window,d=r.hold,p=r.bits,m=r.lencode,_=r.distcode,g=(1<<r.lenbits)-1,b=(1<<r.distbits)-1;e:do{p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=m[d&g];t:for(;;){if(d>>>=y=v>>>24,p-=y,0===(y=v>>>16&255))C[s++]=65535&v;else{if(!(16&y)){if(0==(64&y)){v=m[(65535&v)+(d&(1<<y)-1)];continue t}if(32&y){r.mode=12;break e}e.msg="invalid literal/length code",r.mode=30;break e}w=65535&v,(y&=15)&&(p<y&&(d+=z[n++]<<p,p+=8),w+=d&(1<<y)-1,d>>>=y,p-=y),p<15&&(d+=z[n++]<<p,p+=8,d+=z[n++]<<p,p+=8),v=_[d&b];r:for(;;){if(d>>>=y=v>>>24,p-=y,!(16&(y=v>>>16&255))){if(0==(64&y)){v=_[(65535&v)+(d&(1<<y)-1)];continue r}e.msg="invalid distance code",r.mode=30;break e}if(k=65535&v,p<(y&=15)&&(d+=z[n++]<<p,(p+=8)<y&&(d+=z[n++]<<p,p+=8)),h<(k+=d&(1<<y)-1)){e.msg="invalid distance too far back",r.mode=30;break e}if(d>>>=y,p-=y,(y=s-a)<k){if(l<(y=k-y)&&r.sane){e.msg="invalid distance too far back",r.mode=30;break e}if(S=c,(x=0)===f){if(x+=u-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}}else if(f<y){if(x+=u+f-y,(y-=f)<w){for(w-=y;C[s++]=c[x++],--y;);if(x=0,f<w){for(w-=y=f;C[s++]=c[x++],--y;);x=s-k,S=C}}}else if(x+=f-y,y<w){for(w-=y;C[s++]=c[x++],--y;);x=s-k,S=C}for(;2<w;)C[s++]=S[x++],C[s++]=S[x++],C[s++]=S[x++],w-=3;w&&(C[s++]=S[x++],1<w&&(C[s++]=S[x++]))}else{for(x=s-k;C[s++]=C[x++],C[s++]=C[x++],C[s++]=C[x++],2<(w-=3););w&&(C[s++]=C[x++],1<w&&(C[s++]=C[x++]))}break}}break}}while(n<i&&s<o);n-=w=p>>3,d&=(1<<(p-=w<<3))-1,e.next_in=n,e.next_out=s,e.avail_in=n<i?i-n+5:5-(n-i),e.avail_out=s<o?o-s+257:257-(s-o),r.hold=d,r.bits=p}},{}],49:[function(e,t,r){"use strict";var I=e("../utils/common"),O=e("./adler32"),B=e("./crc32"),R=e("./inffast"),T=e("./inftrees"),D=1,F=2,N=0,U=-2,P=1,n=852,i=592;function L(e){return(e>>>24&255)+(e>>>8&65280)+((65280&e)<<8)+((255&e)<<24)}function s(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new I.Buf16(320),this.work=new I.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function a(e){var t;return e&&e.state?(t=e.state,e.total_in=e.total_out=t.total=0,e.msg="",t.wrap&&(e.adler=1&t.wrap),t.mode=P,t.last=0,t.havedict=0,t.dmax=32768,t.head=null,t.hold=0,t.bits=0,t.lencode=t.lendyn=new I.Buf32(n),t.distcode=t.distdyn=new I.Buf32(i),t.sane=1,t.back=-1,N):U}function o(e){var t;return e&&e.state?((t=e.state).wsize=0,t.whave=0,t.wnext=0,a(e)):U}function h(e,t){var r,n;return e&&e.state?(n=e.state,t<0?(r=0,t=-t):(r=1+(t>>4),t<48&&(t&=15)),t&&(t<8||15<t)?U:(null!==n.window&&n.wbits!==t&&(n.window=null),n.wrap=r,n.wbits=t,o(e))):U}function u(e,t){var r,n;return e?(n=new s,(e.state=n).window=null,(r=h(e,t))!==N&&(e.state=null),r):U}var l,f,c=!0;function j(e){if(c){var t;for(l=new I.Buf32(512),f=new I.Buf32(32),t=0;t<144;)e.lens[t++]=8;for(;t<256;)e.lens[t++]=9;for(;t<280;)e.lens[t++]=7;for(;t<288;)e.lens[t++]=8;for(T(D,e.lens,0,288,l,0,e.work,{bits:9}),t=0;t<32;)e.lens[t++]=5;T(F,e.lens,0,32,f,0,e.work,{bits:5}),c=!1}e.lencode=l,e.lenbits=9,e.distcode=f,e.distbits=5}function Z(e,t,r,n){var i,s=e.state;return null===s.window&&(s.wsize=1<<s.wbits,s.wnext=0,s.whave=0,s.window=new I.Buf8(s.wsize)),n>=s.wsize?(I.arraySet(s.window,t,r-s.wsize,s.wsize,0),s.wnext=0,s.whave=s.wsize):(n<(i=s.wsize-s.wnext)&&(i=n),I.arraySet(s.window,t,r-n,i,s.wnext),(n-=i)?(I.arraySet(s.window,t,r-n,n,0),s.wnext=n,s.whave=s.wsize):(s.wnext+=i,s.wnext===s.wsize&&(s.wnext=0),s.whave<s.wsize&&(s.whave+=i))),0}r.inflateReset=o,r.inflateReset2=h,r.inflateResetKeep=a,r.inflateInit=function(e){return u(e,15)},r.inflateInit2=u,r.inflate=function(e,t){var r,n,i,s,a,o,h,u,l,f,c,d,p,m,_,g,b,v,y,w,k,x,S,z,C=0,E=new I.Buf8(4),A=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!e||!e.state||!e.output||!e.input&&0!==e.avail_in)return U;12===(r=e.state).mode&&(r.mode=13),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,f=o,c=h,x=N;e:for(;;)switch(r.mode){case P:if(0===r.wrap){r.mode=13;break}for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(2&r.wrap&&35615===u){E[r.check=0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0),l=u=0,r.mode=2;break}if(r.flags=0,r.head&&(r.head.done=!1),!(1&r.wrap)||(((255&u)<<8)+(u>>8))%31){e.msg="incorrect header check",r.mode=30;break}if(8!=(15&u)){e.msg="unknown compression method",r.mode=30;break}if(l-=4,k=8+(15&(u>>>=4)),0===r.wbits)r.wbits=k;else if(k>r.wbits){e.msg="invalid window size",r.mode=30;break}r.dmax=1<<k,e.adler=r.check=1,r.mode=512&u?10:12,l=u=0;break;case 2:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.flags=u,8!=(255&r.flags)){e.msg="unknown compression method",r.mode=30;break}if(57344&r.flags){e.msg="unknown header flags set",r.mode=30;break}r.head&&(r.head.text=u>>8&1),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=3;case 3:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.time=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,E[2]=u>>>16&255,E[3]=u>>>24&255,r.check=B(r.check,E,4,0)),l=u=0,r.mode=4;case 4:for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.head&&(r.head.xflags=255&u,r.head.os=u>>8),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0,r.mode=5;case 5:if(1024&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length=u,r.head&&(r.head.extra_len=u),512&r.flags&&(E[0]=255&u,E[1]=u>>>8&255,r.check=B(r.check,E,2,0)),l=u=0}else r.head&&(r.head.extra=null);r.mode=6;case 6:if(1024&r.flags&&(o<(d=r.length)&&(d=o),d&&(r.head&&(k=r.head.extra_len-r.length,r.head.extra||(r.head.extra=new Array(r.head.extra_len)),I.arraySet(r.head.extra,n,s,d,k)),512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,r.length-=d),r.length))break e;r.length=0,r.mode=7;case 7:if(2048&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.name+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.name=null);r.length=0,r.mode=8;case 8:if(4096&r.flags){if(0===o)break e;for(d=0;k=n[s+d++],r.head&&k&&r.length<65536&&(r.head.comment+=String.fromCharCode(k)),k&&d<o;);if(512&r.flags&&(r.check=B(r.check,n,d,s)),o-=d,s+=d,k)break e}else r.head&&(r.head.comment=null);r.mode=9;case 9:if(512&r.flags){for(;l<16;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(65535&r.check)){e.msg="header crc mismatch",r.mode=30;break}l=u=0}r.head&&(r.head.hcrc=r.flags>>9&1,r.head.done=!0),e.adler=r.check=0,r.mode=12;break;case 10:for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}e.adler=r.check=L(u),l=u=0,r.mode=11;case 11:if(0===r.havedict)return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,2;e.adler=r.check=1,r.mode=12;case 12:if(5===t||6===t)break e;case 13:if(r.last){u>>>=7&l,l-=7&l,r.mode=27;break}for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}switch(r.last=1&u,l-=1,3&(u>>>=1)){case 0:r.mode=14;break;case 1:if(j(r),r.mode=20,6!==t)break;u>>>=2,l-=2;break e;case 2:r.mode=17;break;case 3:e.msg="invalid block type",r.mode=30}u>>>=2,l-=2;break;case 14:for(u>>>=7&l,l-=7&l;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if((65535&u)!=(u>>>16^65535)){e.msg="invalid stored block lengths",r.mode=30;break}if(r.length=65535&u,l=u=0,r.mode=15,6===t)break e;case 15:r.mode=16;case 16:if(d=r.length){if(o<d&&(d=o),h<d&&(d=h),0===d)break e;I.arraySet(i,n,s,d,a),o-=d,s+=d,h-=d,a+=d,r.length-=d;break}r.mode=12;break;case 17:for(;l<14;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(r.nlen=257+(31&u),u>>>=5,l-=5,r.ndist=1+(31&u),u>>>=5,l-=5,r.ncode=4+(15&u),u>>>=4,l-=4,286<r.nlen||30<r.ndist){e.msg="too many length or distance symbols",r.mode=30;break}r.have=0,r.mode=18;case 18:for(;r.have<r.ncode;){for(;l<3;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.lens[A[r.have++]]=7&u,u>>>=3,l-=3}for(;r.have<19;)r.lens[A[r.have++]]=0;if(r.lencode=r.lendyn,r.lenbits=7,S={bits:r.lenbits},x=T(0,r.lens,0,19,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid code lengths set",r.mode=30;break}r.have=0,r.mode=19;case 19:for(;r.have<r.nlen+r.ndist;){for(;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(b<16)u>>>=_,l-=_,r.lens[r.have++]=b;else{if(16===b){for(z=_+2;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u>>>=_,l-=_,0===r.have){e.msg="invalid bit length repeat",r.mode=30;break}k=r.lens[r.have-1],d=3+(3&u),u>>>=2,l-=2}else if(17===b){for(z=_+3;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=3+(7&(u>>>=_)),u>>>=3,l-=3}else{for(z=_+7;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}l-=_,k=0,d=11+(127&(u>>>=_)),u>>>=7,l-=7}if(r.have+d>r.nlen+r.ndist){e.msg="invalid bit length repeat",r.mode=30;break}for(;d--;)r.lens[r.have++]=k}}if(30===r.mode)break;if(0===r.lens[256]){e.msg="invalid code -- missing end-of-block",r.mode=30;break}if(r.lenbits=9,S={bits:r.lenbits},x=T(D,r.lens,0,r.nlen,r.lencode,0,r.work,S),r.lenbits=S.bits,x){e.msg="invalid literal/lengths set",r.mode=30;break}if(r.distbits=6,r.distcode=r.distdyn,S={bits:r.distbits},x=T(F,r.lens,r.nlen,r.ndist,r.distcode,0,r.work,S),r.distbits=S.bits,x){e.msg="invalid distances set",r.mode=30;break}if(r.mode=20,6===t)break e;case 20:r.mode=21;case 21:if(6<=o&&258<=h){e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,R(e,c),a=e.next_out,i=e.output,h=e.avail_out,s=e.next_in,n=e.input,o=e.avail_in,u=r.hold,l=r.bits,12===r.mode&&(r.back=-1);break}for(r.back=0;g=(C=r.lencode[u&(1<<r.lenbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(g&&0==(240&g)){for(v=_,y=g,w=b;g=(C=r.lencode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,r.length=b,0===g){r.mode=26;break}if(32&g){r.back=-1,r.mode=12;break}if(64&g){e.msg="invalid literal/length code",r.mode=30;break}r.extra=15&g,r.mode=22;case 22:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.length+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}r.was=r.length,r.mode=23;case 23:for(;g=(C=r.distcode[u&(1<<r.distbits)-1])>>>16&255,b=65535&C,!((_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(0==(240&g)){for(v=_,y=g,w=b;g=(C=r.distcode[w+((u&(1<<v+y)-1)>>v)])>>>16&255,b=65535&C,!(v+(_=C>>>24)<=l);){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}u>>>=v,l-=v,r.back+=v}if(u>>>=_,l-=_,r.back+=_,64&g){e.msg="invalid distance code",r.mode=30;break}r.offset=b,r.extra=15&g,r.mode=24;case 24:if(r.extra){for(z=r.extra;l<z;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}r.offset+=u&(1<<r.extra)-1,u>>>=r.extra,l-=r.extra,r.back+=r.extra}if(r.offset>r.dmax){e.msg="invalid distance too far back",r.mode=30;break}r.mode=25;case 25:if(0===h)break e;if(d=c-h,r.offset>d){if((d=r.offset-d)>r.whave&&r.sane){e.msg="invalid distance too far back",r.mode=30;break}p=d>r.wnext?(d-=r.wnext,r.wsize-d):r.wnext-d,d>r.length&&(d=r.length),m=r.window}else m=i,p=a-r.offset,d=r.length;for(h<d&&(d=h),h-=d,r.length-=d;i[a++]=m[p++],--d;);0===r.length&&(r.mode=21);break;case 26:if(0===h)break e;i[a++]=r.length,h--,r.mode=21;break;case 27:if(r.wrap){for(;l<32;){if(0===o)break e;o--,u|=n[s++]<<l,l+=8}if(c-=h,e.total_out+=c,r.total+=c,c&&(e.adler=r.check=r.flags?B(r.check,i,c,a-c):O(r.check,i,c,a-c)),c=h,(r.flags?u:L(u))!==r.check){e.msg="incorrect data check",r.mode=30;break}l=u=0}r.mode=28;case 28:if(r.wrap&&r.flags){for(;l<32;){if(0===o)break e;o--,u+=n[s++]<<l,l+=8}if(u!==(4294967295&r.total)){e.msg="incorrect length check",r.mode=30;break}l=u=0}r.mode=29;case 29:x=1;break e;case 30:x=-3;break e;case 31:return-4;case 32:default:return U}return e.next_out=a,e.avail_out=h,e.next_in=s,e.avail_in=o,r.hold=u,r.bits=l,(r.wsize||c!==e.avail_out&&r.mode<30&&(r.mode<27||4!==t))&&Z(e,e.output,e.next_out,c-e.avail_out)?(r.mode=31,-4):(f-=e.avail_in,c-=e.avail_out,e.total_in+=f,e.total_out+=c,r.total+=c,r.wrap&&c&&(e.adler=r.check=r.flags?B(r.check,i,c,e.next_out-c):O(r.check,i,c,e.next_out-c)),e.data_type=r.bits+(r.last?64:0)+(12===r.mode?128:0)+(20===r.mode||15===r.mode?256:0),(0==f&&0===c||4===t)&&x===N&&(x=-5),x)},r.inflateEnd=function(e){if(!e||!e.state)return U;var t=e.state;return t.window&&(t.window=null),e.state=null,N},r.inflateGetHeader=function(e,t){var r;return e&&e.state?0==(2&(r=e.state).wrap)?U:((r.head=t).done=!1,N):U},r.inflateSetDictionary=function(e,t){var r,n=t.length;return e&&e.state?0!==(r=e.state).wrap&&11!==r.mode?U:11===r.mode&&O(1,t,n,0)!==r.check?-3:Z(e,t,n,n)?(r.mode=31,-4):(r.havedict=1,N):U},r.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,t,r){"use strict";var D=e("../utils/common"),F=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],N=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],U=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],P=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];t.exports=function(e,t,r,n,i,s,a,o){var h,u,l,f,c,d,p,m,_,g=o.bits,b=0,v=0,y=0,w=0,k=0,x=0,S=0,z=0,C=0,E=0,A=null,I=0,O=new D.Buf16(16),B=new D.Buf16(16),R=null,T=0;for(b=0;b<=15;b++)O[b]=0;for(v=0;v<n;v++)O[t[r+v]]++;for(k=g,w=15;1<=w&&0===O[w];w--);if(w<k&&(k=w),0===w)return i[s++]=20971520,i[s++]=20971520,o.bits=1,0;for(y=1;y<w&&0===O[y];y++);for(k<y&&(k=y),b=z=1;b<=15;b++)if(z<<=1,(z-=O[b])<0)return-1;if(0<z&&(0===e||1!==w))return-1;for(B[1]=0,b=1;b<15;b++)B[b+1]=B[b]+O[b];for(v=0;v<n;v++)0!==t[r+v]&&(a[B[t[r+v]]++]=v);if(d=0===e?(A=R=a,19):1===e?(A=F,I-=257,R=N,T-=257,256):(A=U,R=P,-1),b=y,c=s,S=v=E=0,l=-1,f=(C=1<<(x=k))-1,1===e&&852<C||2===e&&592<C)return 1;for(;;){for(p=b-S,_=a[v]<d?(m=0,a[v]):a[v]>d?(m=R[T+a[v]],A[I+a[v]]):(m=96,0),h=1<<b-S,y=u=1<<x;i[c+(E>>S)+(u-=h)]=p<<24|m<<16|_|0,0!==u;);for(h=1<<b-1;E&h;)h>>=1;if(0!==h?(E&=h-1,E+=h):E=0,v++,0==--O[b]){if(b===w)break;b=t[r+a[v]]}if(k<b&&(E&f)!==l){for(0===S&&(S=k),c+=y,z=1<<(x=b-S);x+S<w&&!((z-=O[x+S])<=0);)x++,z<<=1;if(C+=1<<x,1===e&&852<C||2===e&&592<C)return 1;i[l=E&f]=k<<24|x<<16|c-s|0}}return 0!==E&&(i[c+E]=b-S<<24|64<<16|0),o.bits=k,0}},{"../utils/common":41}],51:[function(e,t,r){"use strict";t.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,t,r){"use strict";var i=e("../utils/common"),o=0,h=1;function n(e){for(var t=e.length;0<=--t;)e[t]=0}var s=0,a=29,u=256,l=u+1+a,f=30,c=19,_=2*l+1,g=15,d=16,p=7,m=256,b=16,v=17,y=18,w=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],k=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],x=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],S=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],z=new Array(2*(l+2));n(z);var C=new Array(2*f);n(C);var E=new Array(512);n(E);var A=new Array(256);n(A);var I=new Array(a);n(I);var O,B,R,T=new Array(f);function D(e,t,r,n,i){this.static_tree=e,this.extra_bits=t,this.extra_base=r,this.elems=n,this.max_length=i,this.has_stree=e&&e.length}function F(e,t){this.dyn_tree=e,this.max_code=0,this.stat_desc=t}function N(e){return e<256?E[e]:E[256+(e>>>7)]}function U(e,t){e.pending_buf[e.pending++]=255&t,e.pending_buf[e.pending++]=t>>>8&255}function P(e,t,r){e.bi_valid>d-r?(e.bi_buf|=t<<e.bi_valid&65535,U(e,e.bi_buf),e.bi_buf=t>>d-e.bi_valid,e.bi_valid+=r-d):(e.bi_buf|=t<<e.bi_valid&65535,e.bi_valid+=r)}function L(e,t,r){P(e,r[2*t],r[2*t+1])}function j(e,t){for(var r=0;r|=1&e,e>>>=1,r<<=1,0<--t;);return r>>>1}function Z(e,t,r){var n,i,s=new Array(g+1),a=0;for(n=1;n<=g;n++)s[n]=a=a+r[n-1]<<1;for(i=0;i<=t;i++){var o=e[2*i+1];0!==o&&(e[2*i]=j(s[o]++,o))}}function W(e){var t;for(t=0;t<l;t++)e.dyn_ltree[2*t]=0;for(t=0;t<f;t++)e.dyn_dtree[2*t]=0;for(t=0;t<c;t++)e.bl_tree[2*t]=0;e.dyn_ltree[2*m]=1,e.opt_len=e.static_len=0,e.last_lit=e.matches=0}function M(e){8<e.bi_valid?U(e,e.bi_buf):0<e.bi_valid&&(e.pending_buf[e.pending++]=e.bi_buf),e.bi_buf=0,e.bi_valid=0}function H(e,t,r,n){var i=2*t,s=2*r;return e[i]<e[s]||e[i]===e[s]&&n[t]<=n[r]}function G(e,t,r){for(var n=e.heap[r],i=r<<1;i<=e.heap_len&&(i<e.heap_len&&H(t,e.heap[i+1],e.heap[i],e.depth)&&i++,!H(t,n,e.heap[i],e.depth));)e.heap[r]=e.heap[i],r=i,i<<=1;e.heap[r]=n}function K(e,t,r){var n,i,s,a,o=0;if(0!==e.last_lit)for(;n=e.pending_buf[e.d_buf+2*o]<<8|e.pending_buf[e.d_buf+2*o+1],i=e.pending_buf[e.l_buf+o],o++,0===n?L(e,i,t):(L(e,(s=A[i])+u+1,t),0!==(a=w[s])&&P(e,i-=I[s],a),L(e,s=N(--n),r),0!==(a=k[s])&&P(e,n-=T[s],a)),o<e.last_lit;);L(e,m,t)}function Y(e,t){var r,n,i,s=t.dyn_tree,a=t.stat_desc.static_tree,o=t.stat_desc.has_stree,h=t.stat_desc.elems,u=-1;for(e.heap_len=0,e.heap_max=_,r=0;r<h;r++)0!==s[2*r]?(e.heap[++e.heap_len]=u=r,e.depth[r]=0):s[2*r+1]=0;for(;e.heap_len<2;)s[2*(i=e.heap[++e.heap_len]=u<2?++u:0)]=1,e.depth[i]=0,e.opt_len--,o&&(e.static_len-=a[2*i+1]);for(t.max_code=u,r=e.heap_len>>1;1<=r;r--)G(e,s,r);for(i=h;r=e.heap[1],e.heap[1]=e.heap[e.heap_len--],G(e,s,1),n=e.heap[1],e.heap[--e.heap_max]=r,e.heap[--e.heap_max]=n,s[2*i]=s[2*r]+s[2*n],e.depth[i]=(e.depth[r]>=e.depth[n]?e.depth[r]:e.depth[n])+1,s[2*r+1]=s[2*n+1]=i,e.heap[1]=i++,G(e,s,1),2<=e.heap_len;);e.heap[--e.heap_max]=e.heap[1],function(e,t){var r,n,i,s,a,o,h=t.dyn_tree,u=t.max_code,l=t.stat_desc.static_tree,f=t.stat_desc.has_stree,c=t.stat_desc.extra_bits,d=t.stat_desc.extra_base,p=t.stat_desc.max_length,m=0;for(s=0;s<=g;s++)e.bl_count[s]=0;for(h[2*e.heap[e.heap_max]+1]=0,r=e.heap_max+1;r<_;r++)p<(s=h[2*h[2*(n=e.heap[r])+1]+1]+1)&&(s=p,m++),h[2*n+1]=s,u<n||(e.bl_count[s]++,a=0,d<=n&&(a=c[n-d]),o=h[2*n],e.opt_len+=o*(s+a),f&&(e.static_len+=o*(l[2*n+1]+a)));if(0!==m){do{for(s=p-1;0===e.bl_count[s];)s--;e.bl_count[s]--,e.bl_count[s+1]+=2,e.bl_count[p]--,m-=2}while(0<m);for(s=p;0!==s;s--)for(n=e.bl_count[s];0!==n;)u<(i=e.heap[--r])||(h[2*i+1]!==s&&(e.opt_len+=(s-h[2*i+1])*h[2*i],h[2*i+1]=s),n--)}}(e,t),Z(s,u,e.bl_count)}function X(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),t[2*(r+1)+1]=65535,n=0;n<=r;n++)i=a,a=t[2*(n+1)+1],++o<h&&i===a||(o<u?e.bl_tree[2*i]+=o:0!==i?(i!==s&&e.bl_tree[2*i]++,e.bl_tree[2*b]++):o<=10?e.bl_tree[2*v]++:e.bl_tree[2*y]++,s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4))}function V(e,t,r){var n,i,s=-1,a=t[1],o=0,h=7,u=4;for(0===a&&(h=138,u=3),n=0;n<=r;n++)if(i=a,a=t[2*(n+1)+1],!(++o<h&&i===a)){if(o<u)for(;L(e,i,e.bl_tree),0!=--o;);else 0!==i?(i!==s&&(L(e,i,e.bl_tree),o--),L(e,b,e.bl_tree),P(e,o-3,2)):o<=10?(L(e,v,e.bl_tree),P(e,o-3,3)):(L(e,y,e.bl_tree),P(e,o-11,7));s=i,u=(o=0)===a?(h=138,3):i===a?(h=6,3):(h=7,4)}}n(T);var q=!1;function J(e,t,r,n){P(e,(s<<1)+(n?1:0),3),function(e,t,r,n){M(e),n&&(U(e,r),U(e,~r)),i.arraySet(e.pending_buf,e.window,t,r,e.pending),e.pending+=r}(e,t,r,!0)}r._tr_init=function(e){q||(function(){var e,t,r,n,i,s=new Array(g+1);for(n=r=0;n<a-1;n++)for(I[n]=r,e=0;e<1<<w[n];e++)A[r++]=n;for(A[r-1]=n,n=i=0;n<16;n++)for(T[n]=i,e=0;e<1<<k[n];e++)E[i++]=n;for(i>>=7;n<f;n++)for(T[n]=i<<7,e=0;e<1<<k[n]-7;e++)E[256+i++]=n;for(t=0;t<=g;t++)s[t]=0;for(e=0;e<=143;)z[2*e+1]=8,e++,s[8]++;for(;e<=255;)z[2*e+1]=9,e++,s[9]++;for(;e<=279;)z[2*e+1]=7,e++,s[7]++;for(;e<=287;)z[2*e+1]=8,e++,s[8]++;for(Z(z,l+1,s),e=0;e<f;e++)C[2*e+1]=5,C[2*e]=j(e,5);O=new D(z,w,u+1,l,g),B=new D(C,k,0,f,g),R=new D(new Array(0),x,0,c,p)}(),q=!0),e.l_desc=new F(e.dyn_ltree,O),e.d_desc=new F(e.dyn_dtree,B),e.bl_desc=new F(e.bl_tree,R),e.bi_buf=0,e.bi_valid=0,W(e)},r._tr_stored_block=J,r._tr_flush_block=function(e,t,r,n){var i,s,a=0;0<e.level?(2===e.strm.data_type&&(e.strm.data_type=function(e){var t,r=4093624447;for(t=0;t<=31;t++,r>>>=1)if(1&r&&0!==e.dyn_ltree[2*t])return o;if(0!==e.dyn_ltree[18]||0!==e.dyn_ltree[20]||0!==e.dyn_ltree[26])return h;for(t=32;t<u;t++)if(0!==e.dyn_ltree[2*t])return h;return o}(e)),Y(e,e.l_desc),Y(e,e.d_desc),a=function(e){var t;for(X(e,e.dyn_ltree,e.l_desc.max_code),X(e,e.dyn_dtree,e.d_desc.max_code),Y(e,e.bl_desc),t=c-1;3<=t&&0===e.bl_tree[2*S[t]+1];t--);return e.opt_len+=3*(t+1)+5+5+4,t}(e),i=e.opt_len+3+7>>>3,(s=e.static_len+3+7>>>3)<=i&&(i=s)):i=s=r+5,r+4<=i&&-1!==t?J(e,t,r,n):4===e.strategy||s===i?(P(e,2+(n?1:0),3),K(e,z,C)):(P(e,4+(n?1:0),3),function(e,t,r,n){var i;for(P(e,t-257,5),P(e,r-1,5),P(e,n-4,4),i=0;i<n;i++)P(e,e.bl_tree[2*S[i]+1],3);V(e,e.dyn_ltree,t-1),V(e,e.dyn_dtree,r-1)}(e,e.l_desc.max_code+1,e.d_desc.max_code+1,a+1),K(e,e.dyn_ltree,e.dyn_dtree)),W(e),n&&M(e)},r._tr_tally=function(e,t,r){return e.pending_buf[e.d_buf+2*e.last_lit]=t>>>8&255,e.pending_buf[e.d_buf+2*e.last_lit+1]=255&t,e.pending_buf[e.l_buf+e.last_lit]=255&r,e.last_lit++,0===t?e.dyn_ltree[2*r]++:(e.matches++,t--,e.dyn_ltree[2*(A[r]+u+1)]++,e.dyn_dtree[2*N(t)]++),e.last_lit===e.lit_bufsize-1},r._tr_align=function(e){P(e,2,3),L(e,m,z),function(e){16===e.bi_valid?(U(e,e.bi_buf),e.bi_buf=0,e.bi_valid=0):8<=e.bi_valid&&(e.pending_buf[e.pending++]=255&e.bi_buf,e.bi_buf>>=8,e.bi_valid-=8)}(e)}},{"../utils/common":41}],53:[function(e,t,r){"use strict";t.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,t,r){(function(e){!function(r,n){"use strict";if(!r.setImmediate){var i,s,t,a,o=1,h={},u=!1,l=r.document,e=Object.getPrototypeOf&&Object.getPrototypeOf(r);e=e&&e.setTimeout?e:r,i="[object process]"==={}.toString.call(r.process)?function(e){process.nextTick(function(){c(e)})}:function(){if(r.postMessage&&!r.importScripts){var e=!0,t=r.onmessage;return r.onmessage=function(){e=!1},r.postMessage("","*"),r.onmessage=t,e}}()?(a="setImmediate$"+Math.random()+"$",r.addEventListener?r.addEventListener("message",d,!1):r.attachEvent("onmessage",d),function(e){r.postMessage(a+e,"*")}):r.MessageChannel?((t=new MessageChannel).port1.onmessage=function(e){c(e.data)},function(e){t.port2.postMessage(e)}):l&&"onreadystatechange"in l.createElement("script")?(s=l.documentElement,function(e){var t=l.createElement("script");t.onreadystatechange=function(){c(e),t.onreadystatechange=null,s.removeChild(t),t=null},s.appendChild(t)}):function(e){setTimeout(c,0,e)},e.setImmediate=function(e){"function"!=typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),r=0;r<t.length;r++)t[r]=arguments[r+1];var n={callback:e,args:t};return h[o]=n,i(o),o++},e.clearImmediate=f}function f(e){delete h[e]}function c(e){if(u)setTimeout(c,0,e);else{var t=h[e];if(t){u=!0;try{!function(e){var t=e.callback,r=e.args;switch(r.length){case 0:t();break;case 1:t(r[0]);break;case 2:t(r[0],r[1]);break;case 3:t(r[0],r[1],r[2]);break;default:t.apply(n,r)}}(t)}finally{f(e),u=!1}}}}function d(e){e.source===r&&"string"==typeof e.data&&0===e.data.indexOf(a)&&c(+e.data.slice(a.length))}}("undefined"==typeof self?void 0===e?this:e:self)}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{})},{}]},{},[10])(10)});
(function(){
'use strict';
/* ===================== DYC TRACKONE ===================== */
const PRISTINE = document.documentElement.outerHTML;   // captured before any rendering (used for saved copies)
const SEED_OPEN = '<script id="se' + 'ed" type="application/json">';
const SEED_CLOSE = '</scr' + 'ipt>';
const APP_VERSION = '1.0';

/* ---------- Default configuration ---------- */
const DEF_DOCS = [
  {id:'QAP',  name:'QAP / ITP',                         ref:'Project spec; client QAP format',             submitDays:7,  reviewDays:7, resubmitDays:7},
  {id:'DWG',  name:'GA / Fabrication Drawing',          ref:'Datasheet & GA as per PO',                     submitDays:10, reviewDays:7},
  {id:'WPS',  name:'WPS / PQR / WPQ',                   ref:'ASME Sec IX (QW-200, QW-300)',                 submitDays:10, reviewDays:7},
  {id:'WMAP', name:'Weld Map',                          ref:'Linked to approved WPS & drawing',             submitDays:14, reviewDays:7},
  {id:'NDE',  name:'NDE Procedures',                    ref:'ASME Sec V; acceptance per design code',       submitDays:14, reviewDays:7},
  {id:'HT',   name:'Heat Treatment / PWHT Procedure',   ref:'ASME VIII-1 UCS-56 / B31.3 para 331',          submitDays:21, reviewDays:7},
  {id:'HYDRO',name:'Hydro / Pressure Test Procedure',   ref:'ASME VIII-1 UG-99 / B31.3 345.4 / API 598',     submitDays:21, reviewDays:7},
  {id:'SURF', name:'Surface Prep & Painting Procedure', ref:'ISO 8501-1 / SSPC; painting spec',             submitDays:21, reviewDays:7},
  {id:'PICK', name:'Pickling & Passivation Procedure',  ref:'ASTM A380 / ASTM A967',                        submitDays:21, reviewDays:7, resubmitDays:7},
  {id:'DATA', name:'Datasheet',                          ref:'Vendor datasheet',                               submitDays:7,  reviewDays:7, resubmitDays:7},
  {id:'CALC', name:'Design Calculation',                 ref:'Approved design calculation',                   submitDays:14, reviewDays:7, resubmitDays:7},
  {id:'FAT',  name:'Performance / FAT Test Procedure',   ref:'Test and performance procedure',                submitDays:21, reviewDays:7, resubmitDays:7},
  {id:'PMI',  name:'PMI Procedure',                      ref:'Positive Material Identification',              submitDays:14, reviewDays:7, resubmitDays:7},
  {id:'MTC',  name:'MTC Review',                         ref:'Material Test Certificate review',              submitDays:30, reviewDays:7, resubmitDays:7},
  {id:'PACK', name:'Packing & Preservation Procedure',   ref:'Packing and preservation',                     submitDays:30, reviewDays:7, resubmitDays:7},
  {id:'IOM',  name:'IOM Manual',                         ref:'Installation, Operation and Maintenance Manual',submitDays:45, reviewDays:7, resubmitDays:7},
  {id:'SPIR', name:'SPIR',                               ref:'Spare Parts Interchangeability Record',         submitDays:45, reviewDays:7, resubmitDays:7},
  {id:'MDR',  name:'Final Documentation / MDR',          ref:'Final documentation / MDR',                     submitDays:0,  reviewDays:7, resubmitDays:7}
];
const DEF_STAGES = [
  {id:'PO',   name:'PO Placed',                                     weight:5,  pct:0},
  {id:'DOC',  name:'Documents Approved',                            weight:10, pct:15},
  {id:'RM',   name:'Raw Material / Bought-outs Procured (MTC reviewed)', weight:15, pct:35},
  {id:'CUT',  name:'Cutting / Forming / Machining / Assembly',       weight:10, pct:45},
  {id:'WELD', name:'Fit-up & Welding',                              weight:15, pct:60},
  {id:'NDE',  name:'NDE',                                           weight:5,  pct:66},
  {id:'HT',   name:'Heat Treatment / PWHT',                         weight:5,  pct:70},
  {id:'TEST', name:'Hydro / Pressure / Performance Test',           weight:10, pct:78},
  {id:'SURF', name:'Surface Prep, Painting / Pickling-Passivation', weight:10, pct:86},
  {id:'FI',   name:'Final Inspection & IRN',                        weight:10, pct:94},
  {id:'DSP',  name:'Dispatch',                                      weight:5,  pct:100}
];
// rule values: 1 = applicable, 0 = not applicable, 'M' = decided by material (CS / SS / LAS)
function cat(id,name,d,s){
  const dk=['QAP','DWG','WPS','WMAP','NDE','HT','HYDRO','SURF','PICK'], sk=['PO','DOC','RM','CUT','WELD','NDE','HT','TEST','SURF','FI','DSP'];
  const docs={}, stages={}; dk.forEach((k,i)=>docs[k]=d[i]); sk.forEach((k,i)=>stages[k]=s[i]); return {id,name,docs,stages};
}
const M='M';
const DEF_CATS = [
  //                                             QAP DWG WPS WMAP NDE HT HYD SURF PICK     PO DOC RM CUT WELD NDE HT TEST SURF FI DSP
  cat('PUMP',  'Pumps',                          [1,1,0,0,0,0,1,M,M],                     [1,1,1,1,0,0,0,1,1,1,1]),
  cat('BLOWER','Blowers & Compressors',          [1,1,0,0,0,0,0,M,0],                     [1,1,1,1,0,0,0,1,1,1,1]),
  cat('AGIT',  'Agitators, Mixers & Centrifuges',[1,1,1,0,1,M,0,M,M],                     [1,1,1,1,1,1,M,1,1,1,1]),
  cat('VALVE', 'Valves & Strainers',             [1,1,0,0,0,0,1,M,0],                     [1,1,1,1,0,0,0,1,1,1,1]),
  cat('PIPE',  'Pipes, Flanges & Fittings (bulk)',[1,0,0,0,0,0,0,0,0],                    [1,1,1,0,0,0,0,0,0,1,1]),
  cat('SPOOL', 'Piping Spools (fabricated)',     [1,1,1,1,1,M,1,M,M],                     [1,1,1,1,1,1,M,1,1,1,1]),
  cat('PV',    'Pressure Vessels & Filters',     [1,1,1,1,1,M,1,M,M],                     [1,1,1,1,1,1,M,1,1,1,1]),
  cat('TANK',  'Tanks (MS / SS / FRP)',          [1,1,1,1,1,0,1,M,M],                     [1,1,1,1,1,1,0,1,1,1,1]),
  cat('HX',    'Heat Exchangers',                [1,1,1,1,1,M,1,M,M],                     [1,1,1,1,1,1,M,1,1,1,1]),
  cat('STRUCT','Structural Steel & Plates (raw)',[1,0,0,0,0,0,0,0,0],                     [1,1,1,0,0,0,0,0,0,1,1]),
  cat('STRFAB','Structural Fabrication',         [1,1,1,0,1,0,0,M,0],                     [1,1,1,1,1,1,0,0,1,1,1]),
  cat('PKG',   'Package Units (RO / UF / UV / Clarifier)',[1,1,1,0,1,M,1,M,M],            [1,1,1,1,1,1,M,1,1,1,1]),
  cat('ELEC',  'Electrical (Panels, Cables, Trays)',[1,1,0,0,0,0,0,0,0],                  [1,1,1,1,0,0,0,1,0,1,1]),
  cat('INST',  'Instrumentation',                [1,1,0,0,0,0,0,0,0],                     [1,1,1,0,0,0,0,1,0,1,1]),
  cat('MISC',  'Bought-out / Misc. Components',  [1,1,0,0,0,0,0,0,0],                     [1,1,1,1,0,0,0,0,0,1,1])
];
const MATERIALS = ['CS','SS','LAS','Other'];
const DOC_STATUS = [
  {id:'U/S',  label:'Under submission',      cls:'c-neu'},
  {id:'U/R',  label:'Under review',          cls:'c-info'},
  {id:'U/RS', label:'Under re-submission',   cls:'c-ser'},
  {id:'AC',   label:'Approved with comments',cls:'c-ok2'},
  {id:'A',    label:'Approved',              cls:'c-good'},
  {id:'I',    label:'For information',       cls:'c-good'}
];
const APPROVED = s => s==='A' || s==='AC' || s==='I';
const REV_CODES = [
  {id:'',   label:'Under review'},
  {id:'A',  label:'A – Approved'},
  {id:'AC', label:'AC – Approved with comments'},
  {id:'RS', label:'RS – Revise & resubmit'},
  {id:'RJ', label:'RJ – Rejected, resubmit'},
  {id:'I',  label:'I – For information'}
];
const MAXREV_COLS = 6; // R0..R5 columns in Excel; later revisions kept in a JSON column

const COMPONENTS = `Pump|Pipe|Valve|MS Angles|Filter|Pump|Pipe|DAF Feed Pump|Pump|Blowers|Agitators|Valve|FRP|Blower|Static|Pump|Valve|Valve|Pump|Blower|Pressure Vessels|Components|Casting|Pump|RO Plant|Ladder Type Cable Tray|Fabrication Equipment|Local Push Button Station – Make Pyrotech|Polyester Yarns|Pump|Pipe|Pressure Transmitter|Rotary Twin Lobe Air Blower|Pusher Centrifuge|HRSCC with Spares|Strainer|Pipe|Bearing|Plates|Storage Tank|Tank|Cable Tray|Valve|Pipe|Ball Valve|Agitator, Mixer, Heat Exchanger|Static|Structural Fabrication|Solid-Bowl Decanter Centrifuges and Separation Equipment|Butterfly & Check Valves|Plates|Water Feed Storage Tank|Plate|DAF Feed Pump|Plate|Twin Lobe Air Cooled|MSRL Piping Spools|Pump|Flanges / Fittings|Electrical – Silica Analyser|Cable Tray (Ladder & Perforated)|Pump / Suction Piping|Piping Spool – Painting Inspection|Power & Control Cables|Dewatering Filter Pressure|Pump|Plate|Lugs and Glands as per Submitted Dossier|Flanges|Pumps|Manual Valves (Ball Valves)|MCC Panel|Water Storage Tank|UV with Intensity Monitor System|Cable Tray|Piping Spool|Water Storage Tank|Multi Grade Filter|Pipe|DMF Vessels|Butterfly Valves & Diaphragm Valves|T6 PFG Plate Heat Exchangers|Cable Tray|Dimensional and Hydro Test for MB, MGF & ACF Frontal Piping|UF Permeate Storage Tank|Cable Tray|Blowers|Final Rubber Lining and Painting|Dosing Pumps|Pump|Valve|Inline Static Mixer|Agitator|Valve|Control Valves|Poly Dosing Pump|Pump|Metallic Valves|Valve`.split('|');

function guessCat(t){
  t=(t||'').toLowerCase();
  const R=[
    ['SPOOL',/spool|suction piping|frontal piping/], ['HX',/heat exchanger|\bphe\b/], ['PKG',/ro plant|\buf\b plant|\buv\b|hrscc|decanter|clarifier|dewatering|filter press/],
    ['INST',/transmitter|analy[sz]er|gauge|instrument|flow ?meter|switch/], ['PUMP',/pump/], ['BLOWER',/blower|compressor|twin lobe/],
    ['AGIT',/agitator|mixer|centrifuge/], ['VALVE',/valve|strainer/], ['PIPE',/pipe|flange|fitting/],
    ['TANK',/tank|frp/], ['PV',/vessel|filter|fabrication equipment|rubber lining/], ['STRFAB',/structural fabrication/],
    ['STRUCT',/angle|plate|beam|channel|structural/], ['ELEC',/cable|panel|mcc|push button|lugs|glands|electrical/]
  ];
  for(const [c,re] of R) if(re.test(t)) return c;
  return 'MISC';
}

/* ---------- Date helpers (ISO yyyy-mm-dd, day numbers in UTC) ---------- */
const MS=86400000, MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dn = iso => { if(!iso) return null; const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso); if(!m) return null; return Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/MS); };
const iso = d => { if(d==null||isNaN(d)) return ''; const x=new Date(d*MS); return x.toISOString().slice(0,10); };
const fd = v => { const d = typeof v==='number'? v : dn(v); if(d==null) return ''; const x=new Date(d*MS); return String(x.getUTCDate()).padStart(2,'0')+'-'+MON[x.getUTCMonth()]+'-'+String(x.getUTCFullYear()).slice(2); };
const todayIso = () => { const n=new Date(); return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0'); };
function parseDateAny(v){
  if(v==null||v==='') return '';
  if(typeof v==='number'){ if(v>20000&&v<80000) return iso(Math.round(v-25569)); return ''; }
  if(v instanceof Date) return iso(Math.round(Date.UTC(v.getFullYear(),v.getMonth(),v.getDate())/MS));
  let s=String(v).trim(); if(!s) return '';
  let m=/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s); if(m) return iso(Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/MS));
  m=/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{2,4})$/.exec(s); if(m){ let y=+m[3]; if(y<100) y+=2000; return iso(Math.round(Date.UTC(y,+m[2]-1,+m[1])/MS)); }
  m=/^(\d{1,2})[-/. ]([A-Za-z]{3})[A-Za-z]*[-/. ,]+(\d{2,4})$/.exec(s); if(m){ const mi=MON.findIndex(x=>x.toLowerCase()===m[2].toLowerCase()); if(mi>=0){ let y=+m[3]; if(y<100) y+=2000; return iso(Math.round(Date.UTC(y,mi,+m[1])/MS)); } }
  if(/^\d+(\.\d+)?$/.test(s)) return parseDateAny(+s);
  return '';
}

/* ---------- State ---------- */
let S = null;               // application state
let TEMPLATE_MODE = false;  // opened without embedded data
let PENDING_FILES = null;   // document files carried inside a saved copy
let RO = false;             // read-only (client copy)
let COPY_RO = false;
let ACTIVE_USER = null;
let ACCOUNT_CACHE = [];
let SERVER_REV = 0;
let LAST_PERSISTED_AT = 0;
let STORAGE_CONFLICT = false;
let STORAGE_WARNING = '';
let SUMMARY_PERIOD = 'daily';
let SUMMARY_APPROVAL = null;
let SUMMARY_APPROVAL_REQUEST = 0;
let MANAGEMENT_SUMMARY_DATA = null;
let MANAGEMENT_SUMMARY_ONLY = false;
let R = dn(todayIso());     // report date (day number)
let C = null;               // computed results
let UI = {cClient:'', cProject:'', fpo:'', rDoc:'', rStat:'', tab:'dash', curve:'overall', q:'', fcat:'', fmat:'', fvendor:'', fstat:'', sel:new Set(), logDate:null, logAll:false, onlyPending:false};

const uid = p => p + Math.random().toString(36).slice(2,8) + Date.now().toString(36).slice(-3);
function freshState(withList){
  const st = {
    v:APP_VERSION, pid:uid('P'), savedAt:0, mode:'edit', demo:false,
    meta:{preparedBy:'DYC Global Private Limited', weighting:'equal'},
    docTypes:JSON.parse(JSON.stringify(DEF_DOCS)), stages:JSON.parse(JSON.stringify(DEF_STAGES)), cats:JSON.parse(JSON.stringify(DEF_CATS)),
    clients:[], projects:[], pos:[], items:[], sharedDocs:{}, log:[], inspections:[], escalations:[],
    planChanges:[], audit:[], emailsSent:[],
    settings:{criticalPoints:25,behindPoints:10,escalationDays:7,level2Days:21,escalationDueDays:3,rLevel2:3,emailTypes:{daily:true,level2:true,vendor:true}}
  };
  const c = {id:uid('C'), name:'Client name', code:'', contact:'', email:'', phone:'', address:'', notes:''};
  const pj = {id:uid('J'), clientId:c.id, name:'Project name', ref:'', location:'', expeditor:'', status:'Active', start:'', notes:''};
  st.clients.push(c); st.projects.push(pj);
  if(withList) COMPONENTS.forEach(d=>st.items.push(newItem(st,{desc:d.trim(), cat:guessCat(d), projectId:pj.id, bulkItem:true})));
  return st;
}
function newItem(st, o){
  renumberItemSerials(st);
  const n = st.items.length + 1;
  return Object.assign({
    id:uid('I'), projectId:'', poId:'', no:n, poLineNo:'', docGroupId:'', batchIndex:1, tag:'', bulkItem:false,
    desc:'', cat:'MISC', mat:'', grade:'', maxThickness:'', unitRate:'',
    vendor:'', subvendor:'', subvendorContact:'', subvendorPhone:'', subvendorEmail:'',
    po:'', poDate:'', qty:'', manufacturedQty:0, deliveredQty:0, deliveryQtyTracked:true,
    productionStart:'', cycleDays:'', receivedQty:0, supplyStatus:'', uom:'Nos', cdd:'', edd:'',
    eddHistory:[], dispatches:[], subOrders:[], itp:{}, proceedAtVendorRisk:false, proceedReason:'',
    weight:1, priority:'', remarks:'', docs:{}, stg:{}, cur:{stage:'',pct:0}, xdocs:[], xstg:[]
  }, o||{});
}
function renumberItemSerials(st){
  (st.items||[]).forEach((item,index)=>{ item.no=index+1; });
}
function normalise(st){
  st.meta = Object.assign({preparedBy:'',weighting:'equal'}, st.meta||{});
  st.planChanges = Array.isArray(st.planChanges)?st.planChanges:[];
  st.audit = Array.isArray(st.audit)?st.audit:[];
  st.emailsSent = Array.isArray(st.emailsSent)?st.emailsSent:[];
  st.settings = Object.assign({criticalPoints:25,behindPoints:10,escalationDays:7,level2Days:21,escalationDueDays:3,rLevel2:3,emailTypes:{daily:true,level2:true,vendor:true}}, st.settings||{});
  st.docTypes = st.docTypes&&st.docTypes.length? st.docTypes : JSON.parse(JSON.stringify(DEF_DOCS));
  st.stages = st.stages&&st.stages.length? st.stages : JSON.parse(JSON.stringify(DEF_STAGES));
  st.cats = st.cats&&st.cats.length? st.cats : JSON.parse(JSON.stringify(DEF_CATS));
  st.sharedDocs = st.sharedDocs||{};
  st.docTypes.forEach(d=>{ if(d.resubmitDays===undefined) d.resubmitDays=7; });
  st.items = (st.items||[]).map(it=>{
    const hasDeliveredQty=Object.prototype.hasOwnProperty.call(it,'deliveredQty');
    const hasManufacturedQty=Object.prototype.hasOwnProperty.call(it,'manufacturedQty');
    const legacyReceived=Number(it.receivedQty)||0;
    const legacyStatus=String(it.supplyStatus||'').toLowerCase();
    const deliveredQty=hasDeliveredQty?it.deliveredQty:legacyReceived>0?legacyReceived:legacyStatus==='complete'?Number(it.qty)||0:0;
    const deliveryQtyTracked=Object.prototype.hasOwnProperty.call(it,'deliveryQtyTracked')
      ? !!it.deliveryQtyTracked
      : hasDeliveredQty||legacyReceived>0||legacyStatus!=='partial';
    const x = Object.assign(newItem({items:[]},{}), it, {
      manufacturedQty:hasManufacturedQty?it.manufacturedQty:deliveredQty,
      deliveredQty, deliveryQtyTracked,
      productionStart:it.productionStart||'', cycleDays:it.cycleDays??'',
      docs:it.docs||{}, stg:it.stg||{}, cur:it.cur||{stage:'',pct:0}, xdocs:it.xdocs||[], xstg:it.xstg||[],
      dispatches:Array.isArray(it.dispatches)?it.dispatches:[],
      eddHistory:Array.isArray(it.eddHistory)?it.eddHistory:[],
      subOrders:Array.isArray(it.subOrders)?it.subOrders:[],
      itp:it.itp||{}, proceedAtVendorRisk:!!it.proceedAtVendorRisk, proceedReason:it.proceedReason||'',
      bulkItem:!!it.bulkItem, grade:it.grade||'', maxThickness:it.maxThickness??'', unitRate:it.unitRate??''
    });
    Object.values(x.docs).forEach(migrateDoc);
    return x;
  });
  Object.values(st.sharedDocs).forEach(docs=>Object.values(docs||{}).forEach(migrateDoc));
  st.log = st.log||[];
  st.inspections = st.inspections||[];
  st.escalations = st.escalations||[];
  migrateOrg(st);
  migrateDocGroups(st);
  return st;
}
function itemDocs(it){
  return it&&it.docGroupId&&S.sharedDocs&&S.sharedDocs[it.docGroupId] || it&&it.docs || {};
}
function mergeDocStores(stores){
  const merged={};
  stores.forEach(source=>Object.entries(source||{}).forEach(([key,doc])=>{
    if(!merged[key]){ merged[key]=JSON.parse(JSON.stringify(doc||{})); return; }
    const target=merged[key];
    ['app','no','plan'].forEach(field=>{ if(target[field]===undefined&&doc&&doc[field]!==undefined) target[field]=doc[field]; });
    const revisions=target.revs=target.revs||[];
    (doc&&doc.revs||[]).forEach(revision=>{
      const signature=JSON.stringify(revision);
      if(!revisions.some(existing=>JSON.stringify(existing)===signature)) revisions.push(JSON.parse(signature));
    });
  }));
  return merged;
}
function assignDocGroup(groupId, items){
  const stores=[];
  items.forEach(item=>{
    if(item.docGroupId&&S.sharedDocs[item.docGroupId]) stores.push(S.sharedDocs[item.docGroupId]);
    if(item.docs&&Object.keys(item.docs).length) stores.push(item.docs);
  });
  S.sharedDocs[groupId]=mergeDocStores(stores);
  items.forEach(item=>{ item.docGroupId=groupId; item.docs={}; });
}
function migrateDocGroups(st){
  st.sharedDocs=st.sharedDocs||{};
  const groups=new Map();
  st.items.forEach(item=>{
    const itemNo=String(item.poLineNo||'').trim().toLowerCase();
    if(!item.poId||!itemNo) return;
    const key=item.poId+'|'+itemNo;
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(item);
  });
  groups.forEach(items=>{
    items.sort((a,b)=>(Number(a.batchIndex)||Infinity)-(Number(b.batchIndex)||Infinity));
    const groupId=items.find(item=>item.docGroupId)?.docGroupId||uid('DG');
    const stores=[];
    items.forEach(item=>{
      if(item.docGroupId&&st.sharedDocs[item.docGroupId]) stores.push(st.sharedDocs[item.docGroupId]);
      if(item.docs&&Object.keys(item.docs).length) stores.push(item.docs);
    });
    st.sharedDocs[groupId]=mergeDocStores(stores);
    items.forEach((item,index)=>{ item.docGroupId=groupId; item.batchIndex=index+1; item.docs={}; });
  });
}
function ensureItemDocs(it){
  if(!it.docGroupId) return it.docs=it.docs||{};
  S.sharedDocs=S.sharedDocs||{};
  if(!S.sharedDocs[it.docGroupId]) S.sharedDocs[it.docGroupId]=it.docs||{};
  it.docs={};
  return S.sharedDocs[it.docGroupId];
}
function syncItemDocGroup(it){
  const no=String(it.poLineNo||'').trim().toLowerCase();
  const currentMembers=it.docGroupId?S.items.filter(item=>item.docGroupId===it.docGroupId):[];
  if(!it.poId||!no){
    if(currentMembers.length>1){ assignDocGroup(uid('DG'),[it]); it.batchIndex=1; }
    return;
  }
  const siblings=S.items.filter(item=>item!==it&&item.poId===it.poId&&String(item.poLineNo||'').trim().toLowerCase()===no)
    .sort((a,b)=>(Number(a.batchIndex)||Infinity)-(Number(b.batchIndex)||Infinity));
  const members=[...siblings,it];
  const sibling=members.find(item=>item!==it&&item.docGroupId);
  const groupId=sibling?sibling.docGroupId:members.length===1&&currentMembers.length===1?it.docGroupId:uid('DG');
  assignDocGroup(groupId,members);
  members.forEach((item,index)=>item.batchIndex=index+1);
}
function migrateOrg(st){
  st.clients = st.clients||[]; st.projects = st.projects||[]; st.pos = st.pos||[];
  const hasLegacyOrgData=st.items.length||['client','project','ref','location','expeditor'].some(key=>String(st.meta[key]||'').trim());
  if(!st.clients.length&&hasLegacyOrgData){
    const c = {id:uid('C'), name: st.meta.client||'Client name', code:'', contact:'', email:'', phone:'', address:'', notes:''};
    const pj = {id:uid('J'), clientId:c.id, name: st.meta.project||'Project name', ref: st.meta.ref||'', location: st.meta.location||'', expeditor: st.meta.expeditor||'', status:'Active', start:'', notes:''};
    st.clients.push(c); st.projects.push(pj);
    // build PO register from PO numbers already typed on items
    const groups = new Map();
    st.items.forEach(it=>{ it.projectId = it.projectId || pj.id; const key=(it.po||'').trim(); if(!key) return; if(!groups.has(key)) groups.set(key,[]); groups.get(key).push(it); });
    groups.forEach((L,key)=>{
      const mode = f => { const m=new Map(); L.forEach(i=>{ if(i[f]) m.set(i[f],(m.get(i[f])||0)+1); }); let b='',n=0; m.forEach((v,k)=>{ if(v>n){n=v;b=k;} }); return b; };
      const po = {id:uid('O'), projectId:pj.id, poNo:key, vendor:mode('vendor'), contact:'', email:'', phone:'', poDate:mode('poDate'), cdd:mode('cdd'), edd:'', value:'', currency:'INR', remarks:''};
      st.pos.push(po);
      L.forEach(i=>{ i.poId=po.id; ['vendor','poDate','cdd'].forEach(f=>{ if(i[f]===po[f]) i[f]=''; }); if(i.po===po.poNo) i.po=''; });
    });
  }
  ['project','client','ref','location','expeditor'].forEach(k=>delete st.meta[k]);   // now held per client / project
  const pj0 = st.projects[0];
  st.items.forEach(it=>{ if(!it.projectId || !st.projects.some(p=>p.id===it.projectId)) it.projectId = pj0? pj0.id : ''; if(it.poId && !st.pos.some(p=>p.id===it.poId)) it.poId=''; });
  st.pos.forEach(po=>{
    const legacy = st.items.filter(it=>it.poId===po.id && String(it.subvendor||'').trim()).map(it=>({
      name:it.subvendor, contact:it.subvendorContact, phone:it.subvendorPhone, email:it.subvendorEmail, notes:''
    }));
    const hasSubvendorList = Array.isArray(po.subvendors);
    const source = hasSubvendorList ? po.subvendors : legacy;
    const seen = new Set();
    const normalized = source.map(value=>{
      const sv=value||{};
      return {
        id:sv.id||uid('SV'), name:String(sv.name||'').trim(), contact:String(sv.contact||'').trim(),
        phone:String(sv.phone||'').trim(), email:String(sv.email||'').trim(), notes:String(sv.notes||'').trim()
      };
    }).filter(value=>{
      if(!value.name) return false;
      if(hasSubvendorList) return true;
      const key=[value.name,value.contact,value.phone,value.email,value.notes].map(part=>part.toLowerCase()).join('|');
      if(seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    po.subvendors=normalized;
  });
}
/* ---------- Clients / projects / purchase orders ---------- */
const projOf = it => S.projects.find(p=>p.id===it.projectId) || null;
const clientOfProj = pj => pj ? S.clients.find(c=>c.id===pj.clientId) || null : null;
const poOf = it => it.poId ? S.pos.find(p=>p.id===it.poId) || null : null;
const PO_MAP = {vendor:'vendor', po:'poNo', poDate:'poDate', cdd:'cdd', edd:'edd'};
function eff(it, k){ if(it[k]) return it[k]; const po=poOf(it); return po && PO_MAP[k] ? (po[PO_MAP[k]]||'') : ''; }
const SUPPLY_STATUS = {
  Pending:{label:'Pending',cls:'c-neu'}, Partial:{label:'Partial',cls:'c-warn'}, Complete:{label:'Complete',cls:'c-good'}
};
function quantityNumber(value){
  if(value===''||value==null) return NaN;
  const number=Number(value);
  return Number.isFinite(number)&&number>=0?number:NaN;
}
function quantityStatus(item, field){
  const ordered=quantityNumber(item.qty), complete=quantityNumber(item[field])||0;
  if(!Number.isFinite(ordered)||ordered<=0) return {label:'Not set',cls:'c-neu'};
  if(complete<=0) return SUPPLY_STATUS.Pending;
  if(complete<ordered) return SUPPLY_STATUS.Partial;
  return SUPPLY_STATUS.Complete;
}
function quantityBalance(item, field){
  if(field==='deliveredQty'&&item.deliveryQtyTracked===false) return null;
  const ordered=quantityNumber(item.qty);
  if(!Number.isFinite(ordered)) return null;
  return Math.max(0,ordered-(quantityNumber(item[field])||0));
}
function poQuantitySummary(items){
  const units=new Map();
  items.forEach(item=>{
    const unit=item.uom||'units';
    const totals=units.get(unit)||{ordered:0,manufactured:0,manufacturingBalance:0,delivered:0,deliveryBalance:0,deliveryUntracked:0};
    totals.ordered+=quantityNumber(item.qty)||0;
    totals.manufactured+=quantityNumber(item.manufacturedQty)||0;
    totals.manufacturingBalance+=quantityBalance(item,'manufacturedQty')||0;
    if(item.deliveryQtyTracked===false) totals.deliveryUntracked++;
    else {
      totals.delivered+=quantityNumber(item.deliveredQty)||0;
      totals.deliveryBalance+=quantityBalance(item,'deliveredQty')||0;
    }
    units.set(unit,totals);
  });
  return [...units.entries()].map(([unit,total])=>`${formatQuantity(total.ordered)} ${unit} ordered · ${formatQuantity(total.manufactured)} manufactured (${formatQuantity(total.manufacturingBalance)} balance) · ${formatQuantity(total.delivered)} delivered (${total.deliveryUntracked?'—':formatQuantity(total.deliveryBalance)} balance${total.deliveryUntracked?`; ${total.deliveryUntracked} legacy batch(es) untracked`:''})`).join(' / ');
}
function quantityBalancesByUnit(items){
  const units=new Map();
  items.forEach(item=>{
    const ordered=quantityNumber(item.qty);
    if(!Number.isFinite(ordered)) return;
    const unit=String(item.uom||'units').trim()||'units';
    const totals=units.get(unit)||{unit,ordered:0,manufactured:0,manufacturingBalance:0,delivered:0,deliveryBalance:0,deliveryUntracked:0};
    const manufactured=quantityNumber(item.manufacturedQty)||0;
    totals.ordered+=ordered;
    totals.manufactured+=manufactured;
    totals.manufacturingBalance+=Math.max(0,ordered-manufactured);
    if(item.deliveryQtyTracked===false) totals.deliveryUntracked++;
    else {
      const delivered=quantityNumber(item.deliveredQty)||0;
      totals.delivered+=delivered;
      totals.deliveryBalance+=Math.max(0,ordered-delivered);
    }
    units.set(unit,totals);
  });
  return [...units.values()].map(total=>Object.assign(total,{deliveryBalance:total.deliveryUntracked?null:total.deliveryBalance}));
}
function formatQuantity(value){
  if(value==null||value==='') return '—';
  return Number.isFinite(Number(value))?Number(value).toLocaleString('en-IN',{maximumFractionDigits:2}):'—';
}
function quantityWithUnit(item, value){
  return value==null?'—':`${formatQuantity(value)}${item.uom?' '+item.uom:''}`;
}
function cycleEdd(item){
  const start=dn(item.productionStart), days=Number(item.cycleDays);
  if(start==null||item.cycleDays===''||!Number.isInteger(days)||days<0) return '';
  return iso(start+days);
}
function eddVariance(item){
  const vendor=dn(eff(item,'edd')), achievable=dn(cycleEdd(item));
  return vendor==null||achievable==null?null:achievable-vendor;
}
function dispatchDeliveredQty(item){
  if(Array.isArray(item.dispatches)&&item.dispatches.length){
    return item.dispatches.reduce((sum,dispatch)=>sum+(Number(dispatch.qty)||0),0);
  }
  return quantityNumber(item.deliveredQty)||0;
}
function dispatchStatus(item, cdd){
  const ordered=quantityNumber(item.qty);
  const delivered=dispatchDeliveredQty(item);
  if(!item.poId) return 'PO not placed';
  if(!dn(eff(item,'poDate'))||!dn(cdd)) return 'No plan';
  if(!Number.isFinite(ordered)||ordered<=0) return 'No plan';
  if(delivered>=ordered){
    const dispatches=(item.dispatches||[]).filter(dispatch=>dispatch.date&&Number(dispatch.qty)>0).sort((a,b)=>a.date.localeCompare(b.date));
    const last=dispatches.length?dispatches[dispatches.length-1].date:'';
    if(last&&cdd&&dn(last)>dn(cdd)) return `Dispatched late +${dn(last)-dn(cdd)} d`;
    return 'Dispatched';
  }
  if(delivered>0) return `Part dispatched ${formatQuantity(delivered)} / ${formatQuantity(ordered)}`;
  return '';
}
function forecastDispatchDate(item){
  const vendor=eff(item,'edd');
  if(vendor) return vendor;
  const cdd=eff(item,'cdd');
  if(!cdd) return '';
  const late=dn(cdd)?Math.max(0,R-dn(cdd)):0;
  return late?iso(dn(cdd)+late):cdd;
}
function supplyStatus(item, hasPo){
  if(!hasPo) return {label:'—', cls:'c-na'};
  if(item.deliveryQtyTracked!==false) return quantityStatus(item,'deliveredQty');
  const saved=String(item.supplyStatus||'').toLowerCase();
  const manual=Object.keys(SUPPLY_STATUS).find(status=>status.toLowerCase()===saved);
  if(manual) return SUPPLY_STATUS[manual];
  const qty=item.qty===''||item.qty==null?NaN:Number(item.qty);
  const supplied=item.receivedQty===''||item.receivedQty==null?0:Number(item.receivedQty);
  if(!Number.isFinite(qty)||qty<=0||!Number.isFinite(supplied)||supplied<0) return {label:'Not set', cls:'c-neu'};
  if(supplied===0) return {label:'Pending', cls:'c-neu'};
  if(supplied<qty) return {label:'Partial', cls:'c-warn'};
  return {label:'Complete', cls:'c-good'};
}
function itemSubvendor(it, po){
  return (po&&po.subvendors||[]).find(sv=>sv.name===it.subvendor && sv.contact===(it.subvendorContact||'') && sv.phone===(it.subvendorPhone||'') && sv.email===(it.subvendorEmail||''))||null;
}
function setItemSubvendor(it, sv){
  it.subvendor=sv.name||''; it.subvendorContact=sv.contact||''; it.subvendorPhone=sv.phone||''; it.subvendorEmail=sv.email||'';
}
function initializeItemFromPO(it, po){
  if(po && po.subvendors && po.subvendors.length===1 && !it.subvendor && !it.subvendorContact && !it.subvendorPhone && !it.subvendorEmail){
    setItemSubvendor(it,po.subvendors[0]);
  }
}
function inCtx(it){
  if(UI.cProject) return it.projectId===UI.cProject;
  if(UI.cClient){ const pj=projOf(it); return !!pj && pj.clientId===UI.cClient; }
  return true;
}
function ctxLabel(){
  if(UI.cProject){ const pj=S.projects.find(p=>p.id===UI.cProject); const c=clientOfProj(pj); return {client:c?c.name:'', project:pj?pj.name:'', ref:pj?pj.ref:'', location:pj?pj.location:'', expeditor:pj?pj.expeditor:''}; }
  if(UI.cClient){ const c=S.clients.find(x=>x.id===UI.cClient); const n=S.projects.filter(p=>p.clientId===UI.cClient).length; return {client:c?c.name:'', project:`All projects (${n})`, ref:'', location:'', expeditor:''}; }
  return {client:`All clients (${S.clients.length})`, project:`All projects (${S.projects.length})`, ref:'', location:'', expeditor:''};
}
function migrateDoc(o){
  if(!o) return;
  if(!Array.isArray(o.revs)){
    const revs=[];
    (o.hist||[]).forEach(h=>{ if(h.sub) revs.push({sub:h.sub, ret:h.ret||'', code: APPROVED(h.status)?h.status:(h.ret?'RS':''), cmt:'', comments:[]}); });
    if(o.sub) revs.push({sub:o.sub, ret:o.ret||'', code: APPROVED(o.status)?o.status:(o.status==='U/RS'&&o.ret?'RS':''), cmt:'', comments:[]});
    o.revs=revs; delete o.hist; delete o.sub; delete o.ret; delete o.status; delete o.rev;
  }
  o.revs=(o.revs||[]).map(revision=>Object.assign({
    reviewDue:'', resubDue:'', vendorCommit:'', transmittalNo:'', commentsTotal:0, commentsOpen:0, comments:[]
  }, revision));
}
const LSKEY = () => 'dycexp:' + S.pid;
let saveTimer=null;
let saveQueue=Promise.resolve();
let PENDING_SERVER_SAVES=0;
let SERVER_SAVE_ERROR=null;
let LOCAL_SAVE_ERROR=null;
function persistNow(){
  if(RO || !S) return false;
  try{
    const raw = localStorage.getItem(LSKEY());
    const remote = raw ? JSON.parse(raw) : null;
    const serverBacked=location.protocol!=='file:'&&!!ACTIVE_USER;
    if(!serverBacked&&remote&&remote.savedAt>LAST_PERSISTED_AT&&remote.savedAt!==S.savedAt){
      STORAGE_CONFLICT = true;
      STORAGE_WARNING = 'Another browser tab or copy has newer changes. Export a backup, then reload before editing further.';
      LOCAL_SAVE_ERROR = new Error(STORAGE_WARNING);
      renderBanners();
      toast(STORAGE_WARNING);
      return false;
    }
    S.savedAt = Date.now();
    localStorage.setItem(LSKEY(), JSON.stringify(S));
    localStorage.setItem('dycexp:lastpid', S.pid);
    LAST_PERSISTED_AT = S.savedAt;
    STORAGE_CONFLICT = false;
    STORAGE_WARNING = '';
    LOCAL_SAVE_ERROR = null;
    if(location.protocol!=='file:' && ACTIVE_USER && !['client','manager','management'].includes(ACTIVE_USER.role)){
      const payload=JSON.stringify(S);
      PENDING_SERVER_SAVES++;
      renderBanners();
      saveQueue=saveQueue.then(()=>api('/state',{method:'PUT',headers:{'If-Match':String(SERVER_REV)},body:payload}))
        .then(result=>{ SERVER_REV=result.version; SERVER_SAVE_ERROR=null; PENDING_SERVER_SAVES--; renderBanners(); if(ACTIVE_USER.role==='expeditor') refreshSummaryApproval(); })
        .catch(err=>{ SERVER_SAVE_ERROR=err; STORAGE_WARNING=err.status===409?'The server data changed. Reload before saving again.':'Could not save changes to the server: '+err.message; PENDING_SERVER_SAVES--; renderBanners(); });
    }
    return true;
  }catch(err){ console.error('Local save failed',err); STORAGE_WARNING='Local storage is unavailable. Export a working copy now.'; LOCAL_SAVE_ERROR=err; toast(STORAGE_WARNING); return false; }
}
function invalidateSummaryApproval(){
  SUMMARY_APPROVAL=null;
  SUMMARY_APPROVAL_REQUEST++;
  if(ACTIVE_USER&&ACTIVE_USER.role==='expeditor'){
    ['bExport','bPrint','bEmail','bShare','bZip'].forEach(id=>{ const button=$('#'+id); if(button) button.disabled=true; });
    const issue=$('[data-summary-issue]'), downloadButton=$('[data-summary-download]');
    if(issue) issue.disabled=true;
    if(downloadButton) downloadButton.disabled=true;
  }
}
function save(quiet){
  if(RO) return;
  invalidateSummaryApproval();
  if(!quiet && typeof linkSchedule==='function') linkSchedule();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(()=>{ saveTimer=null; persistNow(); },250);
}
async function flushPendingSave(){
  if(saveTimer){
    clearTimeout(saveTimer);
    saveTimer=null;
    if(!persistNow()) throw LOCAL_SAVE_ERROR||new Error('The local tracker changes could not be saved.');
  }
  await saveQueue;
  if(LOCAL_SAVE_ERROR) throw LOCAL_SAVE_ERROR;
  if(SERVER_SAVE_ERROR) throw SERVER_SAVE_ERROR;
}
function loadInitial(){
  let seed=null;
  try{ const t=document.getElementById('seed').textContent.trim(); if(t && t[0]==='{') seed=JSON.parse(t); }catch(e){}
  TEMPLATE_MODE = !seed;
  if(seed && seed.files){ PENDING_FILES = seed.files; delete seed.files; }
  if(!seed){
    // blank master file: reopen the project last used from this file, if any
    try{ const last=localStorage.getItem('dycexp:lastpid'); const raw=last&&localStorage.getItem('dycexp:'+last); if(raw) seed=JSON.parse(raw); }catch(e){}
    if(!seed){ seed=freshState(true); seed.pid='P-default'; }
  }
  normalise(seed);
  RO = seed.mode==='client';
  COPY_RO = RO;
  S = seed;
  repairStateIntegrity(S);
  if(!RO){
    try{ const raw=localStorage.getItem(LSKEY()); if(raw){ const ls=normalise(JSON.parse(raw)); if((ls.savedAt||0) > (seed.savedAt||0)) S=ls; } LAST_PERSISTED_AT=S.savedAt||0; }catch(e){ STORAGE_WARNING='Could not read the browser backup. Use Import Excel or Save working copy.'; }
  }
  if(RO && S.reportDate) R = dn(S.reportDate);
}

/* ---------- Server-backed accounts and data ---------- */
const roleName = role => ({admin:'The Administrator',client:'Client Project / Procurement',expeditor:'DYC Desk Expeditor',manager:'DYC Operations Manager',management:'Client Management',vendor:'Vendor'}[role]||role);
async function api(path,options){
  if(location.protocol==='file:') throw new Error('Start the Node.js server with npm start, then open http://127.0.0.1:8000.');
  const init=Object.assign({credentials:'same-origin'},options||{});
  init.headers=Object.assign({},init.headers||{});
  if(init.body && !init.headers['Content-Type']) init.headers['Content-Type']='application/json';
  const response=await fetch('/api'+path,init);
  let result;
  try{ result=await response.json(); }
  catch(err){ throw new Error(`Server returned an invalid response (${response.status}).`); }
  if(!response.ok){ const error=new Error(result.error||`Request failed (${response.status}).`); error.status=response.status; throw error; }
  return result;
}
function showAuth(mode,message){
  const setup=mode==='setup';
  $('#appShell').classList.add('hidden');
  $('#authScreen').classList.remove('hidden');
  $('#authScreen').innerHTML=`<form class="authcard" id="authForm">
    <div class="authbrand"><img src="logo.png" alt=""><div><h1>DYC TRACKONE</h1><p class="sub">${setup?'Set up the first Administrator account':'Sign in to your account'}</p></div></div>
    <div class="authnotice">Accounts and project access are managed by The Administrator.</div>
    ${setup?`<label>Administrator name<input name="name" autocomplete="name" required></label>`:''}
    <label>Username<input name="username" autocomplete="username" required></label>
    <label>Password (6+ characters)<input name="password" type="password" autocomplete="${setup?'new-password':'current-password'}" minlength="6" required></label>
    ${setup?`<label>Confirm password<input name="confirm" type="password" autocomplete="new-password" minlength="6" required></label>`:''}
    <div class="autherror" id="authError">${esc(message||'')}</div>
    <button class="btn pri" type="submit">${setup?'Create Administrator account':'Sign in'}</button>
    ${setup?'<p class="authfoot">Only the first setup request can create the initial Administrator account.</p>':''}
  </form>`;
}
function applyUserScope(){
  RO=COPY_RO || ['client','vendor','manager','management'].includes(ACTIVE_USER.role);
  if(['admin','expeditor','manager'].includes(ACTIVE_USER.role)) return true;
  if(ACTIVE_USER.role==='vendor'){
    const ids=Array.isArray(ACTIVE_USER.scopeIds)&&ACTIVE_USER.scopeIds.length?ACTIVE_USER.scopeIds:(ACTIVE_USER.scopeId?[ACTIVE_USER.scopeId]:[]);
    const pos=S.pos.filter(po=>ids.includes(po.id));
    if(!pos.length)return false;
    const projects=S.projects.filter(project=>pos.some(po=>po.projectId===project.id));
    UI.cProject=projects.length===1?projects[0].id:'';
    UI.cClient=projects.length===1?projects[0].clientId:'';
    S.items=S.items.filter(item=>pos.some(po=>po.id===item.poId));
    return true;
  }
  if(ACTIVE_USER.scopeType==='client') {
    const c=S.clients.find(x=>x.id===ACTIVE_USER.scopeId);
    if(!c) return false;
    UI.cClient=c.id; UI.cProject='';
  } else {
    const ids = Array.isArray(ACTIVE_USER.scopeIds) && ACTIVE_USER.scopeIds.length ? ACTIVE_USER.scopeIds : (ACTIVE_USER.scopeId ? [ACTIVE_USER.scopeId] : []);
    const projects = S.projects.filter(p=>ids.includes(p.id));
    if(!projects.length) return false;
    UI.cProject = projects.length===1 ? projects[0].id : '';
    UI.cClient = projects.length===1 ? projects[0].clientId : '';
  }
  return true;
}
async function startApplication(){
  if(ACTIVE_USER.role==='management'){ await startManagementPortal(); return; }
  MANAGEMENT_SUMMARY_ONLY=false;
  $('#ctxBox').classList.remove('hidden');
  const reportDate=$('label[for="repDate"]');
  if(reportDate) reportDate.classList.remove('hidden');
  document.querySelectorAll('.top .btngrp .btn').forEach(button=>button.classList.remove('hidden'));
  ['bExport','bPrint','bEmail','bShare','bZip'].forEach(id=>{ const button=$('#'+id); if(button) button.disabled=ACTIVE_USER.role==='expeditor'; });
  const remote=await api('/state');
  if(remote.state){
    S=normalise(remote.state);
    SERVER_REV=remote.version;
    RO=['client','manager'].includes(ACTIVE_USER.role); COPY_RO=RO;
  }else{
    if(ACTIVE_USER.role!=='admin') throw new Error('The Administrator must initialize the project data before other accounts can sign in.');
    loadInitial();
    const saved=await api('/state',{method:'PUT',headers:{'If-Match':'0'},body:JSON.stringify(S)});
    SERVER_REV=saved.version;
  }
  LAST_PERSISTED_AT=S.savedAt||0;
  if(S.view){ UI.cClient=S.view.client||''; UI.cProject=S.view.project||''; if(UI.cProject && !S.projects.some(p=>p.id===UI.cProject)) UI.cProject=''; if(UI.cClient && !S.clients.some(c=>c.id===UI.cClient)) UI.cClient=''; }
  if(!applyUserScope()){
    await api('/logout',{method:'POST'}); ACTIVE_USER=null;
    showAuth('login','This account’s assigned client or project no longer exists. Ask The Administrator to update the assignment.');
    return;
  }
  ACCOUNT_CACHE=ACTIVE_USER.role==='admin'?await api('/users'): [];
  if(ACTIVE_USER.role!=='admin') UI.tab='dash';
  $('#authScreen').classList.add('hidden'); $('#appShell').classList.remove('hidden');
  document.body.classList.toggle('role-client',ACTIVE_USER.role==='client');
  document.body.classList.toggle('role-manager',ACTIVE_USER.role==='manager');
  document.body.classList.remove('role-management');
  if(ACTIVE_USER.role==='manager') ['bExport','bPrint','bEmail','bShare','bZip','bSave','bLink','bImport'].forEach(id=>$('#'+id).classList.add('hidden'));
   wireHeader(); $('#bLogout').classList.remove('hidden'); $('#bLogout').onclick=signOut;
  render(); refreshSummaryApproval(); absorbEmbeddedFiles().then(()=>{ if(DR) drawDrawer(); }); linkRestore().then(renderLinkBar);
}
async function refreshSharedState(){
  if(!ACTIVE_USER||!['admin','expeditor'].includes(ACTIVE_USER.role)) return false;
  if(saveTimer) await flushPendingSave();
  const settledQueue=saveQueue;
  await settledQueue;
  if(saveTimer||settledQueue!==saveQueue) return false;
  if(LOCAL_SAVE_ERROR) throw LOCAL_SAVE_ERROR;
  if(SERVER_SAVE_ERROR) throw SERVER_SAVE_ERROR;
  const remote=await api('/state');
  if(saveTimer||settledQueue!==saveQueue||!remote.state||remote.version<=SERVER_REV) return false;
  const accounts=ACTIVE_USER.role==='admin'?await api('/users'):null;
  if(saveTimer||settledQueue!==saveQueue) return false;
  S=normalise(remote.state);
  SERVER_REV=remote.version;
  LAST_PERSISTED_AT=S.savedAt||0;
  STORAGE_CONFLICT=false;
  STORAGE_WARNING='';
  LOCAL_SAVE_ERROR=null;
  SERVER_SAVE_ERROR=null;
  if(accounts) ACCOUNT_CACHE=accounts;
  UI.cClient=S.view&&S.view.client||'';
  UI.cProject=S.view&&S.view.project||'';
  if(UI.cProject&&!S.projects.some(project=>project.id===UI.cProject)) UI.cProject='';
  if(UI.cClient&&!S.clients.some(client=>client.id===UI.cClient)) UI.cClient='';
  if(UI.fpo&&!S.pos.some(po=>po.id===UI.fpo)) UI.fpo='';
  UI.sel.clear();
  invalidateSummaryApproval();
  return true;
}
document.addEventListener('visibilitychange',async()=>{
  if(document.visibilityState!=='visible'||!ACTIVE_USER||!['admin','expeditor'].includes(ACTIVE_USER.role)) return;
  try{
    if(await refreshSharedState()){ render(); toast('Shared data refreshed'); }
  }catch(err){
    STORAGE_WARNING='Could not refresh shared data: '+err.message;
    renderBanners();
  }
});
async function signOut(){
  try{ await api('/logout',{method:'POST'}); }
  catch(err){ toast('Sign out failed: '+err.message); return; }
  ACTIVE_USER=null; RO=false; COPY_RO=false; ACCOUNT_CACHE=[];
  SUMMARY_APPROVAL=null; SUMMARY_APPROVAL_REQUEST++; MANAGEMENT_SUMMARY_DATA=null; MANAGEMENT_SUMMARY_ONLY=false;
  document.body.classList.remove('ro','role-client','role-expeditor','role-manager','role-management');
  $('#appShell').classList.add('hidden');
  initAuth();
}
async function initAuth(){
  try{
    if(location.protocol==='file:'){
      const seedText=document.getElementById('seed').textContent.trim();
      const seed=seedText&&seedText[0]==='{'?JSON.parse(seedText):null;
      if(seed&&seed.mode==='client'){
        loadInitial();
        UI.cClient=S.view&&S.view.client||S.clients[0]&&S.clients[0].id||'';
        UI.cProject=S.view&&S.view.project||'';
        ACTIVE_USER={id:'offline-client-report',name:'Client',role:'client',scopeType:'client',scopeId:UI.cClient};
        if(!applyUserScope()) throw new Error('This client report has no readable client data.');
        UI.tab='dash';
        $('#authScreen').classList.add('hidden'); $('#appShell').classList.remove('hidden');
        document.body.classList.add('role-client');
        $('#bLogout').classList.add('hidden');
        wireHeader(); render(); absorbEmbeddedFiles();
        return;
      }
      showOfflineMigration(); return;
    }
    const result=await api('/session');
    ACTIVE_USER=result.user||null;
    if(ACTIVE_USER){ await startApplication(); return; }
    showAuth(result.setupRequired?'setup':'login','');
  }catch(err){ ACTIVE_USER=null; showAuth('login',err.message); }
}
async function handleAuthSubmit(form){
  const data=new FormData(form), username=String(data.get('username')||'').trim();
  const password=String(data.get('password')||''), setup=!!data.get('confirm');
  const error=$('#authError');
  try{
    if(setup && password!==String(data.get('confirm')||'')){ error.textContent='Passwords do not match.'; return; }
    if(password.length<6){ error.textContent='Use a password with at least 6 characters.'; return; }
    const endpoint=setup?'/setup':'/login';
    const result=await api(endpoint,{method:'POST',body:JSON.stringify({name:String(data.get('name')||'').trim(),username,password})});
    ACTIVE_USER=result.user;
    await startApplication();
  }catch(err){ error.textContent=err.message; }
}
function accountScopeLabel(user){
  const ids = Array.isArray(user.scopeIds) && user.scopeIds.length ? user.scopeIds : (user.scopeId ? [user.scopeId] : []);
  if(!ids.length) return 'All data';
  if(user.scopeType==='project' && ids.length>1) return `${ids.length} projects assigned`;
  if(user.scopeType==='client') return (S.clients.find(c=>c.id===user.scopeId)||{}).name||'Missing client';
  const p=S.projects.find(x=>x.id===user.scopeId);
  return p ? `${(clientOfProj(p)||{}).name||''} · ${p.name}` : 'Missing project';
}
function scopeOptions(type, selected=[]){
  const selectedIds=new Set(selected);
  return type==='client'
    ? S.clients.map(c=>`<option value="${esc(c.id)}" ${selectedIds.has(c.id)?'selected':''}>${esc(c.name)}</option>`).join('')
    : type==='po'
      ? S.pos.map(po=>`<option value="${esc(po.id)}" ${selectedIds.has(po.id)?'selected':''}>${esc(po.poNo)} · ${esc(po.vendor)}</option>`).join('')
      : S.projects.map(p=>`<option value="${esc(p.id)}" ${selectedIds.has(p.id)?'selected':''}>${esc((clientOfProj(p)||{}).name||'')} · ${esc(p.name)}</option>`).join('');
}
function changeAccountPassword(id){
  const user=ACCOUNT_CACHE.find(account=>account.id===id);
  if(!user||ACTIVE_USER.role!=='admin') return;
  modal(`<h3>Change password</h3><p class="hint">Set a new password for ${esc(user.name)} (${esc(user.username)}). Use at least 10 characters and include a number.</p>
    <form id="accountPasswordForm" data-user-id="${esc(user.id)}">
      <div class="form"><label>New password<input class="in" name="password" type="password" autocomplete="new-password" minlength="10" required></label><label>Confirm new password<input class="in" name="confirmPassword" type="password" autocomplete="new-password" minlength="10" required></label></div>
      <div class="btngrp" style="margin-top:12px"><button class="btn pri" type="submit">Save password</button><button class="btn" type="button" data-act="closeModal">Cancel</button></div>
    </form>`);
}
function editAccountAssignment(id){
  const user=ACCOUNT_CACHE.find(account=>account.id===id);
  if(!user||user.role!=='expeditor'||ACTIVE_USER.role!=='admin') return;
  const type=user.scopeType==='client'?'client':'project';
  const ids=Array.isArray(user.scopeIds)&&user.scopeIds.length?user.scopeIds:(user.scopeId?[user.scopeId]:[]);
  const clientPrompt=type==='client'&&!ids.length?'<option value="" disabled selected>Select a client</option>':'';
  modal(`<h3>Edit Expeditor assignment</h3><p class="hint">Choose the client or projects this Expeditor can access. The account will need to sign in again after the assignment changes.</p>
    <form id="accountAssignmentForm" data-user-id="${esc(user.id)}">
      <div class="form"><label>Assignment type<select class="in" id="editAssignmentType" name="scopeType"><option value="project" ${type==='project'?'selected':''}>Project(s)</option><option value="client" ${type==='client'?'selected':''}>Client</option></select></label>
      <label class="w2"><span id="editAssignmentTitle">${type==='client'?'Assigned client':'Assigned projects'}</span><select class="in" id="editAssignmentIds" name="scopeIds" ${type==='project'?'multiple size="6"':''} required>${clientPrompt}${scopeOptions(type,ids)}</select><span class="hint" id="editAssignmentHint">${type==='client'?'This account will see all projects belonging to the selected client.':'Hold Ctrl/Cmd to select multiple projects.'}</span></label></div>
      <div class="btngrp" style="margin-top:12px"><button class="btn pri" type="submit">Save assignment</button><button class="btn" type="button" data-act="closeModal">Cancel</button></div>
    </form>`);
}
function updateEditAssignmentControls(){
  const type=$('#editAssignmentType').value;
  const select=$('#editAssignmentIds');
  const selected=[...select.selectedOptions].map(option=>option.value);
  const selectedIds=type==='client'?selected.slice(0,1):selected;
  select.innerHTML=(type==='client'&&!selectedIds.length?'<option value="" disabled selected>Select a client</option>':'')+scopeOptions(type,selectedIds);
  select.multiple=type==='project';
  select.size=type==='project'?6:1;
  $('#editAssignmentTitle').textContent=type==='client'?'Assigned client':'Assigned projects';
  $('#editAssignmentHint').textContent=type==='client'?'This account will see all projects belonging to the selected client.':'Hold Ctrl/Cmd to select multiple projects.';
}
async function handleAccountPasswordSubmit(form){
  const data=new FormData(form);
  const password=String(data.get('password')||'');
  if(password!==String(data.get('confirmPassword')||'')){ toast('Passwords do not match.'); return; }
  if(password.length<10||!/\d/.test(password)){ toast('Use at least 10 characters and include a number.'); return; }
  try{
    await api(`/users/${encodeURIComponent(form.dataset.userId)}/password`,{method:'PUT',body:JSON.stringify({password})});
    $('#layer').innerHTML=''; toast('Password changed');
  }catch(err){ toast('Could not change password: '+err.message); }
}
async function handleAccountAssignmentSubmit(form){
  const scopeType=String(new FormData(form).get('scopeType')||'');
  const scopeIds=[...new Set([...$('#editAssignmentIds').selectedOptions].map(option=>option.value).filter(Boolean))];
  if(!scopeIds.length){ toast('Select at least one client or project assignment.'); return; }
  if(scopeType==='client'&&scopeIds.length!==1){ toast('Select one client.'); return; }
  try{
    await api(`/users/${encodeURIComponent(form.dataset.userId)}/assignment`,{method:'PUT',body:JSON.stringify({scopeType,scopeIds})});
    $('#layer').innerHTML=''; ACCOUNT_CACHE=await api('/users'); render(); toast('Assignment updated');
  }catch(err){ toast('Could not update assignment: '+err.message); }
}
function renderAdmin(){
  const accounts=ACCOUNT_CACHE;
  const pending=(S.planChanges||[]).filter(request=>request.status==='Pending');
  const planCard=`<div class="card"><h3>Pending plan changes (${pending.length})</h3>${pending.length?`<div class="tw"><table class="t"><tr><th>Item</th><th>Plan</th><th>Old</th><th>New</th><th>Reason</th><th>Requested by</th><th></th></tr>${pending.map(request=>`<tr><td>${esc(request.itemId)}</td><td>${esc(request.docOrStage)}</td><td>${fd(request.oldDate)}</td><td>${fd(request.newDate)}</td><td>${esc(request.reason)}</td><td>${esc(request.requestedBy)}</td><td><button class="btn sm" data-planapprove="${request.id}|Approved">Approve</button> <button class="btn sm danger" data-planapprove="${request.id}|Rejected">Reject</button></td></tr>`).join('')}</table></div>`:'<div class="empty">No pending plan changes.</div>'}</div>`;
  const auditCard=`<div class="card"><h3>Change history</h3><div class="sub">Newest changes first. Audit entries are read-only and archived automatically by the server.</div><div class="tw mid"><table class="t"><tr><th>Date</th><th>User</th><th>Entity</th><th>Field</th><th>Old</th><th>New</th></tr>${(S.audit||[]).slice().reverse().slice(0,200).map(entry=>`<tr><td>${esc(entry.at)}</td><td>${esc(entry.user)}</td><td>${esc(entry.entity)}</td><td>${esc(entry.field)}</td><td>${esc(JSON.stringify(entry.oldValue))}</td><td>${esc(JSON.stringify(entry.newValue))}</td></tr>`).join('')}</table></div></div>`;
    return `${planCard}${auditCard}<div class="card"><div class="cardhead"><div class="grow"><h3>Account creation</h3><div class="sub">Create DYC and client accounts. Desk Expeditors edit the master tracker; Operations Managers review and approve reports; Client Management receives summary-only access.</div></div></div>
    <div class="authnotice">Accounts and permissions are enforced by the Node.js server. Use unique passwords and back up the server data folder.</div>
    <form id="accountForm" class="form">
      <label>Full name<input class="in" name="name" required></label>
      <label>Username<input class="in" name="username" required></label>
    <label>Password (10+ characters with a number)<input class="in" name="password" type="password" autocomplete="new-password" minlength="10" required></label>
      <label>Role<select class="in" name="role" id="accountRole"><option value="expeditor">DYC Desk Expeditor</option><option value="manager">DYC Operations Manager</option><option value="client">Client Project / Procurement</option><option value="management">Client Management</option><option value="vendor">Vendor</option><option value="admin">The Administrator</option></select></label>
      <label id="scopeTypeWrap" class="hidden">Assignment type<select class="in" name="scopeType" id="accountScopeType"><option value="project">Project</option><option value="client">Client</option></select></label>
      <label id="scopeIdWrap" class="hidden"><span id="scopeIdTitle">Assigned projects</span><select class="in" name="scopeId" id="accountScopeId" multiple size="6">${scopeOptions('project')}</select><span class="hint" id="scopeIdHint">Hold Ctrl/Cmd to select multiple projects. Management and project-team accounts only see their assigned scope.</span></label>
      <div class="w4"><button class="btn pri" type="submit">Create account</button></div>
    </form>
  </div>
  <div class="card"><h3>Accounts</h3><div class="sub">Project assignments restrict the account’s dashboard and working data.</div><div class="tw"><table class="t">
    <tr><th>Name</th><th>Username</th><th>Role</th><th>Assignment</th><th></th></tr>
      ${accounts.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.username)}</td><td>${roleName(u.role)}</td><td>${esc(accountScopeLabel(u))}</td><td><div class="btngrp"><button class="btn sm" data-account-password="${esc(u.id)}">Change password</button>${u.role==='expeditor'?`<button class="btn sm" data-account-assignment="${esc(u.id)}">Edit assignment</button>`:''}${u.id===ACTIVE_USER.id?'<span class="hint">Current account</span>':`<button class="btn sm danger" data-account-delete="${esc(u.id)}">Delete</button>`}</div></td></tr>`).join('')}
  </table></div></div>
  <div class="card"><h3>Import saved project data</h3><div class="sub">Import a working-copy HTML or offline migration JSON file. This replaces the shared project state.</div>
    <button class="btn" id="bLegacyImport">Choose saved project file</button>
  </div>`;
}
async function handleAccountSubmit(form){
  const data=new FormData(form);
  const name=String(data.get('name')||'').trim(), username=String(data.get('username')||'').trim().toLowerCase(), password=String(data.get('password')||''), role=String(data.get('role')||'');
  const scopeType=String(data.get('scopeType')||''), scopeIds=[...new Set(data.getAll('scopeId').map(x=>String(x).trim()).filter(Boolean))];
  const scopeId=scopeIds[0]||'';
  if(!name||!username||password.length<10||!/\d/.test(password)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(username)){ toast('Enter a name, a valid email username, and a password of at least 10 characters including a number.'); return; }
  if(!['admin','client','expeditor','manager','management','vendor'].includes(role)){ toast('Choose a valid role.'); return; }
  const scopedRole=['client','management','expeditor','vendor'].includes(role);
  if(scopedRole && !scopeIds.length){ toast('Select at least one project or client assignment.'); return; }
  if(scopedRole && (!['client','project','po'].includes(scopeType)||!scopeId)){ toast('Assign this account to a client, project, or purchase order.'); return; }
  try{
    await api('/users',{method:'POST',body:JSON.stringify({name,username,password,role,scopeType:scopedRole?scopeType:'',scopeId:scopedRole?scopeId:'',scopeIds:scopedRole?scopeIds:[]})});
    form.reset(); updateAccountScopeControls(); ACCOUNT_CACHE=await api('/users'); render(); toast('Account created');
  }catch(err){
    if(role==='expeditor'&&err.status===400&&/Desk Expeditor.*do not use client or project assignments/i.test(err.message)){
      toast('The connected Node.js server is outdated. Restart it from the updated Track one project folder, then reload this page.');
      return;
    }
    toast('Could not create account: '+err.message);
  }
}
function updateAccountScopeControls(){
  const role=$('#accountRole').value;
  const scopedRole=['client','management','expeditor','vendor'].includes(role);
  const typeSelect=$('#accountScopeType');
  const select=$('#accountScopeId');
  if(role==='vendor') typeSelect.innerHTML='<option value="po">Purchase order</option>';
  else if(typeSelect.value==='po'||!typeSelect.innerHTML.includes('Project')) typeSelect.innerHTML='<option value="project">Project</option><option value="client">Client</option>';
  const type=typeSelect.value;
  $('#scopeTypeWrap').classList.toggle('hidden',!scopedRole);
  $('#scopeIdWrap').classList.toggle('hidden',!scopedRole);
  select.innerHTML=scopeOptions(scopedRole?type:'project');
  select.multiple=type==='project'||type==='po';
  select.size=select.multiple?6:1;
  $('#scopeIdTitle').textContent=type==='client'?'Assigned client':type==='po'?'Assigned purchase orders':'Assigned projects';
  $('#scopeIdHint').textContent=type==='client'
    ? 'This account will see all projects belonging to the selected client.'
    : type==='po'
      ? 'Hold Ctrl/Cmd to select multiple purchase orders for this vendor.'
      : 'Hold Ctrl/Cmd to select multiple projects. Management and project-team accounts only see their assigned scope.';
}
function offlineDataAvailable(){
  try{
    const seed=document.getElementById('seed').textContent.trim();
    if(seed && seed[0]==='{') return true;
    const last=localStorage.getItem('dycexp:lastpid');
    return !!(last && localStorage.getItem('dycexp:'+last));
  }catch(err){ return false; }
}
function showOfflineMigration(){
  const available=offlineDataAvailable();
  $('#authScreen').classList.remove('hidden'); $('#appShell').classList.add('hidden');
  $('#authScreen').innerHTML=`<div class="authcard"><h1>DYC TRACKONE</h1>
    <p class="sub">This software now runs through the server.</p>
    <div class="authnotice">Start the server with <b>npm start</b> and open <b>http://127.0.0.1:8000</b>. Do not open the HTML file directly for normal use.</div>
    ${available?'<p>To move saved offline data to the server, export a migration JSON file here, then sign in as The Administrator on the server and import it from Administrator Panel.</p><button class="btn pri" id="bLegacyExport">Export saved offline data (JSON)</button>':'<p class="authfoot">No embedded working-copy data or saved offline browser data was found for this file.</p>'}
  </div>`;
}
async function exportOfflineData(){
  try{
    if(!offlineDataAvailable()) throw new Error('No saved offline data was found.');
    loadInitial();
    const state=JSON.parse(JSON.stringify(S));
    const files=await embedFiles(state);
    const blob=new Blob([JSON.stringify(state)],{type:'application/json'});
    download(blob,(fileBase()||'DYC_Expediting')+'_Migration.json');
    toast(`Offline data exported${files.count?` with ${files.count} attached file(s)`:''}${files.missing?` · ${files.missing} file(s) could not be found`:''}`);
  }catch(err){ alert('Could not export offline data: '+err.message); }
}
async function importLegacyFile(file){
  if(!file) return;
  if(file.size>100*1024*1024){ toast('Saved project files must be 100 MB or smaller.'); return; }
  try{
    const contents=await file.text();
    let raw=contents;
    if(!file.name.toLowerCase().endsWith('.json')){
      const documentCopy=new DOMParser().parseFromString(contents,'text/html');
      raw=(documentCopy.getElementById('seed')||{}).textContent||'';
    }
    if(!raw.trim().startsWith('{')) throw new Error('The selected file does not contain embedded tracker data.');
    const imported=normalise(JSON.parse(raw));
    if(imported.mode==='client') throw new Error('A read-only client report cannot replace the shared project data. Choose a working copy.');
    if(!confirm(`Replace the server’s project data with the working copy "${file.name}"? This cannot be undone. Back up or export the current data first.`)) return;
    const pendingFiles=Object.assign({},imported.files||{});
    delete imported.files;
    const saved=await api('/state',{method:'PUT',headers:{'If-Match':String(SERVER_REV)},body:JSON.stringify(imported)});
    SERVER_REV=saved.version;
    PENDING_FILES=pendingFiles;
    S=imported; RO=false; COPY_RO=false;
    UI.cClient=imported.view&&imported.view.client||''; UI.cProject=imported.view&&imported.view.project||'';
    if(UI.cProject && !S.projects.some(project=>project.id===UI.cProject)) UI.cProject='';
    if(UI.cClient && !S.clients.some(client=>client.id===UI.cClient)) UI.cClient='';
    R=imported.reportDate?dn(imported.reportDate):dn(todayIso());
    await absorbEmbeddedFiles(); render(); toast('Saved project data imported');
  }catch(err){ toast('Could not import working copy: '+err.message); }
}
document.addEventListener('submit',e=>{
  if(e.target.id==='authForm'){ e.preventDefault(); handleAuthSubmit(e.target); }
  else if(e.target.id==='accountForm'){ e.preventDefault(); handleAccountSubmit(e.target); }
  else if(e.target.id==='accountPasswordForm'){ e.preventDefault(); handleAccountPasswordSubmit(e.target); }
  else if(e.target.id==='accountAssignmentForm'){ e.preventDefault(); handleAccountAssignmentSubmit(e.target); }
});
document.addEventListener('change',e=>{
  if(e.target.id==='accountRole'||e.target.id==='accountScopeType'){
    updateAccountScopeControls();
  }
  if(e.target.id==='editAssignmentType') updateEditAssignmentControls();
});
document.addEventListener('click',async e=>{
  const password=e.target.closest('[data-account-password]');
  if(password&&ACTIVE_USER&&ACTIVE_USER.role==='admin'){ changeAccountPassword(password.dataset.accountPassword); return; }
  const assignment=e.target.closest('[data-account-assignment]');
  if(assignment&&ACTIVE_USER&&ACTIVE_USER.role==='admin'){ editAccountAssignment(assignment.dataset.accountAssignment); return; }
  const del=e.target.closest('[data-account-delete]');
  if(del && ACTIVE_USER && ACTIVE_USER.role==='admin'){
    const id=del.dataset.accountDelete;
    const account=ACCOUNT_CACHE.find(user=>user.id===id);
    if(!account){ toast('This account is no longer available. Refresh and try again.'); return; }
    if(!confirm(`Delete ${roleName(account.role)} account "${account.name}" (${account.username})? They will lose access immediately.`)) return;
    del.disabled=true; del.textContent='Deleting...';
    try{
      await api('/users/'+encodeURIComponent(id),{method:'DELETE'});
    }catch(err){
      del.disabled=false; del.textContent='Delete';
      toast('Could not delete account: '+err.message);
      return;
    }
    try{
      ACCOUNT_CACHE=await api('/users');
      render();
      toast('Account deleted. Its sessions have been signed out.');
    }catch(err){
      ACCOUNT_CACHE=ACCOUNT_CACHE.filter(user=>user.id!==id);
      render();
      toast('Account deleted, but the account list could not refresh: '+err.message);
    }
    return;
  }
  if(e.target.closest('#bLegacyImport')) $('#legacyIn').click();
  if(e.target.closest('#bLegacyExport')) exportOfflineData();
});
document.addEventListener('change',e=>{
  if(e.target.id==='legacyIn'){
    const file=e.target.files[0]; e.target.value=''; importLegacyFile(file);
  }
});

/* ---------- Rules & calculations ---------- */
const catOf = id => S.cats.find(c=>c.id===id) || S.cats[S.cats.length-1];
function ruleVal(v, kind, key, mat){
  if(v===1||v===0) return !!v;
  if(v==='M'){
    if(key==='HT') return mat==='LAS';
    if(key==='PICK') return mat==='SS';
    if(key==='SURF') return kind==='doc' ? mat!=='SS' : true;
    return true;
  }
  return !!v;
}
function validDatePair(poDate,cdd){
  const po=dn(poDate), due=dn(cdd);
  return po==null || due==null || due>=po;
}
function mandatoryDocsApproved(it){
  return docTypesFor(it).every(dt=>{
    if(!docApp(it,dt)) return true;
    const revs=(itemDocs(it)[dt.id]||{}).revs||[];
    const last=revs[revs.length-1];
    return !!last && APPROVED(last.code);
  });
}
function repairStateIntegrity(st){
  (st.pos||[]).forEach(po=>{ if(!validDatePair(po.poDate,po.cdd)) po.cdd=''; });
  (st.items||[]).forEach(it=>{
    if(!validDatePair(eff(it,'poDate'),eff(it,'cdd'))) it.cdd='';
    const dsp=it.stg&&it.stg.DSP;
    if(dsp && dsp.act && !mandatoryDocsApproved(it)) delete dsp.act;
    if(it.cur&&it.cur.stage==='DSP'&&!mandatoryDocsApproved(it)) it.cur={stage:'',pct:0};
  });
  return st;
}
function docTypesFor(it){ return S.docTypes.concat((it.xdocs||[]).map(x=>Object.assign({custom:true, submitDays:14, reviewDays:7, resubmitDays:7}, x))); }
function stagesFor(it){
  const xs = it.xstg||[]; const out=[];
  S.stages.forEach(s=>{ out.push(s); xs.filter(x=>x.after===s.id).forEach(x=>out.push(Object.assign({custom:true},x))); });
  xs.filter(x=>!S.stages.some(s=>s.id===x.after)).forEach(x=>out.push(Object.assign({custom:true},x)));
  return out;
}
function docApp(it, dt){
  const o = itemDocs(it)[dt.id]; if(o && (o.app===true||o.app===false)) return o.app;
  if(dt.custom) return true;
  const c = catOf(it.cat); const v = c.docs[dt.id]; return ruleVal(v===undefined?0:v,'doc',dt.id,it.mat);
}
function stgApp(it, s){
  const o = it.stg[s.id]; if(o && (o.app===true||o.app===false)) return o.app;
  if(s.custom) return true;
  const c = catOf(it.cat); const v = c.stages[s.id]; return ruleVal(v===undefined?1:v,'stage',s.id,it.mat);
}
const wOf = it => S.meta.weighting==='weight' ? Math.max(0, +it.weight||0)
  : S.meta.weighting==='poValue' ? (Number(it.unitRate)||0)*(quantityNumber(it.qty)||0) || (()=>{const po=poOf(it);return po&&po.value?Number(po.value)/Math.max(1,(S.items.filter(item=>item.poId===po.id).length)):1;})()
  : 1;

function computeItem(it){
  const r = {it, docs:[], stg:[], plan:[], hasPlan:false};
  const po = dn(eff(it,'poDate')), cdd = dn(eff(it,'cdd')), edd = dn(eff(it,'edd'));
  r.po=po; r.cdd=cdd; r.edd=edd; r.vendor=eff(it,'vendor'); r.poNo=eff(it,'po'); r.pj=projOf(it); r.cl=clientOfProj(r.pj); r.poRec=poOf(it);
  r.orderedQty=quantityNumber(it.qty);
  r.manufacturedQty=quantityNumber(it.manufacturedQty)||0;
  r.manufacturingBalance=quantityBalance(it,'manufacturedQty');
  r.deliveredQty=dispatchDeliveredQty(it);
  r.deliveryBalance=quantityBalance(it,'deliveredQty');
  r.manufacturingStatus=quantityStatus(it,'manufacturedQty');
  r.deliveryStatus=supplyStatus(it,!!(it.poId||eff(it,'po')));
  r.cycleEdd=cycleEdd(it);
  r.eddVariance=eddVariance(it);
  // documents
  let allAppr = true, maxAppr = null, nDocs=0;
  docTypesFor(it).forEach(dt=>{
    const app = docApp(it,dt); const o = itemDocs(it)[dt.id]||{};
    const revs = o.revs||[];
    const d = {dt, app, o, revs, status:'U/S', cycles:0};
    if(app){
      nDocs++;
      const RD=+dt.reviewDays||0, RSD=+(dt.resubmitDays??7);
      d.planSub = o.plan? dn(o.plan) : (po!=null ? (dt.id==='MDR' && cdd!=null ? cdd-7 : po + (+dt.submitDays||0)) : null);
      d.planSubAuto = !o.plan;
      d.planAppr = d.planSub!=null ? d.planSub + RD : null;
      const E = revs.map((x,i)=>Object.assign({i, s:dn(x.sub), t:dn(x.ret)}, x)).filter(x=>x.s!=null);
      const L = E[E.length-1];
      d.cycles = E.length; d.sub = E.length? E[0].s : null; d.lastSub = L? L.s : null; d.lastRet = L? L.t : null;
      d.curRev = L? 'R'+L.i : (revs.length? 'R'+(revs.length-1) : '');
      d.code = L? (L.code||'') : '';
      d.status = !L ? 'U/S' : (L.code==='A'||L.code==='AC'||L.code==='I') ? L.code : (L.code==='RS'||L.code==='RJ') ? 'U/RS' : 'U/R';
      d.appr = APPROVED(d.status);
      d.apprDay = d.appr ? (L.t!=null? L.t : L.s) : null;
      d.apprRev = d.appr ? L.i : null;
      // vendor delay: late first submission + slow re-submissions; review delay: client/TPI turnaround beyond allowed days
      let v=0, rv=0;
      if(d.planSub!=null){ if(d.sub!=null) v += Math.max(0, d.sub-d.planSub); else if(R>d.planSub) v += R-d.planSub; }
      E.forEach((x,k)=>{
        const end = x.t!=null? x.t : (x.code? x.s : R);
        if(x.s!=null && !x.reviewDue) x.reviewDue=iso(x.s+RD);
        if(x.t!=null && ['RS','RJ','AC'].includes(x.code) && !x.resubDue) x.resubDue=iso(x.t+RSD);
        rv += Math.max(0, end-(x.s+RD));
        if(k>0 && x.reason!=='client'){ const p=E[k-1]; const base = p.t!=null? p.t : p.s; v += Math.max(0, x.s-(base+RSD)); }
      });
      if(d.status==='U/RS'){ const base = L.t!=null? L.t : L.s; v += Math.max(0, R-(base+RSD)); d.resubDue = base+RSD; }
      d.vDelay=v; d.rDelay=rv;
      d.overdueSub = d.status==='U/S' && d.planSub!=null && R>d.planSub;
      d.overdueRev = d.status==='U/R' && R > L.s + RD;
      d.overdueResub = d.status==='U/RS' && R > d.resubDue;
      if(!d.appr) allAppr=false; else maxAppr = Math.max(maxAppr??-Infinity, d.apprDay);
    }
    r.docs.push(d);
  });
  r.nDocs=nDocs; r.nAppr=r.docs.filter(d=>d.app&&d.appr).length;
  r.docsApproved = allAppr;
  // stages
  const STG = stagesFor(it);
  const apps = STG.filter(s=>stgApp(it,s));
  const wt = s => { const o=it.stg[s.id]; return (o && o.w!==undefined && o.w!=='') ? (+o.w||0) : (+s.weight||0); };
  const pc = s => { const o=it.stg[s.id]; return (o && o.pct!==undefined && o.pct!=='') ? (+o.pct||0) : (+s.pct||0); };
  const sumW = apps.reduce((a,s)=>a+wt(s),0) || 1;
  const lead = (po!=null && cdd!=null) ? (cdd-po) : null;
  const docApprovalPlan = r.docs.filter(d=>d.app&&d.planAppr!=null).reduce((latest,d)=>Math.max(latest??-Infinity,d.planAppr),null);
  const docStage = S.stages.find(stage=>stage.id==='DOC');
  const docPct = docStage ? (+docStage.pct||15) : 15;
  let cum=0, last=-Infinity, curFound=false;
  STG.forEach(s=>{
    const app = stgApp(it,s); const o = it.stg[s.id]||{};
    const x = {s, app, o};
    if(app){
      x.rawW = wt(s); x.rawPct = pc(s); x.wOver = o.w!==undefined && o.w!==''; x.pctOver = o.pct!==undefined && o.pct!=='';
      x.w = x.rawW/sumW*100;
      x.planAuto = !o.plan;
      if(o.plan) x.plan=dn(o.plan);
      else if(s.id==='DOC' && docApprovalPlan!=null) x.plan=docApprovalPlan;
      else if(s.id!== 'DOC' && s.id!== 'PO' && docApprovalPlan!=null && cdd!=null && x.rawPct>docPct) {
        x.plan=Math.round(docApprovalPlan + ((x.rawPct-docPct)/(100-docPct))*Math.max(0,cdd-docApprovalPlan));
      } else x.plan=lead!=null ? Math.round(po+x.rawPct/100*lead) : null;
      if(s.id==='PO' && !o.plan && po!=null) x.plan = po;
      x.act = dn(o.act);
      if(s.id==='PO' && x.act==null && po!=null) { x.act = po; x.actAuto=true; }
      if(s.id==='DOC' && x.act==null && nDocs>0 && allAppr && maxAppr!=null) { x.act = maxAppr; x.actAuto=true; }
      if(x.plan!=null){ last = Math.max(last, x.plan); x.planM = last; }
      cum += x.w; x.cum = cum;
      x.done = x.act!=null && x.act<=R;
      if(!x.done && !curFound){ curFound=true; x.current=true; r.cur=x; }
      x.late = !x.done && x.plan!=null && R > x.plan ? R - x.plan : 0;
    }
    r.stg.push(x);
  });
  r.apps = r.stg.filter(x=>x.app);
  r.hasPlan = r.apps.length>0 && r.apps.every(x=>x.plan!=null);
  const dsp = r.stg.find(x=>x.s.id==='DSP');
  r.dspAct = dsp && dsp.app ? dsp.act : null;
  r.dispatched = r.dspAct!=null && r.dspAct<=R;
  r.planPct = planAt(r, R);
  r.rawActPct = actAt(r, R, true);
  r.actPct = r.hasPlan ? r.rawActPct : 0;
  r.var = r.hasPlan ? r.actPct - r.planPct : null;
  // status
  const anyAct = r.apps.some(x=>x.act!=null && !x.actAuto) || r.docs.some(d=>d.app && d.sub!=null);
  const deliveryState=dispatchStatus(it,iso(cdd));
  const criticalPoints=Number(S.settings&&S.settings.criticalPoints)||25;
  const behindPoints=Number(S.settings&&S.settings.behindPoints)||10;
  if(deliveryState==='PO not placed') r.status='NS';
  else if(deliveryState==='No plan' || !r.hasPlan) r.status='NP';
  else if(deliveryState==='Dispatched') r.status='DSP';
  else if(deliveryState.startsWith('Dispatched late')) r.status='DSP-LATE';
  else if(deliveryState.startsWith('Part dispatched')) r.status='PART';
  else if((cdd!=null && R>cdd) || (r.var!=null && r.var<=-criticalPoints)) r.status='CRIT';
  else if(r.var!=null && r.var<=-behindPoints) r.status='BEH';
  else r.status='OK';
  r.dispatchStatus=deliveryState;
  r.forecast=forecastDispatchDate(it);
  r.next = r.apps.find(x=>!x.done);
  return r;
}
function planAt(r, d){
  if(!r.hasPlan) return 0;
  const pts = r.apps.map(x=>[x.planM, x.cum]);
  if(d < pts[0][0]) return 0;
  let prevD = pts[0][0], prevV = pts[0][1];
  if(d===prevD) return prevV;
  for(let i=1;i<pts.length;i++){
    const [pd,pv]=pts[i];
    if(d < pd){ return prevV + (pv-prevV)*((d-prevD)/Math.max(1,pd-prevD)); }
    prevD=pd; prevV=pv;
  }
  return 100;
}
function actAt(r, d, withPartial){
  let v=0; r.apps.forEach(x=>{ if(x.act!=null && x.act<=d) v+=x.w; });
  if(withPartial && d>=R && r.cur && r.it.cur && r.it.cur.stage===r.cur.s.id) v += r.cur.w * Math.min(100,Math.max(0,+r.it.cur.pct||0))/100;
  return Math.min(100,v);
}
function uniqueDocRows(items, includeInactive){
  const seen=new Set(), rows=[];
  items.forEach(r=>r.docs.forEach(d=>{
    if(!includeInactive&&!d.app) return;
    const key=(r.it.docGroupId||r.it.id)+'|'+d.dt.id;
    if(seen.has(key)) return;
    seen.add(key); rows.push(Object.assign({r},d));
  }));
  return rows;
}
const STATUS = {
  DSP:{label:'Dispatched', cls:'c-good', ic:'✓'}, OK:{label:'On track', cls:'c-info', ic:'●'}, BEH:{label:'Behind', cls:'c-warn', ic:'▲'},
  'DSP-LATE':{label:'Dispatched late', cls:'c-warn', ic:'▲'}, PART:{label:'Part dispatched', cls:'c-warn', ic:'◐'},
  CRIT:{label:'Critical', cls:'c-crit', ic:'■'}, NS:{label:'PO not placed', cls:'c-neu', ic:'○'}, NP:{label:'No plan (CDD missing)', cls:'c-neu', ic:'?'}
};

function computeAll(){
  const items = S.items.filter(inCtx).map(computeItem);
  const W = items.reduce((a,r)=>a+wOf(r.it),0)||1;
  const plan = items.reduce((a,r)=>a+wOf(r.it)*r.planPct,0)/W;
  const act = items.reduce((a,r)=>a+wOf(r.it)*r.actPct,0)/W;
  const docsAll = uniqueDocRows(items);
  C = {items, W, plan, act, docsAll};
  C.curves = buildCurves();
  return C;
}
function curveRange(){
  let lo=Infinity, hi=-Infinity;
  C.items.forEach(r=>{
    if(r.po!=null){ lo=Math.min(lo,r.po); }
    [r.cdd, r.edd].forEach(v=>{ if(v!=null) hi=Math.max(hi,v); });
    r.apps.forEach(x=>{ if(x.plan!=null) hi=Math.max(hi,x.planM); if(x.act!=null){ hi=Math.max(hi,x.act); lo=Math.min(lo,x.act);} });
    r.docs.forEach(d=>{ if(d.app){ if(d.planAppr!=null) hi=Math.max(hi,d.planAppr); if(d.sub!=null) lo=Math.min(lo,d.sub);} });
  });
  if(!isFinite(lo)||!isFinite(hi)) return null;
  // ignore impossible dates (typing slips such as year 0026) so one bad entry cannot stretch the curve
  const MIN=10957; if(lo<MIN){ lo=Infinity; C.items.forEach(r=>{ [r.po, ...r.apps.map(x=>x.act), ...r.docs.map(d=>d.sub)].forEach(v=>{ if(v!=null && v>=MIN) lo=Math.min(lo,v); }); }); if(!isFinite(lo)) return null; }
  hi=Math.max(hi,R); lo=Math.min(lo,R);
  if(hi-lo<7) hi=lo+7;
  return [lo,hi];
}
function buildCurves(){
  const rg = curveRange(); if(!rg) return null;
  const [lo,hi]=rg; const span=hi-lo; const step=Math.max(1, Math.ceil(span/70));
  const days=[]; for(let d=lo; d<hi; d+=step) days.push(d); days.push(hi);
  if(!days.includes(R)){ days.push(R); days.sort((a,b)=>a-b); }
  const W=C.W, items=C.items;
  const overall = days.map(d=>({d, p: items.reduce((a,r)=>a+wOf(r.it)*planAt(r,d),0)/W, a: d<=R ? items.reduce((a,r)=>a+wOf(r.it)*actAt(r,d,d===R),0)/W : null}));
  const docs = C.docsAll; const N = docs.length||1;
  const docCurve = days.map(d=>({d, p: docs.filter(x=>x.planAppr!=null && x.planAppr<=d).length/N*100, a: d<=R ? docs.filter(x=>x.appr && x.apprDay<=d).length/N*100 : null,
      pc: docs.filter(x=>x.planAppr!=null && x.planAppr<=d).length, ac: d<=R? docs.filter(x=>x.appr && x.apprDay<=d).length : null}));
  const supply = days.map(d=>{
    const pw = items.reduce((a,r)=>a+(r.cdd!=null&&r.cdd<=d?wOf(r.it):0),0);
    const ew = items.reduce((a,r)=>{ const e = r.dspAct!=null? r.dspAct : (r.edd!=null? r.edd : r.cdd); return a+(e!=null&&e<=d?wOf(r.it):0); },0);
    const aw = items.reduce((a,r)=>a+(r.dspAct!=null&&r.dspAct<=d?wOf(r.it):0),0);
    return {d, p:pw/W*100, e:ew/W*100, a: d<=R? aw/W*100 : null,
      pc: items.filter(r=>r.cdd!=null&&r.cdd<=d).length, ec: items.filter(r=>{const e=r.dspAct!=null? r.dspAct:(r.edd!=null?r.edd:r.cdd); return e!=null&&e<=d;}).length,
      ac: d<=R? items.filter(r=>r.dspAct!=null&&r.dspAct<=d).length : null};
  });
  return {days, overall, docs:docCurve, supply, docN:docs.length};
}

/* ===================== Rendering ===================== */
const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct = v => (Math.round(v*10)/10).toFixed(1)+'%';
const pct0 = v => Math.round(v)+'%';
const chip = (cls, txt, title) => `<span class="chip ${cls}"${title?` title="${esc(title)}"`:''}>${txt}</span>`;
const stChip = st => { const s=STATUS[st]; return chip(s.cls, s.ic+' '+s.label); };
const codeLabel = c => (REV_CODES.find(x=>x.id===c)||REV_CODES[0]).label;
const docChip = d => {
  if(!d.app) return chip('c-na','N/A','Not applicable');
  const ds = DOC_STATUS.find(x=>x.id===d.status)||DOC_STATUS[0];
  let cls = ds.cls, txt = d.status;
  if(d.overdueSub){ cls='c-crit'; txt='U/S !'; }
  else if(d.overdueResub){ cls='c-crit'; txt='U/RS !'; }
  else if(d.overdueRev){ txt='U/R !'; cls='c-warn'; }
  if(d.cycles) txt = d.curRev+' · '+txt;
  const cr = d.cycles? d.revs[d.cycles-1] : null; if(cr && cr.files && cr.files.length) txt += ' 📎';
  const hist = d.revs.map((x,i)=>`R${i}: sub ${fd(x.sub)||'—'}, ret ${fd(x.ret)||'—'}, ${x.code||(x.sub?'under review':'not submitted')}${x.cmt?' – '+x.cmt:''}${x.files&&x.files.length?' – files: '+x.files.map(f=>f.name).join(', '):''}`).join('\n');
  const t = `${d.dt.name}: ${ds.label}${d.o.no?' | '+d.o.no:''}\nPlan R0 submission ${fd(d.planSub)||'—'}${hist?'\n'+hist:''}${d.vDelay?'\nVendor delay '+d.vDelay+' d':''}${d.rDelay?'\nReview delay '+d.rDelay+' d':''}${d.overdueResub?'\nRe-submission was due '+fd(d.resubDue):''}`;
  return chip(cls, txt, t);
};
const stageCell = x => {
  if(!x.app) return chip('c-na','—','Not applicable');
  if(x.done) return chip('c-good','✓ '+fd(x.act).slice(0,6), `${x.s.name}: completed ${fd(x.act)}${x.plan!=null?' (plan '+fd(x.plan)+')':''}`);
  if(x.late) return chip('c-crit','late '+x.late+'d', `${x.s.name}: planned ${fd(x.plan)}, not completed`);
  if(x.current) return chip('c-info','▶ '+(x.plan!=null?fd(x.plan).slice(0,6):'now'), `${x.s.name}: in progress, planned ${fd(x.plan)||'—'}`);
  return chip('c-neu', x.plan!=null? fd(x.plan).slice(0,6) : '–', `${x.s.name}: planned ${fd(x.plan)||'not planned'}`);
};

const TABS = [['dash','Dashboard'],['summary','Executive Summary'],['org','Clients, Projects & POs'],['items','Items'],['docs','Documents'],['revs','Document Register & Revisions'],['fab','Fabrication Progress'],['curves','Item S-Curves'],['log','Daily Log'],['workflows','Inspections & Escalations'],['set','Settings'],['admin','Administrator Panel']];
function renderTabs(){
  if(ACTIVE_USER.role==='management'){
    $('#tabs').innerHTML='<button class="tab on">Executive Summary</button>';
    return;
  }
  const allowed = ACTIVE_USER && ACTIVE_USER.role==='admin' ? TABS
    : ACTIVE_USER && ['expeditor','manager'].includes(ACTIVE_USER.role) ? TABS.filter(t=>t[0]!=='admin')
    : TABS.filter(t=>['dash','items','docs','revs','fab','curves','log','workflows'].includes(t[0]));
  $('#tabs').innerHTML = allowed.filter(t=>!(RO && t[0]==='set')).map(([k,v])=>`<button class="tab ${UI.tab===k?'on':''}" data-tab="${k}">${v}</button>`).join('');
}
function renderBanners(){
  let h='';
  if(saveTimer || PENDING_SERVER_SAVES) h+=`<div class="banner">Saving changes to the server… Wait for the Saved confirmation before refreshing.</div>`;
  if(location.protocol==='file:') h+=`<div class="banner warn">Local file mode: browser storage is convenient but is not a secure multi-user system. Use Export Excel / Save working copy regularly; use the server-backed sign-in for real permissions and collaboration.</div>`;
  if(STORAGE_CONFLICT || STORAGE_WARNING) h+=`<div class="banner warn"><b>Backup warning:</b> ${esc(STORAGE_WARNING||'Storage conflict detected.')} <button class="btn sm" data-act="exportBackup">Export working copy</button></div>`;
  if(S.demo) h+=`<div class="banner">DEMO DATA – sample values only, not a real project. Go to Settings → Data to reload your component list.</div>`;
  if(ACTIVE_USER.role==='client') h+=`<div class="banner ro">Read-only client account · Report date ${fd(R)} · Prepared by ${esc(S.meta.preparedBy)}</div>`;
  else if(ACTIVE_USER.role==='manager') h+=`<div class="banner ro">Operations Manager · Read-only tracker access · Approvals and level 2 escalations are managed here.</div>`;
  else if(COPY_RO) h+=`<div class="banner ro">Read-only client copy · Report date ${fd(R)} · Prepared by ${esc(S.meta.preparedBy)}</div>`;
  $('#banners').innerHTML=h;
}
window.addEventListener('storage', e=>{
  if(!S || e.key!==LSKEY() || !e.newValue) return;
  try{
    const remote=JSON.parse(e.newValue);
    if((remote.savedAt||0)>LAST_PERSISTED_AT){
      STORAGE_CONFLICT=true;
      STORAGE_WARNING='This project changed in another tab or browser session. Reload before making more edits.';
      renderBanners();
      toast('Newer project changes detected. Export a backup, then reload.');
    }
  }catch(err){ console.warn('Could not inspect storage change',err); }
});
function renderHeader(){
  const cl = ctxLabel(); $('#hdrProj').textContent = [cl.client, cl.project].filter(Boolean).join(' · ');
  $('#ctxBox').innerHTML = ctxSelects();
  $('#repDate').value = iso(R);
  $('#repDate').disabled = RO;
  $('#userBadge').textContent = `${ACTIVE_USER.name} · ${roleName(ACTIVE_USER.role)}`;
  document.body.classList.toggle('ro', RO);
  document.body.classList.toggle('role-expeditor', ACTIVE_USER.role==='expeditor');
}
function render(){
  computeAll(); renderHeader(); renderTabs(); renderBanners(); if(typeof renderLinkBar==='function') renderLinkBar();
  const v = $('#view');
  const f = {dash:renderDash, summary:renderExecutiveSummary, workflows:renderWorkflows, org:renderOrg, revs:renderRevs, curves:renderCurves, items:renderItems, docs:renderDocs, fab:renderFab, log:renderLog, set:renderSettings, admin:renderAdmin}[UI.tab] || renderDash;
  v.innerHTML = f();
  if(UI.tab==='admin') updateAccountScopeControls();
  if(UI.tab==='dash') mountCurve();
}

/* ---------- Dashboard ---------- */
function kpiTile(lab, big, note, meter){
  return `<div class="kpi"><div class="lab">${lab}</div><div class="big">${big}</div>${meter||''}<div class="note">${note}</div></div>`;
}
function meterBar(a, p){
  return `<div class="meter" title="Actual ${pct(a)} / Planned ${pct(p)}"><i style="width:${Math.min(100,p)}%;background:#c9daf3"></i><i style="width:${Math.min(100,a)}%;background:var(--s2);height:60%;top:20%"></i></div>`;
}
function ctxLog(){ const ids=new Set(C.items.map(r=>r.it.id)); return S.log.filter(l=> l.itemId ? ids.has(l.itemId) : (UI.cProject? l.projectId===UI.cProject : UI.cClient? !!S.projects.find(p=>p.id===l.projectId&&p.clientId===UI.cClient) : true)); }
function renderDash(){
  const CL = ctxLabel();
  const profile = ({
    admin:{title:'Administrator overview',description:'Manage client accounts, project data, and company-wide delivery reporting.',accent:'gold',actions:[['admin','Administrator Panel'],['org','Projects & POs']]},
    expeditor:{title:'Expediting control room',description:'Keep item progress, document reviews, and daily follow-ups moving.',accent:'orange',actions:[['items','Update items'],['log','Open daily log']]},
    manager:{title:'Operations review',description:'Review executive performance and resolve escalations requiring manager action.',accent:'blue',actions:[['summary','Executive summary'],['workflows','Review escalations']]},
    client:{title:'Project progress',description:'Track assigned project progress, documents, and recent delivery updates.',accent:'green',actions:[['items','View items'],['docs','View documents']]},
    management:{title:'Management portfolio',description:'Review portfolio performance and executive reporting.',accent:'navy',actions:[['summary','Executive summary']]}
  })[ACTIVE_USER.role] || {title:'Project overview',description:'Track project delivery, documents, and progress.',accent:'navy',actions:[['items','View items']]};
  const quickActions=profile.actions.map(([tab,label])=>`<button class="btn ${tab==='summary'?'pri':''}" data-tab="${tab}">${label}</button>`).join('');
  const it=C.items, n=it.length;
  const variance = C.act - C.plan;
  const spi = C.plan>0? C.act/C.plan : null;
  const dA = C.docsAll.filter(d=>d.appr).length, dN=C.docsAll.length;
  const dUR = C.docsAll.filter(d=>d.status==='U/R').length, dOver = C.docsAll.filter(d=>d.overdueSub).length, dRS=C.docsAll.filter(d=>d.status==='U/RS').length;
  const disp = it.filter(r=>r.dispatched).length;
  const overCdd = it.filter(r=>!r.dispatched && r.cdd!=null && R>r.cdd).length;
  const due14 = it.filter(r=>!r.dispatched && r.cdd!=null && r.cdd>=R && r.cdd<=R+14).length;
  const crit = it.filter(r=>r.status==='CRIT').length, beh = it.filter(r=>r.status==='BEH').length;
  const todays = ctxLog().filter(l=>dn(l.date)===R);
  const noPlan = it.filter(r=>!r.hasPlan).length;
  const openInspections=(S.inspections||[]).filter(record=>summaryRecordInContext(record)&&(!record.openedAt||dn(record.openedAt)<=R)&&(record.status!=='completed'||(record.completedAt&&dn(record.completedAt)>R))).length;
  const openEscalations=(S.escalations||[]).filter(record=>summaryRecordInContext(record)&&(!record.openedAt||dn(record.openedAt)<=R)&&(record.closedAt?dn(record.closedAt)>R:record.status!=='closed'));
  const level2Escalations=openEscalations.filter(record=>Number(record.level)>=2).length;
  const attentionItems=it.filter(r=>r.status==='CRIT'||r.status==='BEH'||(!r.dispatched&&r.cdd!=null&&R>r.cdd)).length;
  const kpisByRole={
    admin:[
      kpiTile('Overall progress',`${pct(C.act)} <small>actual</small>`,`Planned ${pct(C.plan)} · <span class="${variance<0?'var-neg':'var-pos'}">${variance>=0?'+':''}${variance.toFixed(1)} pts</span>${spi!=null?` · SPI ${spi.toFixed(2)}`:''}`,meterBar(C.act,C.plan)),
      kpiTile('Documents approved',`${dA} <small>/ ${dN}</small>`,`${dUR} under review · ${dRS} re-submission · <span class="${dOver?'var-neg':''}">${dOver} overdue</span>`,meterBar(dN?dA/dN*100:0,C.curves?(C.curves.docs.find(p=>p.d===R)||{p:0}).p:0)),
      kpiTile('Items dispatched',`${disp} <small>/ ${n}</small>`,`<span class="${overCdd?'var-neg':''}">${overCdd} past CDD</span> · ${due14} due in 14 days`,meterBar(n?disp/n*100:0,C.curves?(C.curves.supply.find(p=>p.d===R)||{p:0}).p:0)),
      kpiTile('Items behind schedule',`${crit+beh} <small>items</small>`,`${chip('c-crit','■ '+crit+' critical')} ${chip('c-warn','▲ '+beh+' behind')}`),
      kpiTile('Open escalations',`${openEscalations.length} <small>records</small>`,`${level2Escalations} level 2 require manager review`),
      kpiTile('Pending plan changes',`${(S.planChanges||[]).filter(record=>record.status==='Pending').length} <small>requests</small>`,'Review in Administrator Panel')
    ],
    expeditor:[
      kpiTile('Items needing attention',`${attentionItems} <small>items</small>`,`${crit} critical · ${beh} behind · ${overCdd} past CDD`),
      kpiTile('Documents to follow up',`${dUR+dRS} <small>documents</small>`,`${dUR} under review · ${dRS} awaiting re-submission · ${dOver} overdue`),
      kpiTile('Deliveries due soon',`${due14} <small>items</small>`,`${overCdd} already past CDD`),
      kpiTile('Open inspections',`${openInspections} <small>records</small>`,`Scheduled or awaiting completion`),
      kpiTile('Daily updates',`${todays.length} <small>entries</small>`,`${new Set(todays.map(l=>l.itemId)).size} items followed up`)
    ],
    manager:[
      kpiTile('Overall progress',`${pct(C.act)} <small>actual</small>`,`Planned ${pct(C.plan)} · variance ${variance>=0?'+':''}${variance.toFixed(1)} pts`,meterBar(C.act,C.plan)),
      kpiTile('Items behind schedule',`${crit+beh} <small>items</small>`,`${crit} critical · ${beh} behind`),
      kpiTile('Escalations needing review',`${openEscalations.length} <small>open</small>`,`${level2Escalations} level 2 require manager action`),
      kpiTile('Open inspections',`${openInspections} <small>records</small>`,`Scheduled or awaiting completion`),
      kpiTile('Documents awaiting action',`${dUR+dRS} <small>documents</small>`,`${dUR} under review · ${dRS} awaiting re-submission`)
    ],
    client:[
      kpiTile('Project progress',`${pct(C.act)} <small>actual</small>`,`Planned ${pct(C.plan)} · variance ${variance>=0?'+':''}${variance.toFixed(1)} pts`,meterBar(C.act,C.plan)),
      kpiTile('Documents approved',`${dA} <small>/ ${dN}</small>`,`${dUR} under review · ${dRS} re-submission · ${dOver} overdue`,meterBar(dN?dA/dN*100:0,C.curves?(C.curves.docs.find(p=>p.d===R)||{p:0}).p:0)),
      kpiTile('Items dispatched',`${disp} <small>/ ${n}</small>`,`${overCdd} past CDD · ${due14} due in 14 days`,meterBar(n?disp/n*100:0,C.curves?(C.curves.supply.find(p=>p.d===R)||{p:0}).p:0)),
      kpiTile('Items requiring attention',`${attentionItems} <small>items</small>`,`${crit} critical · ${beh} behind · ${overCdd} past CDD`),
      kpiTile('Latest report-date updates',`${todays.length} <small>entries</small>`,`${new Set(todays.map(l=>l.itemId)).size} items followed up`)
    ]
  };
  const roleKpis=kpisByRole[ACTIVE_USER.role]||kpisByRole.admin;

  let h = `<div class="card dash-overview"><div class="dash-hero accent-${profile.accent}">
    <div class="dash-copy"><div class="dash-eyebrow">${esc(roleName(ACTIVE_USER.role))} workspace</div><h2>${esc(profile.title)}</h2><p>${esc(profile.description)}</p></div>
    <div class="dash-quick-actions">${quickActions}</div>
  </div><div class="rephead">
    <div class="pname">${esc(CL.project)}</div>
    <div class="kv">Client: <b>${esc(CL.client||'—')}</b></div>
    ${CL.ref?`<div class="kv">Ref: <b>${esc(CL.ref)}</b></div>`:''}
    ${CL.location?`<div class="kv">Location: <b>${esc(CL.location)}</b></div>`:''}
    <div class="kv">Report date: <b>${fd(R)}</b></div>
    <div class="kv">Prepared by: <b>${esc(S.meta.preparedBy||'—')}</b>${CL.expeditor?` (${esc(CL.expeditor)})`:''}</div>
  </div></div>`;
  if(!S.clients.length){
    h+=ACTIVE_USER.role==='admin'
      ? `<div class="card empty-start"><div><h3>Start with your first client</h3><p class="hint">Create a client workspace, then add its projects and purchase orders.</p></div><button class="btn pri" data-orgnew="client">+ Add your first client</button></div>`
      : `<div class="card empty-start"><div><h3>Project data is not set up yet</h3><p class="hint">Ask The Administrator to add a client and project before you continue.</p></div></div>`;
  }
  h += `<div class="kpis">${roleKpis.join('')}</div>`;
  if(noPlan) h += `<div class="card noprint" style="border-color:#f1dc9c;background:#fffaf0"><b>${noPlan} of ${n} items have no plan yet.</b> Enter <b>PO date</b> and <b>CDD</b> for them (Items tab → select → Bulk edit) to include them in the planned curve.</div>`;

  // curve card
  h += `<div class="card"><div class="cardhead"><div class="grow"><h3 id="cvTitle"></h3><div class="sub" id="cvSub"></div></div>
     <div class="seg noprint" id="cvSeg">${[['overall','Overall progress'],['docs','Document approvals'],['supply','Supply / dispatch']].map(([k,v])=>`<button data-curve="${k}" class="${UI.curve===k?'on':''}">${v}</button>`).join('')}</div>
     <button class="btn sm noprint" id="cvPng">Download PNG</button><button class="btn sm noprint" id="cvTbl">Table</button></div>
     <div class="legend" id="cvLegend"></div><div class="chartwrap" id="cvWrap"></div><div id="cvTable" class="hidden"></div></div>`;

  // doc status by type + stage distribution
  const segs = [['A','Approved','var(--good)'],['AC','Approved w/ comments','var(--s3)'],['U/R','Under review','var(--s1)'],['U/RS','Re-submission','var(--ser)'],['OD','Overdue (submission / re-submission)','var(--crit)'],['U/S','Under submission','#c5cad4']];
  let dh = `<div class="legend">${segs.map(s=>`<span><svg width="12" height="12"><rect width="12" height="12" rx="3" fill="${s[2]}"/></svg>${s[1]}</span>`).join('')}</div>`;
  [...S.docTypes, {id:'__X', name:'Item-specific documents'}].forEach(dt=>{
    const L = dt.id==='__X' ? C.docsAll.filter(d=>d.dt.custom) : C.docsAll.filter(d=>d.dt.id===dt.id && !d.dt.custom); if(!L.length) return;
    const cnt = {A:0,AC:0,'U/R':0,'U/RS':0,OD:0,'U/S':0};
    L.forEach(d=>{ if(d.overdueSub||d.overdueResub) cnt.OD++; else cnt[d.status]=(cnt[d.status]||0)+1; });
    const ap = cnt.A+cnt.AC;
    dh += `<div class="hbar"><div class="n" title="${esc(dt.name)}">${esc(dt.name)}</div><div class="stack">${segs.map(s=>cnt[s[0]]?`<i style="flex:${cnt[s[0]]};background:${s[2]}" title="${s[1]}: ${cnt[s[0]]}"></i>`:'').join('')}</div><div class="v">${ap}/${L.length}</div></div>`;
  });
  if(!C.docsAll.length) dh += `<div class="empty">No applicable documents yet.</div>`;
  const stageCount = {XS:0}; S.stages.forEach(s=>stageCount[s.id]=0); let dCount=0, npo=0;
  C.items.forEach(r=>{ if(r.dispatched) dCount++; else if(r.status==='NS') npo++; else if(r.cur) stageCount[r.cur.s.custom?'XS':r.cur.s.id]++; });
  const maxC = Math.max(1, ...Object.values(stageCount), dCount, npo);
  let sh = `<div class="hbar"><div class="n">PO not placed</div><div class="track"><i style="width:${npo/maxC*100}%;background:#b8bfcc"></i></div><div class="v">${npo}</div></div>`;
  S.stages.forEach(s=>{ if(s.id==='PO') return; sh += `<div class="hbar"><div class="n" title="${esc(s.name)}">${esc(s.name)}</div><div class="track"><i style="width:${stageCount[s.id]/maxC*100}%"></i></div><div class="v">${stageCount[s.id]}</div></div>`; });
  if(stageCount.XS) sh += `<div class="hbar"><div class="n">Item-specific stages</div><div class="track"><i style="width:${stageCount.XS/maxC*100}%"></i></div><div class="v">${stageCount.XS}</div></div>`;
  sh += `<div class="hbar"><div class="n"><b>Dispatched</b></div><div class="track"><i style="width:${dCount/maxC*100}%;background:var(--good)"></i></div><div class="v">${dCount}</div></div>`;
  h += `<div class="grid g2"><div class="card"><h3>Pre-fabrication documents by type</h3><div class="sub">Approved / applicable. WPS-PQR, weld map, NDE, PWHT, hydro, surface prep and pickling procedures, per item.</div>${dh}</div>
        <div class="card"><h3>Where the items are now</h3><div class="sub">Number of items by the next stage still to be completed</div>${sh}</div></div>`;

  // revision cycles
  const DA = C.docsAll;
  const sub = DA.filter(d=>d.cycles>0), apprd = DA.filter(d=>d.appr);
  const ftr = apprd.filter(d=>d.apprRev===0).length;
  const avg = apprd.length? apprd.reduce((a,d)=>a+d.apprRev+1,0)/apprd.length : 0;
  const buckets = [['Not submitted', DA.filter(d=>!d.cycles).length,'#c5cad4']];
  for(let i=0;i<5;i++) buckets.push(['Currently at R'+i, DA.filter(d=>d.cycles && d.cycles-1===i).length, 'var(--s1)']);
  buckets.push(['At R5 or later', DA.filter(d=>d.cycles>=6).length, 'var(--crit)']);
  const bm = Math.max(1,...buckets.map(b=>b[1]));
  const rh = buckets.map(b=>`<div class="hbar"><div class="n">${b[0]}</div><div class="track"><i style="width:${b[1]/bm*100}%;background:${b[2]}"></i></div><div class="v">${b[1]}</div></div>`).join('');
  const rep2 = DA.filter(d=>d.cycles>=3).sort((a,b)=>b.cycles-a.cycles).slice(0,25);
  h += `<div class="grid g2"><div class="card"><h3>Document revision cycles (R0, R1, R2 …)</h3><div class="sub">How many times each applicable document has been submitted so far</div>
      <div class="rephead" style="margin-bottom:8px"><div class="kv">First-time-right (approved at R0): <b>${apprd.length?Math.round(ftr/apprd.length*100):0}%</b></div><div class="kv">Avg. submissions per approved doc: <b>${avg.toFixed(1)}</b></div><div class="kv">Awaiting re-submission: <b>${DA.filter(d=>d.status==='U/RS').length}</b> (${DA.filter(d=>d.overdueResub).length} overdue)</div></div>${rh}</div>
    <div class="card"><h3>Documents with repeated re-submissions</h3><div class="sub">Documents at R2 or beyond – usually a vendor quality issue worth escalating</div>
      ${rep2.length?`<div class="tw mid"><table class="t"><tr><th>#</th><th>Item</th><th>Vendor</th><th>Document</th><th>Current</th><th class="num">Vendor delay</th></tr>${rep2.map(d=>`<tr class="click" data-open="${d.r.it.id}" data-sec="docs"><td>${d.r.it.no}</td><td class="desc">${esc(d.r.it.desc)}</td><td>${esc(d.r.vendor)}</td><td>${esc(d.dt.name)}</td><td>${docChip(d)}</td><td class="num">${d.vDelay?d.vDelay+' d':''}</td></tr>`).join('')}</table></div>`:`<div class="empty">No document has reached R2 yet.</div>`}</div></div>`;

  // projects overview (when several projects are in view) and PO-wise progress
  const pjIds = [...new Set(C.items.map(r=>r.it.projectId))];
  if(pjIds.length>1){
    h += `<div class="card"><h3>Projects overview</h3><div class="sub">All projects in the current selection – click Open in Clients, Projects &amp; POs to report on one project</div><div class="tw"><table class="t"><tr><th>Client</th><th>Project</th>${progHead}</tr>
      ${pjIds.map(id=>{ const L=C.items.filter(r=>r.it.projectId===id); const pj=L[0].pj; return `<tr class="click" data-ctx="p|${id}"><td>${esc((L[0].cl||{}).name||'')}</td><td><b>${esc(pj?pj.name:'—')}</b></td>${progCells(grpStats(L))}</tr>`; }).join('')}</table></div></div>`;
  }
  const poGroups = new Map(); C.items.forEach(r=>{ const k=r.it.poId||'—'; if(!poGroups.has(k)) poGroups.set(k,[]); poGroups.get(k).push(r); });
  if(S.pos.length){
    h += `<div class="card"><h3>Progress by purchase order</h3><div class="sub">Vendor-wise view of each client PO</div><div class="tw mid"><table class="t"><tr><th>PO no.</th><th>Vendor</th><th>Project</th><th>CDD</th>${progHead}</tr>
      ${[...poGroups.entries()].sort((a,b)=>grpStats(a[1]).a-grpStats(a[1]).p - (grpStats(b[1]).a-grpStats(b[1]).p)).map(([k,L])=>{ const o=S.pos.find(p=>p.id===k); return `<tr${o?` class="click" data-poitems="${o.id}"`:''}><td><b>${o?esc(o.poNo):'Not linked to a PO'}</b></td><td>${esc(o?o.vendor:'')}</td><td>${esc(L[0].pj?L[0].pj.name:'')}</td><td>${o?fd(o.cdd):''}</td>${progCells(grpStats(L))}</tr>`; }).join('')}</table></div></div>`;
  }

  // category & material tables
  const grp = (keyFn, labelFn) => {
    const m = new Map(); C.items.forEach(r=>{ const k=keyFn(r); if(!m.has(k)) m.set(k,[]); m.get(k).push(r); });
    return [...m.entries()].map(([k,L])=>{ const W=L.reduce((a,r)=>a+wOf(r.it),0)||1; return {k, label:labelFn(k), n:L.length, p:L.reduce((a,r)=>a+wOf(r.it)*r.planPct,0)/W, a:L.reduce((a,r)=>a+wOf(r.it)*r.actPct,0)/W, d:L.filter(r=>r.dispatched).length, c:L.filter(r=>r.status==='CRIT'||r.status==='BEH').length}; });
  };
  const gt = (rows, h1) => `<div class="tw"><table class="t"><tr><th>${h1}</th><th class="num">Items</th><th>Planned vs actual</th><th class="num">Plan</th><th class="num">Actual</th><th class="num">Var.</th><th class="num">Behind</th><th class="num">Disp.</th></tr>
    ${rows.map(g=>`<tr><td>${esc(g.label)}</td><td class="num">${g.n}</td><td><div class="mini"><div class="track" title="Planned ${pct(g.p)}"><i style="width:${g.p}%;background:#c9daf3"></i><i style="width:${g.a}%;background:var(--s2);top:25%;bottom:25%"></i></div></div></td><td class="num">${pct0(g.p)}</td><td class="num">${pct0(g.a)}</td><td class="num ${g.a-g.p<0?'var-neg':''}">${(g.a-g.p>=0?'+':'')+(g.a-g.p).toFixed(0)}</td><td class="num">${g.c||''}</td><td class="num">${g.d}</td></tr>`).join('')}</table></div>`;
  const catRows = grp(r=>r.it.cat, k=>catOf(k).name).sort((a,b)=>b.n-a.n);
  const matRows = grp(r=>r.it.mat||'—', k=>({CS:'Carbon Steel (CS)',SS:'Stainless Steel (SS)',LAS:'Low Alloy Steel (LAS)',Other:'Other (CI / FRP / etc.)','—':'Material not entered'}[k]||k));
  h += `<div class="grid g2"><div class="card"><h3>Progress by equipment category</h3><div class="sub">Light bar = planned, orange = actual, as on report date</div>${gt(catRows,'Category')}</div>
        <div class="card"><h3>Progress by material</h3><div class="sub">CS, SS and LAS drive PWHT, painting and pickling-passivation requirements</div>${gt(matRows,'Material')}</div></div>`;

  // lists
  const crits = C.items.filter(r=>r.status==='CRIT'||r.status==='BEH').sort((a,b)=>a.var-b.var).slice(0,20);
  const lastLog = id => { const L=S.log.filter(l=>l.itemId===id && dn(l.date)<=R).sort((a,b)=>(a.date<b.date?1:-1)); return L[0]; };
  h += `<div class="card"><h3>Critical and delayed items</h3><div class="sub">Sorted by schedule variance. Critical = past CDD or 25+ points behind; behind = 10+ points behind.</div>
    ${crits.length?`<div class="tw"><table class="t"><tr><th>#</th><th>Item</th><th>Vendor</th><th>Mat.</th><th>CDD</th><th>Current stage</th><th class="num">Plan</th><th class="num">Actual</th><th>Status</th><th>Latest update</th></tr>
    ${crits.map(r=>{ const l=lastLog(r.it.id); return `<tr class="click" data-open="${r.it.id}"><td>${r.it.no}</td><td class="desc">${esc(r.it.desc)}${r.it.tag?` <span class="hint">${esc(r.it.tag)}</span>`:''}</td><td>${esc(r.vendor)}</td><td>${esc(r.it.mat)}</td><td>${fd(r.cdd)}</td><td>${r.cur?esc(r.cur.s.name):'—'}${r.cur&&r.cur.late?' '+chip('c-crit','late '+r.cur.late+'d'):''}</td><td class="num">${pct0(r.planPct)}</td><td class="num">${pct0(r.actPct)}</td><td>${stChip(r.status)}</td><td class="wrap">${l?`<b>${fd(l.date)}:</b> ${esc(l.text)}`:'<span class="hint">no update</span>'}</td></tr>`; }).join('')}</table></div>`:`<div class="empty">No items behind schedule on ${fd(R)}.</div>`}</div>`;

  const ups = ctxLog().filter(l=>dn(l.date)===R);
  const itemById = id => S.items.find(x=>x.id===id);
  h += `<div class="card"><h3>Expediting updates – ${fd(R)}</h3><div class="sub">Daily follow-up with vendors (Daily Log tab)</div>
    ${ups.length?`<div class="tw"><table class="t"><tr><th>#</th><th>Item</th><th>Vendor</th><th>Update</th><th>Action by</th><th>Next action</th><th>Target</th></tr>
    ${ups.map(l=>{ const it=itemById(l.itemId)||{}; return `<tr><td>${it.no||''}</td><td class="desc">${esc(it.desc||'General')}</td><td>${esc(it.id?eff(it,'vendor'):'')}</td><td class="wrap">${esc(l.text)}</td><td>${esc(l.by)}</td><td class="wrap">${esc(l.next)}</td><td>${fd(l.target)}</td></tr>`; }).join('')}</table></div>`:`<div class="empty">No updates logged for ${fd(R)}.</div>`}</div>`;

  // upcoming & overdue docs
  const up=[];
  C.items.forEach(r=>{ r.apps.forEach(x=>{ if(!x.done && x.plan!=null && x.plan>=R && x.plan<=R+7) up.push({d:x.plan, r, what:x.s.name}); });
    r.docs.forEach(d=>{ if(d.app && d.status==='U/S' && d.planSub!=null && d.planSub>=R && d.planSub<=R+7) up.push({d:d.planSub, r, what:'Submit '+d.dt.name}); }); });
  up.sort((a,b)=>a.d-b.d);
  const od = C.docsAll.filter(d=>d.overdueSub||d.overdueRev||d.status==='U/RS').sort((a,b)=>(b.vDelay+b.rDelay)-(a.vDelay+a.rDelay)).slice(0,25);
  h += `<div class="grid g2"><div class="card"><h3>Due in the next 7 days</h3><div class="sub">Planned milestones and document submissions</div>
    ${up.length?`<div class="tw mid"><table class="t"><tr><th>Date</th><th>#</th><th>Item</th><th>Milestone</th></tr>${up.slice(0,40).map(u=>`<tr class="click" data-open="${u.r.it.id}"><td>${fd(u.d)}</td><td>${u.r.it.no}</td><td class="desc">${esc(u.r.it.desc)}</td><td>${esc(u.what)}</td></tr>`).join('')}</table></div>`:`<div class="empty">Nothing planned in the next 7 days.</div>`}</div>
    <div class="card"><h3>Documents needing action</h3><div class="sub">Overdue submissions, reviews past due, and documents awaiting re-submission</div>
    ${od.length?`<div class="tw mid"><table class="t"><tr><th>#</th><th>Item</th><th>Document</th><th>Status</th><th class="num">Vendor delay</th><th class="num">Review delay</th></tr>${od.map(d=>`<tr class="click" data-open="${d.r.it.id}"><td>${d.r.it.no}</td><td class="desc">${esc(d.r.it.desc)}</td><td>${esc(d.dt.name)}</td><td>${docChip(d)}</td><td class="num">${d.vDelay?d.vDelay+' d':''}</td><td class="num">${d.rDelay?d.rDelay+' d':''}</td></tr>`).join('')}</table></div>`:`<div class="empty">No documents pending action.</div>`}</div></div>`;
  h += `<div class="foot">DYC Global Private Limited · Daily Expediting Monitor · Generated ${fd(dn(todayIso()))}</div>`;
  return h;
}

function summaryRecordInContext(record){
  if(UI.cProject) return record.projectId===UI.cProject;
  if(UI.cClient){
    const project=S.projects.find(item=>item.id===record.projectId);
    return !!project&&project.clientId===UI.cClient;
  }
  return true;
}
function summaryPeriodBounds(){
  let start=R;
  const date=new Date(R*86400000);
  if(SUMMARY_PERIOD==='weekly') start-=((date.getUTCDay()+6)%7);
  if(SUMMARY_PERIOD==='monthly') start=dn(new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),1)).toISOString().slice(0,10));
  return {start,end:R};
}
function reportScopePayload(){
  if(UI.cProject) return {scopeType:'project',scopeId:UI.cProject};
  if(UI.cClient) return {scopeType:'client',scopeId:UI.cClient};
  return {scopeType:'all',scopeId:''};
}
function localExecutiveSummary(){
  const docs=C.docsAll;
  const delays=[];
  const seen=new Set();
  docs.filter(doc=>doc.overdueSub||doc.overdueRev||doc.overdueResub).forEach(doc=>{
    const key=`${doc.r.it.id}|${doc.dt.id}`;
    if(seen.has(key)) return;
    seen.add(key);
    delays.push({title:`${doc.r.vendor||'Unassigned vendor'} - ${doc.dt.name} ${doc.overdueSub||doc.overdueResub?'Submission':'Review'} Delay`,detail:`Item ${doc.r.it.no} ${doc.r.it.desc}`});
  });
  C.items.filter(item=>item.status==='CRIT'||item.status==='BEH').forEach(item=>{
    const key=`${item.it.id}|schedule`;
    if(seen.has(key)) return;
    seen.add(key);
    delays.push({title:`${item.vendor||'Unassigned vendor'} - ${item.cur?item.cur.s.name:'Schedule'} Delay`,detail:`Item ${item.it.no} ${item.it.desc}`});
  });
  const inspections=(S.inspections||[]).filter(record=>summaryRecordInContext(record)&&(!record.openedAt||dn(record.openedAt)<=R));
  const openEscalations=(S.escalations||[]).filter(record=>summaryRecordInContext(record)&&(!record.openedAt||dn(record.openedAt)<=R)&&(record.closedAt?dn(record.closedAt)>R:record.status!=='closed'));
  const completedInspections=inspections.filter(record=>{
    const completed=record.completedAt?dn(record.completedAt):null;
    return completed==null?record.status==='completed':completed<=R;
  });
  const bounds=summaryPeriodBounds();
  const fully=C.items.filter(row=>{
    const ordered=quantityNumber(row.it.qty)||0;
    return ordered>0&&dispatchDeliveredQty(row.it)>=ordered;
  });
  const onTime=fully.filter(row=>{
    const dispatches=(row.it.dispatches||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
    const last=dispatches.length?dispatches[dispatches.length-1].date:'';
    return last&&row.cdd!=null&&dn(last)<=row.cdd;
  }).length;
  return {
    date:iso(R),period:SUMMARY_PERIOD,periodStart:iso(bounds.start),periodEnd:iso(bounds.end),overallProgress:Math.round(C.act*10)/10,
    onTimeDeliveryPercent:fully.length?Math.round(onTime/fully.length*1000)/10:0,
    quantityBalances:quantityBalancesByUnit(C.items.map(item=>item.it)),
    documents:{submitted:docs.filter(doc=>doc.cycles>0).length,approved:docs.filter(doc=>doc.appr).length,pending:docs.filter(doc=>!doc.appr).length,total:docs.length},
    inspections:{completed:completedInspections.length,open:Math.max(0,inspections.length-completedInspections.length)},
    criticalDelays:delays.slice(0,8),
    openEscalations:openEscalations.length,
    escalationItems:openEscalations.slice(0,10).map(record=>({title:record.title||'Open escalation',level:Number(record.level)||1})),
    generatedAt:new Date().toISOString()
  };
}
function executiveSummaryText(summary){
  const periodName={daily:'Daily',weekly:'Weekly',monthly:'Monthly'}[summary.period]||'Daily';
  const start=dn(summary.periodStart), end=dn(summary.periodEnd);
  const dateLabel=summary.period==='daily'||start===end?fd(end):`${fd(start)} – ${fd(end)}`;
  const delays=summary.criticalDelays&&summary.criticalDelays.length
    ? summary.criticalDelays.map(item=>`• ${item.title}${item.detail?` — ${item.detail}`:''}`)
    : ['• None'];
  return [
    'DYC TRACK ONE',
    `${periodName} Executive Summary`,
    '',
    `Date: ${dateLabel}`,
    '',
    `Overall Progress: ${Math.round(summary.overallProgress)}%`,
    `On-time Delivery: ${summary.onTimeDeliveryPercent==null?'0':summary.onTimeDeliveryPercent}%`,
    '',
    `Documents Submitted: ${summary.documents.submitted}`,
    `Documents Approved: ${summary.documents.approved}`,
    `Pending Documents: ${summary.documents.pending}`,
    '',
    'PO Quantity Balances:',
    ...(summary.quantityBalances||[]).map(total=>`• ${total.unit}: ${formatQuantity(total.ordered)} ordered, ${formatQuantity(total.manufactured)} manufactured (${formatQuantity(total.manufacturingBalance)} balance), ${formatQuantity(total.delivered)} delivered (${formatQuantity(total.deliveryBalance)} balance)${total.deliveryUntracked?` — delivery quantity untracked for ${total.deliveryUntracked} legacy batch(es)`:''}`),
    ...((summary.quantityBalances||[]).length?[]:['• No ordered quantities recorded']),
    '',
    `Inspections Completed: ${summary.inspections.completed}`,
    `Open Inspections: ${summary.inspections.open}`,
    '',
    'Critical Delays:',
    ...delays,
    '',
    `Open Escalations: ${summary.openEscalations}`,
    '',
    'Report Generated Automatically'
  ].join('\n');
}
function executiveSummaryMarkup(summary, managementOnly){
  const canApprove=ACTIVE_USER.role==='manager'||ACTIVE_USER.role==='admin';
  const canIssue=ACTIVE_USER.role==='admin'||ACTIVE_USER.role==='management'||(ACTIVE_USER.role==='expeditor'&&!!SUMMARY_APPROVAL?.approved);
  const approval=ACTIVE_USER.role==='manager'||ACTIVE_USER.role==='expeditor'
    ? `<div class="authnotice" id="summaryApproval">${SUMMARY_APPROVAL&&SUMMARY_APPROVAL.approved?`Approved by ${esc(SUMMARY_APPROVAL.approval.name)} on ${esc(new Date(SUMMARY_APPROVAL.approval.approvedAt).toLocaleString())}.`:'Checking Operations Manager approval…'}</div>`
    : '';
  const critical=summary.criticalDelays.length
    ? `<ul>${summary.criticalDelays.map(item=>`<li><b>${esc(item.title)}</b>${item.detail?`<div class="hint">${esc(item.detail)}</div>`:''}</li>`).join('')}</ul>`
    : '<div class="empty">No critical delays recorded.</div>';
  const escalations=summary.escalationItems.length
    ? `<ul>${summary.escalationItems.map(item=>`<li><b>Level ${Number(item.level)||1}:</b> ${esc(item.title)}${item.project?` · ${esc(item.project)}`:''}</li>`).join('')}</ul>`
    : '<div class="empty">No open escalations.</div>';
  const quantityRows=(summary.quantityBalances||[]).map(total=>`<tr><td>${esc(total.unit)}</td><td class="num">${formatQuantity(total.ordered)}</td><td class="num">${formatQuantity(total.manufactured)}</td><td class="num">${formatQuantity(total.manufacturingBalance)}</td><td class="num">${formatQuantity(total.delivered)}</td><td class="num">${formatQuantity(total.deliveryBalance)}</td></tr>`).join('');
  const quantityTable=quantityRows?`<div class="card"><h3>PO Quantity Balance</h3><div class="tw mid"><table class="t"><thead><tr><th>Unit</th><th class="num">Ordered</th><th class="num">Manufactured</th><th class="num">To manufacture</th><th class="num">Delivered</th><th class="num">To deliver</th></tr></thead><tbody>${quantityRows}</tbody></table></div>${(summary.quantityBalances||[]).some(total=>total.deliveryUntracked)?'<div class="hint">A delivery balance is unavailable where older batches have no recorded delivered quantity.</div>':''}</div>`:'';
  return `<div class="card exec-summary"><div class="cardhead"><div class="grow"><h2>DYC TRACK ONE</h2><div class="sub">${esc(({daily:'Daily',weekly:'Weekly',monthly:'Monthly'}[summary.period]||'Daily'))} Executive Summary · ${esc(summary.periodStart===summary.periodEnd?fd(dn(summary.periodEnd)):`${fd(dn(summary.periodStart))} – ${fd(dn(summary.periodEnd))}`)}</div></div>
    <div class="summary-controls"><label class="hint">Period<select class="in" data-summary-period><option value="daily" ${summary.period==='daily'?'selected':''}>Daily</option><option value="weekly" ${summary.period==='weekly'?'selected':''}>Weekly</option><option value="monthly" ${summary.period==='monthly'?'selected':''}>Monthly</option></select></label><label class="hint">As of<input class="in" type="date" data-summary-date value="${esc(summary.date)}"></label></div></div>
    <div class="kpis exec-kpis">${kpiTile('Overall progress',`${Math.round(summary.overallProgress)}%`,'Actual progress as of report date')}${kpiTile('Documents submitted',summary.documents.submitted,'Applicable documents submitted')}${kpiTile('Documents approved',summary.documents.approved,`${summary.documents.pending} pending`)}${kpiTile('Pending documents',summary.documents.pending,'Not yet approved')}${kpiTile('Inspections completed',summary.inspections.completed,`${summary.inspections.open} open inspections`)}${kpiTile('Open escalations',summary.openEscalations,'Requires follow-up')}</div>
    ${quantityTable}
    <div class="grid g2 exec-panels"><div class="card"><h3>Critical Delays</h3>${critical}</div><div class="card"><h3>Open Escalations</h3>${escalations}</div></div>
    ${approval}
    ${canApprove?`<div class="toolbar"><button class="btn pri" data-summary-approve ${SUMMARY_APPROVAL&&SUMMARY_APPROVAL.approved?'disabled':''}>${SUMMARY_APPROVAL&&SUMMARY_APPROVAL.approved?'Report approved':'Approve report for issue'}</button><span class="hint">Approval applies to tracker version ${SERVER_REV}; any saved data change requires a new approval.</span></div>`:''}
    ${ACTIVE_USER.role==='expeditor'||ACTIVE_USER.role==='admin'||managementOnly?`<div class="toolbar"><button class="btn pri" data-summary-issue ${canIssue?'':'disabled'}>${managementOnly?'Copy email summary':'Issue executive summary'}</button><button class="btn" data-summary-download ${canIssue?'':'disabled'}>Download TXT</button>${ACTIVE_USER.role==='expeditor'&&!canIssue?'<span class="hint">An Operations Manager must approve this tracker version before issue.</span>':''}</div>`:''}
    <div class="foot">Report Generated Automatically · ${esc(new Date(summary.generatedAt).toLocaleString())}</div></div>`;
}
function renderExecutiveSummary(){
  if(ACTIVE_USER.role==='management') return '<div class="card"><h3>Loading executive summary…</h3></div>';
  const summary=localExecutiveSummary();
  setTimeout(refreshSummaryApproval,0);
  return executiveSummaryMarkup(summary,false);
}
async function refreshSummaryApproval(){
  if(!ACTIVE_USER||!['admin','manager','expeditor'].includes(ACTIVE_USER.role)) return;
  const requestId=++SUMMARY_APPROVAL_REQUEST;
  try{
    const scope=reportScopePayload();
    const result=await api(`/reports/approval?date=${encodeURIComponent(iso(R))}&period=${encodeURIComponent(SUMMARY_PERIOD)}&scopeType=${encodeURIComponent(scope.scopeType)}&scopeId=${encodeURIComponent(scope.scopeId)}`);
    if(requestId!==SUMMARY_APPROVAL_REQUEST) return;
    SUMMARY_APPROVAL=result;
    const current=$('#summaryApproval');
    if(current) current.textContent=result.approved
      ? `Approved by ${result.approval.name} on ${new Date(result.approval.approvedAt).toLocaleString()}.`
      : 'This tracker version has not been approved for issue.';
    const issue=$('[data-summary-issue]'), downloadButton=$('[data-summary-download]');
    if(issue) issue.disabled=ACTIVE_USER.role==='expeditor'&&!result.approved;
    if(downloadButton) downloadButton.disabled=ACTIVE_USER.role==='expeditor'&&!result.approved;
    const approve=$('[data-summary-approve]');
    if(approve){ approve.disabled=!!result.approved; approve.textContent=result.approved?'Report approved':'Approve report for issue'; }
    if(ACTIVE_USER.role==='expeditor') ['bExport','bPrint','bEmail','bShare','bZip'].forEach(id=>{ const button=$('#'+id); if(button) button.disabled=!result.approved; });
  }catch(err){
    if(requestId!==SUMMARY_APPROVAL_REQUEST) return;
    const target=$('#summaryApproval');
    if(target) target.textContent='Could not check approval status: '+err.message;
    invalidateSummaryApproval();
  }
}
async function startManagementPortal(){
  MANAGEMENT_SUMMARY_ONLY=true;
  RO=true;
  SUMMARY_PERIOD='daily';
  $('#authScreen').classList.add('hidden');
  $('#appShell').classList.remove('hidden');
  S=null;
  $('#ctxBox').classList.add('hidden');
  const reportDate=$('label[for="repDate"]');
  if(reportDate) reportDate.classList.add('hidden');
  document.querySelectorAll('.top .btngrp .btn').forEach(button=>button.classList.add('hidden'));
  $('#tabs').innerHTML='<button class="tab on">Executive Summary</button>';
  $('#bLogout').classList.remove('hidden');
  $('#bLogout').onclick=signOut;
  $('#userBadge').textContent=`${ACTIVE_USER.name} · ${roleName(ACTIVE_USER.role)}`;
  document.body.classList.add('ro','role-management');
  await loadManagementSummary();
}
async function loadManagementSummary(){
  const date=iso(R), period=SUMMARY_PERIOD;
  $('#view').innerHTML='<div class="card"><h3>Loading executive summary…</h3></div>';
  try{
    const result=await api(`/management-summary?date=${encodeURIComponent(date)}&period=${encodeURIComponent(period)}`);
    MANAGEMENT_SUMMARY_DATA=result.summary;
    $('#view').innerHTML=executiveSummaryMarkup(result.summary,true);
  }catch(err){
    $('#view').innerHTML=`<div class="card"><h3>Executive summary unavailable</h3><div class="autherror">${esc(err.message)}</div></div>`;
  }
}
async function approveExecutiveSummary(){
  try{
    await flushPendingSave();
    const result=await api('/reports/approval',{method:'POST',headers:{'If-Match':String(SERVER_REV)},body:JSON.stringify({date:iso(R),period:SUMMARY_PERIOD,...reportScopePayload()})});
    SUMMARY_APPROVAL=result;
    render();
    toast('Executive summary approved for issue');
  }catch(err){ toast('Could not approve report: '+err.message); }
}
async function issueExecutiveSummary(asDownload){
  const summary=ACTIVE_USER.role==='management'?MANAGEMENT_SUMMARY_DATA:localExecutiveSummary();
  if(!summary){ toast('Load the executive summary before issuing it.'); return; }
  const text=executiveSummaryText(summary);
  try{
    if(ACTIVE_USER.role==='expeditor'){
      await flushPendingSave();
      await api('/reports/issue',{method:'POST',body:JSON.stringify({date:iso(R),period:SUMMARY_PERIOD,...reportScopePayload()})});
    }
    if(ACTIVE_USER.role==='management'){
      if(!asDownload){
        if(navigator.clipboard) await navigator.clipboard.writeText(text);
        else throw new Error('Clipboard access is unavailable.');
        toast('Email summary copied');
        return;
      }
    }
    download(new Blob([text],{type:'text/plain;charset=utf-8'}),`DYC_Executive_Summary_${iso(R)}.txt`);
    toast('Executive summary issued');
  }catch(err){ toast('Could not issue report: '+err.message); }
}
async function authorizeReportIssue(){
  if(ACTIVE_USER.role!=='expeditor') return;
  await flushPendingSave();
  await api('/reports/issue',{method:'POST',body:JSON.stringify({date:iso(R),period:SUMMARY_PERIOD,...reportScopePayload()})});
}
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-summary-period],[data-summary-date]')) return;
  if(e.target.matches('[data-summary-period]')) SUMMARY_PERIOD=e.target.value;
  if(e.target.matches('[data-summary-date]')) R=dn(e.target.value)||dn(todayIso());
  invalidateSummaryApproval();
  if(MANAGEMENT_SUMMARY_ONLY) loadManagementSummary();
  else render();
});
document.addEventListener('click',e=>{
  const approve=e.target.closest('[data-summary-approve]');
  if(approve){ approveExecutiveSummary(); return; }
  const issue=e.target.closest('[data-summary-issue]');
  if(issue){ issueExecutiveSummary(false); return; }
  const downloadButton=e.target.closest('[data-summary-download]');
  if(downloadButton){ issueExecutiveSummary(true); return; }
});

/* ---------- S-curve (SVG) ---------- */
const CURVES = {
  overall:{title:'Overall progress S-curve', sub:'Weighted progress of all items from PO to dispatch – planned (standard timeline) vs actual',
    series:[['p','Planned','var(--s1)','#2a78d6','6 4'],['a','Actual','var(--s2)','#eb6834','']]},
  docs:{title:'Document approval curve', sub:'Cumulative % of applicable pre-fabrication documents approved – planned vs actual',
    series:[['p','Planned approvals','var(--s1)','#2a78d6','6 4'],['a','Actual approvals','var(--s2)','#eb6834','']]},
  supply:{title:'Supply curve', sub:'Cumulative % of items dispatched – contractual (CDD), expected (EDD) and actual',
    series:[['p','Planned (CDD)','var(--s1)','#2a78d6','6 4'],['e','Expected (EDD)','var(--s3)','#1baf7a','2 3'],['a','Actual dispatch','var(--s2)','#eb6834','']]}
};
function curveSVG(kind, W, H, forExport){
  const cv = C.curves; if(!cv) return null;
  const data = cv[kind==='overall'?'overall':kind]; const def = CURVES[kind];
  const m = {l:44, r:160, t:14, b:30};
  const x0=data[0].d, x1=data[data.length-1].d;
  const X = d => m.l + (d-x0)/Math.max(1,x1-x0)*(W-m.l-m.r);
  const Y = v => m.t + (1-v/100)*(H-m.t-m.b);
  let g = '';
  [0,25,50,75,100].forEach(v=>{ g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e6e8ee" stroke-width="1"/><text x="${m.l-8}" y="${Y(v)+4}" text-anchor="end">${v}%</text>`; });
  const nt = Math.min(7, data.length); const span=x1-x0;
  for(let i=0;i<nt;i++){ const d = Math.round(x0 + span*i/(nt-1||1)); g+=`<text x="${X(d)}" y="${H-m.b+18}" text-anchor="${i===0?'start':i===nt-1?'end':'middle'}">${fd(d)}</text>`; }
  g += `<line x1="${m.l}" x2="${W-m.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="#9aa1b0"/>`;
  // report date marker
  const rx = X(R);
  g += `<line x1="${rx}" x2="${rx}" y1="${m.t}" y2="${Y(0)}" stroke="#14235c" stroke-width="1" stroke-dasharray="2 3"/><text x="${rx}" y="${m.t+10}" text-anchor="${rx>W-m.r-80?'end':'start'}" dx="${rx>W-m.r-80?-4:4}" fill="#14235c" style="font-weight:600">Report date ${fd(R)}</text>`;
  let lines='', labels=[];
  def.series.forEach(([k,name,cvar,hex,dash])=>{
    const pts = data.filter(p=>p[k]!=null);
    if(!pts.length) return;
    const dpath = pts.map((p,i)=>(i?'L':'M')+X(p.d).toFixed(1)+','+Y(p[k]).toFixed(1)).join(' ');
    const col = forExport? hex : cvar;
    lines += `<path d="${dpath}" fill="none" stroke="${col}" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
    const last = k==='a'? pts[pts.length-1] : (pts.find(p=>p.d===R) || pts[pts.length-1]);
    if(k==='a') lines += `<circle cx="${X(last.d)}" cy="${Y(last[k])}" r="4" fill="${col}" stroke="#fff" stroke-width="2"/>`;
    labels.push({y:Y(last[k]), x:X(last.d), text:`${name} ${pct0(last[k])}`, col});
  });
  // direct labels on the right edge (de-collided)
  labels.sort((a,b)=>a.y-b.y); for(let i=1;i<labels.length;i++) if(labels[i].y-labels[i-1].y<14) labels[i].y=labels[i-1].y+14;
  const lt = labels.map(l=>`<text x="${W-m.r+8}" y="${l.y+4}" fill="#1b2130" style="font-size:11.5px;font-weight:600">${esc(l.text)}</text><line x1="${W-m.r+2}" x2="${W-m.r+6}" y1="${l.y}" y2="${l.y}" stroke="${l.col}" stroke-width="3"/>`).join('');
  const font = forExport? ` font-family="Segoe UI, Arial, sans-serif"` : '';
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"${font} role="img" aria-label="${esc(def.title)}"><rect width="${W}" height="${H}" fill="#fff"/><g class="axis" fill="#6b7385" font-size="11">${g}</g>${lines}${lt}<g id="cvHover"></g><rect id="cvHit" x="${m.l}" y="${m.t}" width="${W-m.l-m.r}" height="${H-m.t-m.b}" fill="transparent"/></svg>`;
}
function mountCurve(){
  const def = CURVES[UI.curve];
  $('#cvTitle').textContent = def.title; $('#cvSub').textContent = def.sub;
  $('#cvLegend').innerHTML = def.series.map(s=>`<span><svg width="26" height="10"><line x1="1" x2="25" y1="5" y2="5" stroke="${s[2]}" stroke-width="2.5" ${s[4]?`stroke-dasharray="${s[4]}"`:''}/></svg>${s[1]}</span>`).join('') + `<span><svg width="14" height="10"><line x1="7" x2="7" y1="0" y2="10" stroke="#14235c" stroke-dasharray="2 2"/></svg>Report date</span>`;
  const wrap = $('#cvWrap');
  const svg = curveSVG(UI.curve, 980, 330);
  if(!svg){ wrap.innerHTML = `<div class="empty">The curve appears once items have a PO date and CDD (or documents/stages have dates).</div>`; $('#cvTable').innerHTML=''; return; }
  wrap.innerHTML = svg + `<div class="tip hidden" id="cvTip"></div>`;
  const data = C.curves[UI.curve==='overall'?'overall':UI.curve];
  // table view
  const cols = def.series;
  $('#cvTable').innerHTML = `<div class="tw" style="max-height:320px;margin-top:10px"><table class="t"><tr><th>Date</th>${cols.map(c=>`<th class="num">${c[1]}</th>`).join('')}${UI.curve==='overall'?'<th class="num">Variance</th>':''}</tr>${data.map(p=>`<tr${p.d===R?' style="font-weight:700"':''}><td>${fd(p.d)}</td>${cols.map(c=>`<td class="num">${p[c[0]]==null?'':pct(p[c[0]])}</td>`).join('')}${UI.curve==='overall'?`<td class="num">${p.a==null?'':(p.a-p.p).toFixed(1)}</td>`:''}</tr>`).join('')}</table></div>`;
  // hover
  const svgEl = wrap.querySelector('svg'), hit = svgEl.querySelector('#cvHit'), hov = svgEl.querySelector('#cvHover'), tip = $('#cvTip');
  const W=980,H=330, m={l:44,r:160,t:14,b:30}; const x0=data[0].d, x1=data[data.length-1].d;
  const X = d => m.l + (d-x0)/Math.max(1,x1-x0)*(W-m.l-m.r), Y = v => m.t + (1-v/100)*(H-m.t-m.b);
  hit.addEventListener('mousemove', e=>{
    const pt = svgEl.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY; const loc = pt.matrixTransform(svgEl.getScreenCTM().inverse());
    let best=data[0], bd=Infinity; data.forEach(p=>{ const dd=Math.abs(X(p.d)-loc.x); if(dd<bd){bd=dd;best=p;} });
    hov.innerHTML = `<line x1="${X(best.d)}" x2="${X(best.d)}" y1="${m.t}" y2="${Y(0)}" stroke="#9aa1b0"/>` + def.series.map(s=>best[s[0]]==null?'':`<circle cx="${X(best.d)}" cy="${Y(best[s[0]])}" r="4.5" fill="${s[2]}" stroke="#fff" stroke-width="2"/>`).join('');
    const cnt = (k)=> UI.curve==='docs'? (k==='p'?best.pc:best.ac) : UI.curve==='supply'? ({p:best.pc,e:best.ec,a:best.ac}[k]) : null;
    tip.innerHTML = `<div class="d">${fd(best.d)}</div>` + def.series.map(s=>`<div class="r"><span><svg width="16" height="8"><line x1="0" x2="16" y1="4" y2="4" stroke="${s[2]}" stroke-width="2.5" ${s[4]?`stroke-dasharray="${s[4]}"`:''}/></svg> ${s[1]}</span><b>${best[s[0]]==null?'–':pct(best[s[0]])}${cnt(s[0])!=null?` (${cnt(s[0])}${UI.curve==='docs'?'/'+C.curves.docN:'/'+C.items.length})`:''}</b></div>`).join('') + (UI.curve==='overall'&&best.a!=null?`<div class="r"><span>Variance</span><b class="${best.a-best.p<0?'var-neg':'var-pos'}">${(best.a-best.p).toFixed(1)} pts</b></div>`:'');
    tip.classList.remove('hidden');
    const r = wrap.getBoundingClientRect(); let left = e.clientX - r.left + 14; if(left > r.width-250) left = e.clientX - r.left - 250; tip.style.left=left+'px'; tip.style.top=Math.max(0,e.clientY - r.top - 20)+'px';
  });
  hit.addEventListener('mouseleave', ()=>{ hov.innerHTML=''; tip.classList.add('hidden'); });
}
function svgToPng(svgText, W, H, cb){
  const img = new Image(); const scale=2;
  img.onload = ()=>{ const c=document.createElement('canvas'); c.width=W*scale; c.height=H*scale; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height); c.toBlob(cb,'image/png'); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
}

/* ---------- Filters ---------- */
function filtered(){
  const q = UI.q.toLowerCase();
  return C.items.filter(r=>{
    const it=r.it;
    if(q && !(`${it.no} ${it.tag} ${it.desc} ${r.vendor} ${r.poNo}`.toLowerCase().includes(q))) return false;
    if(UI.fpo && it.poId!==UI.fpo) return false;
    if(UI.fcat && it.cat!==UI.fcat) return false;
    if(UI.fmat && (it.mat||'—')!==UI.fmat) return false;
    if(UI.fvendor && r.vendor!==UI.fvendor) return false;
    if(UI.fstat && r.status!==UI.fstat) return false;
    if(UI.onlyPending && UI.tab==='docs' && r.docs.every(d=>!d.app||d.appr)) return false;
    return true;
  });
}
function filterBar(extra){
  const vendors = [...new Set(C.items.map(r=>r.vendor).filter(Boolean))].sort();
  const ctxPos = S.pos.filter(o=>C.items.some(r=>r.it.projectId===o.projectId));
  return `<div class="toolbar">
    <input type="search" placeholder="Search item, tag, vendor, PO…" data-ui="q" value="${esc(UI.q)}">
    <select data-ui="fcat"><option value="">All categories</option>${S.cats.map(c=>`<option value="${c.id}" ${UI.fcat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>
    <select data-ui="fmat"><option value="">All materials</option>${[...MATERIALS,'—'].map(m=>`<option ${UI.fmat===m?'selected':''} value="${m}">${m==='—'?'Not entered':m}</option>`).join('')}</select>
    <select data-ui="fpo"><option value="">All POs</option>${ctxPos.map(o=>`<option value="${o.id}" ${UI.fpo===o.id?'selected':''}>${esc(o.poNo)} – ${esc(o.vendor)}</option>`).join('')}</select>
    <select data-ui="fvendor"><option value="">All vendors</option>${vendors.map(v=>`<option ${UI.fvendor===v?'selected':''}>${esc(v)}</option>`).join('')}</select>
    <select data-ui="fstat"><option value="">All statuses</option>${Object.entries(STATUS).map(([k,s])=>`<option value="${k}" ${UI.fstat===k?'selected':''}>${s.label}</option>`).join('')}</select>
    ${extra||''}<span class="count" id="fcount"></span></div>`;
}

/* ---------- Items tab ---------- */
function renderItems(){
  const L = filtered();
  const sel = UI.sel;
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>Item register</h3><div class="sub">Click a row to open the item: details, documents, fabrication stages and daily updates.</div></div>
   <div class="btngrp edit-only"><button class="btn" data-act="addItem">+ Add item</button><button class="btn" data-act="paste">Paste from Excel</button></div></div>
   ${filterBar()}`;
  if(sel.size && !RO) h += `<div class="bulk"><b>${sel.size} selected</b> · set:
     <select data-bulk="projectId"><option value="">Project…</option>${S.projects.filter(p=>!UI.cClient||p.clientId===UI.cClient).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select>
     <select data-bulk="poId"><option value="">Link to PO…</option>${S.pos.filter(o=>S.projects.some(p=>p.id===o.projectId&&(!UI.cClient||p.clientId===UI.cClient))).map(o=>`<option value="${o.id}">${esc(o.poNo)} – ${esc(o.vendor)}</option>`).join('')}</select>
     <select data-bulk="cat"><option value="">Category…</option>${S.cats.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
     <select data-bulk="mat"><option value="">Material…</option>${MATERIALS.map(m=>`<option>${m}</option>`).join('')}</select>
     <input data-bulk="vendor" placeholder="Vendor (own value)"><input data-bulk="po" placeholder="PO No. (own value)">
     <label class="hint">PO date <input type="date" data-bulk="poDate"></label><label class="hint">CDD <input type="date" data-bulk="cdd"></label><label class="hint">EDD <input type="date" data-bulk="edd"></label>
     <button class="btn sm pri" data-act="bulkApply">Apply</button><button class="btn sm" data-act="bulkClear">Clear selection</button><button class="btn sm danger" data-act="bulkDelete">Delete</button></div>`;
  h += `<div class="tw tall"><table class="t"><tr><th class="edit-only"><input type="checkbox" data-act="selAll" ${L.length&&L.every(r=>sel.has(r.it.id))?'checked':''}></th><th>SR.NO</th><th>PO item no.</th><th>Tag / serial</th><th>Description</th><th>S-curve</th><th>Project</th><th>Category</th><th>Mat.</th><th>Vendor</th><th>PO No.</th><th>PO date</th><th>CDD</th><th>Vendor EDD</th><th>Cycle EDD</th><th class="num">Batch qty</th><th class="num">Manufactured</th><th class="num">Mfg balance</th><th class="num">Delivered</th><th class="num">Delivery balance</th><th>Manufacturing status</th><th>Delivery status</th><th class="num">Docs</th><th>Current stage</th><th class="num">Plan</th><th class="num">Actual</th><th>Status</th></tr>
   ${L.map(r=>{ const it=r.it; const comparison=r.eddVariance==null?'':r.eddVariance>0?`${r.eddVariance} day(s) later than vendor`:r.eddVariance<0?`${Math.abs(r.eddVariance)} day(s) earlier than vendor`:'matches vendor'; const comparisonClass=r.eddVariance==null?'':r.eddVariance>0?'var-neg':'var-pos'; return `<tr class="click" data-open="${it.id}"><td class="edit-only" data-stop="1"><input type="checkbox" data-sel="${it.id}" ${sel.has(it.id)?'checked':''}></td><td>${it.no}</td><td>${esc(it.poLineNo||'')}</td><td>${esc(it.tag)}</td><td class="desc">${esc(it.desc)}</td><td title="Planned (dashed) vs actual – open the item for the full curve">${itemSpark(r)}</td><td>${esc(r.pj?r.pj.name:'—')}</td><td>${esc(catOf(it.cat).name)}</td><td>${esc(it.mat)}</td><td>${esc(r.vendor)}</td><td>${esc(r.poNo)}</td><td>${fd(r.po)}</td><td>${fd(r.cdd)}</td><td>${fd(r.edd)}</td><td>${fd(r.cycleEdd)}${comparison?`<div class="hint ${comparisonClass}">${esc(comparison)}</div>`:''}</td><td class="num">${r.orderedQty==null?'':esc(quantityWithUnit(it,r.orderedQty))}</td><td class="num">${esc(quantityWithUnit(it,r.manufacturedQty))}</td><td class="num">${r.manufacturingBalance==null?'':esc(quantityWithUnit(it,r.manufacturingBalance))}</td><td class="num">${esc(quantityWithUnit(it,r.deliveredQty))}</td><td class="num">${r.deliveryBalance==null?'':esc(quantityWithUnit(it,r.deliveryBalance))}</td><td>${chip(r.manufacturingStatus.cls,r.manufacturingStatus.label)}</td><td>${chip(r.deliveryStatus.cls,r.deliveryStatus.label)}</td><td class="num">${r.nAppr}/${r.nDocs}</td><td>${r.dispatched?'Dispatched':r.cur?esc(r.cur.s.name):'—'}</td><td class="num">${pct0(r.planPct)}</td><td class="num">${pct0(r.actPct)}</td><td>${stChip(r.status)}</td></tr>`; }).join('')}
   </table></div></div>`;
  setTimeout(()=>{ const c=$('#fcount'); if(c) c.textContent = `${L.length} of ${C.items.length} items`; });
  return h;
}

/* ---------- Documents tab ---------- */
function renderDocs(){
  const L = filtered();
  const dts = S.docTypes;
  const G = d => !d.dt.custom;
  const sum = dts.map(dt=>{ const X=C.docsAll.filter(d=>d.dt.id===dt.id && G(d)); return {n:X.length, a:X.filter(d=>d.appr).length, od:X.filter(d=>d.overdueSub||d.overdueResub).length}; });
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>Pre-fabrication document status</h3><div class="sub">Cell = current revision · status, e.g. ${chip('c-info','R1 · U/R')} = second submission under review. ${DOC_STATUS.map(s=>chip(s.cls,s.id)+' '+s.label).join(' · ')} · ${chip('c-crit','U/S !')} / ${chip('c-crit','U/RS !')} overdue · ${chip('c-na','N/A')} not applicable. Hover a cell for the full R0, R1, R2 … history; click to edit.</div></div></div>
   ${filterBar(`<label class="hint"><input type="checkbox" data-ui="onlyPending" ${UI.onlyPending?'checked':''}> only items with pending documents</label>`)}
   <div class="tw tall"><table class="t"><tr><th class="sticky1">#</th><th>Description</th><th>Mat.</th><th>Vendor</th>${dts.map((dt,i)=>`<th class="mx" title="${esc(dt.ref)}">${esc(dt.name)}<br><span class="hint">${sum[i].a}/${sum[i].n} appr.${sum[i].od?` · <span class="var-neg">${sum[i].od} late</span>`:''}</span></th>`).join('')}<th>Item-specific documents</th><th class="num">Approved</th></tr>
   ${L.map(r=>{ const xd=r.docs.filter(d=>d.dt.custom); return `<tr><td class="sticky1">${r.it.no}</td><td class="desc">${esc(r.it.desc)}</td><td>${esc(r.it.mat)}</td><td>${esc(r.vendor)}</td>${r.docs.filter(G).map(d=>`<td class="mx" data-open="${r.it.id}" data-sec="docs">${docChip(d)}</td>`).join('')}<td data-open="${r.it.id}" data-sec="docs" style="cursor:pointer;white-space:normal;min-width:160px">${xd.length? xd.map(d=>`<div style="margin:2px 0"><span class="hint">${esc(d.dt.name)}</span> ${docChip(d)}</div>`).join('') : '<span class="hint">—</span>'}</td><td class="num">${r.nAppr}/${r.nDocs}</td></tr>`; }).join('')}
   </table></div></div>`;
  setTimeout(()=>{ const c=$('#fcount'); if(c) c.textContent = `${L.length} of ${C.items.length} items`; });
  return h;
}

/* ---------- Fabrication tab ---------- */
function renderFab(){
  const L = filtered();
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>In-process fabrication tracking – raw material to dispatch</h3><div class="sub">${chip('c-good','✓ date')} completed · ${chip('c-info','▶ plan')} current stage · ${chip('c-crit','late Xd')} planned date passed · ${chip('c-neu','plan')} upcoming · ${chip('c-na','—')} not applicable. Planned dates come from the standard timeline (Settings) unless entered manually.</div></div></div>
   ${filterBar()}
   <div class="tw tall"><table class="t"><tr><th class="sticky1">#</th><th>Description</th><th>Mat.</th><th>CDD</th>${S.stages.map(s=>`<th class="mx" title="${esc(s.name)} – weight ${s.weight}%, planned at ${s.pct}% of lead time">${esc(s.name.replace(/ \(.*\)/,''))}</th>`).join('')}<th>Item-specific stages</th><th>S-curve</th><th class="num">Plan</th><th class="num">Actual</th><th>Status</th></tr>
   ${L.map(r=>`<tr><td class="sticky1">${r.it.no}</td><td class="desc">${esc(r.it.desc)}</td><td>${esc(r.it.mat)}</td><td>${fd(r.cdd)}</td>${r.stg.filter(x=>!x.s.custom).map(x=>`<td class="mx" data-open="${r.it.id}" data-sec="stg">${stageCell(x)}${x.current&&r.it.cur&&r.it.cur.stage===x.s.id&&r.it.cur.pct?`<div class="hint">${r.it.cur.pct}% done</div>`:''}</td>`).join('')}<td data-open="${r.it.id}" data-sec="stg" style="cursor:pointer;white-space:normal;min-width:150px">${r.stg.filter(x=>x.s.custom).map(x=>`<div style="margin:2px 0"><span class="hint">${esc(x.s.name)}</span> ${stageCell(x)}</div>`).join('')||'<span class="hint">—</span>'}</td><td data-open="${r.it.id}" style="cursor:pointer">${itemSpark(r)}</td><td class="num">${pct0(r.planPct)}</td><td class="num">${pct0(r.actPct)}</td><td>${stChip(r.status)}</td></tr>`).join('')}
   </table></div></div>`;
  setTimeout(()=>{ const c=$('#fcount'); if(c) c.textContent = `${L.length} of ${C.items.length} items`; });
  return h;
}

/* ---------- Daily log ---------- */
function itemOptions(selId){ return `<option value="">General / project-level</option>`+C.items.map(r=>r.it).map(i=>`<option value="${i.id}" ${selId===i.id?'selected':''}>${i.no}. ${esc(i.desc)}${i.tag?' ['+esc(i.tag)+']':''}${eff(i,'vendor')?' – '+esc(eff(i,'vendor')):''}</option>`).join(''); }
function renderLog(){
  const day = UI.logDate || R;
  const L = ctxLog().filter(l=>UI.logAll || dn(l.date)===day).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0);
  const itemById = id => S.items.find(x=>x.id===id)||{};
  let h = `<div class="card edit-only"><h3>Add expediting update</h3><div class="sub">One entry per item per follow-up (call, email, visit). These feed the daily report and the "latest update" column.</div>
    <div class="form" id="logForm">
      <label>Date<input class="in" type="date" id="lgDate" value="${iso(day)}"></label>
      <label class="w2">Item<select class="in" id="lgItem">${itemOptions('')}</select></label>
      <label>Action by<select class="in" id="lgBy"><option>Vendor</option><option>DYC</option><option>Client</option><option>TPI</option><option>Sub-vendor</option></select></label>
      <label>Mode<select class="in" id="lgMode"><option>Call</option><option>Email</option><option>Visit</option><option>Meeting</option></select></label>
      <label>Vendor contact person<input class="in" id="lgVendorContact"></label>
      <label>Linked document or stage<select class="in" id="lgLink"><option value="">—</option></select></label>
      <label><input type="checkbox" id="lgUpdateStage"> Update the stage</label>
      <label class="w4">Update / status<textarea class="in" id="lgText" placeholder="e.g. Shell long seam welding completed, RT scheduled tomorrow; PWHT chart awaited"></textarea></label>
      <label class="w2">Next action<input class="in" id="lgNext" placeholder="e.g. Vendor to raise hydro test call"></label>
      <label>Target date<input class="in" type="date" id="lgTarget"></label>
      <label>&nbsp;<button class="btn pri" data-act="logAdd">Add update</button></label>
    </div></div>
  <div class="card"><div class="cardhead"><div class="grow"><h3>Expediting log</h3></div>
    <div class="toolbar" style="margin:0"><label class="hint">Show date <input type="date" data-ui="logDate" value="${iso(day)}" ${UI.logAll?'disabled':''}></label><label class="hint"><input type="checkbox" data-ui="logAll" ${UI.logAll?'checked':''}> all dates</label><span class="count">${L.length} entries</span></div></div>
    ${L.length?`<div class="tw tall"><table class="t"><tr><th>Date</th><th>#</th><th>Item</th><th>Vendor</th><th>Update</th><th>Action by</th><th>Next action</th><th>Target</th><th class="edit-only"></th></tr>
    ${L.map(l=>{ const it=itemById(l.itemId); return `<tr><td>${fd(l.date)}</td><td>${it.no||''}</td><td class="desc">${esc(it.desc||'General')}</td><td>${esc(it.id?eff(it,'vendor'):'')}</td><td class="wrap">${esc(l.text)}</td><td>${esc(l.by)}</td><td class="wrap">${esc(l.next)}</td><td>${fd(l.target)}</td><td class="edit-only"><button class="btn sm danger" data-dellog="${l.id}">Delete</button></td></tr>`; }).join('')}</table></div>`:`<div class="empty">No updates for this date.</div>`}</div>`;
  return h;
}

function renderWorkflows(){
  const inspections=(S.inspections||[]).filter(summaryRecordInContext).sort((a,b)=>(b.openedAt||'').localeCompare(a.openedAt||''));
  const escalations=(S.escalations||[]).filter(summaryRecordInContext).sort((a,b)=>(b.openedAt||'').localeCompare(a.openedAt||''));
  const projectName=id=>(S.projects.find(project=>project.id===id)||{}).name||'—';
  const itemName=id=>{ const item=S.items.find(value=>value.id===id); return item?`#${item.no} ${item.desc}`:'Project-level'; };
  const projectOptions=S.projects.filter(project=>!UI.cClient||project.clientId===UI.cClient).map(project=>`<option value="${esc(project.id)}" ${UI.cProject===project.id?'selected':''}>${esc((clientOfProj(project)||{}).name||'')} · ${esc(project.name)}</option>`).join('');
  const inspectionRows=inspections.length?`<div class="tw"><table class="t"><tr><th>Project</th><th>Item</th><th>Inspection</th><th>Vendor</th><th>Scheduled</th><th>Status</th><th>Completed</th><th>Notes</th><th></th></tr>
    ${inspections.map(record=>`<tr><td>${esc(projectName(record.projectId))}</td><td>${esc(itemName(record.itemId))}</td><td>${esc(record.type||'Inspection')}</td><td>${esc(record.vendor||'')}</td><td>${fd(record.scheduledAt)}</td><td>${record.status==='completed'?chip('c-good','Completed'):chip('c-warn','Open')}</td><td>${fd(record.completedAt)}</td><td class="wrap">${esc(record.notes||'')}</td><td>${!RO&&record.status!=='completed'?`<button class="btn sm" data-inspection-complete="${esc(record.id)}">Mark complete</button>`:''}</td></tr>`).join('')}</table></div>`:'<div class="empty">No inspection records yet.</div>';
  const escalationRows=escalations.length?`<div class="tw"><table class="t"><tr><th>Project</th><th>Item</th><th>Level</th><th>Escalation</th><th>Opened</th><th>Status</th><th>Notes</th><th></th></tr>
    ${escalations.map(record=>{const canClose=record.status!=='closed'&&((!RO&&Number(record.level)<2)||ACTIVE_USER.role==='admin'||(ACTIVE_USER.role==='manager'&&Number(record.level)>=2)); return `<tr><td>${esc(projectName(record.projectId))}</td><td>${esc(itemName(record.itemId))}</td><td>${chip(Number(record.level)>=2?'c-crit':'c-warn','Level '+(Number(record.level)||1))}</td><td>${esc(record.title||'')}</td><td>${fd(record.openedAt)}</td><td>${record.status==='closed'?chip('c-good','Closed'):chip('c-warn','Open')}</td><td class="wrap">${esc(record.notes||'')}</td><td>${canClose?`<button class="btn sm" data-escalation-close="${esc(record.id)}">Close</button>`:''}</td></tr>`; }).join('')}</table></div>`:'<div class="empty">No escalation records yet.</div>';
  return `<div class="card"><div class="cardhead"><div class="grow"><h2>Inspections &amp; Escalations</h2><div class="sub">Structured operational records feed the executive summary. Operations Managers close level 2 escalations.</div></div></div></div>
    <div class="card edit-only"><h3>Record an inspection</h3><form id="inspectionForm" class="form">
      <label>Project<select class="in" name="projectId" required>${projectOptions}</select></label>
      <label>Item<select class="in" name="itemId" id="inspectionItem"><option value="">Project-level</option>${C.items.map(row=>`<option value="${esc(row.it.id)}">${row.it.no}. ${esc(row.it.desc)}</option>`).join('')}</select></label>
      <label>Stage<select class="in" name="stage"><option value="">—</option>${S.stages.map(stage=>`<option value="${stage.id}">${esc(stage.name)}</option>`).join('')}</select></label>
      <label>ITP point<select class="in" name="itpPoint"><option value="">None</option><option>H</option><option>W</option><option>R</option></select></label>
      <label>Inspection call no.<input class="in" name="callNo"></label>
      <label>Call date<input class="in" name="openedAt" type="date"></label>
      <label>Inspection date<input class="in" name="completedAt" type="date"></label>
      <label>Inspector name<input class="in" name="inspector"></label>
      <label>Result<select class="in" name="result"><option>Open</option><option>Accepted</option><option>Accepted with remarks</option><option>Rejected</option></select></label>
      <label>IRN no.<input class="in" name="irnNo"></label>
      <label>Report file<input class="in" name="reportFile" placeholder="File name or link"></label>
      <label>Open punch points<input class="in" name="punches" type="number" min="0"></label>
      <label class="w2">Remarks<input class="in" name="notes"></label>
      <div class="w4"><button class="btn pri" type="submit">Add inspection</button></div>
    </form></div>
    <div class="card"><h3>Inspections</h3><div class="sub">${inspections.length} record(s) · completed/open counts are based on these records.</div>${inspectionRows}</div>
    <div class="card edit-only"><h3>Open an escalation</h3><form id="escalationForm" class="form">
      <label>Project<select class="in" name="projectId" required>${projectOptions}</select></label>
      <label>Item<select class="in" name="itemId"><option value="">Project-level</option>${C.items.map(row=>`<option value="${esc(row.it.id)}">${row.it.no}. ${esc(row.it.desc)}</option>`).join('')}</select></label>
      <label>Level<select class="in" name="level"><option value="1">Level 1</option><option value="2">Level 2 — Operations Manager</option></select></label>
      <label class="w2">Escalation title<input class="in" name="title" required placeholder="e.g. Vendor drawing submission delay"></label>
      <label class="w2">Notes<input class="in" name="notes"></label>
      <div class="w4"><button class="btn pri" type="submit">Open escalation</button></div>
    </form></div>
    <div class="card"><h3>Escalations</h3><div class="sub">${escalations.filter(record=>record.status!=='closed').length} open record(s) · Level 2 closure is restricted to Operations Managers or The Administrator.</div>${escalationRows}</div>`;
}
document.addEventListener('submit',e=>{
  if(e.target.id==='inspectionForm'){
    e.preventDefault();
    const data=new FormData(e.target), projectId=String(data.get('projectId')||''), itemId=String(data.get('itemId')||'');
    if(!S.projects.some(project=>project.id===projectId)){ toast('Choose a valid project.'); return; }
    if(itemId&&!S.items.some(item=>item.id===itemId&&item.projectId===projectId)){ toast('The selected item is not in this project.'); return; }
    const result=String(data.get('result')||'Open');
    S.inspections.push({id:uid('INSP'),projectId,itemId,stage:String(data.get('stage')||''),itpPoint:String(data.get('itpPoint')||''),callNo:String(data.get('callNo')||''),inspector:String(data.get('inspector')||''),result,status:result==='Accepted'||result==='Accepted with remarks'?'completed':'open',openedAt:String(data.get('openedAt')||iso(R)),completedAt:String(data.get('completedAt')||''),irnNo:String(data.get('irnNo')||''),reportFile:String(data.get('reportFile')||''),punches:Number(data.get('punches')||0),notes:String(data.get('notes')||'').trim()});
    if(itemId&&String(data.get('stage')||'')==='FI'&&(result==='Accepted'||result==='Accepted with remarks')){
      const item=S.items.find(record=>record.id===itemId);
      if(item){item.irnNo=String(data.get('irnNo')||'');item.irnReportFile=String(data.get('reportFile')||'');}
    }
    save(); render(); toast('Inspection added');
  }else if(e.target.id==='escalationForm'){
    e.preventDefault();
    const data=new FormData(e.target), projectId=String(data.get('projectId')||''), itemId=String(data.get('itemId')||''), title=String(data.get('title')||'').trim();
    if(!S.projects.some(project=>project.id===projectId)||!title){ toast('Choose a project and enter an escalation title.'); return; }
    if(itemId&&!S.items.some(item=>item.id===itemId&&item.projectId===projectId)){ toast('The selected item is not in this project.'); return; }
    S.escalations.push({id:uid('ESC'),projectId,itemId,title,level:Number(data.get('level'))===2?2:1,status:'open',openedAt:iso(R),closedAt:'',notes:String(data.get('notes')||'').trim(),createdBy:ACTIVE_USER.name});
    save(); render(); toast('Escalation opened');
  }
});
document.addEventListener('click',async e=>{
  const complete=e.target.closest('[data-inspection-complete]');
  if(complete&&ACTIVE_USER&&['admin','expeditor'].includes(ACTIVE_USER.role)){
    const record=S.inspections.find(value=>value.id===complete.dataset.inspectionComplete);
    if(!record||record.status==='completed') return;
    record.status='completed'; record.completedAt=iso(R); save(); render(); toast('Inspection marked complete'); return;
  }
  const close=e.target.closest('[data-escalation-close]');
  if(!close||!ACTIVE_USER) return;
  const record=S.escalations.find(value=>value.id===close.dataset.escalationClose);
  if(!record||record.status==='closed') return;
  if(ACTIVE_USER.role==='manager'){
    try{
      const result=await api(`/escalations/${encodeURIComponent(record.id)}/close`,{method:'POST',headers:{'If-Match':String(SERVER_REV)}});
      record.status='closed'; record.closedAt=result.escalation.closedAt; record.closedBy=result.escalation.closedBy; SERVER_REV=result.version; invalidateSummaryApproval();
      render(); toast('Level 2 escalation closed');
    }catch(err){ toast('Could not close escalation: '+err.message); }
  }else if(['admin','expeditor'].includes(ACTIVE_USER.role)){
    record.status='closed'; record.closedAt=iso(R); record.closedBy=ACTIVE_USER.name; save(); render(); toast('Escalation closed');
  }
});

/* ---------- Settings ---------- */
function renderSettings(){
  const m=S.meta;
  const f=(k,l,cls)=>`<label class="${cls||''}">${l}<input class="in" data-meta="${k}" value="${esc(m[k])}"></label>`;
  const sumW = S.stages.reduce((a,s)=>a+(+s.weight||0),0);
  let h = `<div class="card"><h3>Report settings</h3><div class="sub">Client, project and PO details are kept in the <b>Clients, Projects &amp; POs</b> tab.</div><div class="form">
    ${f('preparedBy','Prepared by (company)','w2')}
    <label>Progress weighting<select class="in" data-meta="weighting"><option value="equal" ${m.weighting==='equal'?'selected':''}>Equal weight per item</option><option value="weight" ${m.weighting==='weight'?'selected':''}>Use item "Weightage" (value / tonnage)</option><option value="poValue" ${m.weighting==='poValue'?'selected':''}>PO value (unit rate × quantity, otherwise PO value shared equally)</option></select></label></div></div>`;
  h += `<div class="card"><h3>Status, escalation and email limits</h3><div class="form">
    <label>Critical schedule points<input class="in" type="number" min="0" data-setting="criticalPoints" value="${S.settings.criticalPoints}"></label>
    <label>Behind schedule points<input class="in" type="number" min="0" data-setting="behindPoints" value="${S.settings.behindPoints}"></label>
    <label>Level 1 overdue days<input class="in" type="number" min="0" data-setting="escalationDays" value="${S.settings.escalationDays}"></label>
    <label>Level 2 overdue days<input class="in" type="number" min="0" data-setting="level2Days" value="${S.settings.level2Days}"></label>
    <label>Escalation due days<input class="in" type="number" min="0" data-setting="escalationDueDays" value="${S.settings.escalationDueDays}"></label>
    <label>R-level for Level 2<input class="in" type="number" min="1" data-setting="rLevel2" value="${S.settings.rLevel2}"></label>
  </div></div>`;
  h += `<div class="card"><h3>Standard timeline &amp; stage weights</h3><div class="sub">Each stage's planned completion = PO date + (timeline % × lead time from PO date to CDD). Weights set how much each stage counts toward item progress (stages not applicable to an item are left out and the rest re-scaled). Total weight: <b class="${sumW===100?'var-pos':'var-neg'}">${sumW}%</b>.</div>
    <div class="tw"><table class="t"><tr><th>Code</th><th>Stage</th><th class="num">Weight %</th><th class="num">Planned at % of lead time</th><th>Example: 120-day lead time</th><th></th></tr>
    ${S.stages.map((s,i)=>`<tr><td>${s.id}</td><td><input class="in" data-stage="${i}" data-k="name" value="${esc(s.name)}"></td><td class="num"><input class="in" style="width:70px;text-align:right" type="number" data-stage="${i}" data-k="weight" value="${s.weight}"></td><td class="num"><input class="in" style="width:70px;text-align:right" type="number" min="0" max="100" data-stage="${i}" data-k="pct" value="${s.pct}"></td><td class="hint">Day ${Math.round(s.pct/100*120)} after PO</td><td style="white-space:nowrap"><button class="btn sm" data-mvstage="${i}|-1" ${i<=1?'disabled':''} title="Move up">↑</button> <button class="btn sm" data-mvstage="${i}|1" ${i===0||i>=S.stages.length-2?'disabled':''} title="Move down">↓</button> ${s.id==='PO'||s.id==='DSP'?'':`<button class="btn sm danger" data-delstage="${i}">Delete</button>`}</td></tr>`).join('')}</table></div>
    <div class="toolbar" style="margin-top:8px"><input class="in" id="nsName" placeholder="New stage for all items, e.g. Rubber Lining & Spark Test" style="max-width:320px"><label class="hint">after <select class="in" id="nsAfter" style="width:auto">${S.stages.map(s=>`<option value="${s.id}" ${s.id==='SURF'?'selected':''}>${esc(s.name)}</option>`).join('')}</select></label><label class="hint">weight % <input class="in" id="nsW" type="number" value="5" style="width:64px"></label><label class="hint">timeline % <input class="in" id="nsPct" type="number" placeholder="auto" style="width:64px"></label><button class="btn" data-act="addStage">+ Add stage</button></div>
    <p class="hint">Stages here are the company standard for every item: rename, re-weight, re-order (↑↓), add or delete them. PO Placed and Dispatch are fixed start and end points. To change stages or weights for one item only, open the item → Fabrication stages.</p></div>`;
  h += `<div class="card"><h3>Document types</h3><div class="sub">Planned R0 submission = PO date + submit days. Planned approval = planned submission + review days. Re-submit days = time allowed to the vendor to submit the next revision (R1, R2 …) after a document is returned with RS / RJ; anything beyond counts as vendor delay. Added here, a document type applies to every item (set rules below); to add a document to one item only, open the item.</div>
    <div class="tw"><table class="t"><tr><th>Code</th><th>Document</th><th>Code / standard reference</th><th class="num">Submit (days from PO)</th><th class="num">Review days</th><th class="num">Re-submit days</th><th></th></tr>
    ${S.docTypes.map((d,i)=>`<tr><td>${esc(d.id)}</td><td><input class="in" data-doct="${i}" data-k="name" value="${esc(d.name)}"></td><td><input class="in" data-doct="${i}" data-k="ref" value="${esc(d.ref)}"></td><td class="num"><input class="in" style="width:70px;text-align:right" type="number" data-doct="${i}" data-k="submitDays" value="${d.submitDays}"></td><td class="num"><input class="in" style="width:70px;text-align:right" type="number" data-doct="${i}" data-k="reviewDays" value="${d.reviewDays}"></td><td class="num"><input class="in" style="width:70px;text-align:right" type="number" data-doct="${i}" data-k="resubmitDays" value="${d.resubmitDays??7}"></td><td>${DEF_DOCS.some(x=>x.id===d.id)?'':`<button class="btn sm danger" data-deldoct="${i}">Remove</button>`}</td></tr>`).join('')}</table></div>
    <div class="toolbar" style="margin-top:8px"><input class="in" id="newDocName" placeholder="New document type, e.g. Rubber Lining Procedure" style="max-width:340px"><button class="btn" data-act="addDocType">+ Add document type</button></div></div>`;
  const opt = v => `<option value="1" ${v===1?'selected':''}>Yes</option><option value="0" ${v===0?'selected':''}>No</option><option value="M" ${v==='M'?'selected':''}>By material</option>`;
  h += `<div class="card"><h3>Applicability rules by category</h3><div class="sub">Default for every item in the category (each item can override). "By material": PWHT → LAS only · Painting → CS / LAS / Other (not SS) · Pickling-passivation → SS only. Carbon steel above the code thickness limit needs PWHT: override it on that item.</div>
    <div class="tw"><table class="t"><tr><th class="sticky1">Category</th>${S.docTypes.map(d=>`<th class="mx">${esc(d.id)}</th>`).join('')}${S.stages.map(s=>`<th class="mx" title="${esc(s.name)}">${s.id}</th>`).join('')}</tr>
    ${S.cats.map((c,ci)=>`<tr><td class="sticky1"><input class="in" data-cat="${ci}" data-k="name" value="${esc(c.name)}" style="min-width:200px"></td>${S.docTypes.map(d=>`<td class="mx"><select class="in" data-catrule="${ci}" data-kind="docs" data-k="${d.id}">${opt(c.docs[d.id]===undefined?0:c.docs[d.id])}</select></td>`).join('')}${S.stages.map(s=>`<td class="mx"><select class="in" data-catrule="${ci}" data-kind="stages" data-k="${s.id}">${opt(c.stages[s.id]===undefined?1:c.stages[s.id])}</select></td>`).join('')}</tr>`).join('')}</table></div>
    <div class="toolbar" style="margin-top:8px"><input class="in" id="newCatName" placeholder="New category name" style="max-width:300px"><button class="btn" data-act="addCat">+ Add category</button></div></div>`;
  h += `<div class="card"><h3>Data</h3><div class="sub">Your data is saved automatically in this browser. Use <b>Export Excel</b> or <b>Save working copy</b> regularly as a backup, and before using another computer or browser.</div>
    <div class="btngrp"><button class="btn" data-act="loadDemo">Load demo data (to see how it works)</button><button class="btn" data-act="loadList">Reload component list (blank dates)</button><button class="btn danger" data-act="newProject">Start a new empty project</button></div>
    <p class="hint">Project ID ${esc(S.pid)} · version ${APP_VERSION} · last saved ${S.savedAt?new Date(S.savedAt).toLocaleString():'—'}</p></div>`;
  return h;
}

/* ---------- Item drawer ---------- */
let DR = null; // open item id
function openDrawer(id, sec){
  DR = id; drawDrawer(sec);
}
function closeDrawer(){ DR=null; $('#layer').innerHTML=''; }
function drawDrawer(sec){
  const it = S.items.find(x=>x.id===DR); if(!it){ closeDrawer(); return; }
  const r = computeItem(it);
  const frozenPo=poOf(it);
  const baselineFrozen=!!(frozenPo&&frozenPo.baselineFrozenAt);
  const batchCount=it.docGroupId?S.items.filter(item=>item.docGroupId===it.docGroupId).length:0;
  const dis = RO? 'disabled' : '';
  const inp = (k,l,type,cls) => `<label class="${cls||''}">${l}<input class="in" ${dis} ${type?`type="${type}"`:''} data-f="${k}" value="${esc(it[k])}"></label>`;
  const qtyInp = (k,l) => `<label>${l}<input class="in" ${dis} type="number" min="0" step="any" data-f="${k}" value="${esc(it[k]??0)}"></label>`;
  const qtyRead = (l,v) => `<label>${l}<input class="in" readonly value="${esc(v)}"></label>`;
  const poRec = poOf(it);
  const subvendors = poRec && Array.isArray(poRec.subvendors) ? poRec.subvendors.filter(sv=>sv.name) : [];
  const selectedSubvendor = itemSubvendor(it,poRec);
  const inh = (k,l,type) => { const pv = poRec ? (poRec[PO_MAP[k]]||'') : ''; const shown = pv ? (type==='date'? fd(pv) : pv) : '';
    const readOnly=['vendor','po','poDate','cdd','edd'].includes(k)?'readonly':'';
    return `<label>${l}<input class="in ${!it[k]&&pv?'auto':''}" ${dis} ${readOnly} ${type?`type="${type}"`:''} data-f="${k}" value="${esc(it[k]||(type==='date'?pv:''))}" ${type!=='date'&&pv?`placeholder="${esc(pv)}"`:''}>${pv?`<span class="hint">Change on the PO: ${esc(shown)}</span>`:''}</label>`; };
  const subvendorSelect = subvendors.length ? `<label class="w2">Sub-vendor from PO<select class="in" ${dis} data-subvendor-select><option value="">Choose a sub-vendor</option>${subvendors.map(sv=>`<option value="${esc(sv.id)}" ${selectedSubvendor===sv?'selected':''}>${esc(sv.name)}${sv.contact?' – '+esc(sv.contact):''}</option>`).join('')}</select><span class="hint">Selecting a sub-vendor fills its saved contact details below.</span></label>` : '';
  const appSel = (o, kind, key) => { const v = o&&(o.app===true||o.app===false)? (o.app?'Y':'N') : ''; return `<select class="in" ${dis} data-${kind}="${key}" data-k="app" style="width:80px"><option value="" ${v===''?'selected':''}>Default</option><option value="Y" ${v==='Y'?'selected':''}>Yes</option><option value="N" ${v==='N'?'selected':''}>No</option></select>`; };
  const logs = S.log.filter(l=>l.itemId===it.id).sort((a,b)=>a.date<b.date?1:-1);
  const eddAssessment=r.eddVariance==null?'Enter production start and cycle time to compare with the vendor EDD.':r.eddVariance>0?`Cycle estimate is ${r.eddVariance} day(s) later than the vendor EDD.`:r.eddVariance<0?`Cycle estimate is ${Math.abs(r.eddVariance)} day(s) earlier than the vendor EDD.`:'Cycle estimate matches the vendor EDD.';
  let h = `<div class="scrim" data-act="closeDr"></div><div class="drawer"><div class="dh"><div class="ttl">#${it.no} · ${esc(it.desc||'New item')}${batchCount>1?` <span class="hint">PO item ${esc(it.poLineNo)} · Batch ${it.batchIndex||1} of ${batchCount}</span>`:''} ${stChip(r.status)}</div>
    <span class="hint">Plan ${pct0(r.planPct)} · Actual ${pct0(r.actPct)}</span><button class="btn sm" data-act="itemReport" title="Open a printable report for this item">Item report</button>${RO?'':`<button class="btn sm danger" data-act="delItem">Delete item</button>`}<button class="btn sm" data-act="closeDr">Close ✕</button></div><div class="db" id="drBody">
    <h4>Item details</h4><div class="form">
      ${inp('no','Sr. no.')}<label>PO item no.<input class="in" ${dis} ${it.docGroupId?'disabled':''} data-f="poLineNo" value="${esc(it.poLineNo||'')}">${it.docGroupId?'<span class="hint">Change this on the PO form to keep batches grouped.</span>':''}</label>${inp('tag','Tag / Equipment no.')}<label><input type="checkbox" ${it.bulkItem?'checked':''} ${dis} data-f="bulkItem"> Bulk item</label>${inp('desc','Description','','w2')}
      <label>Category<select class="in" ${dis} data-f="cat">${S.cats.map(c=>`<option value="${c.id}" ${it.cat===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
      <label>Material<select class="in" ${dis} data-f="mat"><option value="">—</option>${MATERIALS.map(m=>`<option ${it.mat===m?'selected':''}>${m}</option>`).join('')}</select></label>${inp('grade','Grade')}${inp('maxThickness','Max thickness (mm)','number')}${inp('unitRate','Unit rate','number')}
      <label class="w2">Project<select class="in" ${dis} data-f="projectId">${S.projects.map(p=>`<option value="${p.id}" ${it.projectId===p.id?'selected':''}>${esc((clientOfProj(p)||{}).name||'')} – ${esc(p.name)}</option>`).join('')}</select></label>
      <label class="w2">Purchase order<select class="in" ${dis} data-f="poId"><option value="">— not linked —</option>${S.pos.filter(o=>o.projectId===it.projectId).map(o=>`<option value="${o.id}" ${it.poId===o.id?'selected':''}>${esc(o.poNo)} – ${esc(o.vendor)}${o.cdd?' – CDD '+fd(o.cdd):''}</option>`).join('')}</select></label>
       ${inh('vendor','Vendor')}${subvendorSelect}${inp('subvendor','Sub-vendor')}${inp('subvendorContact','Sub-vendor contact')}${inp('subvendorPhone','Sub-vendor phone')}${inp('subvendorEmail','Sub-vendor email')}${inh('po','PO no.')}
      ${inh('poDate','PO date (DD-MM-YYYY)','date')}${inh('cdd','CDD (contractual delivery, DD-MM-YYYY)','date')}${inh('edd','Vendor EDD (DD-MM-YYYY)','date')}${inp('priority','Priority')}
      <label>Batch ordered quantity<input class="in" ${dis} type="number" min="0" step="any" data-f="qty" value="${esc(it.qty??'')}"></label>${qtyInp('manufacturedQty','Manufactured complete qty')}${qtyRead('Manufacturing balance',quantityWithUnit(it,r.manufacturingBalance))}${qtyInp('deliveredQty','Delivered qty')}${qtyRead('Delivery balance',quantityWithUnit(it,r.deliveryBalance))}${qtyRead('Manufacturing quantity status',r.manufacturingStatus.label)}${qtyRead('Delivery status',r.deliveryStatus.label)}${inp('uom','UoM')}${inp('weight','Weightage','number')}
      ${qtyInp('cycleDays','Manufacturing cycle (calendar days)')}<label>Production start<input class="in" ${dis} type="date" data-f="productionStart" value="${esc(it.productionStart||'')}"></label><label>Cycle-time achievable EDD<input class="in" readonly type="date" value="${esc(r.cycleEdd)}"><span class="hint">Production start + manufacturing cycle</span></label><div class="hint w4 ${r.eddVariance>0?'var-neg':r.eddVariance<0?'var-pos':''}">${esc(eddAssessment)}${it.deliveryQtyTracked===false?` Legacy partial supply status (${esc(it.supplyStatus)}); enter the delivered quantity to calculate delivery status and balance.`:''}</div>
      <label class="w4">Remarks<textarea class="in" ${dis} data-f="remarks">${esc(it.remarks)}</textarea></label>
      <label class="w2"><input type="checkbox" ${it.proceedAtVendorRisk?'checked':''} ${dis} data-f="proceedAtVendorRisk"> Proceed at vendor's risk</label><label class="w2">Vendor risk reason<input class="in" ${dis} data-f="proceedReason" value="${esc(it.proceedReason||'')}"></label>
    </div>
    <h4 id="sec-curve">Item S-curve – planned vs actual</h4>
    ${(()=>{ const svg=itemCurveSVG(r,1000,270,false); return svg? legendHTML + `<div class="chartwrap" style="border:1px solid var(--line);border-radius:8px;padding:6px">${svg}</div>` : '<div class="empty">The planned curve appears once the item has a PO date and CDD.</div>'; })()}
    <h4 id="sec-docs">Pre-fabrication documents &amp; revisions (R0, R1, R2 …)</h4>
    <p class="hint" style="margin:-4px 0 8px">Each submission is one revision row. When a document comes back <b>RS</b> (revise &amp; resubmit) or <b>RJ</b> (rejected), click <b>+ R1</b> / <b>+ R2</b> … and enter the re-submission date. The latest revision decides the status.${batchCount>1?` Documents and revisions are shared by all ${batchCount} batches of PO item ${esc(it.poLineNo)}.`:''}</p>
    <div class="tw"><table class="t">
    <tr><th>Document</th><th>Applicable</th><th>Doc no.</th><th>Plan R0 submit</th><th>Current</th><th class="num">Vendor delay</th><th class="num">Review delay</th><th></th></tr>
    ${r.docs.map(d=>{ const o=itemDocs(it)[d.dt.id]||{}; const k=d.dt.id; const off=!d.app; const revs=o.revs||[];
      const main = `<tr class="docmain${off?' off':''}"><td title="${esc(d.dt.ref||'')}"><b>${esc(d.dt.name)}</b>${d.dt.custom?' '+chip('c-info','item-specific'):''}<div class="hint">${esc(d.dt.ref||'')}</div></td>
        <td>${d.dt.custom? (RO?'':`<button class="btn sm danger" data-delx="doc|${k}">Remove</button>`) : appSel(o,'doc',k)}</td>
        <td><input class="in" ${dis} data-doc="${k}" data-k="no" value="${esc(o.no)}" style="width:120px"></td>
        <td><input class="in ${d.planSubAuto?'auto':''}" ${baselineFrozen?'readonly':''} ${dis} type="date" data-doc="${k}" data-k="plan" value="${esc(o.plan||iso(d.planSub))}"><div class="hint">${d.planSubAuto&&d.planSub!=null?'auto '+fd(d.planSub):''}${o.baseR0?` · Baseline 🔒 ${fd(o.baseR0)}`:''}${baselineFrozen?` · <button class="btn sm" type="button" onclick="requestPlanChange('${it.id}','doc:${k}','${esc(o.plan||o.baseR0||iso(d.planSub))}')">Request change</button>`:''}</div></td>
        <td>${docChip(d)}${d.overdueResub?`<div class="hint var-neg">re-submission due ${fd(d.resubDue)}</div>`:''}</td>
        <td class="num">${d.app&&d.vDelay?d.vDelay+' d':''}</td><td class="num">${d.app&&d.rDelay?d.rDelay+' d':''}</td>
        <td>${RO||off?'':`<button class="btn sm pri" data-addrev="${k}" title="Add the next submission">+ R${revs.length}</button>`}</td></tr>`;
      const rv = (!off && revs.length) ? `<tr class="revhead"><td></td><td class="hint">Revision</td><td class="hint">Submitted</td><td class="hint">Returned</td><td class="hint">Return code</td><td class="hint">Comments / transmittal ref.</td><td class="hint">Document files</td><td></td></tr>` + revs.map((x,i)=>{
          const ta = x.sub&&x.ret ? dn(x.ret)-dn(x.sub) : null;
          return `<tr class="revrow"><td></td><td><b>R${i}</b>${ta!=null?`<div class="hint">${ta} d review</div>`:''}</td>
          <td><input class="in" ${dis} type="date" data-rev="${k}|${i}" data-k="sub" value="${esc(x.sub||'')}"></td>
          <td><input class="in" ${dis} type="date" data-rev="${k}|${i}" data-k="ret" value="${esc(x.ret||'')}"></td>
          <td><select class="in" ${dis} data-rev="${k}|${i}" data-k="code" style="width:178px">${REV_CODES.map(c=>`<option value="${c.id}" ${(x.code||'')===c.id?'selected':''}>${c.label}</option>`).join('')}</select><select class="in" ${dis} data-rev="${k}|${i}" data-k="reason" title="Who caused this revision"><option value="vendor" ${x.reason!=='client'?'selected':''}>Vendor / normal</option><option value="client" ${x.reason==='client'?'selected':''}>Client scope change</option></select></td>
          <td><input class="in" ${dis} data-rev="${k}|${i}" data-k="cmt" value="${esc(x.cmt||'')}" placeholder="e.g. TR-045; 6 comments"><div class="hint">Review due ${fd(x.reviewDue)}</div><div class="hint">Next due ${fd(x.resubDue)}</div><label class="hint">Vendor committed<input class="in" ${dis} ${x.vendorCommit?'readonly':''} type="date" data-rev="${k}|${i}" data-k="vendorCommit" value="${esc(x.vendorCommit||'')}"></label><button class="btn sm" type="button" data-comments="${it.id}|${k}|${i}">Comments (${(x.comments||[]).filter(c=>c.status==='Open').length})</button></td>
          <td>${fileChips(k,i,x)}</td>
          <td>${RO?'':`<button class="btn sm danger" data-delrev="${k}|${i}" title="Delete this revision">✕</button>`}</td></tr>`; }).join('') : '';
      return main + rv; }).join('')}</table></div>
    ${RO?'':`<div class="addbox"><b>Add a document to this item</b>
      <input class="in" id="xdName" placeholder="Document name, e.g. Rubber Lining Procedure" style="max-width:280px">
      <input class="in" id="xdRef" placeholder="Code / spec reference (optional)" style="max-width:220px">
      <label class="hint">Plan submit (days from PO) <input class="in" id="xdDays" type="number" value="14" style="width:60px"></label>
      ${scopeSel('xdScope', it)}<button class="btn" data-act="addXdoc">+ Add document</button></div>`}

    <h4 id="sec-stg">Fabrication stages – raw material to dispatch</h4>
     <p class="hint" style="margin:-4px 0 8px">Planned and actual dates can be entered manually for each stage. Blank planned dates continue to use the calculated timeline.</p>
     ${RO?'':`<div class="addbox" style="margin:0 0 8px"><span class="hint">Change any stage for this item: switch it off, set its own weight or timeline %, or add new stages below. Shares are re-scaled so the item always totals 100%.</span>
      <button class="btn sm" data-act="stgReset">Reset to standard</button>
      <span class="hint">copy this item's stages &amp; weights to</span><select class="in" id="cpScope" style="width:auto"><option value="cat">all items in “${esc(catOf(it.cat).name)}”</option>${it.poId?`<option value="po">all items on this PO</option>`:''}<option value="proj">all items in this project</option>${UI.sel.size?`<option value="sel">${UI.sel.size} selected items</option>`:''}</select><button class="btn sm" data-act="stgCopy">Copy</button></div>`}
    <div class="tw"><table class="t"><tr><th>Stage</th><th>In this item</th><th>ITP point</th><th class="num">Weight</th><th class="num">Share</th><th class="num">Timeline %</th><th>Planned</th><th>Actual completion</th><th>Status</th></tr>
    ${r.stg.map(x=>{ const o=it.stg[x.s.id]||{}; const k=x.s.id; const off=!x.app;
      const nameCell = x.s.custom ? `<input class="in" ${dis} data-xstg="${k}" data-k="name" value="${esc(x.s.name)}" style="font-weight:600"> ${chip('c-info','item-specific')}` : `<b>${esc(x.s.name)}</b>`;
      const inc = x.s.id==='PO' ? '<span class="hint">always</span>' : x.s.custom ? (RO?'':`<button class="btn sm danger" data-delx="stg|${k}">Delete</button>`) : stgSel(o,k);
      const wIn = x.s.custom ? `<input class="in" ${dis} type="number" min="0" data-xstg="${k}" data-k="weight" value="${x.s.weight}" style="width:62px;text-align:right">`
                             : `<input class="in ${x.wOver?'':'auto'}" ${dis} type="number" min="0" data-stg="${k}" data-k="w" value="${x.wOver?esc(o.w):''}" placeholder="${x.s.weight}" style="width:62px;text-align:right" title="Standard ${x.s.weight}. Leave blank to use the standard weight.">`;
      const pIn = x.s.custom ? `<input class="in" ${dis} type="number" min="0" max="100" data-xstg="${k}" data-k="pct" value="${x.s.pct}" style="width:62px;text-align:right">`
                             : `<input class="in ${x.pctOver?'':'auto'}" ${dis} type="number" min="0" max="100" data-stg="${k}" data-k="pct" value="${x.pctOver?esc(o.pct):''}" placeholder="${x.s.pct}" style="width:62px;text-align:right" title="Standard ${x.s.pct}% of lead time. Leave blank to use the standard.">`;
      return `<tr${off?' style="opacity:.55"':''}><td>${nameCell}</td><td>${inc}</td><td><select class="in" ${dis} data-itp="${k}" style="width:90px"><option value="" ${!it.itp||!it.itp[k]?'selected':''}>None</option>${['H','W','R'].map(value=>`<option value="${value}" ${it.itp&&it.itp[k]===value?'selected':''}>${value}</option>`).join('')}</select></td><td class="num">${x.s.id==='PO'&&!x.s.custom? wIn : wIn}</td><td class="num">${x.app?pct0(x.w):''}</td><td class="num">${pIn}</td>
      <td><input class="in ${x.planAuto?'auto':''}" ${baselineFrozen?'readonly':''} ${dis} type="date" data-stg="${k}" data-k="plan" value="${esc(o.plan||iso(x.plan))}"><div class="hint">${x.planAuto&&x.plan!=null?'auto '+fd(x.plan):''}${o.basePlan?` · Baseline 🔒 ${fd(o.basePlan)}`:''}${baselineFrozen?` · <button class="btn sm" type="button" onclick="requestPlanChange('${it.id}','stage:${k}','${esc(o.plan||o.basePlan||iso(x.plan))}')">Request change</button>`:''}</div></td>
      <td>${x.s.id==='PO'?`<span class="hint">= PO date</span>`:`<input class="in" ${dis} type="date" data-stg="${k}" data-k="act" value="${esc(o.act||'')}">${x.actAuto?`<div class="hint">auto ${fd(x.act)} (all documents approved)</div>`:''}`}</td>
      <td>${stageCell(x)}</td></tr>`; }).join('')}
    <tr><td colspan="2" class="hint">Total of included stages</td><td class="num"><b>${r.apps.reduce((a,x)=>a+x.rawW,0)}</b></td><td class="num"><b>100%</b></td><td colspan="4"></td></tr></table></div>
    ${RO?'':`<div class="addbox"><b>Add a manufacturing stage to this item</b>
      <input class="in" id="xsName" placeholder="Stage name, e.g. Rubber lining & spark test" style="max-width:260px">
      <label class="hint">after <select class="in" id="xsAfter" style="width:auto">${S.stages.map(st=>`<option value="${st.id}" ${st.id==='SURF'?'selected':''}>${esc(st.name)}</option>`).join('')}</select></label>
      <label class="hint">weight % <input class="in" id="xsW" type="number" value="5" style="width:60px"></label>
      <label class="hint">timeline % <input class="in" id="xsPct" type="number" placeholder="auto" style="width:60px"></label>
      ${scopeSel('xsScope', it)}<button class="btn" data-act="addXstg">+ Add stage</button></div>`}
    <div class="form" style="margin-top:10px"><label class="w2">Current stage in progress<select class="in" ${dis} data-cur="stage"><option value="">—</option>${r.apps.filter(x=>!x.done && (x.s.id!=='DSP'||r.docsApproved)).map(x=>`<option value="${x.s.id}" ${it.cur.stage===x.s.id?'selected':''}>${esc(x.s.name)}</option>`).join('')}</select></label>
      <label>% of that stage done<input class="in" ${dis} type="number" min="0" max="100" data-cur="pct" value="${esc(it.cur.pct||0)}"></label><div class="hint" style="align-self:end">Counts only while that stage is the current one.</div></div>
    <h4>History</h4>
    ${(S.audit||[]).filter(entry=>String(entry.field||'').includes(`items`)||String(entry.recordId||'')===it.id).slice().reverse().slice(0,100).map(entry=>`<div class="hint">${esc(entry.at)} · ${esc(entry.user)} · ${esc(entry.field)}: ${esc(JSON.stringify(entry.oldValue))} → ${esc(JSON.stringify(entry.newValue))}</div>`).join('')||'<p class="hint">No recorded changes yet.</p>'}
    <h4>EDD history &amp; forecast</h4>
    <div class="hint">Forecast dispatch date: <b>${esc(fd(r.forecast))}</b></div>
    ${(it.eddHistory||[]).length?`<div class="tw"><table class="t"><tr><th>Date</th><th>Reason</th><th>Source</th><th>Entered by</th><th>Entered</th></tr>${it.eddHistory.slice().reverse().map(entry=>`<tr><td>${fd(entry.date)}</td><td>${esc(entry.reason)}</td><td>${esc(entry.source)}</td><td>${esc(entry.enteredBy)}</td><td>${esc(entry.enteredAt?entry.enteredAt.slice(0,10):'')}</td></tr>`).join('')}</table></div>`:'<p class="hint">No EDD changes recorded.</p>'}
    <h4>Sub-orders</h4>
    ${RO?'':`<div class="form">
      <label>Sub-vendor<input class="in" id="subOrderVendor"></label><label>Sub-PO no.<input class="in" id="subOrderNo"></label>
      <label>Description<input class="in" id="subOrderDesc"></label><label>Sub-PO date<input class="in" type="date" id="subOrderPoDate"></label>
      <label>Expected date<input class="in" type="date" id="subOrderExpected"></label><label>Received date<input class="in" type="date" id="subOrderReceived"></label>
      <label>MTC reviewed<select class="in" id="subOrderMtc"><option>No</option><option>Yes</option></select></label><label>Heat no.<input class="in" id="subOrderHeat"></label>
      <label>Status<select class="in" id="subOrderStatus"><option>Ordered</option><option>Received</option><option>Rejected</option></select></label>
      <label class="w2">Remarks<input class="in" id="subOrderRemarks"></label><label><button class="btn pri" data-act="addSubOrder">Add sub-order</button></label>
    </div>`}
    ${(it.subOrders||[]).length?`<div class="tw"><table class="t"><tr><th>Sub-vendor</th><th>Sub-PO</th><th>Description</th><th>Expected</th><th>Received</th><th>MTC</th><th>Heat no.</th><th>Status</th>${RO?'':'<th></th>'}</tr>${it.subOrders.map((sub,index)=>`<tr><td>${esc(sub.subVendor)}</td><td>${esc(sub.subPoNo)}</td><td>${esc(sub.description)}</td><td>${fd(sub.expectedDate)}</td><td>${fd(sub.receivedDate)}</td><td>${esc(sub.mtcReviewed)}</td><td>${esc(sub.heatNo)}</td><td>${esc(sub.status)}</td>${RO?'':`<td><button class="btn sm" data-act="editSubOrder" data-suborder="${index}">Edit</button></td>`}</tr>`).join('')}</table></div>`:'<p class="hint">No sub-orders recorded.</p>'}
    <h4>Dispatches</h4>
    ${RO?'':`<div class="form">
      <label>Dispatch date<input class="in" type="date" id="dispatchDate"></label>
      <label>Quantity<input class="in" type="number" min="0" id="dispatchQty"></label>
      <label>Invoice no.<input class="in" id="dispatchInvoice"></label>
      <label>LR / AWB no.<input class="in" id="dispatchLr"></label>
      <label>Transporter<input class="in" id="dispatchTransporter"></label>
      <label>E-way bill no.<input class="in" id="dispatchEway"></label>
      <label>Packages<input class="in" id="dispatchPackages"></label>
      <label class="w2">Remarks<input class="in" id="dispatchRemarks"></label>
      <label><button class="btn pri" data-act="addDispatch">Add dispatch</button></label>
    </div>`}
    ${(it.dispatches||[]).length?`<div class="tw"><table class="t"><tr><th>Date</th><th>Qty</th><th>Invoice</th><th>LR / AWB</th><th>Transporter</th><th>E-way bill</th><th>Packages</th><th>Remarks</th></tr>${it.dispatches.map(d=>`<tr><td>${fd(d.date)}</td><td>${esc(d.qty)}</td><td>${esc(d.invoiceNo)}</td><td>${esc(d.lrAwbNo)}</td><td>${esc(d.transporter)}</td><td>${esc(d.ewayBillNo)}</td><td>${esc(d.packages)}</td><td class="wrap">${esc(d.remarks)}</td></tr>`).join('')}</table></div>`:'<p class="hint">No dispatches recorded.</p>'}
    <h4>Expediting updates for this item</h4>
    ${RO?'':`<div class="form"><label>Date<input class="in" type="date" id="dlDate" value="${iso(R)}"></label><label>Action by<select class="in" id="dlBy"><option>Vendor</option><option>DYC</option><option>Client</option><option>TPI</option><option>Sub-vendor</option></select></label><label class="w2">Next action<input class="in" id="dlNext"></label><label class="w4">Update<textarea class="in" id="dlText"></textarea></label><label>Target date<input class="in" type="date" id="dlTarget"></label><label>&nbsp;<button class="btn pri" data-act="drLogAdd">Add update</button></label></div>`}
    ${logs.length?`<div class="tw" style="margin-top:8px"><table class="t"><tr><th>Date</th><th>Update</th><th>By</th><th>Next action</th><th>Target</th></tr>${logs.map(l=>`<tr><td>${fd(l.date)}</td><td class="wrap">${esc(l.text)}</td><td>${esc(l.by)}</td><td class="wrap">${esc(l.next)}</td><td>${fd(l.target)}</td></tr>`).join('')}</table></div>`:'<p class="hint">No updates yet.</p>'}
  </div></div>`;
  const prevScroll = $('#drBody') ? $('#drBody').scrollTop : 0;
  $('#layer').innerHTML = h;
  const body = $('#drBody');
  if(sec){ const el = $('#sec-'+sec); if(el) body.scrollTop = el.offsetTop - 10; } else body.scrollTop = prevScroll;
}

function scopeSel(id, it){
  const n = S.items.filter(x=>x.cat===it.cat).length;
  const grouped=it.docGroupId?S.items.filter(x=>x.docGroupId===it.docGroupId).length:0;
  return `<label class="hint">add to <select class="in" id="${id}" style="width:auto">${grouped>1?`<option value="line" selected>all ${grouped} batches of PO item ${esc(it.poLineNo)}</option>`:''}<option value="item" ${grouped<=1?'selected':''}>this item only</option><option value="cat">all ${n} items in “${esc(catOf(it.cat).name)}”</option>${UI.sel.size?`<option value="sel">${UI.sel.size} selected items</option>`:''}</select></label>`;
}
function stgSel(o,k){ const v = o&&(o.app===true||o.app===false)? (o.app?'Y':'N') : ''; return `<select class="in" ${RO?'disabled':''} data-stg="${k}" data-k="app" style="width:118px"><option value="" ${v===''?'selected':''}>Standard rule</option><option value="Y" ${v==='Y'?'selected':''}>Include</option><option value="N" ${v==='N'?'selected':''}>Remove</option></select>`; }
/* ---------- Modals / toast ---------- */
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(), 2600); }
function reportClientError(message){
  const text = String(message||'Something went wrong.');
  console.error(text);
  if(document.body && document.body.dataset.errorToast!=='1'){
    document.body.dataset.errorToast='1';
    toast(text);
    setTimeout(()=>{ if(document.body) delete document.body.dataset.errorToast; },3000);
  }
}
window.addEventListener('error', e=>{ if(e.error) reportClientError(e.error.message||e.message); });
window.addEventListener('unhandledrejection', e=>{ reportClientError(e.reason && e.reason.message ? e.reason.message : 'An action could not be completed.'); });
function modal(html){ $('#layer').innerHTML = `<div class="modscrim" data-act="closeModal"></div><div class="modal">${html}</div>`; }
function pasteModal(){
  modal(`<h3>Paste items from Excel</h3><p class="hint">Copy rows from Excel and paste below (no header row). Column order:<br><b>Description · Tag · Material (CS/SS/LAS/Other) · Vendor · PO No. · PO date · CDD · Qty · UoM</b><br>Only Description is required. Category is guessed from the description and can be changed later. Dates like 13-01-2026, 13.01.2026, 13-Jan-26 or 2026-01-13 are accepted.</p>
   <div class="form" style="grid-template-columns:1fr 1fr;margin-bottom:8px"><label>Add to project<select class="in" id="pasteProj">${S.projects.filter(p=>!UI.cClient||p.clientId===UI.cClient).map(p=>`<option value="${p.id}" ${UI.cProject===p.id?'selected':''}>${esc((clientOfProj(p)||{}).name||'')} – ${esc(p.name)}</option>`).join('')}</select></label>
   <label>Link to PO (optional)<select class="in" id="pastePo"><option value="">— none —</option>${S.pos.filter(o=>!UI.cProject||o.projectId===UI.cProject).map(o=>`<option value="${o.id}">${esc(o.poNo)} – ${esc(o.vendor)}</option>`).join('')}</select></label></div>
   <textarea class="in" id="pasteBox" style="min-height:220px;font-family:Consolas,monospace;font-size:12px"></textarea>
   <div class="btngrp" style="margin-top:10px"><button class="btn pri" data-act="pasteGo">Add items</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}

/* ===================== Clients, projects & purchase orders ===================== */
const ORG_FIELDS = {
  client:[['name','Client name','',1],['code','Short code'],['contact','Contact person'],['email','Email'],['phone','Phone'],['address','Address','w2'],['notes','Notes','w4','','textarea']],
  project:[['clientId','Client','','','client'],['name','Project name','w2',1],['ref','Client PO / contract ref.'],['location','Location / site'],['expeditor','Expeditor(s)','','','expeditor'],['status','Status','','','status'],['start','Start date','','','date'],['notes','Notes','w4','','textarea']],
  po:[['projectId','Project','w2','','project'],['poNo','PO number','',1],['vendor','Vendor',''],['contact','Vendor contact person'],['phone','Vendor phone'],['email','Vendor email'],['poDate','PO date (DD-MM-YYYY)','','','date'],['cdd','CDD (contractual delivery, DD-MM-YYYY)','','','date'],['edd','Vendor EDD (DD-MM-YYYY)','','','date'],['value','PO value','','','number'],['currency','Currency'],['remarks','Remarks','w4','','textarea']]
};
const orgList = kind => kind==='client'? S.clients : kind==='project'? S.projects : S.pos;
function orgForm(kind, id){
  const L = orgList(kind); const o = id ? L.find(x=>x.id===id) : null;
  const def = kind==='project' ? {clientId: UI.cClient || (S.clients[0]||{}).id, status:'Active'} : kind==='po' ? {projectId: UI.cProject || (S.projects.find(p=>!UI.cClient||p.clientId===UI.cClient)||{}).id, currency:'INR'} : {};
  const v = Object.assign({}, def, o||{});
  const projectLocked = kind==='po' && !!id && S.items.some(item=>item.poId===id);
  const title = (o?'Edit ':'Add ') + ({client:'client', project:'project', po:'purchase order'}[kind]);
  const field = ([k,l,cls,req,type]) => {
    let ctl;
    if(type==='client') ctl = `<select class="in" data-of="${k}">${S.clients.map(c=>`<option value="${c.id}" ${v[k]===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`;
    else if(type==='expeditor') ctl = `<select class="in" data-of="${k}"><option value="">—</option>${(ACCOUNT_CACHE||[]).filter(user=>user.role==='expeditor').map(user=>`<option value="${esc(user.name)}" ${v[k]===user.name?'selected':''}>${esc(user.name)}</option>`).join('')}</select>`;
    else if(type==='project') ctl = `<select class="in" data-of="${k}" ${projectLocked?'disabled':''}>${S.projects.map(p=>`<option value="${p.id}" ${v[k]===p.id?'selected':''}>${esc((clientOfProj(p)||{}).name||'')} – ${esc(p.name)}</option>`).join('')}</select>`;
    else if(type==='status') ctl = `<select class="in" data-of="${k}">${['Active','On hold','Completed','Cancelled'].map(x=>`<option ${v[k]===x?'selected':''}>${x}</option>`).join('')}</select>`;
    else if(type==='textarea') ctl = `<textarea class="in" data-of="${k}">${esc(v[k]||'')}</textarea>`;
    else ctl = `<input class="in" data-of="${k}" ${type?`type="${type}"`:''} value="${esc(v[k]||'')}">`;
    return `<label class="${cls||''}">${l}${req?' *':''}${ctl}</label>`;
  };
  let extra='';
  if(kind==='po'){
    const n=o?S.items.filter(i=>i.poId===o.id).length:0;
    extra=`<p class="hint">${n} quantity batch(es) linked. Enter each PO item number once and split its total into batches below. Documents are shared by all batches under the same PO item number. Vendor, PO number, PO date, CDD and vendor EDD flow to linked batches unless a batch has its own value.${projectLocked?' The project cannot be changed while batches are linked.':''}</p>`;
  }
  const poLines=kind==='po'?poLinesEditor(id):'';
  const subvendorEditor=kind==='po'?`<section class="subvendor-editor">
    <div class="subvendor-head"><div><h4>Sub-vendor details</h4><div class="hint">Add one or more sub-vendors associated with this purchase order.</div></div><button class="btn sm" type="button" data-subvendor-add>+ Add sub-vendor</button></div>
    <div class="subvendor-rows" id="subvendorRows">${(o&&Array.isArray(o.subvendors)?o.subvendors:[]).map(subvendorRow).join('')||'<div class="subvendor-empty hint">No sub-vendors added yet.</div>'}</div>
  </section>`:'';
  if(kind==='project' && !S.clients.length){ modal(`<h3>Add a client first</h3><p>Projects belong to a client.</p><div class="btngrp"><button class="btn pri" data-orgnew="client">+ Add client</button><button class="btn" data-act="closeModal">Cancel</button></div>`); return; }
  if(kind==='po' && !S.projects.length){ modal(`<h3>Add a project first</h3><p>Purchase orders belong to a project.</p><div class="btngrp"><button class="btn pri" data-orgnew="project">+ Add project</button><button class="btn" data-act="closeModal">Cancel</button></div>`); return; }
  modal(`<h3>${title}</h3><div class="form" id="orgForm">${ORG_FIELDS[kind].map(field).join('')}</div>${extra}${poLines}${subvendorEditor}
    <div class="btngrp" style="margin-top:12px"><button class="btn pri" data-orgsave="${kind}|${id||''}">Save</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
function subvendorRow(value){
  const sv=value||{};
  return `<div class="subvendor-row" data-subvendor-row data-id="${esc(sv.id||'')}">
    <label>Business name<input class="in sv-name" value="${esc(sv.name||'')}" autocomplete="organization"></label>
    <label>Contact person<input class="in sv-contact" value="${esc(sv.contact||'')}" autocomplete="name"></label>
    <label>Phone<input class="in sv-phone" type="tel" value="${esc(sv.phone||'')}" autocomplete="tel"></label>
    <label>Email<input class="in sv-email" type="email" value="${esc(sv.email||'')}" autocomplete="email"></label>
    <label class="sv-notes">Notes<input class="in sv-notes-value" value="${esc(sv.notes||'')}" aria-label="Sub-vendor notes"></label>
    <button class="btn sm danger subvendor-remove" type="button" data-subvendor-remove aria-label="Remove sub-vendor">Remove</button>
  </div>`;
}
function poLinesFor(poId, previous){
  if(previous) return previous;
  const groups=new Map();
  S.items.filter(item=>item.poId===poId).forEach(item=>{
    const itemNo=String(item.poLineNo||'').trim();
    const key=itemNo?'no:'+itemNo.toLowerCase():'item:'+item.id;
    if(!groups.has(key)) groups.set(key,{lineId:item.docGroupId||'',originalNo:itemNo,itemNo,description:item.desc||'',batches:[]});
    const group=groups.get(key);
    if(!group.lineId&&item.docGroupId) group.lineId=item.docGroupId;
    group.batches.push({itemId:item.id,qty:item.qty,tag:item.tag||'',manufacturedQty:item.manufacturedQty,deliveredQty:item.deliveredQty,deliveryQtyTracked:item.deliveryQtyTracked,batchIndex:Number(item.batchIndex)||0});
  });
  return [...groups.values()].map(group=>{
    group.batches.sort((a,b)=>(a.batchIndex||Infinity)-(b.batchIndex||Infinity));
    return group;
  });
}
function poBatchRow(batch,index){
  return `<div class="po-batch-row" data-po-batch data-item-id="${esc(batch.itemId||'')}" data-po-batch-manufactured="${esc(batch.manufacturedQty??0)}" data-po-batch-delivered="${esc(batch.deliveredQty??0)}" data-po-batch-tracked="${batch.deliveryQtyTracked===false?'N':'Y'}"><span class="po-batch-label">Batch ${index+1}</span><label>Quantity<input class="in" type="number" min="0" step="any" data-po-batch-qty value="${esc(batch.qty??'')}" aria-label="Batch quantity"></label><label>Tag / serial no.<input class="in" data-po-batch-tag value="${esc(batch.tag||'')}" placeholder="Optional" aria-label="Batch tag or serial number"></label><button class="btn sm danger" type="button" data-po-batch-remove>Remove</button></div>`;
}
function poLineRow(group){
  const batches=group.batches||[];
  const ordered=batches.reduce((sum,batch)=>sum+(quantityNumber(batch.qty)||0),0);
  const manufactured=batches.reduce((sum,batch)=>sum+(quantityNumber(batch.manufacturedQty)||0),0);
  const delivered=batches.reduce((sum,batch)=>sum+(quantityNumber(batch.deliveredQty)||0),0);
  const deliveryTracked=batches.every(batch=>batch.deliveryQtyTracked!==false);
  const deliveryBalance=deliveryTracked?Math.max(0,ordered-delivered):null;
  return `<section class="po-line-group" data-po-line data-line-id="${esc(group.lineId||'')}" data-old-no="${esc(group.originalNo||'')}"><div class="po-line-head"><label>PO item no.<input class="in" data-po-line-no value="${esc(group.itemNo||'')}" placeholder="Enter item number" aria-label="PO item number"></label><label class="po-line-description">Description<input class="in" data-po-line-description value="${esc(group.description||'')}" placeholder="Optional"></label><div class="po-line-total">Ordered <b data-po-line-total>${formatQuantity(ordered)}</b><div class="hint">Manufacturing balance <span data-po-line-mfg-balance>${formatQuantity(Math.max(0,ordered-manufactured))}</span> · Delivery balance <span data-po-line-delivery-balance>${formatQuantity(deliveryBalance)}</span></div></div><button class="btn sm danger" type="button" data-po-line-remove>Remove item no.</button></div><div class="po-batches">${batches.map(poBatchRow).join('')}</div><button class="btn sm" type="button" data-po-batch-add>+ Add quantity batch</button></section>`;
}
function renderPoLines(previous){
  const lines=previous||[];
  return lines.length?lines.map(poLineRow).join(''):'<p class="hint" data-po-lines-empty>No PO item numbers entered yet.</p>';
}
function freezePoBaseline(poId){
  const po=S.pos.find(record=>record.id===poId);
  if(!po||!po.poDate||!po.cdd){ toast('Enter PO date and CDD before freezing the baseline.'); return; }
  S.items.filter(item=>item.poId===poId).forEach(item=>{
    if(!String(item.desc||'').trim()){ toast(`Item ${item.no} needs a description before baseline freeze.`); return; }
    if(!item.bulkItem&&!String(item.tag||'').trim()){ toast(`Item ${item.no} needs a tag or bulk item tick before baseline freeze.`); return; }
    if(!item.cat||!item.mat){ toast(`Item ${item.no} needs category and material before baseline freeze.`); return; }
    const r=computeItem(item);
    r.docs.forEach(doc=>{
      if(!doc.app) return;
      const store=itemDocs(item);
      store[doc.dt.id]=store[doc.dt.id]||{};
      store[doc.dt.id].baseR0=store[doc.dt.id].baseR0||iso(doc.planSub);
      store[doc.dt.id].baseAppr=store[doc.dt.id].baseAppr||iso(doc.planAppr);
    });
    r.stg.forEach(stage=>{
      if(!stage.app) return;
      item.stg[stage.s.id]=item.stg[stage.s.id]||{};
      item.stg[stage.s.id].basePlan=item.stg[stage.s.id].basePlan||iso(stage.planM);
    });
  });
  po.baselineFrozenAt=new Date().toISOString();
  po.baselineFrozenBy=ACTIVE_USER.name;
  save();
  render();
  toast('PO document and stage baseline frozen');
}
function requestPlanChange(itemId, docOrStage, oldDate){
  if(RO||!itemId)return;
  modal(`<h3>Request change of plan</h3><div class="form">
    <label>New date (DD-MM-YYYY)<input class="in" type="date" id="planNewDate" value="${esc(oldDate||'')}"></label>
    <label class="w4">Reason<textarea class="in" id="planReason" required></textarea></label>
  </div><div class="btngrp" style="margin-top:10px"><button class="btn pri" data-planrequest="${esc(itemId)}|${esc(docOrStage)}">Submit request</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
function poLinesEditor(poId){
  return `<section class="po-lines-editor"><div class="po-lines-heading"><div><h4>PO item quantities</h4><div class="hint">Each batch is tracked separately. Its documents are shared with other batches for this PO item number. Enter manufacturing and delivery quantities, production start and cycle time in the batch details.</div></div><button class="btn sm" type="button" data-po-line-add>+ Add PO item</button></div><div id="poLinesRows">${renderPoLines(poLinesFor(poId))}</div></section>`;
}
function readPoLines(){
  return [...document.querySelectorAll('#poLinesRows [data-po-line]')].map(line=>({
    lineId:line.dataset.lineId,
    originalNo:line.dataset.oldNo,
    itemNo:line.querySelector('[data-po-line-no]').value.trim(),
    description:line.querySelector('[data-po-line-description]').value.trim(),
    batches:[...line.querySelectorAll('[data-po-batch]')].map(batch=>({
      itemId:batch.dataset.itemId,
      qty:batch.querySelector('[data-po-batch-qty]').value,
      tag:batch.querySelector('[data-po-batch-tag]').value.trim()
    }))
  }));
}
function updatePoLineTotal(line){
  const batches=[...line.querySelectorAll('[data-po-batch]')];
  const total=batches.reduce((sum,batch)=>sum+(Number(batch.querySelector('[data-po-batch-qty]').value)||0),0);
  const manufactured=batches.reduce((sum,batch)=>sum+(Number(batch.dataset.poBatchManufactured)||0),0);
  const delivered=batches.reduce((sum,batch)=>sum+(Number(batch.dataset.poBatchDelivered)||0),0);
  const deliveryTracked=batches.every(batch=>batch.dataset.poBatchTracked!=='N');
  line.querySelector('[data-po-line-total]').textContent=formatQuantity(total);
  line.querySelector('[data-po-line-mfg-balance]').textContent=formatQuantity(Math.max(0,total-manufactured));
  line.querySelector('[data-po-line-delivery-balance]').textContent=formatQuantity(deliveryTracked?Math.max(0,total-delivered):null);
}
function savePoLines(po, lines){
  const selectedIds=new Set(lines.flatMap(line=>line.batches.map(batch=>batch.itemId).filter(Boolean)));
  lines.forEach(line=>{
    const oldNo=String(line.originalNo||'').trim().toLowerCase();
    const lineItemIds=new Set(line.batches.map(batch=>batch.itemId).filter(Boolean));
    const lineIds=new Set([line.lineId,...line.batches.map(batch=>{
      const item=S.items.find(value=>value.id===batch.itemId);
      return item&&item.docGroupId;
    })].filter(Boolean));
    const sourceItems=S.items.filter(item=>item.poId===po.id&&(
      lineItemIds.has(item.id)||lineIds.has(item.docGroupId)||
      (oldNo&&String(item.poLineNo||'').trim().toLowerCase()===oldNo)
    ));
    const groupId=line.lineId||sourceItems.find(item=>item.docGroupId)?.docGroupId||uid('DG');
    S.sharedDocs=S.sharedDocs||{};
    assignDocGroup(groupId,sourceItems);
    if(!S.sharedDocs[groupId]) S.sharedDocs[groupId]={};
    const xdocs=[...new Map(sourceItems.flatMap(item=>item.xdocs||[]).map(doc=>[doc.id,doc])).values()];
    const xstg=[...new Map(sourceItems.flatMap(item=>item.xstg||[]).map(stage=>[stage.id,stage])).values()];
    line.batches.forEach((batch,index)=>{
      let item=batch.itemId&&S.items.find(value=>value.id===batch.itemId);
      if(!item){
        item=newItem(S,{projectId:po.projectId,poId:po.id,poLineNo:line.itemNo,docGroupId:groupId,tag:batch.tag,bulkItem:!batch.tag,desc:line.description||`PO item ${line.itemNo}`,cat:guessCat(line.description||''),qty:batch.qty,supplyStatus:'Pending',xdocs:JSON.parse(JSON.stringify(xdocs)),xstg:JSON.parse(JSON.stringify(xstg))});
        S.items.push(item);
      }else{
        item.poId=po.id; item.projectId=po.projectId; item.poLineNo=line.itemNo; item.docGroupId=groupId; item.docs={};
        item.qty=batch.qty; item.tag=batch.tag; item.bulkItem=!batch.tag;
        item.xdocs=JSON.parse(JSON.stringify(xdocs)); item.xstg=JSON.parse(JSON.stringify(xstg));
        if(line.description){ item.desc=line.description; item.cat=guessCat(line.description); }
      }
      item.batchIndex=index+1;
      selectedIds.add(item.id);
    });
  });
  S.items.filter(item=>item.poId===po.id&&!selectedIds.has(item.id)).forEach(item=>{
    if(item.docGroupId&&S.items.some(sibling=>sibling!==item&&selectedIds.has(sibling.id)&&sibling.docGroupId===item.docGroupId)) assignDocGroup(uid('DG'),[item]);
    Object.keys(PO_MAP).forEach(key=>{ if(!item[key]) item[key]=po[PO_MAP[key]]||''; });
    item.poId='';
  });
}
async function orgSave(kind, id){
  const vals={}; document.querySelectorAll('#orgForm [data-of]').forEach(el=>vals[el.dataset.of]=el.value.trim());
  const saveButton=document.querySelector('#layer [data-orgsave]');
  if(kind==='client'){
    const normalized=name=>String(name||'').toLowerCase().replace(/[^a-z0-9]/g,'').replace(/pvt/g,'private').replace(/privateltd/g,'private');
    if(S.clients.some(client=>client.id!==id&&normalized(client.name)===normalized(vals.name))){ toast('This client already exists.'); return; }
  }
  const req = ORG_FIELDS[kind].filter(f=>f[3]).map(f=>f[0]);
  if(req.some(k=>!vals[k])){ toast('Please fill the required field(s) marked *'); return; }
  if(kind==='po' && !validDatePair(vals.poDate,vals.cdd)){ toast('CDD cannot be earlier than the PO date.'); return; }
  if(kind==='project'&&vals.status==='Completed'){
    const items=S.items.filter(item=>item.projectId===id);
    const incomplete=items.some(item=>dispatchDeliveredQty(item)<(quantityNumber(item.qty)||0));
    if(incomplete){ toast('Project cannot be completed while any item is not fully dispatched.'); return; }
  }
  if(vals.value!==undefined) vals.value = vals.value===''? '' : +vals.value;
  let poLines=[];
  if(kind==='po'){
    const enteredLines=readPoLines();
    const hasLineData=line=>!!(line.itemNo||line.description||line.batches.some(batch=>batch.itemId||batch.qty||batch.tag));
    if(enteredLines.some(line=>!line.itemNo&&hasLineData(line))){ toast('Enter a PO item number for each line or remove the empty line.'); return; }
    poLines=enteredLines.filter(hasLineData).map(line=>Object.assign({},line,{
      batches:line.batches.filter(batch=>batch.itemId||batch.qty||batch.tag).map(batch=>Object.assign({},batch,{qty:batch.qty===''?NaN:Number(batch.qty)}))
    }));
    if(new Set(poLines.map(line=>line.itemNo.toLowerCase())).size!==poLines.length){ toast('Each PO item number can be entered only once. Add its quantities as batches under that item number.'); return; }
    if(poLines.some(line=>!line.batches.length||line.batches.some(batch=>!Number.isFinite(batch.qty)||batch.qty<=0))){ toast('Enter a quantity greater than zero for every batch.'); return; }
    if(poLines.some(line=>{
      const tags=line.batches.map(batch=>batch.tag.toLowerCase()).filter(Boolean);
      return new Set(tags).size!==tags.length;
    })){ toast('Batch tag or serial numbers must be unique within each PO item number.'); return; }
    if(poLines.some(line=>line.batches.some(batch=>{
      if(!batch.itemId) return false;
      const item=S.items.find(value=>value.id===batch.itemId);
      return !item||item.projectId!==vals.projectId||item.poId!==id;
    }))){ toast('One or more quantity batches are no longer available for this PO. Refresh and try again.'); return; }
    if(poLines.some(line=>line.batches.some(batch=>{
      if(!batch.itemId) return false;
      const item=S.items.find(value=>value.id===batch.itemId);
      return item&&(batch.qty<(quantityNumber(item.manufacturedQty)||0)||batch.qty<(quantityNumber(item.deliveredQty)||0));
    }))){ toast('A batch quantity cannot be reduced below its manufactured or delivered quantity.'); return; }
    const rows=[...document.querySelectorAll('#subvendorRows [data-subvendor-row]')];
    const subvendors=rows.map(row=>({
      id:row.dataset.id||uid('SV'),
      name:row.querySelector('.sv-name').value.trim(),
      contact:row.querySelector('.sv-contact').value.trim(),
      phone:row.querySelector('.sv-phone').value.trim(),
      email:row.querySelector('.sv-email').value.trim(),
      notes:row.querySelector('.sv-notes-value').value.trim()
    }));
    if(subvendors.some(sv=>!sv.name&&(sv.contact||sv.phone||sv.email||sv.notes))){ toast('Enter a business name for each sub-vendor with other details.'); return; }
    if(rows.some(row=>!row.querySelector('.sv-email').checkValidity())){ toast('Enter a valid email address for each sub-vendor.'); return; }
    vals.subvendors=subvendors.filter(sv=>sv.name);
  }
  const L = orgList(kind);
  let savedId=id;
  let poRecord=null;
  if(id){ const existing=L.find(x=>x.id===id); const oldEdd=kind==='po'?existing.edd:''; const oldPoDate=kind==='po'?existing.poDate:''; const oldCdd=kind==='po'?existing.cdd:''; Object.assign(existing, vals); if(kind==='po'){ poRecord=existing; if(existing.baselineFrozenAt&&(oldPoDate!==vals.poDate||oldCdd!==vals.cdd)){ S.items.filter(item=>item.poId===id).forEach(item=>{ S.planChanges=S.planChanges||[]; S.planChanges.push({id:uid('PC'),itemId:item.id,poId:id,docOrStage:'poDate/cdd',oldDate:`${oldPoDate} / ${oldCdd}`,newDate:`${vals.poDate} / ${vals.cdd}`,reason:'PO date / CDD amended',requestedBy:ACTIVE_USER.name,requestedAt:new Date().toISOString(),status:'Pending',approvedBy:'',approvedAt:''}); }); Object.assign(existing,{poDate:oldPoDate,cdd:oldCdd}); } if(oldEdd!==vals.edd){ const reason=vals.eddReason||prompt('Enter the reason for changing Vendor EDD:'); if(!reason||!reason.trim()){ toast('Vendor EDD change requires a reason.'); Object.assign(existing,{edd:oldEdd}); return; } const source=prompt('EDD source (Vendor letter / Email / Call / Visit / Meeting):')||''; S.items.filter(item=>item.poId===id).forEach(item=>{ item.eddHistory=item.eddHistory||[]; item.eddHistory.push({date:vals.edd,reason:reason.trim(),source:source.trim(),enteredBy:ACTIVE_USER.name,enteredAt:new Date().toISOString()}); }); } } }
  else { const o = Object.assign({id:uid(kind==='client'?'C':kind==='project'?'J':'O')}, vals); savedId=o.id; if(kind==='client'&&!o.code){ const codes=S.clients.map(client=>Number(client.code)).filter(Number.isFinite); o.code=String(Math.max(1000,...codes)+1); } L.push(o); if(kind==='po') poRecord=o;
    if(kind==='client'){ UI.cClient=o.id; UI.cProject=''; } if(kind==='project'){ UI.cProject=o.id; UI.cClient=o.clientId; } }
  if(saveButton){ saveButton.dataset.orgsave=`${kind}|${savedId||''}`; saveButton.disabled=true; saveButton.textContent='Saving…'; }
  if(poRecord) savePoLines(poRecord,poLines);
  save();
  try{ await flushPendingSave(); $('#layer').innerHTML=''; render(); toast('Saved'); }
  catch(err){ if(saveButton){ saveButton.disabled=false; saveButton.textContent='Retry Save'; } renderBanners(); toast('Could not save changes: '+err.message); }
}
function removeTrackerRecords(itemIds, projectIds, poIds){
  const removedItems=new Set(itemIds), removedProjects=new Set(projectIds), removedPos=new Set(poIds);
  S.items=S.items.filter(item=>!removedItems.has(item.id));
  S.log=S.log.filter(record=>!removedItems.has(record.itemId)&&!removedProjects.has(record.projectId));
  S.inspections=S.inspections.filter(record=>!removedItems.has(record.itemId)&&!removedProjects.has(record.projectId));
  S.escalations=S.escalations.filter(record=>!removedItems.has(record.itemId)&&!removedProjects.has(record.projectId));
  S.planChanges=(S.planChanges||[]).filter(record=>!removedItems.has(record.itemId)&&!removedPos.has(record.poId));
  const liveGroups=new Set(S.items.map(item=>item.docGroupId).filter(Boolean));
  S.sharedDocs=Object.keys(S.sharedDocs||{}).reduce((groups,groupId)=>{
    if(liveGroups.has(groupId)) groups[groupId]=S.sharedDocs[groupId];
    return groups;
  },{});
}
function cacheCurrentState(){
  try{
    localStorage.setItem(LSKEY(),JSON.stringify(S));
    localStorage.setItem('dycexp:lastpid',S.pid);
    LAST_PERSISTED_AT=S.savedAt||0;
  }catch(err){ console.warn('Could not update the browser backup after reloading tracker data.',err); }
}
function restoreCurrentView(view){
  UI.cClient=view.client&&S.clients.some(client=>client.id===view.client)?view.client:'';
  UI.cProject=view.project&&S.projects.some(project=>project.id===view.project)?view.project:'';
  if(UI.cProject) UI.cClient=(S.projects.find(project=>project.id===UI.cProject)||{}).clientId||UI.cClient;
  UI.fpo=view.po&&S.pos.some(po=>po.id===view.po)?view.po:'';
  UI.sel=new Set(view.selected.filter(id=>S.items.some(item=>item.id===id)));
  if(DR&&!S.items.some(item=>item.id===DR)) closeDrawer();
}
async function saveTrackerDeletion(label, mutate, deletionApplied){
  const previous=JSON.parse(JSON.stringify(S));
  const previousView={client:UI.cClient,project:UI.cProject,po:UI.fpo,selected:[...UI.sel]};
  mutate();
  save(); render();
  try{
    await flushPendingSave();
    toast(`${label} deleted.`);
  }catch(err){
    try{
      const remote=await api('/state');
      if(!remote.state) throw new Error('The server did not return tracker data.');
      S=normalise(remote.state);
      SERVER_REV=remote.version;
      STORAGE_CONFLICT=false; STORAGE_WARNING=''; SERVER_SAVE_ERROR=null; LOCAL_SAVE_ERROR=null;
      restoreCurrentView(previousView);
      cacheCurrentState();
      render();
      toast(deletionApplied(S)?`${label} deletion confirmed.`:`Deletion was not saved. Server data has been restored: ${err.message}`);
    }catch(reloadError){
      S=normalise(previous);
      restoreCurrentView(previousView);
      STORAGE_WARNING='Could not confirm the deletion or reload server data. Do not refresh until the connection is restored.';
      cacheCurrentState();
      render();
      toast(`Could not delete ${label}: ${err.message}. Server reload failed: ${reloadError.message}`);
    }
  }
}
async function orgDelete(kind, id){
  if(kind==='client'){
    const client=S.clients.find(record=>record.id===id);
    if(!client){ toast('This client is no longer available. Refresh and try again.'); return; }
    const projects=S.projects.filter(project=>project.clientId===id), projectIds=projects.map(project=>project.id);
    const poIds=S.pos.filter(po=>projectIds.includes(po.projectId)).map(po=>po.id);
    const itemIds=S.items.filter(item=>projectIds.includes(item.projectId)).map(item=>item.id);
    if(!confirm(`Delete client "${client.name}" and its ${projects.length} project(s), ${poIds.length} purchase order(s), and ${itemIds.length} item(s)? This cannot be undone.`)) return;
    await saveTrackerDeletion('Client',()=>{
      S.clients=S.clients.filter(record=>record.id!==id);
      S.projects=S.projects.filter(project=>!projectIds.includes(project.id));
      S.pos=S.pos.filter(po=>!poIds.includes(po.id));
      removeTrackerRecords(itemIds,projectIds,poIds);
      if(UI.cClient===id){ UI.cClient=''; UI.cProject=''; }
    },state=>!state.clients.some(record=>record.id===id));
  } else if(kind==='project'){
    const project=S.projects.find(record=>record.id===id);
    if(!project){ toast('This project is no longer available. Refresh and try again.'); return; }
    const poIds=S.pos.filter(po=>po.projectId===id).map(po=>po.id);
    const itemIds=S.items.filter(item=>item.projectId===id).map(item=>item.id);
    if(!confirm(`Delete project "${project.name}" and its ${poIds.length} purchase order(s) and ${itemIds.length} item(s), including their updates and documents? This cannot be undone.`)) return;
    await saveTrackerDeletion('Project',()=>{
      S.projects=S.projects.filter(record=>record.id!==id);
      S.pos=S.pos.filter(po=>!poIds.includes(po.id));
      removeTrackerRecords(itemIds,[id],poIds);
      if(UI.cProject===id) UI.cProject='';
    },state=>!state.projects.some(record=>record.id===id));
  } else {
    const po=S.pos.find(record=>record.id===id);
    if(!po){ toast('This purchase order is no longer available. Refresh and try again.'); return; }
    const linkedItems=S.items.filter(item=>item.poId===id);
    if(!confirm(`Delete purchase order "${po.poNo}"? Its ${linkedItems.length} linked item(s) will remain and keep their saved PO details.`)) return;
    await saveTrackerDeletion('Purchase order',()=>{
      linkedItems.forEach(item=>{ Object.keys(PO_MAP).forEach(key=>{ if(!item[key]) item[key]=po[PO_MAP[key]]||''; }); item.poId=''; });
      S.pos=S.pos.filter(record=>record.id!==id);
      removeTrackerRecords([],[],[id]);
      if(UI.fpo===id) UI.fpo='';
    },state=>!state.pos.some(record=>record.id===id));
  }
}
function grpStats(L){
  const W=L.reduce((a,r)=>a+wOf(r.it),0)||1, docs=uniqueDocRows(L);
  return {n:L.length, p:L.reduce((a,r)=>a+wOf(r.it)*r.planPct,0)/W, a:L.reduce((a,r)=>a+wOf(r.it)*r.actPct,0)/W, d:L.filter(r=>r.dispatched).length, b:L.filter(r=>r.status==='CRIT'||r.status==='BEH').length,
    docA:docs.filter(d=>d.appr).length, docN:docs.length};
}
const progCells = g => `<td class="num">${g.n}</td><td><div class="mini"><div class="track" title="Planned ${pct(g.p)} · Actual ${pct(g.a)}"><i style="width:${g.p}%;background:#c9daf3"></i><i style="width:${g.a}%;background:var(--s2);top:25%;bottom:25%"></i></div></div></td><td class="num">${pct0(g.p)}</td><td class="num">${pct0(g.a)}</td><td class="num ${g.a-g.p<0?'var-neg':''}">${g.n?((g.a-g.p>=0?'+':'')+(g.a-g.p).toFixed(0)):''}</td><td class="num">${g.docN?g.docA+'/'+g.docN:''}</td><td class="num">${g.b||''}</td><td class="num">${g.d}</td>`;
const progHead = `<th class="num">Items</th><th>Planned vs actual</th><th class="num">Plan</th><th class="num">Actual</th><th class="num">Var.</th><th class="num">Docs appr.</th><th class="num">Behind</th><th class="num">Disp.</th>`;
function allComputed(){ return S.items.map(computeItem); }
function renderOrg(){
  const all = allComputed();
  const byProj = id => all.filter(r=>r.it.projectId===id);
  const clients = S.clients.filter(c=>!UI.cClient || c.id===UI.cClient);
  const projects = S.projects.filter(p=>(!UI.cClient || p.clientId===UI.cClient) && (!UI.cProject || p.id===UI.cProject));
  const pos = S.pos.filter(o=>projects.some(p=>p.id===o.projectId));
  const btn = (attr, txt, cls) => RO? '' : `<button class="btn sm ${cls||''}" ${attr}>${txt}</button>`;
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>Clients</h3><div class="sub">Every client of DYC Global with its contact details. A client can have any number of projects running at the same time.</div></div><div class="edit-only"><button class="btn pri" data-orgnew="client">+ Add client</button></div></div>
    <div class="tw"><table class="t"><tr><th>Client</th><th>Code</th><th>Contact</th><th>Email</th><th>Phone</th><th class="num">Projects</th>${progHead}<th></th></tr>
    ${clients.map(c=>{ const pj=S.projects.filter(p=>p.clientId===c.id); const g=grpStats(all.filter(r=>r.pj&&r.pj.clientId===c.id));
      return `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.code)}</td><td>${esc(c.contact)}</td><td>${esc(c.email)}</td><td>${esc(c.phone)}</td><td class="num">${pj.length}</td>${progCells(g)}
      <td><button class="btn sm" data-ctx="c|${c.id}">Open</button> ${btn(`data-orgedit="client|${c.id}"`,'Edit')} ${btn(`data-orgdel="client|${c.id}"`,'Delete','danger')}</td></tr>`; }).join('') || `<tr><td colspan="15" class="hint">No clients yet.</td></tr>`}</table></div></div>`;
  h += `<div class="card"><div class="cardhead"><div class="grow"><h3>Projects</h3><div class="sub">Click <b>Open</b> to show only that project on every tab (dashboard, items, documents, fabrication, daily log, exports).</div></div><div class="edit-only"><button class="btn pri" data-orgnew="project">+ Add project</button></div></div>
    <div class="tw"><table class="t"><tr><th>Client</th><th>Project</th><th>Client ref.</th><th>Location</th><th>Expeditor</th><th>Status</th><th class="num">POs</th>${progHead}<th></th></tr>
    ${projects.map(p=>{ const g=grpStats(byProj(p.id)); const st={Active:'c-info','On hold':'c-warn',Completed:'c-good',Cancelled:'c-neu'}[p.status]||'c-neu';
      return `<tr><td>${esc((clientOfProj(p)||{}).name||'—')}</td><td><b>${esc(p.name)}</b></td><td>${esc(p.ref)}</td><td>${esc(p.location)}</td><td>${esc(p.expeditor)}</td><td>${chip(st,esc(p.status||''))}</td><td class="num">${S.pos.filter(o=>o.projectId===p.id).length}</td>${progCells(g)}
      <td><button class="btn sm" data-ctx="p|${p.id}">Open</button> ${btn(`data-orgedit="project|${p.id}"`,'Edit')} ${btn(`data-orgdel="project|${p.id}"`,'Delete','danger')}</td></tr>`; }).join('') || `<tr><td colspan="16" class="hint">No projects for this selection.</td></tr>`}</table></div></div>`;
  h += `<div class="card"><div class="cardhead"><div class="grow"><h3>Purchase orders</h3><div class="sub">Client purchase orders placed on vendors. Link items to a PO (Items tab → select → Bulk edit, or in the item) and the vendor, PO number, PO date, CDD and vendor EDD flow to those items. Saved sub-vendor contact details can be selected in the item.</div></div><div class="edit-only"><button class="btn pri" data-orgnew="po">+ Add purchase order</button></div></div>
    <div class="tw"><table class="t"><tr><th>Project</th><th>PO no.</th><th>Vendor</th><th>Vendor contact</th><th>Sub-vendors</th><th>PO date</th><th>CDD</th><th>Vendor EDD</th><th class="num">Value</th>${progHead}<th></th></tr>
    ${pos.map(o=>{ const pj=S.projects.find(p=>p.id===o.projectId); const g=grpStats(all.filter(r=>r.it.poId===o.id));
      const subvendors=(o.subvendors||[]).map(sv=>sv.name).filter(Boolean);
      const poItems=S.items.filter(item=>item.poId===o.id), itemCount=poItems.length, quantities=poQuantitySummary(poItems);
      return `<tr><td>${esc(pj?pj.name:'—')}</td><td><b>${esc(o.poNo)}</b></td><td>${esc(o.vendor)}</td><td>${esc(o.contact)}${o.phone?`<div class="hint">${esc(o.phone)}</div>`:''}</td><td class="subvendors">${subvendors.length?subvendors.map(esc).join(', '):'<span class="hint">—</span>'}</td><td>${fd(o.poDate)}</td><td>${fd(o.cdd)}</td><td>${fd(o.edd)}</td><td class="num">${o.value!==''&&o.value!=null?Number(o.value).toLocaleString('en-IN')+' '+esc(o.currency||''):''}</td>${progCells(g)}
      <td><button class="btn sm" data-poitems="${o.id}">Batches (${itemCount})</button>${o.baselineFrozenAt?`<div class="hint">Baseline frozen ${esc(fd(o.baselineFrozenAt.slice(0,10)))}</div>`:`<button class="btn sm pri" data-freezepo="${o.id}" ${o.poDate&&o.cdd?'':'disabled'}>Freeze baseline</button>`}${quantities?`<div class="hint">${esc(quantities)}</div>`:''} ${btn(`data-orgedit="po|${o.id}"`,'Edit')} ${btn(`data-orgdel="po|${o.id}"`,'Delete','danger')}</td></tr>`; }).join('') || `<tr><td colspan="18" class="hint">No purchase orders for this selection yet.</td></tr>`}</table></div>
    ${(()=>{ const n = all.filter(r=>projects.some(p=>p.id===r.it.projectId) && !r.it.poId).length; return n? `<p class="hint">${n} item(s) in this selection are not linked to any PO.</p>`:''; })()}</div>`;
  return h;
}
function ctxSelects(){
  let allowedClients=S.clients, allowedProjects=S.projects, locked=false;
  const globalScope=['admin','expeditor','manager'].includes(ACTIVE_USER.role);
  if(!globalScope){
    if(ACTIVE_USER.scopeType==='client'){
      allowedClients=S.clients.filter(c=>c.id===ACTIVE_USER.scopeId);
      allowedProjects=S.projects.filter(p=>p.clientId===ACTIVE_USER.scopeId);
    }else{
      const ids = Array.isArray(ACTIVE_USER.scopeIds) && ACTIVE_USER.scopeIds.length ? ACTIVE_USER.scopeIds : (ACTIVE_USER.scopeId ? [ACTIVE_USER.scopeId] : []);
      allowedProjects=S.projects.filter(p=>ids.includes(p.id));
      const clientIds=new Set(allowedProjects.map(p=>p.clientId));
      allowedClients=S.clients.filter(c=>clientIds.has(c.id));
    }
  }
  const allClient=globalScope?'<option value="">All clients</option>':'';
  const allProject=ACTIVE_USER.scopeType==='client'?`<option value="">All projects of this client</option>`:globalScope?'<option value="">All projects</option>':'';
  const cs = `<select id="ctxClient" class="ctxsel" ${locked?'disabled':''}>${allClient}${allowedClients.map(c=>`<option value="${c.id}" ${UI.cClient===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`;
  const pl = allowedProjects.filter(p=>!UI.cClient || p.clientId===UI.cClient);
  const ps = `<select id="ctxProject" class="ctxsel" ${locked?'disabled':''}>${allProject}${pl.map(p=>`<option value="${p.id}" ${UI.cProject===p.id?'selected':''}>${esc(p.name)}${p.status&&p.status!=='Active'?' ('+esc(p.status)+')':''}</option>`).join('')}</select>`;
  return cs + ps;
}
document.addEventListener('click', e=>{
  const t=e.target;
  const planApprove=t.closest('[data-planapprove]');
  if(planApprove&&ACTIVE_USER&&['admin','manager'].includes(ACTIVE_USER.role)){
    const [id,status]=planApprove.dataset.planapprove.split('|');
    api(`/plan-changes/${encodeURIComponent(id)}/decision`,{method:'POST',headers:{'Content-Type':'application/json','If-Match':String(SERVER_REV)},body:JSON.stringify({status})}).then(result=>{SERVER_REV=result.version;refreshSharedState().then(()=>render()).catch(()=>render());toast(status==='Approved'?'Plan change approved':'Plan change rejected');}).catch(err=>toast('Could not update plan change: '+err.message));
    return;
  }
  const comments=t.closest('[data-comments]');
  if(comments){
    const [itemId,k,i]=comments.dataset.comments.split('|');
    const it=S.items.find(record=>record.id===itemId);
    const revision=(itemDocs(it)[k].revs||[])[+i];
    revision.comments=Array.isArray(revision.comments)?revision.comments:[];
    const options=(revision.comments||[]).map((comment,index)=>`<div class="hint">${comment.no||index+1}. ${esc(comment.text)} – ${esc(comment.status)}${comment.closedInRev?` (closed in ${esc(comment.closedInRev)})`:''}</div>`).join('');
    modal(`<h3>Revision comments</h3><div>${options||'<div class="hint">No comments yet.</div>'}</div><div class="form" style="margin-top:10px">
      <label class="w4">Comment text<input class="in" id="commentText"></label>
      <label>Close comment no.<input class="in" id="closeCommentNo" placeholder="Leave blank to add open comment"></label>
      <label>Closed in revision<input class="in" id="closedInRev" placeholder="R1"></label>
    </div><div class="btngrp" style="margin-top:10px"><button class="btn pri" data-savecomment="${itemId}|${k}|${i}">Save comment</button><button class="btn" data-act="closeModal">Close</button></div>`);
    return;
  }
  const addPoLine=t.closest('[data-po-line-add]'); if(addPoLine){
    const lines=readPoLines();
    lines.push({lineId:'',originalNo:'',itemNo:'',description:'',batches:[{itemId:'',qty:'',tag:''}]});
    $('#poLinesRows').innerHTML=renderPoLines(lines); return;
  }
  const addPoBatch=t.closest('[data-po-batch-add]'); if(addPoBatch){
    const lines=readPoLines();
    const lineIndex=[...document.querySelectorAll('#poLinesRows [data-po-line]')].indexOf(addPoBatch.closest('[data-po-line]'));
    lines[lineIndex].batches.push({itemId:'',qty:'',tag:''});
    $('#poLinesRows').innerHTML=renderPoLines(lines); return;
  }
  const removePoBatch=t.closest('[data-po-batch-remove]'); if(removePoBatch){
    const lines=readPoLines();
    const lineIndex=[...document.querySelectorAll('#poLinesRows [data-po-line]')].indexOf(removePoBatch.closest('[data-po-line]'));
    const batchIndex=[...removePoBatch.closest('[data-po-line]').querySelectorAll('[data-po-batch]')].indexOf(removePoBatch.closest('[data-po-batch]'));
    lines[lineIndex].batches.splice(batchIndex,1);
    $('#poLinesRows').innerHTML=renderPoLines(lines); return;
  }
  const removePoLine=t.closest('[data-po-line-remove]'); if(removePoLine){
    const lines=readPoLines();
    const lineIndex=[...document.querySelectorAll('#poLinesRows [data-po-line]')].indexOf(removePoLine.closest('[data-po-line]'));
    lines.splice(lineIndex,1);
    $('#poLinesRows').innerHTML=renderPoLines(lines); return;
  }
  const addSubvendor=t.closest('[data-subvendor-add]'); if(addSubvendor){ document.querySelector('.subvendor-empty')?.remove(); $('#subvendorRows').insertAdjacentHTML('beforeend',subvendorRow()); return; }
  const removeSubvendor=t.closest('[data-subvendor-remove]'); if(removeSubvendor){ removeSubvendor.closest('[data-subvendor-row]').remove(); return; }
  const n=t.closest('[data-orgnew]'); if(n){ orgForm(n.dataset.orgnew); return; }
  const ed=t.closest('[data-orgedit]'); if(ed){ const [k,id]=ed.dataset.orgedit.split('|'); orgForm(k,id); return; }
  const sv=t.closest('[data-orgsave]'); if(sv){ const [k,id]=sv.dataset.orgsave.split('|'); orgSave(k,id); return; }
  const dl=t.closest('[data-orgdel]'); if(dl){ const [k,id]=dl.dataset.orgdel.split('|'); orgDelete(k,id); return; }
  const cx=t.closest('[data-ctx]'); if(cx){ const [k,id]=cx.dataset.ctx.split('|'); if(k==='c'){ UI.cClient=id; UI.cProject=''; } else { UI.cProject=id; UI.cClient=(S.projects.find(p=>p.id===id)||{}).clientId||''; } UI.tab='dash'; UI.sel.clear(); invalidateSummaryApproval(); render(); refreshSummaryApproval(); window.scrollTo(0,0); return; }
  const pi=t.closest('[data-poitems]'); if(pi){ const o=S.pos.find(p=>p.id===pi.dataset.poitems); UI.cProject=o.projectId; UI.cClient=(S.projects.find(p=>p.id===o.projectId)||{}).clientId||''; UI.fpo=o.id; UI.tab='items'; invalidateSummaryApproval(); render(); refreshSummaryApproval(); return; }
});
document.addEventListener('change', e=>{
  const t=e.target;
  if(t.id==='ctxClient'){ UI.cClient=t.value; UI.cProject=''; UI.fpo=''; UI.sel.clear(); invalidateSummaryApproval(); render(); refreshSummaryApproval(); }
  else if(t.id==='ctxProject'){ UI.cProject=t.value; if(t.value) UI.cClient=(S.projects.find(p=>p.id===t.value)||{}).clientId||UI.cClient; UI.fpo=''; UI.sel.clear(); invalidateSummaryApproval(); render(); refreshSummaryApproval(); }
});

/* ===================== Self-calculating Excel workbook =====================
   Input cells (dates, codes, applicability, weights) are plain values.
   Everything derived from them is an Excel formula, so editing the workbook
   in Excel re-calculates delays, status, progress, dashboard figures and the curves. */
const cF = (f, s) => ({f, s:s||'cell'});
const QN = n => `'${n.replace(/'/g,"''")}'`;
const safeName = s => String(s||'').replace(/[\\/:*?"<>|#%&{}$!@+`=]+/g,'_').replace(/\s+/g,' ').trim().slice(0,60) || 'file';
const fq = s => String(s).replace(/"/g,'""');               // quote text inside an Excel formula
function filePath(r, dt, revIdx, f){
  return ['Documents', safeName(r.cl?r.cl.name:'Client'), safeName(r.pj?r.pj.name:'Project'), safeName(r.it.no+'_'+(r.it.tag||r.it.desc)), safeName(dt.name), 'R'+revIdx+'_'+safeName(f.name)].join('/');
}
const fileHref = (r, dt, i, f) => f.url ? f.url : filePath(r, dt, i, f);
const hyper = (href, label) => cF(`HYPERLINK("${fq(href)}","${fq(label)}")`, 'link');

function buildWorkbookSheets(){
  computeAll();
  const it=C.items, n=it.length; const m=S.meta; const CLx=ctxLabel(); const LOG=ctxLog();
  const lastLog = id => S.log.filter(l=>l.itemId===id && dn(l.date)<=R).sort((a,b)=>a.date<b.date?1:-1)[0];
  const sheets=[];
  const today = dn(todayIso());
  const RD = 'ReportDate';
  // ---------- sheet layouts (column letters are looked up by header name) ----------
  const IH = ['ID','Project ID','Client','Project','PO ID','Sr. No.','PO Item No.','Tag','Description','Category','Material','Vendor','Sub-vendor','Sub-vendor Contact','Sub-vendor Phone','Sub-vendor Email','PO No.','PO Date','Batch Qty','Delivery Status','UoM','CDD','Vendor EDD','Weightage','Priority','Remarks','Current Stage','Current Stage %',
              'Planned %','Actual %','Variance (pts)','Status','Current / Next Stage','Docs Approved','Weight Used','Dispatch Date','Expected Dispatch','Has Plan','Shared Docs Group ID','Batch',
              'Manufactured Qty','Manufacturing Balance','Manufacturing Status','Delivered Qty','Delivery Balance','Delivery Qty Tracked','Production Start','Cycle Time (calendar days)','Cycle-time EDD','Cycle EDD variance (days)',
              'Baseline Dates','Current Plan Dates','Actual Stage Dates','Next Submission Due','Vendor Committed','Comments Open','Delivery Delay','Forecast','Dispatches','Inspections','Sub-orders','Escalations','EDD Slipped'];
  const GH = ['Item ID','Sr. No.','Description','Stage Code','Stage','Applicable','Planned (override)','Planned (effective)','Actual','Status','Item-specific','After Stage','Weight','Timeline %','Share of Item %',
              'Seq','Weight (eff.)','Timeline % (eff.)','PO Date','CDD','Planned No.','Planned Running','Prev Planned','Prev (curve)','Actual (eff.)','Actual No.','Done','Planned Contribution','Actual Contribution','Is Current','Current Key','Item Weight','Has Plan','Key','Display'];
  const revCols=[]; for(let i=0;i<MAXREV_COLS;i++) revCols.push(`R${i} Submitted`,`R${i} Returned`,`R${i} Code`,`R${i} Cause`,`R${i} Comments`);
  const DH = ['Item ID','Sr. No.','Description','Doc Code','Document','Reference','Item-specific','Submit Days (item-specific)','Applicable','Doc No.','Plan R0 Submission (override)','Plan R0 Submission (effective)',...revCols,
              'Later Revisions R6+ (JSON)','Files (JSON)','Current Revision','Current Status','No. of Submissions','Vendor Delay (d)','Review Delay (d)',
              'Submit Days','Review Days','Resubmit Days','PO Date','Planned Approval','Last Submitted','Last Returned','Last Code','Approved','Approval Date','Approval No.','Overdue','Key','Display','Current Revision Files','Open Current File'];
  const OH = ['PO ID','Project ID','Project','PO No.','Vendor','Vendor Contact','Vendor Phone','Vendor Email','PO Date','CDD','Vendor EDD','PO Value','Currency','Remarks','Items','Planned %','Actual %','Dispatched'];
  const ci = h => { const o={}; h.forEach((x,i)=>o[x]=colL(i)); return o; };
  const I=ci(IH), G=ci(GH), D=ci(DH), O=ci(OH);
  // rows
  const stageRows=[]; it.forEach(r=>r.stg.forEach((x,k)=>stageRows.push({r,x,seq:k+1})));
  const docRows=uniqueDocRows(it,true);
  const nI=n+1, nG=stageRows.length+1, nD=docRows.length+1;
  const vis = ctxState();
  const nO = vis.pos.length+1;
  const IS=QN('Items'), GS=QN('Stage Register'), DS=QN('Doc Register'), OS=QN('Purchase Orders'), TS=QN('Settings');
  const rngI = c => `${IS}!$${I[c]}$2:$${I[c]}$${Math.max(2,nI)}`;
  const rngG = c => `${GS}!$${G[c]}$2:$${G[c]}$${Math.max(2,nG)}`;
  const rngD = c => `${DS}!$${D[c]}$2:$${D[c]}$${Math.max(2,nD)}`;
  const rngO = c => `${OS}!$${O[c]}$2:$${O[c]}$${Math.max(2,nO)}`;
  // Settings block positions
  const nS=S.stages.length, nT=S.docTypes.length;
  const sRow0=6, sRow1=sRow0+nS-1, dRow0=sRow1+3, dRow1=dRow0+nT-1;
  const T = {code:`${TS}!$A$${sRow0}:$A$${sRow1}`, w:`${TS}!$C$${sRow0}:$C$${sRow1}`, pct:`${TS}!$D$${sRow0}:$D$${sRow1}`,
             dcode:`${TS}!$A$${dRow0}:$A$${dRow1}`, dsub:`${TS}!$D$${dRow0}:$D$${dRow1}`, drev:`${TS}!$E$${dRow0}:$E$${dRow1}`, dres:`${TS}!$F$${dRow0}:$F$${dRow1}`, mode:`${TS}!$B$2`};
  const snapNote = `Snapshot at export ${fd(today)} – re-export from the tracker to refresh this list.`;

  // ---------- 1. Dashboard ----------
  const rows=[[{v:'DYC Global – Daily Expediting Report'+(!UI.cClient&&!UI.cProject?'  (INTERNAL – ALL CLIENTS)':''),s:'title'}],
    [{v:'Project',s:'bold'}, CLx.project, null, {v:'Report date',s:'bold'}, R===today ? cF('TODAY()','dateP') : cD(R,'dateP'), {v: R===today? '← =TODAY(): the whole workbook re-calculates every day. Type a date here to report as on another day.' : '← fixed report date. Type =TODAY() here to make it follow the calendar.', s:'hint'}],
    [{v:'Client',s:'bold'}, CLx.client, null, {v:'Prepared by',s:'bold'}, m.preparedBy+(CLx.expeditor?' ('+CLx.expeditor+')':'')],
    [{v:'Ref.',s:'bold'}, CLx.ref, null, {v:'Location',s:'bold'}, CLx.location], [],
    [{v:'KEY FIGURES (live formulas)',s:'label'}], H(['Measure','Value','Detail'])];
  const kRow = {};
  const kp = (key, a, val, det) => { rows.push([cS(a), val, det]); kRow[key]=rows.length; };
  const W_ = rngI('Weight Used');
  kp('act','Overall progress – actual', cF(`IFERROR(SUMPRODUCT(${rngI('Actual %')},${W_})/SUM(${W_}),0)`,'pctB'), cS(''));
  kp('plan','Overall progress – planned', cF(`IFERROR(SUMPRODUCT(${rngI('Planned %')},${W_})/SUM(${W_}),0)`,'pct'), cS('Standard timeline (Settings sheet)'));
  kp('var','Variance (points)', cF(`ROUND((B${kRow.act}-B${kRow.plan})*100,1)`,'num'), cF(`IF(B${kRow.act}<B${kRow.plan},"Behind plan","Ahead of / on plan")`));
  kp('spi','SPI (actual ÷ planned)', cF(`IF(B${kRow.plan}>0,ROUND(B${kRow.act}/B${kRow.plan},2),"")`,'num'), cS(''));
  kp('docs','Documents approved', cF(`COUNTIFS(${rngD('Applicable')},"Y",${rngD('Approved')},"Y")&" / "&COUNTIF(${rngD('Applicable')},"Y")`),
     cF(`"Under review "&COUNTIF(${rngD('Current Status')},"U/R")&" · Awaiting re-submission "&COUNTIF(${rngD('Current Status')},"U/RS")&" · Overdue "&COUNTIF(${rngD('Overdue')},"LATE")&" · At R2 or later "&COUNTIF(${rngD('No. of Submissions')},">=3")`,'wrap'));
  kp('disp','Items dispatched', cF(`COUNTIF(${rngI('Status')},"Dispatched")&" / "&${n}`),
     cF(`"Past CDD "&COUNTIFS(${rngI('Status')},"<>Dispatched",${rngI('CDD')},"<"&${RD})&" · Due in 14 days "&COUNTIFS(${rngI('Status')},"<>Dispatched",${rngI('CDD')},">="&${RD},${rngI('CDD')},"<="&(${RD}+14))`,'wrap'));
  kp('crit','Items critical / behind', cF(`COUNTIF(${rngI('Status')},"Critical")&" / "&COUNTIF(${rngI('Status')},"Behind")`), cS('Critical = past CDD or 25+ pts behind; behind = 10+ pts','wrap'));
  const grpTable = (title, col, groups) => {
    rows.push([], [{v:title,s:'label'}], H(['Group','Items','Planned %','Actual %','Variance (pts)','Behind / critical','Dispatched']));
    groups.forEach(([label, crit])=>{
      const r0=rows.length+1; const sel = crit===''? `(${rngI(col)}="")` : `(${rngI(col)}="${fq(crit)}")`;
      rows.push([cS(label), cF(`SUMPRODUCT(--${sel})`,'num'), cF(`IFERROR(SUMPRODUCT(${sel}*${rngI('Planned %')}*${W_})/SUMPRODUCT(${sel}*${W_}),0)`,'pct'), cF(`IFERROR(SUMPRODUCT(${sel}*${rngI('Actual %')}*${W_})/SUMPRODUCT(${sel}*${W_}),0)`,'pct'),
        cF(`ROUND((D${r0}-C${r0})*100,1)`,'num'), cF(`SUMPRODUCT(${sel}*((${rngI('Status')}="Critical")+(${rngI('Status')}="Behind")))`,'num'), cF(`SUMPRODUCT(${sel}*(${rngI('Status')}="Dispatched"))`,'num')]);
    });
  };
  grpTable('PROGRESS BY CATEGORY (live)', 'Category', [...new Set(it.map(r=>catOf(r.it.cat).name))].map(x=>[x,x]));
  grpTable('PROGRESS BY MATERIAL (live)', 'Material', [...new Set(it.map(r=>r.it.mat||''))].map(x=>[x||'Not entered', x]));
  if(vis.projects.length>1) grpTable('PROGRESS BY PROJECT (live)', 'Project', vis.projects.map(p=>[p.name,p.name]));
  rows.push([], [{v:'CRITICAL AND DELAYED ITEMS',s:'label'}, null, {v:snapNote,s:'hint'}], H(['Sr.','Item','Tag','Vendor','Material','CDD','Current stage','Planned %','Actual %','Status','Latest update']));
  it.filter(r=>r.status==='CRIT'||r.status==='BEH').sort((a,b)=>a.var-b.var).forEach(r=>{ const l=lastLog(r.it.id); rows.push([{v:r.it.no,s:'num'},cS(r.it.desc,'wrap'),cS(r.it.tag),cS(r.vendor),cS(r.it.mat),cD(r.cdd),cS(r.cur?r.cur.s.name:''),cP(r.planPct),cP(r.actPct),{v:STATUS[r.status].label,s:chipToX[STATUS[r.status].cls]},cS(l?fd(l.date)+': '+l.text:'','wrap')]); });
  rows.push([], [{v:'EXPEDITING UPDATES ON '+fd(R).toUpperCase(),s:'label'}], H(['Sr.','Item','Vendor','Update','Action by','Next action','Target']));
  LOG.filter(l=>dn(l.date)===R).forEach(l=>{ const x=S.items.find(i=>i.id===l.itemId)||{}; rows.push([{v:x.no||'',s:'num'},cS(x.desc||'General','wrap'),cS(x.id?eff(x,'vendor'):''),cS(l.text,'wrap'),cS(l.by),cS(l.next,'wrap'),cD(l.target)]); });
  sheets.push({name:'Dashboard', rows, cols:[32,32,30,24,14,12,26,11,11,14,50], names:[{name:'ReportDate', ref:'$E$2'}],
    cf:[{ref:`J1:J${rows.length}`, rules:[{type:'eq',v:'Critical',st:'crit'},{type:'eq',v:'Behind',st:'warn'}]}]});

  // ---------- 2. S-Curve (formula tables feeding native charts) ----------
  const cv=C.curves; const sc=[[{v:'Planned vs actual curves – '+CLx.client+' – '+CLx.project,s:'title'}],[{v:'Report date',s:'bold'},cF('ReportDate','dateP'),null,{v:'The tables below are live formulas on the registers; the charts follow them. Actual values stop at the report date (#N/A = after report date).',s:'hint'}]];
  const charts=[];
  if(cv){
    const top=24; for(let i=sc.length;i<top-1;i++) sc.push([]);
    sc[top-2]=[{v:'OVERALL PROGRESS',s:'label'},null,null,null,{v:'DOCUMENT APPROVALS',s:'label'},null,null,null,{v:'SUPPLY / DISPATCH',s:'label'}];
    sc[top-1]=[...H(['Date','Planned %','Actual %']),null,...H(['Date','Planned %','Actual %']),null,...H(['Date','Planned (CDD) %','Expected (EDD) %','Actual dispatch %'])];
    const TW = `SUM(${W_})`;
    const sh = rngG('Share of Item %'), iw=rngG('Item Weight'), hp=rngG('Has Plan'), run=rngG('Planned Running'), pc=rngG('Prev (curve)'), an=rngG('Actual No.');
    cv.days.forEach((d,i)=>{ const rr=top+i+1;
      const den = `(((${run}-${pc})>1)*(${run}-${pc})+((${run}-${pc})<=1))`;
      const x = `((A${rr}-${pc})/${den})`;
      const planF = `IFERROR(SUMPRODUCT(${sh}*${iw}*${hp}*(${run}>0)*((${x}>=1)+(${x}>0)*(${x}<1)*${x}))/${TW},0)`;
      const actF = `IF(A${rr}>ReportDate,NA(),IF(A${rr}=ReportDate,Dashboard!$B$${kRow.act},IFERROR(SUMPRODUCT(${sh}*${iw}*(${an}>0)*(${an}<=A${rr}))/${TW},0)))`;
      const nDoc = `MAX(1,COUNTIF(${rngD('Applicable')},"Y"))`;
      sc[top+i]=[cD(d),cF(planF,'pct'),cF(actF,'pct'),null,cD(d),cF(`COUNTIFS(${rngD('Applicable')},"Y",${rngD('Planned Approval')},"<="&E${rr})/${nDoc}`,'pct'),cF(`IF(E${rr}>ReportDate,NA(),COUNTIFS(${rngD('Approved')},"Y",${rngD('Approval No.')},">0",${rngD('Approval No.')},"<="&E${rr})/${nDoc})`,'pct'),null,
        cD(d),cF(`IFERROR(SUMPRODUCT(${W_}*ISNUMBER(${rngI('CDD')})*(${rngI('CDD')}<=I${rr}))/${TW},0)`,'pct'),cF(`IFERROR(SUMPRODUCT(${W_}*ISNUMBER(${rngI('Expected Dispatch')})*(${rngI('Expected Dispatch')}<=I${rr}))/${TW},0)`,'pct'),cF(`IF(I${rr}>ReportDate,NA(),IFERROR(SUMPRODUCT(${W_}*ISNUMBER(${rngI('Dispatch Date')})*(${rngI('Dispatch Date')}<=I${rr}))/${TW},0))`,'pct')]; });
    const r1=top+1, r2=top+cv.days.length; const major=Math.max(7, Math.ceil((cv.days[cv.days.length-1]-cv.days[0])/8/7)*7);
    charts.push({major,title:'Overall progress S-curve',catCol:0,r1,r2,anchor:[0,3,8,21],series:[{name:'Planned',col:1,color:'2A78D6',dash:'dash'},{name:'Actual',col:2,color:'EB6834'}]});
    charts.push({major,title:'Document approval curve',catCol:4,r1,r2,anchor:[8,3,16,21],series:[{name:'Planned approvals',col:5,color:'2A78D6',dash:'dash'},{name:'Actual approvals',col:6,color:'EB6834'}]});
    charts.push({major,title:'Supply curve',catCol:8,r1,r2,anchor:[16,3,24,21],series:[{name:'Planned (CDD)',col:9,color:'2A78D6',dash:'dash'},{name:'Expected (EDD)',col:10,color:'1BAF7A',dash:'sysDot'},{name:'Actual dispatch',col:11,color:'EB6834'}]});
    sheets.push({name:'S-Curve', rows:sc, cols:[11,11,11,3,11,11,11,3,11,13,13,13,9,9,9,9,9,9,9,9,9,9,9,9], charts, cf:[{ref:`A${top+1}:L${top+cv.days.length}`, rules:[{type:'expr',v:`ISNA(A${top+1})`,st:'faint'}]}]});
  } else { sc.push([{v:'No dated data yet – enter PO dates and CDDs to generate curves.',s:'hint'}]); sheets.push({name:'S-Curve', rows:sc, cols:[11,11,11]}); }

  // ---------- 3. Items ----------
  const irows=[H(IH)];
  it.forEach((r,k)=>{ const x=r.it; const rr=k+2; const po=r.poRec;
    const fromPO = (own, col, isDate) => { if(own || !po) return isDate? cD(own) : cS(own);
      const look = `INDEX(${OS}!$${O[col]}:$${O[col]},MATCH($${I['PO ID']}${rr},${OS}!$A:$A,0))`;
      return isDate? cF(`IFERROR(IF(${look}="","",${look}),"")`,'date') : cF(`IFERROR(${look}&"","")`); };
    const key = `$${I['ID']}${rr}`;
    const supply=r.deliveryStatus;
    const cur = `MATCH(${key},${rngG('Current Key')},0)`;
    irows.push([cS(x.id),cS(x.projectId),cS(r.cl?r.cl.name:''),cS(r.pj?r.pj.name:''),cS(x.poId),{v:x.no,s:'num'},cS(x.poLineNo),cS(x.tag),cS(x.desc,'wrap'),cS(catOf(x.cat).name),cS(x.mat),
       fromPO(x.vendor,'Vendor'),cS(x.subvendor),cS(x.subvendorContact),cS(x.subvendorPhone),cS(x.subvendorEmail),fromPO(x.po,'PO No.'),fromPO(x.poDate,'PO Date',1),cS(x.qty),cS(supply.label==='—'?'':supply.label),cS(x.uom),fromPO(x.cdd,'CDD',1),fromPO(x.edd,'Vendor EDD',1),{v:+x.weight||0,s:'num'},cS(x.priority),cS(x.remarks,'wrap'),cS(x.cur&&x.cur.stage||''),{v:x.cur&&x.cur.pct||0,s:'num'},
      cF(`IF(${I['Has Plan']}${rr}=0,0,SUMIFS(${rngG('Planned Contribution')},${rngG('Item ID')},${key}))`,'pct'),
      cF(`MIN(1,SUMIFS(${rngG('Actual Contribution')},${rngG('Item ID')},${key})+IFERROR(IF(INDEX(${rngG('Stage Code')},${cur})=${I['Current Stage']}${rr},${I['Current Stage %']}${rr}/100*INDEX(${rngG('Share of Item %')},${cur}),0),0))`,'pct'),
      cF(`ROUND((${I['Actual %']}${rr}-${I['Planned %']}${rr})*100,1)`,'num'),
      cF(`IF(AND(${I['Dispatch Date']}${rr}<>"",${I['Dispatch Date']}${rr}<=ReportDate),"Dispatched",IF(${I['PO Date']}${rr}="","PO not placed",IF(${I['Has Plan']}${rr}=0,"No plan (CDD missing)",IF(OR(AND(${I['CDD']}${rr}<>"",ReportDate>${I['CDD']}${rr}),${I['Variance (pts)']}${rr}<=-25),"Critical",IF(${I['Variance (pts)']}${rr}<=-10,"Behind","On track")))))`,'status'),
      cF(`IF(${I['Status']}${rr}="Dispatched","Dispatched",IFERROR(INDEX(${rngG('Stage')},${cur}),""))`),
      cF(`COUNTIFS(${rngD('Item ID')},${key},${rngD('Applicable')},"Y",${rngD('Approved')},"Y")&" / "&COUNTIFS(${rngD('Item ID')},${key},${rngD('Applicable')},"Y")`),
      cF(`IF(${T.mode}="weight",${I['Weightage']}${rr},1)`,'num'),
      cF(`IF(MAXIFS(${rngG('Actual No.')},${rngG('Item ID')},${key},${rngG('Stage Code')},"DSP")=0,"",MAXIFS(${rngG('Actual No.')},${rngG('Item ID')},${key},${rngG('Stage Code')},"DSP"))`,'date'),
      cF(`IF(${I['Dispatch Date']}${rr}<>"",${I['Dispatch Date']}${rr},IF(${I['Vendor EDD']}${rr}<>"",${I['Vendor EDD']}${rr},${I['CDD']}${rr}))`,'date'),
      cF(`IF(COUNTIFS(${rngG('Item ID')},${key},${rngG('Applicable')},"Y",${rngG('Planned No.')},0)>0,0,1)`,'num'),cS(x.docGroupId||''),{v:x.batchIndex||1,s:'num'},
      {v:r.manufacturedQty,s:'num'},r.manufacturingBalance==null?cS(''):{v:r.manufacturingBalance,s:'num'},cS(r.manufacturingStatus.label),{v:r.deliveredQty,s:'num'},r.deliveryBalance==null?cS(''):{v:r.deliveryBalance,s:'num'},cS(x.deliveryQtyTracked===false?'N':'Y'),cD(x.productionStart),x.cycleDays===''?cS(''):{v:+x.cycleDays,s:'num'},cD(r.cycleEdd),r.eddVariance==null?cS(''):{v:r.eddVariance,s:'num'},
      cS(JSON.stringify(Object.fromEntries(Object.entries(itemDocs(x)).map(([id,doc])=>[id,{baseR0:doc.baseR0||'',baseAppr:doc.baseAppr||''}])))),
      cS(JSON.stringify(Object.fromEntries(r.docs.map(doc=>[doc.dt.id,{planR0:doc.planSub?iso(doc.planSub):'',planAppr:doc.planAppr?iso(doc.planAppr):''}])))),
      cS(JSON.stringify(Object.fromEntries(r.stg.map(stage=>[stage.s.id,{plan:stage.planM?iso(stage.planM):'',actual:stage.act?iso(stage.act):''}])))),
      cS(JSON.stringify(r.docs.map(doc=>({doc:doc.dt.id,nextDue:(doc.revs||[]).map(rev=>rev.resubDue).filter(Boolean).pop()||''})))),
      cS(JSON.stringify(r.docs.map(doc=>({doc:doc.dt.id,vendorCommit:(doc.revs||[]).map(rev=>rev.vendorCommit).filter(Boolean).pop()||''})))),
      cS(r.docs.reduce((sum,doc)=>sum+(doc.revs||[]).reduce((n,rev)=>n+(Number(rev.commentsOpen)||0),0),0)),
      cS(r.cdd!=null&&r.it.dispatches&&r.it.dispatches.length?Math.max(0,dn(r.it.dispatches.slice().sort((a,b)=>a.date.localeCompare(b.date)).pop().date)-r.cdd):''),
      cD(r.forecast),cS(JSON.stringify(x.dispatches||[]),'wrap'),cS(JSON.stringify((S.inspections||[]).filter(record=>record.itemId===x.id)),'wrap'),cS(JSON.stringify(x.subOrders||[]),'wrap'),cS(JSON.stringify((S.escalations||[]).filter(record=>record.itemId===x.id)),'wrap'),cS(r.eddVariance!=null&&r.eddVariance>7?'EDD slipped':'')
      ]); });
  sheets.push({name:'Items', rows:irows, cols:[10,10,20,24,10,6,14,36,26,8,24,14,11,6,6,11,11,9,9,14,8,11,14,9,9,9,9,16,30,10,8,11,11,7,12,14,16,10,20,8,14,16,17,14,16,14,12,19,14,19], freeze:{r:1,c:8}, filter:`A1:${colL(IH.length-1)}${irows.length}`, heights:{0:30},
    cf:[{ref:`${I['Status']}2:${I['Status']}${Math.max(2,nI)}`, rules:[{type:'eq',v:'Dispatched',st:'good'},{type:'eq',v:'Critical',st:'crit'},{type:'eq',v:'Behind',st:'warn'},{type:'eq',v:'On track',st:'info'},{type:'begins',v:'',st:'neu'}].filter(x=>x.v)},
      {ref:`${I['Delivery Status']}2:${I['Delivery Status']}${Math.max(2,nI)}`,rules:[{type:'eq',v:'Complete',st:'good'},{type:'eq',v:'Partial',st:'warn'},{type:'eq',v:'Pending',st:'neu'},{type:'eq',v:'Not set',st:'neu'}]}]});

  // ---------- 4/5. Doc register (inputs + formulas) and doc matrix ----------
  const drs=[H(DH)];
  docRows.forEach(({r,d},k)=>{ const o=d.o; const revs=o.revs||[]; const rr=k+2; const c = h => D[h]+rr;
    const rc=[]; for(let i=0;i<MAXREV_COLS;i++){ const x=revs[i]; rc.push(cD(x&&x.sub), cD(x&&x.ret), cS(x?(x.code||''):''), cS(x?(x.reason||'vendor'):''), cS(x&&x.cmt)); }
    const sub = i => D[`R${i} Submitted`]+rr, ret = i => D[`R${i} Returned`]+rr, code = i => D[`R${i} Code`]+rr;
    const subs = Array.from({length:MAXREV_COLS},(_,i)=>sub(i)).join(','), rets = Array.from({length:MAXREV_COLS},(_,i)=>ret(i)).join(','), codes = Array.from({length:MAXREV_COLS},(_,i)=>code(i)).join(',');
    const nSub = c('No. of Submissions');
    const base = `IF(${c('Last Returned')}<>"",${c('Last Returned')},${c('Last Submitted')})`;
    let vend = `IF(${c('Plan R0 Submission (effective)')}="",0,IF(${sub(0)}<>"",MAX(0,${sub(0)}-${c('Plan R0 Submission (effective)')}),IF(ReportDate>${c('Plan R0 Submission (effective)')},ReportDate-${c('Plan R0 Submission (effective)')},0)))`;
    for(let i=1;i<MAXREV_COLS;i++) vend += `+IF(${sub(i)}<>"",MAX(0,${sub(i)}-(IF(${ret(i-1)}<>"",${ret(i-1)},${sub(i-1)})+${c('Resubmit Days')})),0)`;
    vend += `+IF(${c('Current Status')}="U/RS",MAX(0,ReportDate-(${base}+${c('Resubmit Days')})),0)`;
    let rev = ''; for(let i=0;i<MAXREV_COLS;i++) rev += (i?'+':'')+`IF(${sub(i)}<>"",MAX(0,IF(${ret(i)}<>"",${ret(i)},IF(${code(i)}<>"",${sub(i)},ReportDate))-(${sub(i)}+${c('Review Days')})),0)`;
    const files = revs.map((x,i)=>(x.files||[]).map(f=>Object.assign({rev:i},f))).flat();
    const curIdx = d.cycles? d.cycles-1 : -1; const curFiles = curIdx>=0? (revs[curIdx].files||[]) : [];
    drs.push([cS(r.it.id),{v:r.it.no,s:'num'},cS(r.it.desc),cS(d.dt.id),cS(d.dt.name),cS(d.dt.ref||''),cS(d.dt.custom?'Y':''),{v:d.dt.custom?+d.dt.submitDays:'',s:'num'},cS(d.app?'Y':'N'),cS(o.no),cD(o.plan),
      cF(`IF(${c('Applicable')}<>"Y","",IF(${c('Plan R0 Submission (override)')}<>"",${c('Plan R0 Submission (override)')},IF(${c('PO Date')}="","",${c('PO Date')}+${c('Submit Days')})))`,'date'),
      ...rc,
      cS(revs.length>MAXREV_COLS? JSON.stringify(revs.slice(MAXREV_COLS)) : ''), cS(files.length? JSON.stringify(files) : ''),
      cF(`IF(OR(${c('Applicable')}<>"Y",${nSub}=0),"","R"&(${nSub}-1))`),
      cF(`IF(${c('Applicable')}<>"Y","",IF(${nSub}=0,"U/S",IF(OR(${c('Last Code')}="A",${c('Last Code')}="AC"),${c('Last Code')},IF(OR(${c('Last Code')}="RS",${c('Last Code')}="RJ"),"U/RS","U/R"))))`),
      cF(`COUNT(${subs})`,'num'),
      cF(`IF(${c('Applicable')}<>"Y","",${vend})`,'num'),
      cF(`IF(${c('Applicable')}<>"Y","",${rev})`,'num'),
      cF(`IF(${c('Item-specific')}="Y",${c('Submit Days (item-specific)')},IFERROR(INDEX(${T.dsub},MATCH(${c('Doc Code')},${T.dcode},0)),0))`,'num'),
      cF(`IF(${c('Item-specific')}="Y",7,IFERROR(INDEX(${T.drev},MATCH(${c('Doc Code')},${T.dcode},0)),7))`,'num'),
      cF(`IF(${c('Item-specific')}="Y",7,IFERROR(INDEX(${T.dres},MATCH(${c('Doc Code')},${T.dcode},0)),7))`,'num'),
      cF(`IFERROR(IF(INDEX(${IS}!$${I['PO Date']}:$${I['PO Date']},MATCH(${c('Item ID')},${IS}!$A:$A,0))="","",INDEX(${IS}!$${I['PO Date']}:$${I['PO Date']},MATCH(${c('Item ID')},${IS}!$A:$A,0))),"")`,'date'),
      cF(`IF(${c('Plan R0 Submission (effective)')}="","",${c('Plan R0 Submission (effective)')}+${c('Review Days')})`,'date'),
      cF(`IF(${nSub}=0,"",IF(CHOOSE(${nSub},${subs})="","",CHOOSE(${nSub},${subs})))`,'date'),
      cF(`IF(${nSub}=0,"",IF(CHOOSE(${nSub},${rets})="","",CHOOSE(${nSub},${rets})))`,'date'),
      cF(`IF(${nSub}=0,"",CHOOSE(${nSub},${codes})&"")`),
      cF(`IF(OR(${c('Current Status')}="A",${c('Current Status')}="AC"),"Y","N")`),
      cF(`IF(${c('Approved')}="Y",${base},"")`,'date'),
      cF(`IF(${c('Approval Date')}="",0,${c('Approval Date')})`,'num'),
      cF(`IF(${c('Applicable')}<>"Y","",IF(AND(${c('Current Status')}="U/S",${c('Plan R0 Submission (effective)')}<>"",ReportDate>${c('Plan R0 Submission (effective)')}),"LATE",IF(AND(${c('Current Status')}="U/RS",ReportDate>${base}+${c('Resubmit Days')}),"LATE",IF(AND(${c('Current Status')}="U/R",ReportDate>${c('Last Submitted')}+${c('Review Days')}),"REVIEW LATE",""))))`),
      cF(`${c('Item ID')}&"|"&${c('Doc Code')}`),
      cF(`IF(${c('Applicable')}<>"Y","N/A",IF(${nSub}>0,${c('Current Revision')}&" · ","")&${c('Current Status')}&IF(${c('Overdue')}<>""," "&${c('Overdue')},""))`),
      cS(curFiles.map(f=>f.name).join('; ')),
      curFiles.length? hyper(fileHref(r,d.dt,curIdx,curFiles[0]), curFiles[0].name) : cS('')]); });
  const codeRules = [{type:'eq',v:'A',st:'good'},{type:'eq',v:'AC',st:'ok2'},{type:'eq',v:'RS',st:'ser'},{type:'eq',v:'RJ',st:'crit'}];
  const dispRules = [{type:'has',v:'LATE',st:'crit'},{type:'eq',v:'N/A',st:'na'},{type:'has',v:'U/RS',st:'ser'},{type:'has',v:'U/R',st:'info'},{type:'has',v:'· AC',st:'ok2'},{type:'has',v:'· A',st:'good'},{type:'has',v:'U/S',st:'neu'}];
  const dcf = [{ref:`${D['Display']}2:${D['Display']}${Math.max(2,nD)}`, rules:dispRules}];
  for(let i=0;i<MAXREV_COLS;i++) dcf.push({ref:`${D[`R${i} Code`]}2:${D[`R${i} Code`]}${Math.max(2,nD)}`, rules:codeRules});
  // doc matrix (live lookups)
  const dmH=['Item ID','Sr.','Description','Material','Vendor',...S.docTypes.map(d=>d.name),'Item-specific documents','Approved'];
  const dm=[H(dmH)];
  it.forEach((r,k)=>{ const rr=k+2; dm.push([cS(r.it.id),{v:r.it.no,s:'num'},cS(r.it.desc),cS(r.it.mat),cS(r.vendor),
    ...S.docTypes.map(dt=>cF(`IFERROR(INDEX(${rngD('Display')},MATCH($A${rr}&"|${fq(dt.id)}",${rngD('Key')},0)),"")`)),
    cS(r.docs.filter(d=>d.dt.custom).map(d=>d.dt.name).join('; '),'wrap'),
    cF(`IFERROR(INDEX(${rngI('Docs Approved')},MATCH($A${rr},${rngI('ID')},0)),"")`)]); });
  sheets.push({name:'Doc Matrix', rows:dm, cols:[10,6,34,9,22,...S.docTypes.map(()=>15),30,10], freeze:{r:1,c:3}, heights:{0:45},
    cf:[{ref:`F2:${colL(4+S.docTypes.length)}${Math.max(2,n+1)}`, rules:dispRules}]});
  sheets.push({name:'Doc Register', rows:drs, cols:[10,6,28,10,28,18,8,9,8,16,12,12,...Array(MAXREV_COLS).fill([11,11,7,24]).flat(),20,12,9,10,9,9,9,7,7,7,11,11,11,11,7,8,11,8,7,10,14,22,24], freeze:{r:1,c:5}, filter:`A1:${colL(DH.length-1)}${drs.length}`, heights:{0:32}, cf:dcf});

  // ---------- Revision log (snapshot + file links) ----------
  const rl=[H(['Sr.','Item','Vendor','Document','Doc No.','Revision','Submitted','Returned','Code','Review days','Comments','Files','Open file 1','Open file 2','Open file 3'])];
  it.forEach(r=>r.docs.forEach(d=>{ if(!d.app) return; (d.o.revs||[]).forEach((x,i)=>{ const fl=x.files||[];
    rl.push([{v:r.it.no,s:'num'},cS(r.it.desc),cS(r.vendor),cS(d.dt.name),cS(d.o.no),cS('R'+i),cD(x.sub),cD(x.ret),cS(x.code||(x.sub?'U/R':'Not submitted')),{v:x.sub&&x.ret? dn(x.ret)-dn(x.sub):'',s:'num'},cS(x.cmt,'wrap'),
      cS(fl.map(f=>`${f.name}${f.kind?' ('+f.kind+')':''}`).join('; '),'wrap'), ...[0,1,2].map(j=>fl[j]? hyper(fileHref(r,d.dt,i,fl[j]), fl[j].name) : cS(''))]); }); }));
  sheets.push({name:'Revision Log', rows:rl, cols:[6,30,22,30,18,8,11,11,12,9,40,36,24,24,24], freeze:{r:1,c:0}, filter:`A1:O${rl.length}`,
    cf:[{ref:`I2:I${Math.max(2,rl.length)}`, rules:[...codeRules,{type:'eq',v:'U/R',st:'info'}]}]});

  // ---------- 6/7. Stage register (inputs + formulas) and stage matrix ----------
  const srs=[H(GH)];
  stageRows.forEach(({r,x,seq},k)=>{ const o=x.o; const rr=k+2; const c=h=>G[h]+rr; const key=c('Item ID');
    const sameItem = (crit) => `${rngG('Item ID')},${key},${rngG('Applicable')},"Y"${crit||''}`;
    const look = col => `IFERROR(IF(INDEX(${IS}!$${I[col]}:$${I[col]},MATCH(${key},${IS}!$A:$A,0))="",0,INDEX(${IS}!$${I[col]}:$${I[col]},MATCH(${key},${IS}!$A:$A,0))),0)`;
    const docAuto = `IF(AND(COUNTIFS(${rngD('Item ID')},${key},${rngD('Applicable')},"Y")>0,COUNTIFS(${rngD('Item ID')},${key},${rngD('Applicable')},"Y",${rngD('Approved')},"Y")=COUNTIFS(${rngD('Item ID')},${key},${rngD('Applicable')},"Y")),MAXIFS(${rngD('Approval No.')},${rngD('Item ID')},${key},${rngD('Applicable')},"Y"),"")`;
    srs.push([cS(r.it.id),{v:r.it.no,s:'num'},cS(r.it.desc),cS(x.s.id),cS(x.s.name),cS(x.app?'Y':'N'),cD(o.plan),
      cF(`IF(${c('Applicable')}<>"Y","",IF(${c('Planned (override)')}<>"",${c('Planned (override)')},IF(${c('Stage Code')}="PO",IF(${c('PO Date')}>0,${c('PO Date')},""),IF(OR(${c('PO Date')}=0,${c('CDD')}=0),"",ROUND(${c('PO Date')}+${c('Timeline % (eff.)')}/100*(${c('CDD')}-${c('PO Date')}),0)))))`,'date'),
      cD(x.s.id==='PO'?null:o.act),
      cF(`IF(${c('Applicable')}<>"Y","N/A",IF(${c('Done')}="Y","Done",IF(AND(${c('Planned No.')}>0,ReportDate>${c('Planned No.')}),"Late "&(ReportDate-${c('Planned No.')})&"d",IF(${c('Is Current')}="Y","In progress","Pending"))))`),
      cS(x.s.custom?'Y':''),cS(x.s.custom?x.s.after:''),{v:x.s.custom?+x.s.weight:(o.w!==undefined&&o.w!==''?+o.w:''),s:'num'},{v:x.s.custom?+x.s.pct:(o.pct!==undefined&&o.pct!==''?+o.pct:''),s:'num'},
      cF(`IF(${c('Applicable')}<>"Y",0,IFERROR(${c('Weight (eff.)')}/SUMIFS(${rngG('Weight (eff.)')},${rngG('Item ID')},${key}),0))`,'pct'),
      {v:seq,s:'num'},
      cF(`IF(${c('Applicable')}<>"Y",0,IF(${c('Weight')}<>"",${c('Weight')},IFERROR(INDEX(${T.w},MATCH(${c('Stage Code')},${T.code},0)),0)))`,'num'),
      cF(`IF(${c('Timeline %')}<>"",${c('Timeline %')},IFERROR(INDEX(${T.pct},MATCH(${c('Stage Code')},${T.code},0)),0))`,'num'),
      cF(look('PO Date'),'date'), cF(look('CDD'),'date'),
      cF(`IF(${c('Planned (effective)')}="",0,${c('Planned (effective)')})`,'num'),
      cF(`IF(OR(${c('Applicable')}<>"Y",${c('Planned No.')}=0),0,MAXIFS(${rngG('Planned No.')},${sameItem(`,${rngG('Seq')},"<="&${c('Seq')}`)}))`,'num'),
      cF(`IF(${c('Planned Running')}=0,0,MAXIFS(${rngG('Planned No.')},${sameItem(`,${rngG('Seq')},"<"&${c('Seq')}`)}))`,'num'),
      cF(`IF(${c('Planned Running')}=0,0,IF(OR(${c('Prev Planned')}=0,${c('Prev Planned')}>=${c('Planned Running')}),${c('Planned Running')}-1,${c('Prev Planned')}))`,'num'),
      cF(`IF(${c('Applicable')}<>"Y","",IF(${c('Stage Code')}="PO",IF(${c('PO Date')}>0,${c('PO Date')},""),IF(${c('Actual')}<>"",${c('Actual')},IF(${c('Stage Code')}="DOC",${docAuto},""))))`,'date'),
      cF(`IF(${c('Actual (eff.)')}="",0,${c('Actual (eff.)')})`,'num'),
      cF(`IF(AND(${c('Applicable')}="Y",${c('Actual No.')}>0,${c('Actual No.')}<=ReportDate),"Y","N")`),
      cF(`IF(OR(${c('Applicable')}<>"Y",${c('Planned Running')}=0),0,${c('Share of Item %')}*IF(ReportDate>=${c('Planned Running')},1,MAX(0,(ReportDate-${c('Prev (curve)')})/MAX(1,${c('Planned Running')}-${c('Prev (curve)')}))))`,'pct'),
      cF(`IF(${c('Done')}="Y",${c('Share of Item %')},0)`,'pct'),
      cF(`IF(AND(${c('Applicable')}="Y",${c('Done')}="N",COUNTIFS(${sameItem(`,${rngG('Done')},"N",${rngG('Seq')},"<"&${c('Seq')}`)})=0),"Y","N")`),
      cF(`IF(${c('Is Current')}="Y",${key},"")`),
      cF(`IFERROR(INDEX(${rngI('Weight Used')},MATCH(${key},${rngI('ID')},0)),1)`,'num'),
      cF(`IFERROR(INDEX(${rngI('Has Plan')},MATCH(${key},${rngI('ID')},0)),0)`,'num'),
      cF(`${key}&"|"&${c('Stage Code')}`),
      cF(`IF(${c('Applicable')}<>"Y","—",IF(${c('Done')}="Y","Done "&TEXT(${c('Actual No.')},"dd-mmm-yy"),IF(AND(${c('Planned No.')}>0,ReportDate>${c('Planned No.')}),"Late "&(ReportDate-${c('Planned No.')})&"d",IF(${c('Is Current')}="Y","In progress"&IF(${c('Planned No.')}>0," · "&TEXT(${c('Planned No.')},"dd-mmm-yy"),""),IF(${c('Planned No.')}>0,"Plan "&TEXT(${c('Planned No.')},"dd-mmm-yy"),"–")))))`)]); });
  const stRules = [{type:'begins',v:'Done',st:'good'},{type:'begins',v:'Late',st:'crit'},{type:'begins',v:'In progress',st:'info'},{type:'eq',v:'—',st:'na'},{type:'eq',v:'N/A',st:'na'},{type:'begins',v:'Plan',st:'neu'},{type:'eq',v:'Pending',st:'neu'}];
  const smH=['Item ID','Sr.','Description','Material','CDD',...S.stages.map(s=>s.name),'Item-specific stages','Planned %','Actual %','Status'];
  const sm=[H(smH)];
  it.forEach((r,k)=>{ const rr=k+2; const lk = col => `IFERROR(INDEX(${rngI(col)},MATCH($A${rr},${rngI('ID')},0)),"")`;
    sm.push([cS(r.it.id),{v:r.it.no,s:'num'},cS(r.it.desc),cS(r.it.mat),cF(lk('CDD'),'date'),...S.stages.map(st=>cF(`IFERROR(INDEX(${rngG('Display')},MATCH($A${rr}&"|${fq(st.id)}",${rngG('Key')},0)),"—")`)),
      cS(r.stg.filter(x=>x.s.custom).map(x=>x.s.name).join('; '),'wrap'), cF(lk('Planned %'),'pct'), cF(lk('Actual %'),'pct'), cF(lk('Status'))]); });
  const sEnd = colL(4+S.stages.length);
  sheets.push({name:'Stage Matrix', rows:sm, cols:[10,6,34,9,11,...S.stages.map(()=>16),30,9,9,16], freeze:{r:1,c:3}, heights:{0:45},
    cf:[{ref:`F2:${sEnd}${Math.max(2,n+1)}`, rules:stRules},{ref:`${colL(8+S.stages.length)}2:${colL(8+S.stages.length)}${Math.max(2,n+1)}`, rules:[{type:'eq',v:'Dispatched',st:'good'},{type:'eq',v:'Critical',st:'crit'},{type:'eq',v:'Behind',st:'warn'},{type:'eq',v:'On track',st:'info'}]}]});
  sheets.push({name:'Stage Register', rows:srs, cols:[10,6,30,9,32,9,13,13,12,12,9,10,8,9,9,6,8,8,10,10,9,9,9,9,11,9,6,9,9,7,10,7,7,14,22], freeze:{r:1,c:5}, filter:`A1:${colL(GH.length-1)}${srs.length}`, heights:{0:30},
    cf:[{ref:`${G['Status']}2:${G['Status']}${Math.max(2,nG)}`, rules:stRules}]});

  // ---------- 8. Daily log ----------
  const lh=['Entry ID','Date','Item ID','Sr. No.','Description','Vendor','Update','Action By','Next Action','Target Date','Project ID'];
  const lrs=[H(lh)];
  [...LOG].sort((a,b)=>a.date<b.date?1:-1).forEach(l=>{ const x=S.items.find(i=>i.id===l.itemId)||{}; lrs.push([cS(l.id),cD(l.date),cS(l.itemId),{v:x.no||'',s:'num'},cS(x.desc||'General'),cS(x.id?eff(x,'vendor'):''),cS(l.text,'wrap'),cS(l.by),cS(l.next,'wrap'),cD(l.target),cS(l.projectId||'')]); });
  sheets.push({name:'Daily Log', rows:lrs, cols:[10,11,10,6,30,22,60,11,36,11,10], freeze:{r:1,c:0}, filter:`A1:${colL(lh.length-1)}${lrs.length}`});

  // ---------- Clients / Projects / Purchase orders ----------
  const ch=['Client ID','Client','Code','Contact Person','Email','Phone','Address','Notes'];
  sheets.push({name:'Clients', rows:[H(ch),...vis.clients.map(c=>[cS(c.id),cS(c.name),cS(c.code),cS(c.contact),cS(c.email),cS(c.phone),cS(c.address,'wrap'),cS(c.notes,'wrap')])], cols:[10,30,10,22,26,16,36,30], freeze:{r:1,c:2}});
  const ph=['Project ID','Client ID','Client','Project','Client Ref.','Location','Expeditor','Status','Start Date','Notes'];
  sheets.push({name:'Projects', rows:[H(ph),...vis.projects.map(p=>[cS(p.id),cS(p.clientId),cS((vis.clients.find(c=>c.id===p.clientId)||{}).name||''),cS(p.name),cS(p.ref),cS(p.location),cS(p.expeditor),cS(p.status),cD(p.start),cS(p.notes,'wrap')])], cols:[10,10,26,30,18,18,20,11,11,30], freeze:{r:1,c:4}});
  sheets.push({name:'Purchase Orders', rows:[H(OH),...vis.pos.map((o,k)=>{ const rr=k+2; const sel=`(${rngI('PO ID')}=$A${rr})`;
    return [cS(o.id),cS(o.projectId),cS((vis.projects.find(p=>p.id===o.projectId)||{}).name||''),cS(o.poNo),cS(o.vendor),cS(o.contact),cS(o.phone),cS(o.email),cD(o.poDate),cD(o.cdd),cD(o.edd),{v:o.value===''||o.value==null?'':+o.value,s:'num'},cS(o.currency),cS(o.remarks,'wrap'),
      cF(`SUMPRODUCT(--${sel})`,'num'), cF(`IFERROR(SUMPRODUCT(${sel}*${rngI('Planned %')}*${W_})/SUMPRODUCT(${sel}*${W_}),"")`,'pct'), cF(`IFERROR(SUMPRODUCT(${sel}*${rngI('Actual %')}*${W_})/SUMPRODUCT(${sel}*${W_}),"")`,'pct'), cF(`SUMPRODUCT(${sel}*(${rngI('Status')}="Dispatched"))`,'num')]; })],
    cols:[10,10,24,16,26,20,14,24,11,11,11,12,8,30,7,9,9,9], freeze:{r:1,c:4}, filter:`A1:R${nO}`});
  const svh=['Sub-vendor ID','PO ID','PO No.','Project ID','Business name','Contact person','Phone','Email','Notes'];
  const svrows=[H(svh)];
  vis.pos.forEach(po=>(po.subvendors||[]).forEach(sv=>svrows.push([
    cS(sv.id),cS(po.id),cS(po.poNo),cS(po.projectId),cS(sv.name),cS(sv.contact),cS(sv.phone),cS(sv.email),cS(sv.notes,'wrap')
  ])));
  sheets.push({name:'Sub-vendors', rows:svrows, cols:[14,12,18,12,28,22,16,28,36], freeze:{r:1,c:4}, filter:`A1:I${svrows.length}`});

  // ---------- Settings (drives the formulas) + hidden data ----------
  const st=[[{v:'Standard timeline, stage weights and document timings – these cells drive the formulas',s:'title'}],
    [{v:'Progress weighting',s:'bold'}, cS(S.meta.weighting==='weight'?'weight':'equal'), {v:'Type "equal" (each item counts the same) or "weight" (use the Weightage column on Items).',s:'hint'}],
    [{v:'Planned stage date = PO date + (timeline % × lead time from PO date to CDD). Planned R0 submission = PO date + submit days. Change a number here and the whole workbook re-plans.',s:'hint'}],[],
    H(['Code','Stage','Weight %','Planned at % of lead time'])];
  S.stages.forEach(s=>st.push([cS(s.id),cS(s.name),{v:+s.weight,s:'num'},{v:+s.pct,s:'num'}]));
  st.push([],H(['Code','Document type','Code / standard reference','Submit (days from PO)','Review days','Re-submit days']));
  S.docTypes.forEach(d=>st.push([cS(d.id),cS(d.name),cS(d.ref),{v:+d.submitDays,s:'num'},{v:+d.reviewDays,s:'num'},{v:+(d.resubmitDays??7),s:'num'}]));
  st.push([],H(['Category (applicability defaults – used by the tracker)',...S.docTypes.map(d=>d.id),...S.stages.map(s=>s.id)]));
  const rv=v=>v==='M'?'By material':v?'Yes':'No';
  S.cats.forEach(c=>st.push([cS(c.name),...S.docTypes.map(d=>cS(rv(c.docs[d.id]===undefined?0:c.docs[d.id]))),...S.stages.map(s=>cS(rv(c.stages[s.id]===undefined?1:c.stages[s.id])))]));
  sheets.push({name:'Settings', rows:st, cols:[30,40,36,22,12,12,...Array(20).fill(9)]});
  const cfg = JSON.stringify({kind:'DYC_EXPEDITING', v:APP_VERSION, pid:S.pid, demo:S.demo, meta:{preparedBy:S.meta.preparedBy, weighting:S.meta.weighting}, docTypes:S.docTypes, stages:S.stages, cats:S.cats});
  const chunks=[[ 'DYC_EXPEDITING_SETTINGS – do not edit' ]]; for(let i=0;i<cfg.length;i+=30000) chunks.push([cfg.slice(i,i+30000)]);
  sheets.push({name:'_data', rows:chunks, hidden:true});
  // order for the reader
  const order=['Dashboard','S-Curve','Items','Doc Matrix','Doc Register','Revision Log','Stage Matrix','Stage Register','Daily Log','Clients','Projects','Purchase Orders','Sub-vendors','Settings','_data'];
  sheets.sort((a,b)=>order.indexOf(a.name)-order.indexOf(b.name));
  return sheets;
}

/* ===================== Document files (attachments) =====================
   Files are kept in the browser's file storage (IndexedDB) on this computer, not inside the
   normal auto-save, so large PDFs do not slow the tracker down. "Save working copy" and
   "Client copy" carry the files inside the HTML; "Excel + files (ZIP)" puts them in a folder
   next to the workbook so the Excel hyperlinks open them. Links (SharePoint / OneDrive /
   network folder) can be added instead of uploading. */
const FDB = {db:null, mem:new Map()};
function idbOpen(){
  return new Promise((res,rej)=>{
    if(FDB.db) return res(FDB.db);
    try{ const r=indexedDB.open('dycexp-files',2);
      r.onupgradeneeded=()=>{ const d=r.result; if(!d.objectStoreNames.contains('files')) d.createObjectStore('files'); if(!d.objectStoreNames.contains('handles')) d.createObjectStore('handles'); };
      r.onsuccess=()=>{ FDB.db=r.result; res(FDB.db); }; r.onerror=()=>rej(r.error);
    }catch(e){ rej(e); }
  });
}
async function idbPut(store, key, val){ const db=await idbOpen(); return new Promise((res,rej)=>{ const tx=db.transaction(store,'readwrite'); tx.objectStore(store).put(val,key); tx.oncomplete=()=>res(); tx.onerror=()=>rej(tx.error); }); }
async function idbGet(store, key){ const db=await idbOpen(); return new Promise(res=>{ const rq=db.transaction(store).objectStore(store).get(key); rq.onsuccess=()=>res(rq.result||null); rq.onerror=()=>res(null); }); }
async function idbDel(store, key){ const db=await idbOpen(); return new Promise(res=>{ const tx=db.transaction(store,'readwrite'); tx.objectStore(store).delete(key); tx.oncomplete=()=>res(); tx.onerror=()=>res(); }); }
async function filePut(id, blob, projectId, fileName){
  if(RO) throw new Error('Read-only accounts cannot upload files.');
  const result=await api('/files/'+encodeURIComponent(id)+'?projectId='+encodeURIComponent(projectId),{
    method:'PUT',headers:{'Content-Type':blob.type||'application/octet-stream','X-Upload-Name':fileName||''},body:blob
  });
  FDB.mem.set(id, blob);
  try{ await idbPut('files', id, blob); }catch(err){ console.warn('Local file cache unavailable; the server copy is saved.',err); }
  return result;
}
async function fileGet(id){
  if(FDB.mem.has(id)) return FDB.mem.get(id);
  const response=await fetch('/api/files/'+encodeURIComponent(id),{credentials:'same-origin'});
  if(response.status===404) return null;
  if(!response.ok){
    let message=`File request failed (${response.status}).`;
    try{ const result=await response.json(); message=result.error||message; }catch(err){}
    throw new Error(message);
  }
  const blob=await response.blob(); FDB.mem.set(id,blob);
  try{ await idbPut('files',id,blob); }catch(err){ console.warn('Local file cache unavailable; file remains available from the server.',err); }
  return blob;
}
const fmtSize = b => b>1048576? (b/1048576).toFixed(1)+' MB' : Math.max(1,Math.round(b/1024))+' KB';
const blobToDataURL = b => new Promise(res=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.readAsDataURL(b); });
async function dataURLToBlob(u){ return (await fetch(u)).blob(); }
// all file references in a set of items
function fileRefs(items){ const out=[], seen=new Set(); items.forEach(it=>Object.entries(itemDocs(it)).forEach(([k,o])=>(o.revs||[]).forEach((x,i)=>(x.files||[]).forEach(f=>{ if(seen.has(f.id)) return; seen.add(f.id); out.push({it,k,i,f}); })))); return out; }
async function embedFiles(st){
  const refs = fileRefs(st.items).filter(x=>!x.f.url); const files={}; let total=0, missing=0;
  const embedded=Object.assign({},PENDING_FILES||{},S.files||{});
  for(const {f} of refs){
    if(files[f.id]) continue;
    if(embedded[f.id]){ files[f.id]=embedded[f.id]; total+=(await dataURLToBlob(embedded[f.id])).size; continue; }
    const blob=await fileGet(f.id);
    if(blob){ files[f.id]=await blobToDataURL(blob); total+=blob.size; }
    else missing++;
  }
  st.files=files; return {total, missing, count:Object.keys(files).length};
}
async function absorbEmbeddedFiles(){
  const F = Object.assign({}, PENDING_FILES||{}, S.files||{}); PENDING_FILES=null; delete S.files; if(!Object.keys(F).length) return;
  for(const [id,u] of Object.entries(F)){
    try{
      const blob=await dataURLToBlob(u); FDB.mem.set(id,blob);
      if(!RO){
        const ref=fileRefs(S.items).find(entry=>entry.f.id===id);
        if(ref) await filePut(id,blob,ref.it.projectId);
      }
    }catch(err){ console.error('Could not restore attached file '+id,err); toast('Could not restore an attached file: '+err.message); }
  }
  if(!RO) save();
}
async function openFile(f){
  if(f.url){ window.open(f.url,'_blank','noopener'); return; }
  try{
    const b = await fileGet(f.id);
    if(!b){ toast('This attached file is missing from the server. Re-attach it or restore a backup.'); return; }
    const u = URL.createObjectURL(b);
    if(/^(application\/pdf|image\/|text\/)/.test(b.type||f.type||'')) window.open(u,'_blank');
    else { const a=document.createElement('a'); a.href=u; a.download=f.name; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(()=>URL.revokeObjectURL(u), 60000);
  }catch(err){ toast('Could not open attached file: '+err.message); }
}
function fileChips(k, i, x){
  const fl = x.files||[];
  return `<div class="fchips">${fl.map((f,j)=>`<span class="fchip" title="${esc(f.name)}${f.size?' · '+fmtSize(f.size):''}${f.kind?' · '+esc(f.kind):''}${f.url?' · '+esc(f.url):''}"><a href="#" data-openfile="${k}|${i}|${j}">${f.url?'🔗':'📎'} ${esc(f.name.length>26? f.name.slice(0,24)+'…' : f.name)}</a>${f.kind?`<span class="hint"> ${esc(f.kind==='Returned (commented)'?'returned':f.kind==='Submitted'?'submitted':f.kind)}</span>`:''}${RO?'':`<button class="x" data-delfile="${k}|${i}|${j}" title="Remove">✕</button>`}</span>`).join('')}
    ${RO?'':`<button class="btn sm" data-addfile="${k}|${i}" title="Attach the actual document or add a link">+ File</button>`}</div>`;
}
function fileModal(k, i){
  const it=S.items.find(x=>x.id===DR); const rev=((itemDocs(it)[k]||{}).revs||[])[+i]||{};
  modal(`<h3>Add document file – R${i}</h3>
    <p class="hint">Attach the actual document for this revision (e.g. the submitted QAP, or the returned copy with client/TPI comments), or paste a link to it in SharePoint / OneDrive / a network folder.</p>
    <div class="form" style="grid-template-columns:1fr 1fr">
      <label>This file is the<select class="in" id="fmKind"><option ${!rev.ret?'selected':''}>Submitted</option><option ${rev.ret?'selected':''}>Returned (commented)</option><option>Other</option></select></label><span></span>
      <label class="w2" style="grid-column:span 2">Upload file(s) from this computer<input class="in" type="file" id="fmFiles" multiple><span class="hint">PDF, DOCX, XLSX, DWG, JPG or PNG; maximum 25 MB per file.</span></label>
      <div style="grid-column:span 2;text-align:center" class="hint">— or —</div>
      <label>Link (URL or network path)<input class="in" id="fmUrl" placeholder="https://… or \\\\server\\share\\QAP_R0.pdf"></label>
      <label>Name to show for the link<input class="in" id="fmName" placeholder="QAP R0 (SharePoint)"></label>
    </div>
    <div class="btngrp" style="margin-top:12px"><button class="btn pri" data-filesave="${k}|${i}">Add</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
function editSubOrderModal(index){
  const it=S.items.find(item=>item.id===DR), sub=it&&it.subOrders&&it.subOrders[index];
  if(!sub){ toast('This sub-order is no longer available. Refresh and try again.'); return; }
  modal(`<h3>Edit sub-order</h3>
    <p class="hint">To complete the Raw Material stage, every sub-order must have status Received and MTC reviewed set to Yes.</p>
    <div class="form" style="grid-template-columns:1fr 1fr">
      <label>Sub-vendor<input class="in" id="soEditVendor" value="${esc(sub.subVendor||'')}"></label><label>Sub-PO no.<input class="in" id="soEditNo" value="${esc(sub.subPoNo||'')}"></label>
      <label>Description<input class="in" id="soEditDesc" value="${esc(sub.description||'')}"></label><label>Sub-PO date<input class="in" type="date" id="soEditPoDate" value="${esc(sub.subPoDate||'')}"></label>
      <label>Expected date<input class="in" type="date" id="soEditExpected" value="${esc(sub.expectedDate||'')}"></label><label>Received date<input class="in" type="date" id="soEditReceived" value="${esc(sub.receivedDate||'')}"></label>
      <label>MTC reviewed<select class="in" id="soEditMtc"><option value="No" ${sub.mtcReviewed==='Yes'?'':'selected'}>No</option><option value="Yes" ${sub.mtcReviewed==='Yes'?'selected':''}>Yes</option></select></label>
      <label>Heat no.<input class="in" id="soEditHeat" value="${esc(sub.heatNo||'')}"></label>
      <label>Status<select class="in" id="soEditStatus"><option value="Ordered" ${sub.status==='Received'||sub.status==='Rejected'?'':'selected'}>Ordered</option><option value="Received" ${sub.status==='Received'?'selected':''}>Received</option><option value="Rejected" ${sub.status==='Rejected'?'selected':''}>Rejected</option></select></label>
      <label class="w2">Remarks<input class="in" id="soEditRemarks" value="${esc(sub.remarks||'')}"></label>
    </div>
    <div class="btngrp" style="margin-top:12px"><button class="btn pri" data-act="saveSubOrder" data-suborder="${index}">Save sub-order</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
async function fileSave(k, i){
  const it=S.items.find(x=>x.id===DR);
  if(!it){ toast('This item is no longer available. Refresh and try again.'); return; }
  const button=document.querySelector('#layer [data-filesave]');
  const kind=$('#fmKind').value; const files=[...($('#fmFiles').files||[])]; const url=$('#fmUrl').value.trim();
  let staged=[], stagedIndexes=[];
  try{
    if(button&&button.dataset.stagedFiles) staged=JSON.parse(button.dataset.stagedFiles);
    if(button&&button.dataset.stagedIndexes) stagedIndexes=JSON.parse(button.dataset.stagedIndexes);
  }catch(err){ toast('The pending upload could not be recovered. Close this form and choose the files again.'); return; }
  if(!files.length && !url && !staged.length){ toast('Choose a file or enter a link'); return; }
  const tooLarge=files.find(file=>file.size>25*1048576);
  if(tooLarge){ toast(`${tooLarge.name} is ${fmtSize(tooLarge.size)}. The maximum size is 25 MB per file.`); return; }
  const unsupported=files.find(file=>!/\.(pdf|docx|xlsx|dwg|jpe?g|png)$/i.test(file.name));
  if(unsupported){ toast(`Unsupported file type: ${unsupported.name}. Choose PDF, DOCX, XLSX, DWG, JPG or PNG.`); return; }
  if(button){ button.disabled=true; button.textContent=files.length?'Uploading...':'Saving...'; }
  try{
    for(let index=0;index<files.length;index++){
      const file=files[index];
      if(stagedIndexes.includes(index)) continue;
      if(button) button.textContent=`Uploading ${index+1}/${files.length}...`;
      const id=uid('F');
      await filePut(id,file,it.projectId,file.name);
      staged.push({id,name:file.name,size:file.size,type:file.type,kind,added:todayIso()});
      stagedIndexes.push(index);
      if(button){ button.dataset.stagedFiles=JSON.stringify(staged); button.dataset.stagedIndexes=JSON.stringify(stagedIndexes); }
    }
    if(url&&!staged.some(ref=>ref.url===url)){
      let name=$('#fmName').value.trim();
      if(!name) name=decodeURIComponent(url.split(/[\\/]/).filter(Boolean).pop()||'Link');
      staged.push({id:uid('F'),name,url,kind,added:todayIso()});
      if(button) button.dataset.stagedFiles=JSON.stringify(staged);
    }
  }catch(err){
    if(button){
      button.disabled=false; button.textContent='Retry upload';
      if(staged.length){
        const cancel=document.querySelector('#layer [data-act="closeModal"]');
        if(cancel) cancel.disabled=true;
        $('#fmFiles').disabled=true; $('#fmUrl').disabled=true; $('#fmName').disabled=true;
      }
    }
    toast('Could not upload file: '+err.message);
    return;
  }
  const o=ensureItemDocs(it)[k], rev=o.revs[+i];
  rev.files=rev.files||[];
  staged.forEach(file=>{ if(!rev.files.some(existing=>existing.id===file.id)) rev.files.push(file); });
  if(button) button.textContent='Saving...';
  save();
  try{ await flushPendingSave(); }
  catch(err){
    if(button){
      button.disabled=false; button.textContent='Retry save';
      const cancel=document.querySelector('#layer [data-act="closeModal"]');
      if(cancel) cancel.disabled=true;
      $('#fmFiles').disabled=true; $('#fmUrl').disabled=true; $('#fmName').disabled=true;
    }
    toast('The file uploaded, but its tracker record could not be saved: '+err.message);
    return;
  }
  if(button){ delete button.dataset.stagedFiles; delete button.dataset.stagedIndexes; }
  afterFileChange();
  toast('File uploaded and saved. It will open from the tracker and Excel export.');
}
document.addEventListener('click', async e=>{
  const t=e.target;
  const of=t.closest('[data-openfile]'); if(of){ e.preventDefault(); const [k,i,j]=of.dataset.openfile.split('|'); const it=S.items.find(x=>x.id===DR); const f=itemDocs(it)[k].revs[+i].files[+j]; openFile(f); return; }
  const af=t.closest('[data-addfile]'); if(af){ const [k,i]=af.dataset.addfile.split('|'); fileModal(k,i); return; }
  const fs=t.closest('[data-filesave]'); if(fs){ const [k,i]=fs.dataset.filesave.split('|'); fileSave(k,i); return; }
  const df=t.closest('[data-delfile]'); if(df){ const [k,i,j]=df.dataset.delfile.split('|'); const it=S.items.find(x=>x.id===DR); const fl=ensureItemDocs(it)[k].revs[+i].files; if(!confirm(`Remove "${fl[+j].name}" from this revision?`)) return; fl.splice(+j,1); save(); afterFileChange(); return; }
});
// Excel + document files as one ZIP (hyperlinks in the workbook open the files in the Documents folder)
async function exportZip(){
  const blob = await buildXlsx(buildWorkbookSheets());
  const z = new JSZip(); const base=fileBase();
  z.file(base+'_Expediting.xlsx', blob);
  let n=0, miss=0;
  const seenDocs=new Set();
  for(const r of C.items){ for(const d of r.docs){ const key=(r.it.docGroupId||r.it.id)+'|'+d.dt.id; if(seenDocs.has(key)) continue; seenDocs.add(key); (d.o.revs||[]).forEach((x,i)=>(x.files||[]).forEach(f=>{ if(f.url) return; n++; z.file(filePath(r,d.dt,i,f), fileGet(f.id).then(b=>{ if(!b){ miss++; return new Blob([`File "${f.name}" was not stored on the computer that made this export.`],{type:'text/plain'}); } return b; })); })); } }
  z.file('README.txt', `Unzip this folder and open ${base}_Expediting.xlsx.\r\nThe "Open file" links in the Doc Register and Revision Log sheets open the documents in the Documents folder.\r\nKeep the workbook and the Documents folder together.\r\n`);
  const out = await z.generateAsync({type:'blob', compression:'DEFLATE'});
  download(out, base+'_Expediting_with_documents.zip');
  toast(`Excel + ${n} document file(s) exported${miss?` (${miss} missing on this computer)`:''}`);
}

/* ===================== Linked Excel file =====================
   The user picks an .xlsx once (Chrome / Edge). After every change the tracker rewrites that
   file for the chosen client/project. If the file is edited and saved in Excel, the tracker
   notices and offers to load the changes. */
const LINK = {handle:null, status:'', timer:null, poll:null, busy:false, pending:false};
const canLink = () => typeof window.showSaveFilePicker === 'function';
function linkScopeLabel(){ if(!S.link) return ''; const sc=S.link.scope||{}; const pj=S.projects.find(p=>p.id===sc.project); const c=S.clients.find(x=>x.id===sc.client); return pj? pj.name : c? c.name+' (all projects)' : 'all clients'; }
async function linkPick(){
  if(!canLink()){ modal(`<h3>Linking needs Google Chrome or Microsoft Edge</h3><p>This browser cannot keep an Excel file updated automatically. Open the tracker in Chrome or Edge, or use <b>Export Excel</b> after each update.</p><div class="btngrp"><button class="btn" data-act="closeModal">OK</button></div>`); return; }
  try{
    const h = await window.showSaveFilePicker({suggestedName: fileBase().replace(/_\d{4}-\d{2}-\d{2}$/,'')+'_Expediting_LIVE.xlsx', types:[{description:'Excel workbook', accept:{'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':['.xlsx']}}]});
    LINK.handle=h; S.link={name:h.name, scope:{client:UI.cClient, project:UI.cProject}, savedAt:0};
    try{ await idbPut('handles', S.pid, h); }catch(e){}
    save(true); await linkWrite(); startPoll();
    toast('Excel file linked – it is now updated automatically after every change');
  }catch(e){ if(e && e.name!=='AbortError') alert('Could not link the file: '+e.message); }
}
async function linkRestore(){
  if(RO || !S.link || !canLink()) return;
  try{ const h=await idbGet('handles', S.pid); if(!h) { LINK.status='lost'; renderLinkBar(); return; }
    LINK.handle=h; const p=await h.queryPermission({mode:'readwrite'}); LINK.status = p==='granted'? 'ok' : 'reconnect'; renderLinkBar(); startPoll(); }catch(e){ LINK.status='lost'; renderLinkBar(); }
}
async function linkReconnect(){
  if(!LINK.handle) return linkPick();
  try{ const p=await LINK.handle.requestPermission({mode:'readwrite'}); if(p==='granted'){ LINK.status='ok'; await linkWrite(); startPoll(); } }catch(e){ alert(e.message); }
  renderLinkBar();
}
function linkUnlink(){ if(!confirm('Stop updating the linked Excel file? The file itself is not deleted.')) return; S.link=null; LINK.handle=null; LINK.status=''; clearInterval(LINK.poll); idbDel('handles', S.pid).catch(()=>{}); save(true); renderLinkBar(); }
function linkSchedule(){ if(RO || !S.link || !LINK.handle) return; LINK.pending=true; clearTimeout(LINK.timer); LINK.timer=setTimeout(linkWrite, 2000); }
async function linkWrite(){
  if(!LINK.handle || LINK.busy) return; LINK.busy=true;
  const keep={c:UI.cClient,p:UI.cProject};
  try{
    if(await LINK.handle.queryPermission({mode:'readwrite'})!=='granted'){ LINK.status='reconnect'; return; }
    const sc=S.link.scope||{}; UI.cClient=sc.client||''; UI.cProject=sc.project||'';
    const blob = await buildXlsx(buildWorkbookSheets());
    UI.cClient=keep.c; UI.cProject=keep.p; computeAll();
    const w = await LINK.handle.createWritable(); await w.write(blob); await w.close();
    const f = await LINK.handle.getFile(); S.link.savedAt=f.lastModified; S.link.lastOk=Date.now(); LINK.status='ok'; LINK.pending=false;
    save(true);
  }catch(e){ UI.cClient=keep.c; UI.cProject=keep.p; computeAll(); LINK.status='locked'; console.warn('linked Excel write failed', e); }
  finally{ LINK.busy=false; renderLinkBar(); }
}
function startPoll(){
  clearInterval(LINK.poll);
  LINK.poll=setInterval(async ()=>{
    if(!LINK.handle || document.visibilityState!=='visible' || LINK.busy) return;
    try{
      if(LINK.status==='locked' && LINK.pending){ await linkWrite(); return; }
      if(LINK.status!=='ok') return;
      const f=await LINK.handle.getFile();
      if(S.link && f.lastModified > (S.link.savedAt||0)+1500){ LINK.status='changed'; renderLinkBar(); }
    }catch(e){}
  }, 8000);
}
async function linkLoadChanges(){
  try{ const f=await LINK.handle.getFile(); S.link.savedAt=f.lastModified; await importXlsx(f); LINK.status='ok'; save(true); renderLinkBar(); }catch(e){ alert('Could not read the linked file: '+e.message); }
}
function linkKeepTracker(){ LINK.status='ok'; linkWrite(); }
function renderLinkBar(){
  const el=$('#linkbar'); if(!el) return;
  const b=$('#bLink'); if(b) b.textContent = S.link? 'Excel link ▾' : 'Link Excel file';
  if(RO || !S.link){ el.innerHTML=''; return; }
  const nm=esc(S.link.name), sc=esc(linkScopeLabel());
  const when = S.link.lastOk? new Date(S.link.lastOk).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) : '—';
  const msg = {
    ok:`🔗 Live Excel: <b>${nm}</b> (${sc}) – updated automatically after every change · last update ${when}`,
    reconnect:`🔗 Live Excel <b>${nm}</b> is paused – the browser needs your permission again after re-opening the tracker.`,
    locked:`⚠ Could not update <b>${nm}</b> – it is probably open in Excel. Close it there; the tracker retries automatically.`,
    changed:`✎ <b>${nm}</b> was edited and saved in Excel.`,
    lost:`🔗 The link to <b>${nm}</b> was lost on this computer.`
  }[LINK.status||'reconnect'];
  const btns = {
    ok:`<button class="btn sm" data-act="linkLoad">Load changes made in Excel</button><button class="btn sm" data-act="linkUnlink">Unlink</button>`,
    reconnect:`<button class="btn sm pri" data-act="linkReconnect">Reconnect</button><button class="btn sm" data-act="linkUnlink">Unlink</button>`,
    locked:`<button class="btn sm" data-act="linkRetry">Retry now</button>`,
    changed:`<button class="btn sm pri" data-act="linkLoad">Load those changes into the tracker</button><button class="btn sm" data-act="linkKeep">Keep tracker version (overwrite Excel)</button>`,
    lost:`<button class="btn sm pri" data-act="linkPick">Link again</button><button class="btn sm" data-act="linkUnlink">Unlink</button>`
  }[LINK.status||'reconnect'];
  el.innerHTML = `<div class="linkbar ${LINK.status==='locked'||LINK.status==='changed'?'warn':''}"><span>${msg}</span><span class="btngrp">${btns}</span></div>`;
}
document.addEventListener('click', e=>{
  const a=e.target.closest('[data-act]'); if(!a) return;
  const f={linkPick, linkReconnect, linkUnlink, linkLoad:linkLoadChanges, linkKeep:linkKeepTracker, linkRetry:linkWrite}[a.dataset.act];
  if(f){ e.stopPropagation(); f(); }
}, true);

/* ===================== Item S-curves, revisions register, detailed report ===================== */
const HEX = {p:'#2a78d6', a:'#eb6834', e:'#1baf7a', ink:'#1b2130', mute:'#6b7385', grid:'#e6e8ee', axis:'#9aa1b0', navy:'#14235c'};

/* ---------- item curve data ---------- */
function itemCurve(r){
  const anyAct = r.apps.some(x=>x.act!=null);
  if(!r.hasPlan && !anyAct) return null;
  let lo=Infinity, hi=-Infinity;
  if(r.po!=null){ lo=Math.min(lo,r.po); hi=Math.max(hi,r.po); }
  r.apps.forEach(x=>{ if(x.plan!=null){ lo=Math.min(lo,x.planM); hi=Math.max(hi,x.planM); } if(x.act!=null){ lo=Math.min(lo,x.act); hi=Math.max(hi,x.act); } });
  [r.cdd, r.edd].forEach(v=>{ if(v!=null) hi=Math.max(hi,v); });
  if(!isFinite(lo)) return null;
  if(R>lo) hi=Math.max(hi, Math.min(R, hi+30));          // show up to the report date (or 30 days past plan)
  if(hi-lo<7) hi=lo+7;
  const step=Math.max(1, Math.ceil((hi-lo)/60)); const days=[]; for(let d=lo; d<hi; d+=step) days.push(d); days.push(hi);
  if(R>=lo && R<=hi && !days.includes(R)){ days.push(R); days.sort((a,b)=>a-b); }
  const data = days.map(d=>({d, p: r.hasPlan? planAt(r,d) : null, a: d<=R ? actAt(r,d,d===R) : null}));
  const marks = r.apps.map(x=>({name:x.s.name, plan:x.plan!=null? x.planM : null, act:x.act, done:x.done, cumPlan:x.cum}));
  return {data, marks, lo, hi};
}
/* ---------- generic line chart (static SVG, hex colours so it also works inside saved reports) ---------- */
function lineSVG(o){
  const {data, series, W, H} = o; const compact=!!o.compact;
  const m = compact? {l:30,r:10,t:8,b:18} : {l:44,r:o.labels===false?14:120,t:14,b:30};
  const x0=data[0].d, x1=data[data.length-1].d;
  const X = d => m.l + (d-x0)/Math.max(1,x1-x0)*(W-m.l-m.r);
  const Y = v => m.t + (1-v/100)*(H-m.t-m.b);
  const fs = compact? 9 : 11;
  let g='';
  (compact?[0,50,100]:[0,25,50,75,100]).forEach(v=>{ g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${HEX.grid}"/><text x="${m.l-5}" y="${Y(v)+3}" text-anchor="end" font-size="${fs}" fill="${HEX.mute}">${v}%</text>`; });
  const nt = compact? 2 : Math.min(6, data.length);
  for(let i=0;i<nt;i++){ const d=Math.round(x0+(x1-x0)*i/(nt-1||1)); g+=`<text x="${X(d)}" y="${H-m.b+(compact?12:17)}" text-anchor="${i===0?'start':i===nt-1?'end':'middle'}" font-size="${fs}" fill="${HEX.mute}">${fd(d)}</text>`; }
  g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="${HEX.axis}"/>`;
  if(R>=x0 && R<=x1){ const rx=X(R); g+=`<line x1="${rx}" x2="${rx}" y1="${m.t}" y2="${Y(0)}" stroke="${HEX.navy}" stroke-dasharray="2 3"/>`; if(!compact) g+=`<text x="${rx}" y="${m.t+9}" dx="${rx>W-m.r-90?-4:4}" text-anchor="${rx>W-m.r-90?'end':'start'}" font-size="10.5" font-weight="600" fill="${HEX.navy}">Report date ${fd(R)}</text>`; }
  let lines='', labels=[];
  series.forEach(s=>{
    const pts=data.filter(p=>p[s.k]!=null); if(!pts.length) return;
    lines += `<path d="${pts.map((p,i)=>(i?'L':'M')+X(p.d).toFixed(1)+','+Y(p[s.k]).toFixed(1)).join(' ')}" fill="none" stroke="${s.color}" stroke-width="${compact?1.8:2.25}" stroke-linejoin="round" stroke-linecap="round" ${s.dash?`stroke-dasharray="${s.dash}"`:''}/>`;
    const last = s.k==='a'? pts[pts.length-1] : (pts.find(p=>p.d===R) || pts[pts.length-1]);
    if(s.k==='a') lines += `<circle cx="${X(last.d)}" cy="${Y(last[s.k])}" r="${compact?3:4}" fill="${s.color}" stroke="#fff" stroke-width="1.5"/>`;
    labels.push({y:Y(last[s.k]), text:`${s.name} ${Math.round(last[s.k])}% · ${fd(last.d)}`, col:s.color});
  });
  if(o.marks && !compact){ o.marks.forEach(mk=>{ if(mk.plan!=null && mk.plan>=x0 && mk.plan<=x1){ lines += `<circle cx="${X(mk.plan)}" cy="${Y(mk.cumPlan)}" r="3" fill="#fff" stroke="${HEX.p}" stroke-width="1.5"><title>${esc(mk.name)}: planned ${fd(mk.plan)}${mk.act!=null?' · actual '+fd(mk.act):''}</title></circle>`; } }); }
  let lt='';
  if(!compact && o.labels!==false){ labels.sort((a,b)=>a.y-b.y); for(let i=1;i<labels.length;i++) if(labels[i].y-labels[i-1].y<14) labels[i].y=labels[i-1].y+14;
    lt = labels.map(l=>`<line x1="${W-m.r+2}" x2="${W-m.r+7}" y1="${l.y}" y2="${l.y}" stroke="${l.col}" stroke-width="3"/><text x="${W-m.r+10}" y="${l.y+4}" font-size="11.5" font-weight="600" fill="${HEX.ink}">${esc(l.text)}</text>`).join(''); }
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif" style="width:100%;height:auto;display:block" role="img" aria-label="${esc(o.title||'S-curve')}"><rect width="${W}" height="${H}" fill="#fff"/>${g}${lines}${lt}</svg>`;
}
const ITEM_SERIES = [{k:'p',name:'Planned',color:HEX.p,dash:'6 4'},{k:'a',name:'Actual',color:HEX.a}];
function itemCurveSVG(r, W, H, compact){
  const c = itemCurve(r); if(!c) return null;
  return lineSVG({data:c.data, series:ITEM_SERIES, W, H, compact, marks:c.marks, title:`Item ${r.it.no} S-curve`});
}
const legendHTML = `<div class="legend"><span><svg width="26" height="10"><line x1="1" x2="25" y1="5" y2="5" stroke="${HEX.p}" stroke-width="2.5" stroke-dasharray="6 4"/></svg>Planned (standard timeline)</span><span><svg width="26" height="10"><line x1="1" x2="25" y1="5" y2="5" stroke="${HEX.a}" stroke-width="2.5"/></svg>Actual</span><span><svg width="14" height="10"><line x1="7" x2="7" y1="0" y2="10" stroke="${HEX.navy}" stroke-dasharray="2 2"/></svg>Report date</span><span><svg width="12" height="12"><circle cx="6" cy="6" r="3.5" fill="#fff" stroke="${HEX.p}" stroke-width="1.5"/></svg>Planned stage milestones (hover)</span></div>`;

/* ---------- Item S-curves tab (one small chart per item) ---------- */
function renderCurves(){
  const L = filtered();
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>Item-wise S-curves</h3><div class="sub">Planned (dashed) vs actual progress of every item from PO to dispatch. Click a chart to open the item; use <b>Detailed report</b> for a printable item-by-item report.</div></div>
    <button class="btn pri noprint" data-act="repOpen">Detailed report</button></div>${filterBar()}
    <div class="curvegrid">${L.map(r=>{ const svg=itemCurveSVG(r,320,130,true); return `<div class="ccard" data-open="${r.it.id}">
      <div class="cchead"><b>#${r.it.no} ${esc(r.it.desc)}</b>${r.it.tag?` <span class="hint">${esc(r.it.tag)}</span>`:''}</div>
      <div class="hint">${esc(r.vendor||'—')}${r.cdd!=null?' · CDD '+fd(r.cdd):''}</div>
      ${svg||`<div class="empty" style="padding:30px 6px">No plan – PO date / CDD missing</div>`}
      <div class="ccfoot">${stChip(r.status)}<span class="hint">Plan <b>${pct0(r.planPct)}</b> · Actual <b>${pct0(r.actPct)}</b></span></div></div>`; }).join('')}</div></div>`;
  setTimeout(()=>{ const c=$('#fcount'); if(c) c.textContent = `${L.length} of ${C.items.length} items`; });
  return h;
}

/* ---------- Document register & revisions tab ---------- */
const REV_STAT_OPTS = [['','All statuses'],['U/S','U/S – not yet submitted'],['U/R','U/R – under review'],['U/RS','U/RS – to be re-submitted'],['A','A – approved'],['AC','AC – approved with comments'],['LATE','Overdue (any)'],['R2','At R2 or later'],['FILES','With files attached'],['NOFILES','Submitted but no file attached']];
function revRows(){
  const out=[], seen=new Set();
  filtered().forEach(r=>r.docs.forEach(d=>{
    if(!d.app) return;
    const key=(r.it.docGroupId||r.it.id)+'|'+d.dt.id;
    if(seen.has(key)) return;
    seen.add(key);
    if(UI.rDoc){ if(UI.rDoc==='__X'){ if(!d.dt.custom) return; } else if(d.dt.id!==UI.rDoc) return; }
    const late = d.overdueSub||d.overdueResub||d.overdueRev; const hasF = d.revs.some(x=>x.files&&x.files.length);
    const f = UI.rStat;
    if(f==='LATE' && !late) return; if(f==='R2' && d.cycles<3) return; if(f==='FILES' && !hasF) return; if(f==='NOFILES' && (!d.cycles || hasF)) return;
    if(f && !['LATE','R2','FILES','NOFILES'].includes(f) && d.status!==f) return;
    out.push({r,d});
  }));
  return out;
}
function revCell(r, d, i){
  const x = d.revs[i]; if(!x) return '<td class="rcell"></td>';
  const code = x.code || (x.sub? 'U/R' : '');
  const cls = {A:'c-good',AC:'c-ok2',RS:'c-ser',RJ:'c-crit','U/R':'c-info'}[code] || 'c-neu';
  const nf = (x.files||[]).length;
  return `<td class="rcell"><div class="rbox" data-revcell="${r.it.id}|${d.dt.id}|${i}" title="Click to edit R${i}${x.cmt?'\n'+esc(x.cmt):''}">
    <div><b>R${i}</b> ${code?chip(cls,code):chip('c-neu','not sent')}${nf?` <span title="${nf} file(s)">📎${nf>1?nf:''}</span>`:''}</div>
    <div class="hint">Sub ${fd(x.sub)||'—'}</div><div class="hint">Ret ${fd(x.ret)||'—'}</div></div></td>`;
}
function renderRevs(){
  const rows = revRows();
  const maxRev = Math.max(3, ...rows.map(x=>x.d.revs.length));
  const all = C.docsAll;
  const cnt = (f)=>all.filter(f).length;
  const tiles = [['Documents to furnish',all.length,''],['Not yet submitted',cnt(d=>d.status==='U/S'),'U/S'],['Under review',cnt(d=>d.status==='U/R'),'U/R'],['To be re-submitted',cnt(d=>d.status==='U/RS'),'U/RS'],['Approved (A / AC)',cnt(d=>d.appr),'A'],['Overdue',cnt(d=>d.overdueSub||d.overdueResub||d.overdueRev),'LATE'],['At R2 or later',cnt(d=>d.cycles>=3),'R2']];
  let h = `<div class="card"><div class="cardhead"><div class="grow"><h3>Document register &amp; revisions</h3><div class="sub">Every document the vendors have to furnish, with each submission R0, R1, R2 … side by side. Click a revision box to edit dates, return code, comments and files; <b>+ R</b> adds the next submission.</div></div>
    <div class="btngrp edit-only"><button class="btn" data-act="xdocNew">+ Add document to items</button></div></div>
    <div class="rtiles">${tiles.map(([l,v,f])=>`<button class="rtile ${UI.rStat===f&&f?'on':''}" data-rstat="${f}"><b>${v}</b><span>${l}</span></button>`).join('')}</div>
    ${filterBar(`<select data-ui="rDoc"><option value="">All document types</option>${S.docTypes.map(d=>`<option value="${d.id}" ${UI.rDoc===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}<option value="__X" ${UI.rDoc==='__X'?'selected':''}>Item-specific documents</option></select>
      <select data-ui="rStat">${REV_STAT_OPTS.map(([v,l])=>`<option value="${v}" ${UI.rStat===v?'selected':''}>${l}</option>`).join('')}</select>`)}
    <div class="tw tall"><table class="t"><tr><th class="sticky1">#</th><th>Item</th><th>Vendor</th><th>Document</th><th>Doc no.</th><th>Plan R0</th>${Array.from({length:maxRev},(_,i)=>`<th class="rcell">R${i}</th>`).join('')}<th>Current</th><th class="num">Vendor delay</th><th class="num">Review delay</th><th class="edit-only"></th></tr>
    ${rows.map(({r,d})=>`<tr><td class="sticky1">${r.it.no}</td><td class="desc">${esc(r.it.desc)}${r.it.tag?` <span class="hint">${esc(r.it.tag)}</span>`:''}</td><td>${esc(r.vendor)}</td><td class="desc">${esc(d.dt.name)}${d.dt.custom?' '+chip('c-info','item'):''}</td><td>${esc(d.o.no||'')}</td><td>${fd(d.planSub)}</td>
      ${Array.from({length:maxRev},(_,i)=>revCell(r,d,i)).join('')}
      <td>${docChip(d)}</td><td class="num">${d.vDelay?d.vDelay+' d':''}</td><td class="num">${d.rDelay?d.rDelay+' d':''}</td>
      <td class="edit-only">${d.appr?'':`<button class="btn sm pri" data-revadd="${r.it.id}|${d.dt.id}" title="Add the next submission">+ R${d.revs.length}</button>`}</td></tr>`).join('') || `<tr><td colspan="${10+maxRev}" class="hint">No documents match the filters.</td></tr>`}</table></div>
    <p class="hint">${rows.length} document(s) shown. Hover a box to see the comments.</p></div>`;
  setTimeout(()=>{ const c=$('#fcount'); if(c) c.textContent = `${new Set(rows.map(x=>x.r.it.id)).size} items · ${rows.length} documents`; });
  return h;
}
let REVM = null;   // revision being edited from the register
function revModal(itemId, k, i){
  if(!REVM) REVM = {prevDR: DR}; Object.assign(REVM,{itemId,k,i:+i}); DR = itemId;
  const it=S.items.find(x=>x.id===itemId); const o=itemDocs(it)[k]; const x=o.revs[+i]; const dt=docTypesFor(it).find(d=>d.id===k)||{name:k};
  const dis = RO?'disabled':'';
  modal(`<h3>#${it.no} ${esc(it.desc)} – ${esc(dt.name)} – R${i}</h3>
    <div class="form" style="grid-template-columns:1fr 1fr 1fr">
      <label>Submitted on<input class="in" type="date" id="rmSub" value="${esc(x.sub||'')}" ${dis}></label>
      <label>Returned on<input class="in" type="date" id="rmRet" value="${esc(x.ret||'')}" ${dis}></label>
      <label>Return code<select class="in" id="rmCode" ${dis}>${REV_CODES.map(c=>`<option value="${c.id}" ${(x.code||'')===c.id?'selected':''}>${c.label}</option>`).join('')}</select></label>
      <label>Revision cause<select class="in" id="rmReason" ${dis}><option value="vendor" ${x.reason!=='client'?'selected':''}>Vendor / normal</option><option value="client" ${x.reason==='client'?'selected':''}>Client scope change</option></select></label>
      <label style="grid-column:span 3">Comments / transmittal ref.<input class="in" id="rmCmt" value="${esc(x.cmt||'')}" ${dis}></label>
      <div style="grid-column:span 3"><div class="hint" style="margin-bottom:4px">Document files for this revision</div>${fileChips(k,i,x)}</div>
    </div>
    <div class="btngrp" style="margin-top:12px">${RO?'':`<button class="btn pri" data-act="rmSave">Save</button><button class="btn danger" data-act="rmDel">Delete this revision</button>`}<button class="btn" data-act="closeModal">Close</button><button class="btn" data-act="rmItem">Open item</button></div>`);
}
function revModalClose(){ if(!REVM) return; DR = REVM.prevDR; REVM=null; }
function afterFileChange(){ if(REVM){ revModal(REVM.itemId, REVM.k, REVM.i); render(); } else { $('#layer').innerHTML=''; drawDrawer('docs'); render(); } }
function xdocModal(){
  const items = C.items;
  modal(`<h3>Add a document to be furnished</h3><p class="hint">For a document every item needs, add a document type in Settings instead.</p>
    <div class="form" style="grid-template-columns:1fr 1fr">
      <label style="grid-column:span 2">Item<select class="in" id="xnItem">${items.map(r=>`<option value="${r.it.id}">${r.it.no}. ${esc(r.it.desc)}${r.vendor?' – '+esc(r.vendor):''}</option>`).join('')}</select></label>
      <label>Document name<input class="in" id="xnName" placeholder="e.g. Rubber Lining Procedure"></label>
      <label>Code / spec reference<input class="in" id="xnRef"></label>
      <label>Plan R0 submission (days from PO)<input class="in" type="number" id="xnDays" value="14"></label>
      <label>Add to<select class="in" id="xnScope"><option value="item">this item only</option><option value="cat">all items of the same category</option><option value="po">all items on the same PO</option><option value="proj">all items in the same project</option>${UI.sel.size?`<option value="sel">${UI.sel.size} selected items</option>`:''}</select></label>
    </div><div class="btngrp" style="margin-top:12px"><button class="btn pri" data-act="xnGo">Add document</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
document.addEventListener('click', e=>{
  const t=e.target;
  const rc=t.closest('[data-revcell]'); if(rc){ const [id,k,i]=rc.dataset.revcell.split('|'); revModal(id,k,i); return; }
  const ra=t.closest('[data-revadd]'); if(ra){ const [id,k]=ra.dataset.revadd.split('|'); const it=S.items.find(x=>x.id===id); const docs=ensureItemDocs(it); const o=docs[k]=docs[k]||{}; o.revs=o.revs||[]; o.revs.push({sub:'',ret:'',code:'',cmt:''}); save(); render(); revModal(id,k,o.revs.length-1); return; }
  const rs=t.closest('[data-rstat]'); if(rs){ UI.rStat = UI.rStat===rs.dataset.rstat? '' : rs.dataset.rstat; render(); return; }
  const a=t.closest('[data-act]'); if(!a) return; const act=a.dataset.act;
  if(act==='rmSave'){ const it=S.items.find(x=>x.id===REVM.itemId); const x=ensureItemDocs(it)[REVM.k].revs[REVM.i]; x.sub=$('#rmSub').value; x.ret=$('#rmRet').value; x.code=$('#rmCode').value; x.reason=$('#rmReason').value; x.cmt=$('#rmCmt').value.trim(); save(); $('#layer').innerHTML=''; revModalClose(); render(); toast('Revision saved'); e.stopPropagation(); }
  else if(act==='rmDel'){ if(!confirm(`Delete R${REVM.i}?`)) return; const it=S.items.find(x=>x.id===REVM.itemId); ensureItemDocs(it)[REVM.k].revs.splice(REVM.i,1); save(); $('#layer').innerHTML=''; revModalClose(); render(); e.stopPropagation(); }
  else if(act==='rmItem'){ const id=REVM.itemId; $('#layer').innerHTML=''; revModalClose(); openDrawer(id,'docs'); e.stopPropagation(); }
  else if(act==='closeModal' && REVM){ revModalClose(); }
  else if(act==='xdocNew'){ xdocModal(); }
  else if(act==='xnGo'){ const it=S.items.find(x=>x.id===$('#xnItem').value); const name=$('#xnName').value.trim(); if(!it||!name){ toast('Choose the item and enter the document name'); return; }
    const id='X'+name.replace(/[^A-Za-z0-9]/g,'').slice(0,8).toUpperCase()+'_'+Math.random().toString(36).slice(2,5); const tg=scopeTargets($('#xnScope').value, it); let n=0;
    tg.forEach(x=>{ x.xdocs=x.xdocs||[]; if(x.xdocs.some(d=>d.name.toLowerCase()===name.toLowerCase())) return; x.xdocs.push({id,name,ref:$('#xnRef').value.trim(),submitDays:+$('#xnDays').value||14,reviewDays:7,resubmitDays:7}); n++; });
    save(); $('#layer').innerHTML=''; render(); toast(`Document added to ${n} item${n===1?'':'s'}`); }
  else if(act==='repOpen'){ reportModal(); }
  else if(act==='itemReport'){ authorizeReportIssue().then(()=>makeReport({ids:[DR], docs:true, log:true, title:'Item report'}, 'open')).catch(err=>toast('Report cannot be issued: '+err.message)); }
  else if(act==='repGo' || act==='repDl'){ const sc=$('#rpScope').value; const ids = sc==='all'? C.items.map(r=>r.it.id) : sc==='crit'? C.items.filter(r=>r.status==='CRIT'||r.status==='BEH').map(r=>r.it.id) : sc==='filt'? filtered().map(r=>r.it.id) : [...UI.sel];
    const opt={ids, docs:$('#rpDocs').checked, log:$('#rpLog').checked, summary:$('#rpSum').checked, pageBreak:$('#rpPb').checked};
    const openReport=()=>{ $('#layer').innerHTML=''; makeReport(opt, act==='repGo'?'open':'download'); };
    authorizeReportIssue().then(openReport).catch(err=>toast('Report cannot be issued: '+err.message)); }
}, true);

/* ---------- Detailed HTML report ---------- */
function reportModal(){
  const all=C.items.length, crit=C.items.filter(r=>r.status==='CRIT'||r.status==='BEH').length, filt=filtered().length;
  modal(`<h3>Detailed report – ${esc(ctxLabel().client)} · ${esc(ctxLabel().project)}</h3>
    <p class="hint">A complete report as on ${fd(R)}: summary, overall S-curves and, for every item, its own S-curve, stage dates, document revisions (R0, R1 …) and latest updates. Open it to read or print to PDF, or download it to e-mail.</p>
    <div class="form" style="grid-template-columns:1fr 1fr">
      <label style="grid-column:span 2">Items to include<select class="in" id="rpScope"><option value="all">All items in the current selection (${all})</option><option value="crit">Only critical and behind-schedule items (${crit})</option>${filt!==all?`<option value="filt">Items matching the current filters (${filt})</option>`:''}${UI.sel.size?`<option value="sel">Selected items (${UI.sel.size})</option>`:''}</select></label>
      <label class="hint" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="rpSum" checked> Summary &amp; overall curves</label>
      <label class="hint" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="rpDocs" checked> Document revisions per item</label>
      <label class="hint" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="rpLog" checked> Latest expediting updates per item</label>
      <label class="hint" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" id="rpPb"> Start every item on a new page when printing</label>
    </div>
    <div class="btngrp" style="margin-top:12px"><button class="btn pri" data-act="repGo">Open report</button><button class="btn" data-act="repDl">Download HTML</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
function makeReport(opt, how){
  computeAll();
  const ids = new Set(opt.ids); const items = C.items.filter(r=>ids.has(r.it.id));
  if(!items.length){ toast('No items to report'); return; }
  const CL = ctxLabel(); const logo = (document.querySelector('.top img')||{}).src||'';
  const cs = (cls,txt)=>`<span class="chip ${cls}">${txt}</span>`;
  const stc = st => { const s=STATUS[st]; return cs(s.cls, s.ic+' '+s.label); };
  const ups = id => S.log.filter(l=>l.itemId===id && dn(l.date)<=R).sort((a,b)=>a.date<b.date?1:-1).slice(0,5);
  let body = '';
  if(opt.summary!==false && opt.ids.length>1){
    const dA=C.docsAll.filter(d=>d.appr).length;
    const k = (l,v,n)=>`<div class="kpi"><div class="lab">${l}</div><div class="big">${v}</div><div class="note">${n||''}</div></div>`;
    body += `<h2>Summary</h2><div class="kpis">${k('Overall progress',`${pct(C.act)}`,`Planned ${pct(C.plan)} · variance ${(C.act-C.plan).toFixed(1)} pts`)}${k('Documents approved',`${dA} / ${C.docsAll.length}`,`${C.docsAll.filter(d=>d.status==='U/R').length} under review · ${C.docsAll.filter(d=>d.status==='U/RS').length} to re-submit`)}${k('Items dispatched',`${C.items.filter(r=>r.dispatched).length} / ${C.items.length}`,`${C.items.filter(r=>!r.dispatched&&r.cdd!=null&&R>r.cdd).length} past CDD`)}${k('Critical / behind',`${C.items.filter(r=>r.status==='CRIT').length} / ${C.items.filter(r=>r.status==='BEH').length}`,'')}</div>`;
    if(C.curves){ ['overall','docs','supply'].forEach(kd=>{ const svg=curveSVG(kd,980,300,true); if(svg) body += `<div class="chartbox"><h3>${CURVES[kd].title}</h3><div class="sub">${CURVES[kd].sub}</div>${svg.replace(/<g id="cvHover"><\/g>|<rect id="cvHit"[^>]*\/>/g,'')}</div>`; }); }
    body += `<h2>Item overview</h2><table class="t"><tr><th>#</th><th>Item / batch</th><th>Vendor</th><th>PO no.</th><th>Manufacturing balance</th><th>Delivery balance</th><th>Vendor EDD</th><th>Cycle EDD</th><th>Current stage</th><th class="num">Plan</th><th class="num">Actual</th><th>Status</th><th>Docs appr.</th></tr>${items.map(r=>`<tr><td>${r.it.no}</td><td><a href="#item-${r.it.id}">${esc(r.it.desc)}</a>${r.it.poLineNo?` <span class="hint">PO ${esc(r.it.poLineNo)} · batch ${r.it.batchIndex||1}</span>`:''}${r.it.tag?` <span class="hint">${esc(r.it.tag)}</span>`:''}</td><td>${esc(r.vendor)}</td><td>${esc(r.poNo)}</td><td>${esc(quantityWithUnit(r.it,r.manufacturingBalance))}</td><td>${esc(quantityWithUnit(r.it,r.deliveryBalance))}</td><td>${fd(r.edd)}</td><td>${fd(r.cycleEdd)}</td><td>${r.dispatched?'Dispatched':r.cur?esc(r.cur.s.name):'—'}</td><td class="num">${pct0(r.planPct)}</td><td class="num">${pct0(r.actPct)}</td><td>${stc(r.status)}</td><td>${r.nAppr}/${r.nDocs}</td></tr>`).join('')}</table>`;
  }
  body += `<h2>Item details</h2>`;
  items.forEach(r=>{
    const it=r.it; const svg = itemCurveSVG(r, 900, 250, false);
    const supply=supplyStatus(it,!!(it.poId||eff(it,'po')));
    const eddComparison=r.eddVariance==null?'':r.eddVariance>0?`${r.eddVariance} day(s) later than vendor`:r.eddVariance<0?`${Math.abs(r.eddVariance)} day(s) earlier than vendor`:'Matches vendor EDD';
    const facts = [['Client',r.cl?r.cl.name:''],['Project',r.pj?r.pj.name:''],['PO no.',r.poNo],['PO item no.',it.poLineNo],['Batch',it.batchIndex||1],['Vendor',r.vendor],['Category',catOf(it.cat).name],['Material',it.mat],['Batch ordered quantity',quantityWithUnit(it,r.orderedQty)],['Manufactured complete',quantityWithUnit(it,r.manufacturedQty)],['Manufacturing balance',quantityWithUnit(it,r.manufacturingBalance)],['Manufacturing quantity status',r.manufacturingStatus.label],['Delivered quantity',quantityWithUnit(it,r.deliveredQty)],['Delivery balance',quantityWithUnit(it,r.deliveryBalance)],['Delivery status',supply.label],['PO date',fd(r.po)],['CDD',fd(r.cdd)],['Vendor EDD',fd(r.edd)],['Production start',fd(it.productionStart)],['Manufacturing cycle',it.cycleDays===''?'':`${it.cycleDays} calendar days`],['Cycle-time achievable EDD',fd(r.cycleEdd)],['Cycle EDD comparison',eddComparison],['Planned progress',pct(r.planPct)],['Actual progress',pct(r.actPct)],['Variance',`${r.var.toFixed(1)} pts`],['Current manufacturing stage',r.dispatched?'Dispatched':r.cur?r.cur.s.name:'—'],['Documents approved',`${r.nAppr} / ${r.nDocs}`]].filter(f=>f[1]&&String(f[1]).trim());
    let sec = `<section class="item${opt.pageBreak?' pb':''}" id="item-${it.id}"><div class="ihead"><h3>#${it.no} ${esc(it.desc)}${it.poLineNo?` <span class="hint">PO item ${esc(it.poLineNo)} · Batch ${it.batchIndex||1}</span>`:''}${it.tag?` <span class="hint">${esc(it.tag)}</span>`:''}</h3>${stc(r.status)}</div>
      <div class="facts">${facts.map(f=>`<div><span>${f[0]}</span><b>${esc(f[1])}</b></div>`).join('')}</div>
      <div class="chartbox"><h4>Item S-curve – planned vs actual</h4>${svg||'<div class="empty">No plan yet – PO date and CDD are needed for the planned curve.</div>'}</div>
      <h4>Fabrication stages</h4><table class="t"><tr><th>Stage</th><th class="num">Share</th><th>Planned</th><th>Actual</th><th>Status</th></tr>${r.apps.map(x=>`<tr><td>${esc(x.s.name)}${x.s.custom?' <span class="hint">(item-specific)</span>':''}</td><td class="num">${pct0(x.w)}</td><td>${fd(x.plan)}</td><td>${fd(x.act)}${x.actAuto&&x.s.id!=='PO'?' <span class="hint">auto</span>':''}</td><td>${stageCell(x)}</td></tr>`).join('')}</table>`;
    if(opt.docs){ const D=r.docs.filter(d=>d.app); const mr=Math.max(1,...D.map(d=>d.revs.length));
      sec += `<h4>Documents &amp; revisions</h4>${D.length?`<table class="t"><tr><th>Document</th><th>Doc no.</th><th>Plan R0</th>${Array.from({length:mr},(_,i)=>`<th>R${i}</th>`).join('')}<th>Current</th><th class="num">Vendor delay</th><th class="num">Review delay</th></tr>
        ${D.map(d=>`<tr><td>${esc(d.dt.name)}</td><td>${esc(d.o.no||'')}</td><td>${fd(d.planSub)}</td>${Array.from({length:mr},(_,i)=>{ const x=d.revs[i]; if(!x) return '<td></td>'; const code=x.code||(x.sub?'U/R':'');
          return `<td class="rv"><b>${code||'—'}</b><div>Sub ${fd(x.sub)||'—'}</div><div>Ret ${fd(x.ret)||'—'}</div>${x.cmt?`<div class="hint">${esc(x.cmt)}</div>`:''}${(x.files||[]).length?`<div class="hint">📎 ${x.files.map(f=>f.url?`<a href="${esc(f.url)}">${esc(f.name)}</a>`:esc(f.name)).join(', ')}</div>`:''}</td>`; }).join('')}
          <td>${docChip(d)}</td><td class="num">${d.vDelay?d.vDelay+' d':''}</td><td class="num">${d.rDelay?d.rDelay+' d':''}</td></tr>`).join('')}</table>`:'<p class="hint">No documents applicable.</p>'}`; }
    if(opt.log){ const L=ups(it.id); sec += `<h4>Latest expediting updates</h4>${L.length?`<table class="t"><tr><th>Date</th><th>Update</th><th>By</th><th>Next action</th><th>Target</th></tr>${L.map(l=>`<tr><td>${fd(l.date)}</td><td>${esc(l.text)}</td><td>${esc(l.by)}</td><td>${esc(l.next)}</td><td>${fd(l.target)}</td></tr>`).join('')}</table>`:'<p class="hint">No updates logged.</p>'}`; }
    body += sec + `</section>`;
  });
  const title = `${opt.title||'Detailed Expediting Report'} – ${CL.client} – ${CL.project} – ${fd(R)}`;
  const css = `*{box-sizing:border-box}body{font:12.5px/1.45 "Segoe UI",Arial,sans-serif;color:#1b2130;margin:0;background:#f4f5f8}main{max-width:1100px;margin:0 auto;padding:18px}
  header{background:#14235c;color:#fff;padding:14px 22px;display:flex;gap:14px;align-items:center}header img{width:46px;height:46px}header h1{font-size:18px;margin:0}header .s{color:#cdd3e6;font-size:12px}
  h2{color:#14235c;font-size:16px;margin:22px 0 8px;border-bottom:2px solid #f2b705;padding-bottom:4px}h3{margin:0;font-size:14px}h4{margin:14px 0 6px;color:#14235c;font-size:12.5px;text-transform:uppercase;letter-spacing:.3px}
  .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.kpi{background:#fff;border:1px solid #e2e5ec;border-radius:8px;padding:10px 12px}.kpi .lab{font-size:11.5px;color:#4f5869;font-weight:600}.kpi .big{font-size:22px;font-weight:700}.kpi .note{font-size:11.5px;color:#4f5869}
  .chartbox{background:#fff;border:1px solid #e2e5ec;border-radius:8px;padding:10px 12px;margin:10px 0;break-inside:avoid}.sub,.hint{color:#7a8293;font-size:11.5px}
  table.t{border-collapse:collapse;width:100%;background:#fff;font-size:11.5px;margin-bottom:6px}.t th{background:#f3f5f9;color:#4f5869;text-align:left;padding:5px 6px;border:1px solid #e2e5ec}.t td{padding:4px 6px;border:1px solid #eef0f4;vertical-align:top}.num{text-align:right}
  .t td.rv div{white-space:nowrap}.item{background:#fff;border:1px solid #d9dde6;border-radius:10px;padding:12px 14px;margin:14px 0;break-inside:avoid-page}.item.pb{break-before:page}
  .ihead{display:flex;gap:10px;align-items:center;justify-content:space-between}.facts{display:grid;grid-template-columns:repeat(5,1fr);gap:4px 12px;margin:8px 0}.facts div{display:flex;flex-direction:column}.facts span{font-size:10.5px;color:#7a8293}
  .chip{display:inline-block;padding:1px 7px;border-radius:9px;font-size:11px;font-weight:600;white-space:nowrap}.c-good{background:#e4f3e4;color:#0a6e0a}.c-ok2{background:#ddf2ea;color:#0f6a4c}.c-info{background:#e2edfb;color:#1c5cab}.c-warn{background:#fff3d4;color:#7d5200}.c-ser{background:#fde8de;color:#9c3d17}.c-crit{background:#fae1e1;color:#9e2222}.c-neu{background:#eceef2;color:#596173}.c-na{background:#f3f4f7;color:#9aa1ae}
  .legend{display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;color:#4f5869;margin:4px 0}.legend span{display:inline-flex;gap:6px;align-items:center}.empty{color:#7a8293;padding:20px;text-align:center;border:1px dashed #e2e5ec;border-radius:8px}
  .bar{display:flex;gap:8px;justify-content:flex-end;margin-bottom:8px}.bar button{background:#f2b705;border:0;border-radius:6px;padding:6px 12px;font-weight:600;cursor:pointer}
  footer{color:#7a8293;font-size:11px;text-align:center;padding:16px}
  @media print{@page{size:A4 portrait;margin:10mm}body{background:#fff;font-size:10.5px}.bar{display:none}main{padding:0;max-width:none}.item,.chartbox,.kpi{border-color:#ccd}header{-webkit-print-color-adjust:exact;print-color-adjust:exact}.chip{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style></head><body>
    <header>${logo?`<img src="${logo}" alt="DYC Global">`:''}<div><h1>${esc(opt.title||'Detailed Expediting Report')}</h1><div class="s">${esc(CL.client)} · ${esc(CL.project)}${CL.ref?' · Ref '+esc(CL.ref):''} · Report date ${fd(R)} · Prepared by ${esc(S.meta.preparedBy||'')}${CL.expeditor?' ('+esc(CL.expeditor)+')':''}</div></div></header>
    <main><div class="bar"><button onclick="window.print()">Print / Save as PDF</button></div>${legendHTML}${body}</main>
    <footer>DYC Global Private Limited · Daily Expediting Monitor · generated ${new Date().toLocaleString()}${S.demo?' · DEMO DATA':''}</footer></body></html>`;
  const blob = new Blob([html], {type:'text/html'});
  const name = fileBase() + (opt.ids.length===1? `_Item_${items[0].it.no}_Report.html` : '_Detailed_Report.html');
  if(how==='download'){ download(blob, name); toast('Report downloaded'); }
  else { const u=URL.createObjectURL(blob); const w=window.open(u,'_blank'); if(!w){ download(blob, name); toast('Pop-up blocked – the report was downloaded instead'); } }
  return html;
}

/* tiny trend chart for table rows (planned dashed, actual solid, report date tick) */
function itemSpark(r){
  const c = itemCurve(r); if(!c) return '<span class="hint">no plan</span>';
  const W=120, H=30, x0=c.data[0].d, x1=c.data[c.data.length-1].d;
  const X=d=>1+(d-x0)/Math.max(1,x1-x0)*(W-2), Y=v=>2+(1-v/100)*(H-4);
  const path=k=>{ const p=c.data.filter(q=>q[k]!=null); return p.length? p.map((q,i)=>(i?'L':'M')+X(q.d).toFixed(1)+','+Y(q[k]).toFixed(1)).join(' ') : ''; };
  const rx = (R>=x0&&R<=x1)? `<line x1="${X(R)}" x2="${X(R)}" y1="1" y2="${H-1}" stroke="${HEX.navy}" stroke-width="1" stroke-dasharray="2 2"/>` : '';
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block"><rect width="${W}" height="${H}" fill="#fafbfd"/>${rx}<path d="${path('p')}" fill="none" stroke="${HEX.p}" stroke-width="1.4" stroke-dasharray="4 3"/><path d="${path('a')}" fill="none" stroke="${HEX.a}" stroke-width="1.8"/></svg>`;
}

/* ===================== Events ===================== */
function attrKey(el){
  if(!el || !el.attributes) return null;
  const parts=[]; for(const a of el.attributes){ if(a.name.startsWith('data-')||a.name==='id') parts.push(a.name==='id'?`#${CSS.escape(a.value)}`:`[${a.name}="${CSS.escape(a.value)}"]`); }
  return parts.length? parts.join('') : null;
}
function refresh(keepDrawer){
  const a = document.activeElement; const key = attrKey(a);
  const vScroll = $('.tw.tall') ? $('.tw.tall').scrollTop : 0; const wScroll = window.scrollY;
  render();
  if(DR && keepDrawer) drawDrawer();
  const tw = $('.tw.tall'); if(tw) tw.scrollTop = vScroll; window.scrollTo(0,wScroll);
  if(key){ const el = document.querySelector(key); if(el && el.focus){ el.focus(); if(el.type==='search'){ const v=el.value; el.setSelectionRange(v.length,v.length);} } }
}
function setPath(obj, key, sub, k, val){
  obj[key] = obj[key]||{}; const o = obj[key][sub] = obj[key][sub]||{};
  if(k==='app'){ if(val==='') delete o.app; else o.app = val==='Y'; }
  else if(val===''||val==null) delete o[k]; else o[k]=val;
}
document.addEventListener('click', async e=>{
  const t = e.target;
  const planRequest=t.closest('[data-planrequest]');
  if(planRequest){
    const [itemId,docOrStage]=planRequest.dataset.planrequest.split('|');
    const newDate=$('#planNewDate').value;
    const reason=$('#planReason').value.trim();
    if(!newDate||!reason){ toast('New date and reason are mandatory.'); return; }
    const item=S.items.find(record=>record.id===itemId);
    const po=item&&poOf(item);
    if(po&&po.poDate&&dn(newDate)<dn(po.poDate)){ toast('Planned date cannot be before the PO date.'); return; }
    let oldDate='';
    if(docOrStage.startsWith('doc:')){
      const doc=itemDocs(item)[docOrStage.slice(4)]||{};
      oldDate=doc.plan||doc.baseR0||'';
    }else if(docOrStage.startsWith('stage:')){
      const stage=item.stg[docOrStage.slice(6)]||{};
      oldDate=stage.plan||stage.basePlan||'';
    }
    S.planChanges=S.planChanges||[];
    S.planChanges.push({id:uid('PC'),itemId,poId:item&&item.poId||'',docOrStage,oldDate,newDate,reason,requestedBy:ACTIVE_USER.name,requestedAt:new Date().toISOString(),status:'Pending',approvedBy:'',approvedAt:''});
    save(); $('#layer').innerHTML=''; render(); toast('Plan change request submitted');
    return;
  }
  const freeze=e.target.closest('[data-freezepo]');
  if(freeze){ freezePoBaseline(freeze.dataset.freezepo); return; }
  const tab = t.closest('[data-tab]'); if(tab){
    if(ACTIVE_USER.role!=='admin' && tab.dataset.tab==='admin') return;
    let sharedDataUpdated=false;
    if(['admin','expeditor'].includes(ACTIVE_USER.role)){
      try{ sharedDataUpdated=await refreshSharedState(); }
      catch(err){ STORAGE_WARNING='Could not refresh shared data: '+err.message; }
    }
    UI.tab=tab.dataset.tab; UI.sel.clear(); render(); window.scrollTo(0,0);
    if(sharedDataUpdated) toast('Shared data refreshed');
    return;
  }
  const cv = t.closest('[data-curve]'); if(cv){ UI.curve=cv.dataset.curve; document.querySelectorAll('#cvSeg button').forEach(b=>b.classList.toggle('on',b.dataset.curve===UI.curve)); mountCurve(); return; }
  if(t.id==='cvTbl'){ $('#cvTable').classList.toggle('hidden'); return; }
  if(t.id==='cvPng'){ const svg=curveSVG(UI.curve,980,330,true); if(!svg) return; svgToPng(svg.replace(/<g id="cvHover"><\/g>|<rect id="cvHit"[^>]*\/>/g,'').replace('</svg>',`<text x="44" y="12" font-size="12" font-weight="700" fill="#14235c">${esc(ctxLabel().client+' – '+ctxLabel().project)} – ${esc(CURVES[UI.curve].title)}</text></svg>`),980,330,b=>download(b, fileBase()+'_'+UI.curve+'_curve.png')); return; }
  if(t.closest('[data-stop]')) return;
  const op = t.closest('[data-open]'); if(op && !t.closest('.drawer')){ openDrawer(op.dataset.open, op.dataset.sec); return; }
  const dl = t.closest('[data-dellog]'); if(dl){ if(confirm('Delete this update?')){ S.log=S.log.filter(l=>l.id!==dl.dataset.dellog); save(); render(); } return; }
  const dd = t.closest('[data-deldoct]'); if(dd){ S.docTypes.splice(+dd.dataset.deldoct,1); save(); render(); return; }
  const ar = t.closest('[data-addrev]'); if(ar){ const it=S.items.find(x=>x.id===DR); const k=ar.dataset.addrev; const docs=ensureItemDocs(it); const o=docs[k]=docs[k]||{}; o.revs=o.revs||[];
    o.revs.push({sub: o.revs.length? '' : '', ret:'', code:'', cmt:''}); save(); refresh(true);
    setTimeout(()=>{ const el=document.querySelector(`[data-rev="${CSS.escape(k+'|'+(o.revs.length-1))}"][data-k="sub"]`); if(el){ el.focus(); el.scrollIntoView({block:'center'}); } },30); return; }
  const drv = t.closest('[data-delrev]'); if(drv){ const [k,i]=drv.dataset.delrev.split('|'); const it=S.items.find(x=>x.id===DR); if(!confirm(`Delete revision R${i} of this document?`)) return; ensureItemDocs(it)[k].revs.splice(+i,1); save(); refresh(true); return; }
  const dx = t.closest('[data-delx]'); if(dx){ const [kind,id]=dx.dataset.delx.split('|'); const it=S.items.find(x=>x.id===DR); if(!confirm('Remove this item-specific '+(kind==='doc'?'document':'stage')+' from this item?')) return;
    if(kind==='doc'){
      const targets=it.docGroupId?S.items.filter(item=>item.docGroupId===it.docGroupId):[it];
      targets.forEach(item=>{ item.xdocs=(item.xdocs||[]).filter(doc=>doc.id!==id); });
      delete ensureItemDocs(it)[id];
    }else{ it.xstg=it.xstg.filter(x=>x.id!==id); delete it.stg[id]; if(it.cur.stage===id) it.cur={stage:'',pct:0}; }
    save(); refresh(true); return; }
  const mv = t.closest('[data-mvstage]'); if(mv){ const [i,d]=mv.dataset.mvstage.split('|').map(Number); const j=i+d; if(j<1||j>S.stages.length-2) return; const a=S.stages; [a[i],a[j]]=[a[j],a[i]]; save(); render(); return; }
  const ds = t.closest('[data-delstage]'); if(ds){ const st=S.stages[+ds.dataset.delstage]; if(!confirm(`Remove stage "${st.name}" from all items?`)) return; S.stages.splice(+ds.dataset.delstage,1); save(); render(); return; }
  const a = t.closest('[data-act]'); if(!a) return;
  const act = a.dataset.act;
  const A = {
    closeDr: ()=>{ closeDrawer(); render(); },
    closeModal: ()=>{ $('#layer').innerHTML=''; },
    exportBackup: ()=>{ snapshot('edit',false).catch(err=>reportClientError('Could not export backup: '+err.message)); },
    addItem: ()=>{ const pj = UI.cProject || (S.projects.find(p=>!UI.cClient||p.clientId===UI.cClient)||{}).id; if(!pj){ toast('Add a project first (Clients, Projects & POs tab)'); return; }
      const po=S.pos.find(o=>o.id===UI.fpo&&o.projectId===pj);
      const it=newItem(S,{desc:'', projectId:pj, poId:po?po.id:''}); initializeItemFromPO(it,po); S.items.push(it); save(); render(); openDrawer(it.id); },
    stgReset: ()=>{ const it=S.items.find(x=>x.id===DR); if(!confirm('Reset this item to the standard stages and weights? Item-specific stages and weight/timeline changes are removed; actual dates are kept.')) return;
      Object.values(it.stg).forEach(o=>{ delete o.app; delete o.w; delete o.pct; }); it.xstg=[]; Object.keys(it.stg).forEach(k=>{ if(!S.stages.some(s=>s.id===k)) delete it.stg[k]; }); save(); refresh(true); toast('Stages reset to standard'); },
    stgCopy: ()=>{ const it=S.items.find(x=>x.id===DR); const sc=$('#cpScope').value;
      const tg = sc==='cat'? S.items.filter(x=>x.cat===it.cat) : sc==='po'? S.items.filter(x=>x.poId&&x.poId===it.poId) : sc==='proj'? S.items.filter(x=>x.projectId===it.projectId) : S.items.filter(x=>UI.sel.has(x.id));
      const others = tg.filter(x=>x!==it); if(!others.length){ toast('No other items in that selection'); return; }
      if(!confirm(`Copy this item's stage set (included/removed stages, weights, timeline % and item-specific stages) to ${others.length} item(s)? Their dates are kept.`)) return;
      others.forEach(x=>{ S.stages.forEach(st=>{ const src=it.stg[st.id]||{}; const o=x.stg[st.id]=x.stg[st.id]||{}; ['app','w','pct'].forEach(k=>{ if(src[k]!==undefined) o[k]=src[k]; else delete o[k]; }); if(!Object.keys(o).length) delete x.stg[st.id]; });
        x.xstg=(x.xstg||[]).filter(z=>it.xstg.some(y=>y.id===z.id)); it.xstg.forEach(y=>{ const ex=x.xstg.find(z=>z.id===y.id); if(ex) Object.assign(ex,{name:y.name,after:y.after,weight:y.weight,pct:y.pct}); else x.xstg.push(Object.assign({},y)); });
        Object.keys(x.stg).forEach(k=>{ if(!S.stages.some(s=>s.id===k) && !x.xstg.some(z=>z.id===k)) delete x.stg[k]; }); });
      save(); refresh(true); toast(`Copied to ${others.length} items`); },
    paste: pasteModal,
    pasteGo: ()=>{ const txt=$('#pasteBox').value; let n=0; txt.split(/\r?\n/).forEach(line=>{ if(!line.trim()) return; const c=line.split('\t').map(x=>x.trim());
        if(!c[0]) return; const mat=(c[2]||'').toUpperCase(); S.items.push(newItem(S,{projectId:$('#pasteProj').value, poId:$('#pastePo').value, desc:c[0], tag:c[1]||'', cat:guessCat(c[0]), mat: MATERIALS.includes(mat)?mat:(mat?'Other':''), vendor:c[3]||'', po:c[4]||'', poDate:parseDateAny(c[5]), cdd:parseDateAny(c[6]), qty:c[7]||'', uom:c[8]||'Nos'})); n++; });
      save(); $('#layer').innerHTML=''; render(); toast(n+' items added'); },
    bulkApply: ()=>{ const v={}; document.querySelectorAll('[data-bulk]').forEach(el=>{ if(el.value) v[el.dataset.bulk]=el.value; });
      if(!Object.keys(v).length){ toast('Enter at least one value to apply'); return; }
      if(v.poDate&&v.cdd&&!validDatePair(v.poDate,v.cdd)){ toast('CDD cannot be earlier than the PO date. No items were changed.'); return; }
      S.items.forEach(it=>{ if(!UI.sel.has(it.id)) return; const next=Object.assign({},it,v); if(!validDatePair(eff(next,'poDate'),eff(next,'cdd'))){ toast(`Item ${it.no} skipped: CDD cannot be earlier than PO date.`); return; } if(v.cur&&v.cur.stage==='DSP'&&!computeItem(it).docsApproved){ toast(`Item ${it.no} skipped: dispatch requires approved documents.`); return; } Object.assign(it,v); }); save(); render(); toast(`Updated ${UI.sel.size} items`); },
    bulkClear: ()=>{ UI.sel.clear(); render(); },
    bulkDelete: async ()=>{ const itemIds=[...UI.sel]; if(!itemIds.length){ toast('Select at least one item to delete.'); return; }
      if(!confirm(`Delete ${itemIds.length} selected item(s), including their updates, inspection records, escalations and attached documents? This cannot be undone.`)) return;
      await saveTrackerDeletion(`${itemIds.length} item(s)`,()=>{ removeTrackerRecords(itemIds,[],[]); UI.sel.clear(); },state=>itemIds.every(id=>!state.items.some(item=>item.id===id)));
    },
    delItem: async ()=>{ const item=S.items.find(record=>record.id===DR); if(!item){ toast('This item is no longer available. Refresh and try again.'); return; }
      if(!confirm(`Delete item ${item.no} "${item.desc}" and its updates, inspection records, escalations and attached documents? This cannot be undone.`)) return;
      const itemId=item.id;
      await saveTrackerDeletion(`Item ${item.no}`,()=>{ removeTrackerRecords([itemId],[],[]); closeDrawer(); },state=>!state.items.some(record=>record.id===itemId));
    },
    logAdd: ()=>{ const text=$('#lgText').value.trim(); if(!text){ toast('Write the update first'); return; }
      const iid=$('#lgItem').value; const itx=S.items.find(x=>x.id===iid);
      const entry={id:uid('L'), date:$('#lgDate').value||iso(R), itemId:iid, projectId: itx? itx.projectId : (UI.cProject||''), text, by:$('#lgBy').value, mode:$('#lgMode')&&$('#lgMode').value||'',vendorContact:$('#lgVendorContact')&&$('#lgVendorContact').value.trim()||'',linked:$('#lgLink')&&$('#lgLink').value||'',updateStage:!!($('#lgUpdateStage')&&$('#lgUpdateStage').checked),next:$('#lgNext').value.trim(), target:$('#lgTarget').value};
      S.log.push(entry);
      if(entry.updateStage&&itx&&entry.linked.startsWith('stage:')){
        const stageId=entry.linked.slice(6); itx.stg=itx.stg||{}; itx.stg[stageId]=itx.stg[stageId]||{}; itx.stg[stageId].act=entry.date;
      }
      UI.logDate = dn($('#lgDate').value)||R; save(); render(); toast('Update added'); },
    drLogAdd: ()=>{ const text=$('#dlText').value.trim(); if(!text){ toast('Write the update first'); return; }
      S.log.push({id:uid('L'), date:$('#dlDate').value||iso(R), itemId:DR, projectId:(S.items.find(x=>x.id===DR)||{}).projectId||'', text, by:$('#dlBy').value, next:$('#dlNext').value.trim(), target:$('#dlTarget').value}); save(); refresh(true); toast('Update added'); },
    addSubOrder: ()=>{
      const it=S.items.find(record=>record.id===DR); if(!it)return;
      it.subOrders=Array.isArray(it.subOrders)?it.subOrders:[];
      it.subOrders.push({subVendor:$('#subOrderVendor').value.trim(),subPoNo:$('#subOrderNo').value.trim(),description:$('#subOrderDesc').value.trim(),subPoDate:$('#subOrderPoDate').value,expectedDate:$('#subOrderExpected').value,receivedDate:$('#subOrderReceived').value,mtcReviewed:$('#subOrderMtc').value,heatNo:$('#subOrderHeat').value.trim(),status:$('#subOrderStatus').value,remarks:$('#subOrderRemarks').value.trim(),files:[]});
      save(); refresh(true); toast('Sub-order added');
    },
    editSubOrder: ()=>editSubOrderModal(+a.dataset.suborder),
    saveSubOrder: ()=>{
      const it=S.items.find(record=>record.id===DR), sub=it&&it.subOrders&&it.subOrders[+a.dataset.suborder];
      if(!sub){ toast('This sub-order is no longer available. Refresh and try again.'); return; }
      Object.assign(sub,{
        subVendor:$('#soEditVendor').value.trim(),
        subPoNo:$('#soEditNo').value.trim(),
        description:$('#soEditDesc').value.trim(),
        subPoDate:$('#soEditPoDate').value,
        expectedDate:$('#soEditExpected').value,
        receivedDate:$('#soEditReceived').value,
        mtcReviewed:$('#soEditMtc').value,
        heatNo:$('#soEditHeat').value.trim(),
        status:$('#soEditStatus').value,
        remarks:$('#soEditRemarks').value.trim()
      });
      save(); refresh(true); toast('Sub-order updated');
    },
    addDispatch: ()=>{
      const it=S.items.find(record=>record.id===DR); if(!it)return;
      const date=$('#dispatchDate').value, qty=Number($('#dispatchQty').value);
      if(!date||!Number.isFinite(qty)||qty<=0){ toast('Enter dispatch date and quantity.'); return; }
      const fi=(it.stg&&it.stg.FI)||{};
      if(!fi.act&&!it.dispatchWaiver){
        if(ACTIVE_USER.role==='manager'){
          const reason=prompt('Final Inspection / IRN is incomplete. Enter waiver reason:');
          if(!reason||!reason.trim()){ toast('Dispatch refused: Final Inspection / IRN is incomplete.'); return; }
          it.dispatchWaiver={reason:reason.trim(),by:ACTIVE_USER.name,at:new Date().toISOString()};
        }else{
          toast('Dispatch refused: Final Inspection / IRN must be complete first.');
          return;
        }
      }
      it.dispatches=Array.isArray(it.dispatches)?it.dispatches:[];
      it.dispatches.push({date,qty,invoiceNo:$('#dispatchInvoice').value.trim(),lrAwbNo:$('#dispatchLr').value.trim(),transporter:$('#dispatchTransporter').value.trim(),ewayBillNo:$('#dispatchEway').value.trim(),packages:$('#dispatchPackages').value.trim(),remarks:$('#dispatchRemarks').value.trim(),files:[]});
      it.deliveredQty=dispatchDeliveredQty(it); it.deliveryQtyTracked=true;
      const ordered=quantityNumber(it.qty)||0;
      if(it.deliveredQty>ordered){ toast('Delivered quantity cannot exceed the ordered quantity.'); it.dispatches.pop(); it.deliveredQty=dispatchDeliveredQty(it); return; }
      const dispatches=it.dispatches.filter(d=>d.qty).sort((a,b)=>a.date.localeCompare(b.date));
      if(it.deliveredQty>=ordered&&dispatches.length){
        it.stg=it.stg||{}; it.stg.DSP=it.stg.DSP||{}; it.stg.DSP.act=dispatches[dispatches.length-1].date;
      }
      save(); refresh(true); toast('Dispatch added');
    },
    loadDemo: ()=>{ if(!confirm('Replace the current data with demo data? Export Excel first if you want to keep your data.')) return; loadDemo(); },
    loadList: ()=>{ if(!confirm('Replace ALL data (all clients and projects) with your component list (no dates)? Export Excel first if you want to keep your data.')) return; const keep=S.meta; S=freshState(true); S.meta=Object.assign(keep,{}); UI.cClient=''; UI.cProject=''; save(); render(); },
    newProject: ()=>{ if(!confirm('Clear ALL data and start empty? Export Excel or save a working copy first if you want to keep it.')) return; S=freshState(false); UI.cClient=''; UI.cProject=''; save(); UI.tab='org'; render(); },
    addDocType: ()=>{ const n=$('#newDocName').value.trim(); if(!n) return; let id=n.replace(/[^A-Za-z]/g,'').slice(0,5).toUpperCase()||'DOC'; while(S.docTypes.some(d=>d.id===id)) id+='X';
      S.docTypes.push({id,name:n,ref:'',submitDays:14,reviewDays:7}); S.cats.forEach(c=>c.docs[id]=0); save(); render(); },
    addCat: ()=>{ const n=$('#newCatName').value.trim(); if(!n) return; let id=n.replace(/[^A-Za-z]/g,'').slice(0,6).toUpperCase()||'CAT'; while(S.cats.some(c=>c.id===id)) id+='X';
      const base=JSON.parse(JSON.stringify(catOf('MISC'))); base.id=id; base.name=n; S.cats.splice(S.cats.length-1,0,base); save(); render(); },
    addXdoc: ()=>{ const it=S.items.find(x=>x.id===DR); const name=$('#xdName').value.trim(); if(!name){ toast('Enter the document name'); return; }
      const id='X'+name.replace(/[^A-Za-z0-9]/g,'').slice(0,8).toUpperCase()+'_'+Math.random().toString(36).slice(2,5);
      const tg=scopeTargets($('#xdScope').value, it); let n=0;
      tg.forEach(x=>{ x.xdocs=x.xdocs||[]; if(x.xdocs.some(d=>d.name.toLowerCase()===name.toLowerCase())) return; x.xdocs.push({id,name,ref:$('#xdRef').value.trim(),submitDays:+$('#xdDays').value||14,reviewDays:7,resubmitDays:7}); n++; });
      save(); refresh(true); toast(`Document added to ${n} item${n===1?'':'s'}`); },
    addXstg: ()=>{ const it=S.items.find(x=>x.id===DR); const name=$('#xsName').value.trim(); if(!name){ toast('Enter the stage name'); return; }
      const after=$('#xsAfter').value; const id='XS'+name.replace(/[^A-Za-z0-9]/g,'').slice(0,6).toUpperCase()+'_'+Math.random().toString(36).slice(2,5);
      const pct = $('#xsPct').value!=='' ? +$('#xsPct').value : autoPct(after);
      const tg=scopeTargets($('#xsScope').value, it); let n=0;
      tg.forEach(x=>{ x.xstg=x.xstg||[]; if(x.xstg.some(d=>d.name.toLowerCase()===name.toLowerCase())) return; x.xstg.push({id,name,after,weight:+$('#xsW').value||0,pct}); n++; });
      save(); refresh(true); toast(`Stage added to ${n} item${n===1?'':'s'}`); },
    addStage: ()=>{ const name=$('#nsName').value.trim(); if(!name) return; const after=$('#nsAfter').value; let id=name.replace(/[^A-Za-z]/g,'').slice(0,5).toUpperCase()||'STG'; while(S.stages.some(x=>x.id===id)) id+='X';
      const pct = $('#nsPct').value!=='' ? +$('#nsPct').value : autoPct(after); const i=S.stages.findIndex(x=>x.id===after);
      S.stages.splice(i+1,0,{id,name,weight:+$('#nsW').value||0,pct}); S.cats.forEach(c=>c.stages[id]=1); save(); render(); toast('Stage added for all items – check that total weight is 100%'); },
    ccGo: ()=>{ const wf=$('#ccFiles') && $('#ccFiles').checked; $('#layer').innerHTML=''; snapshot('client', wf); },
    selAll: ()=>{}
  };
  if(A[act]) A[act]();
});
document.addEventListener('change', e=>{
  const t=e.target, d=t.dataset;
  if(t.id==='repDate'){ R = dn(t.value)||dn(todayIso()); UI.logDate=null; invalidateSummaryApproval(); render(); refreshSummaryApproval(); return; }
  if(t.id==='fileIn'){ if(t.files[0]) importXlsx(t.files[0]); t.value=''; return; }
  if(d.ui!==undefined){ UI[d.ui] = t.type==='checkbox'? t.checked : (d.ui==='logDate'? dn(t.value) : t.value); if(d.ui!=='q') refresh(); return; }
  if(d.sel){ t.checked? UI.sel.add(d.sel) : UI.sel.delete(d.sel); render(); return; }
  if(d.act==='selAll'){ const L=filtered(); if(t.checked) L.forEach(r=>UI.sel.add(r.it.id)); else L.forEach(r=>UI.sel.delete(r.it.id)); render(); return; }
  if(RO) return;
  if(d.setting){ S.settings=S.settings||{}; S.settings[d.setting]=Math.max(0,+t.value||0); save(); refresh(); return; }
  if(d.meta){ S.meta[d.meta]=t.value; save(); refresh(); return; }
  if(d.stage!==undefined){ const s=S.stages[+d.stage]; s[d.k] = d.k==='name'? t.value : (+t.value||0); save(); refresh(); return; }
  if(d.doct!==undefined){ const s=S.docTypes[+d.doct]; s[d.k] = (d.k==='name'||d.k==='ref')? t.value : (+t.value||0); save(); refresh(); return; }
  if(d.cat!==undefined && d.k==='name'){ S.cats[+d.cat].name=t.value; save(); refresh(); return; }
  if(d.catrule!==undefined){ const v=t.value==='M'?'M':+t.value; S.cats[+d.catrule][d.kind][d.k]=v; save(); refresh(); return; }
  // drawer edits
  if(!DR) return;
  const it = S.items.find(x=>x.id===DR); if(!it) return;
  if(d.subvendorSelect!==undefined){
    const sv=(poOf(it)?.subvendors||[]).find(value=>value.id===t.value);
    if(sv) setItemSubvendor(it,sv);
  }
  else if(d.f){ let v=t.value; if(d.f==='no'||d.f==='weight') v = v===''? '' : +v;
    if(d.f==='bulkItem'||d.f==='proceedAtVendorRisk') v=t.checked;
    if(d.f==='desc'&&!String(v||'').trim()){ toast('Item description is required.'); t.value=it.desc||''; return; }
    if(d.f==='tag'&&!it.bulkItem&&!String(v||'').trim()){ toast('Tag / equipment number is required unless this is a bulk item.'); t.value=it.tag||''; return; }
    if(d.f==='tag'&&String(v||'').trim()&&S.items.some(other=>other.id!==it.id&&other.projectId===it.projectId&&String(other.tag||'').trim().toLowerCase()===String(v).trim().toLowerCase())){ toast('This tag is already used in the project.'); t.value=it.tag||''; return; }
    if(d.f==='qty'){
      if(v!==''&&(!Number.isFinite(Number(v))||Number(v)<0)){ toast('Quantities must be zero or more.'); return; }
      v=v===''?'':Number(v);
      if(v!==''&&v<Math.max(quantityNumber(it.manufacturedQty)||0,quantityNumber(it.deliveredQty)||0)){ toast('Batch quantity cannot be lower than its manufactured or delivered quantity.'); return; }
    }
    if(d.f==='manufacturedQty'||d.f==='deliveredQty'){
      if(d.f==='deliveredQty'&&(it.dispatches||[]).length){ toast('Delivered quantity is calculated from dispatch records.'); return; }
      const count=v===''?0:Number(v);
      if(!Number.isFinite(count)||count<0){ toast('Completed and delivered quantities must be zero or more.'); return; }
      const ordered=quantityNumber(it.qty);
      if(!Number.isFinite(ordered)||count>ordered){ toast('Completed and delivered quantities cannot exceed the batch ordered quantity.'); return; }
      if(d.f==='deliveredQty'&&count>(quantityNumber(it.manufacturedQty)||0)){ toast('Delivered quantity cannot exceed the manufactured complete quantity.'); return; }
      if(d.f==='manufacturedQty'&&count<(quantityNumber(it.deliveredQty)||0)){ toast('Manufactured complete quantity cannot be lower than the delivered quantity.'); return; }
      v=count;
    }
    if(d.f==='cycleDays'){
      if(v!==''&&(!Number.isInteger(Number(v))||Number(v)<0)){ toast('Manufacturing cycle time must be a whole number of calendar days.'); return; }
      v=v===''?'':Number(v);
    }
    if((d.f==='poDate'||d.f==='cdd') && !validDatePair(d.f==='poDate'?v:eff(it,'poDate'), d.f==='cdd'?v:eff(it,'cdd'))){ toast('CDD cannot be earlier than the PO date.'); return; }
    const previousPo=d.f==='poId'?poOf(it):null;
    it[d.f]=v;
    if(d.f==='projectId'){ const po=poOf(it); if(po && po.projectId!==v) it.poId=''; S.log.forEach(l=>{ if(l.itemId===it.id) l.projectId=v; }); }
    if(d.f==='poId'){
      const nextPo=poOf(it);
      if(previousPo && itemSubvendor(it,previousPo)) setItemSubvendor(it,{});
      if(nextPo) initializeItemFromPO(it,nextPo);
      if(v){ ['vendor','po','poDate','cdd','edd'].forEach(k=>{ if(it[k] && nextPo && it[k]===(nextPo[PO_MAP[k]]||'')) it[k]=''; }); }
    }
    if(d.f==='deliveredQty') it.deliveryQtyTracked=true;
    if(['projectId','poId','poLineNo'].includes(d.f)) syncItemDocGroup(it);
  }
  else if(d.doc){ setPath({docs:ensureItemDocs(it)},'docs',d.doc,d.k,t.value); }
  else if(d.rev){
    const [k,i]=d.rev.split('|'); const o=itemDocs(it)[k]; if(!o||!o.revs[+i]) return;
    const revision=o.revs[+i];
    if(d.k==='vendorCommit' && revision.vendorCommit && revision.vendorCommit!==t.value){
      toast('Vendor commitment is locked after saving. Request a plan change.');
      return;
    }
    revision[d.k]=t.value;
    const dt=docTypesFor(it).find(doc=>doc.id===k);
    if(d.k==='sub' && t.value){
      const poDate=eff(it,'poDate');
      if(poDate&&dn(t.value)<dn(poDate)){ toast('Revision submitted date cannot be before the PO date.'); revision.sub=''; return; }
      if(+i>0){
        const previous=o.revs[+i-1];
        if(previous&&previous.ret&&dn(t.value)<dn(previous.ret)){ toast('Revision submitted date cannot be before the previous revision return date.'); revision.sub=''; return; }
      }
      revision.reviewDue=revision.reviewDue||iso(dn(t.value)+(+(dt&&dt.reviewDays)||0));
    }
    if(d.k==='ret' && t.value){
      if(!revision.code){ toast('Return code is required when a return date is entered.'); revision.ret=''; return; }
      if(dn(t.value)>dn(todayIso())){ toast('Revision return date cannot be in the future.'); revision.ret=''; return; }
      if(revision.sub&&dn(t.value)<dn(revision.sub)){ toast('Revision return date cannot be before its submitted date.'); revision.ret=''; return; }
      if(['RS','RJ','AC'].includes(revision.code)){
        revision.resubDue=revision.resubDue||iso(dn(t.value)+(+(dt&&dt.resubmitDays)||7));
        if(['RS','RJ'].includes(revision.code) && !o.revs[+i+1]){
          o.revs.splice(+i+1,0,{sub:'',ret:'',code:'',cmt:'',status:'Awaiting re-submission',reviewDue:'',resubDue:revision.resubDue,vendorCommit:'',transmittalNo:'',commentsTotal:0,commentsOpen:0,comments:[]});
        }
      }
    }
    if(d.k==='code'){
      if(['RS','RJ','AC'].includes(t.value) && revision.ret){
        revision.resubDue=revision.resubDue||iso(dn(revision.ret)+(+(dt&&dt.resubmitDays)||7));
        if(['RS','RJ'].includes(t.value) && !o.revs[+i+1]){
          o.revs.splice(+i+1,0,{sub:'',ret:'',code:'',cmt:'',status:'Awaiting re-submission',reviewDue:'',resubDue:revision.resubDue,vendorCommit:'',transmittalNo:'',commentsTotal:0,commentsOpen:0,comments:[]});
        }
      }
    }
  }
  else if(d.xstg){ const x=(it.xstg||[]).find(z=>z.id===d.xstg); if(!x) return; x[d.k] = d.k==='name'? t.value : (+t.value||0); }
  else if(d.itp!==undefined){
    it.itp=it.itp||{}; if(t.value) it.itp[d.itp]=t.value; else delete it.itp[d.itp];
  }
  else if(d.stg){
    if(d.stg==='DSP' && d.k==='act' && t.value && !computeItem(it).docsApproved){ t.value=''; toast('Dispatch blocked: all applicable pre-fabrication documents must be approved first.'); return; }
    if(d.k==='act'&&t.value&&['H','W'].includes(it.itp&&it.itp[d.stg]||'')){
      const accepted=(S.inspections||[]).some(record=>record.itemId===it.id&&record.stage===d.stg&&(record.result==='Accepted'||record.result==='Accepted with remarks'));
      if(!accepted){ toast('Hold/Witness point – record the accepted inspection first.'); t.value=''; return; }
    }
    if(d.stg==='FI'&&d.k==='act'&&t.value&&!it.irnNo&&!it.irnReportFile){ toast('Final Inspection & IRN needs an IRN number and report file before completion.'); t.value=''; return; }
    if(d.stg==='RM'&&d.k==='act'&&t.value){
      const incomplete=(it.subOrders||[]).filter(sub=>sub.status!=='Received'||sub.mtcReviewed!=='Yes');
      if(incomplete.length){
        const names=incomplete.map(sub=>sub.subPoNo||sub.description||sub.subVendor||'Unnamed sub-order');
        toast(`Raw Material date not saved. Mark every sub-order Received and MTC reviewed Yes. Incomplete: ${names.slice(0,3).join(', ')}${names.length>3?` and ${names.length-3} more`:''}.`);
        t.value=''; return;
      }
    }
    if(d.k==='act'&&t.value&&!computeItem(it).docsApproved&&!it.proceedAtVendorRisk){ toast('Warning: fabrication stage is marked complete while documents are not approved. Tick Proceed at vendor risk and give a reason if this is intentional.'); }
    setPath(it,'stg',d.stg,d.k,t.value); if(d.k==='act' && t.value && it.cur.stage===d.stg) it.cur={stage:'',pct:0};
  }
  else if(d.cur){
    if(d.cur==='stage' && t.value==='DSP' && !computeItem(it).docsApproved){ t.value=''; toast('Dispatch blocked: approve all applicable documents before moving to Dispatch.'); return; }
    it.cur = it.cur||{}; it.cur[d.cur] = d.cur==='pct'? Math.min(100,Math.max(0,+t.value||0)) : t.value;
  }
  else return;
  save(); setTimeout(()=>refresh(true),0);
});
document.addEventListener('input', e=>{
  if(e.target.dataset.ui==='q'){ UI.q=e.target.value; refresh(); return; }
  if(e.target.matches('[data-po-batch-qty]')) updatePoLineTotal(e.target.closest('[data-po-line]'));
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ if(REVM){ revModalClose(); $('#layer').innerHTML=''; render(); } else if(DR){ closeDrawer(); render(); } else $('#layer').innerHTML=''; } });

function scopeTargets(scope, it){
  if(scope==='line'&&it.docGroupId) return S.items.filter(x=>x.docGroupId===it.docGroupId);
  if(scope==='cat') return S.items.filter(x=>x.cat===it.cat);
  if(scope==='po') return S.items.filter(x=>x.poId&&x.poId===it.poId);
  if(scope==='proj') return S.items.filter(x=>x.projectId===it.projectId);
  if(scope==='sel'){ const L=S.items.filter(x=>UI.sel.has(x.id)); if(!L.includes(it)) L.push(it); return L; }
  return [it];
}
function autoPct(after){ const i=S.stages.findIndex(x=>x.id===after); const a=i>=0? +S.stages[i].pct : 50; const b = S.stages[i+1]? +S.stages[i+1].pct : 100; return Math.round((a+b)/2); }
/* ---------- Header buttons ---------- */
const fileBase = () => { const cl=ctxLabel(); const nm = UI.cProject? cl.project : UI.cClient? cl.client : 'All_Clients'; return (nm||'Project').replace(/[^\w\-]+/g,'_').slice(0,40) + '_' + iso(R); };
function ctxState(){
  // copy of the data limited to the selected client / project (for client copies)
  const st = JSON.parse(JSON.stringify(S));
  const items = S.items.filter(inCtx); const ids=new Set(items.map(i=>i.id)); const pids=new Set(items.map(i=>i.projectId));
  if(UI.cProject) pids.add(UI.cProject); else if(UI.cClient) S.projects.filter(p=>p.clientId===UI.cClient).forEach(p=>pids.add(p.id));
  else S.projects.forEach(p=>pids.add(p.id));
  st.items = st.items.filter(i=>ids.has(i.id));
  const docGroupIds=new Set(st.items.map(item=>item.docGroupId).filter(Boolean));
  st.sharedDocs=Object.keys(st.sharedDocs||{}).reduce((groups,id)=>{ if(docGroupIds.has(id)) groups[id]=st.sharedDocs[id]; return groups; },{});
  st.projects = st.projects.filter(p=>pids.has(p.id));
  const cids = new Set(st.projects.map(p=>p.clientId)); if(!UI.cClient && !UI.cProject) S.clients.forEach(c=>cids.add(c.id)); st.clients = st.clients.filter(c=>cids.has(c.id));
  st.pos = st.pos.filter(o=>pids.has(o.projectId));
  st.log = st.log.filter(l=> l.itemId ? ids.has(l.itemId) : (pids.has(l.projectId) || (!UI.cClient && !UI.cProject)));
  st.view = {client:UI.cClient, project:UI.cProject};
  ['project','client','ref','location','expeditor'].forEach(k=>delete st.meta[k]);
  return st;
}
function sanitizeClientState(st){
  st.pos=(st.pos||[]).map(o=>Object.assign({},o,{contact:'',email:'',phone:'',value:'',currency:'',remarks:''}));
  st.items=(st.items||[]).map(it=>{
    const x=JSON.parse(JSON.stringify(it));
    delete x.remarks; delete x.priority; delete x.weight;
    Object.values(x.docs||{}).forEach(doc=>{ delete doc.no; (doc.revs||[]).forEach(rev=>{ delete rev.cmt; delete rev.internal; }); });
    return x;
  });
  Object.values(st.sharedDocs||{}).forEach(docs=>Object.values(docs||{}).forEach(doc=>{ delete doc.no; (doc.revs||[]).forEach(rev=>{ delete rev.cmt; delete rev.internal; }); }));
  st.log=(st.log||[]).filter(l=>String(l.by||'').toLowerCase()!=='dyc').map(l=>{ const x=Object.assign({},l); delete x.next; delete x.by; return x; });
  delete st.accounts; delete st.audit; delete st.link;
  return st;
}
function download(blob, name){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1500); }
async function standaloneTemplate(){
  const [cssResponse,jsResponse,logoResponse]=await Promise.all([
    fetch('styles.css'),fetch('script.js'),fetch('logo.png')
  ]);
  if(!cssResponse.ok||!jsResponse.ok||!logoResponse.ok) throw new Error('Could not prepare the standalone report assets.');
  const [css,js,logo]=await Promise.all([
    cssResponse.text(),jsResponse.text(),logoResponse.arrayBuffer()
  ]);
  const logoData='data:image/png;base64,'+btoa(String.fromCharCode(...new Uint8Array(logo)));
  const scriptClose='<'+'/script>';
  const appScript=new RegExp('<script[^>]*src=["\']script\\.js(?:\\?[^"\']*)?["\'][^>]*>'+scriptClose,'i');
  const inlineJs=js.replace(/<\/script/gi,'<\\/script');
  return '<!DOCTYPE html>\n'+PRISTINE
    .replace(/<link[^>]*href=["']\/styles\.css["'][^>]*>/i,`<style>${css}</style>`)
    .replace(appScript,'<script>'+inlineJs+scriptClose)
    .replace(/src=["']\/logo\.png["']/i,`src="${logoData}"`);
}
function clientCopyModal(){
  if(!UI.cClient && !UI.cProject) return snapshot('client');
  const st=ctxState(); const refs=fileRefs(st.items).filter(x=>!x.f.url); const sz=refs.reduce((a,x)=>a+(x.f.size||0),0); const CL=ctxLabel();
  modal(`<h3>Client copy – ${esc(CL.client)} · ${esc(CL.project)}</h3><p>A read-only report for this client only, as on ${fd(R)}.</p>
    <label class="hint" style="display:flex;gap:8px;align-items:center;font-size:13px"><input type="checkbox" id="ccFiles" ${refs.length?'checked':''} ${refs.length?'':'disabled'}> Include the attached document files (${refs.length} file${refs.length===1?'':'s'}, ${fmtSize(sz)}) so the client can open them</label>
    <div class="btngrp" style="margin-top:12px"><button class="btn pri" data-act="ccGo">Create client copy</button><button class="btn" data-act="closeModal">Cancel</button></div>`);
}
async function snapshot(mode, withFiles){
  if(mode==='client' && !UI.cClient && !UI.cProject){ modal(`<h3>Select a client first</h3><p>A client copy must contain only that client's data. Choose the client (and project, if needed) in the selector at the top, then click <b>Client copy</b> again.</p><div class="btngrp"><button class="btn" data-act="closeModal">OK</button></div>`); return; }
  const st = mode==='client' ? sanitizeClientState(ctxState()) : JSON.parse(JSON.stringify(S)); st.mode = mode; if(mode!=='client') st.view={client:UI.cClient, project:UI.cProject};
  delete st.link;
  let fi=null;
  if(mode!=='client' || withFiles){ toast('Packing document files…'); fi = await embedFiles(st); }
  else fileRefs(st.items).forEach(x=>{ if(!x.f.url) x.f.notIncluded=true; }); st.savedAt = Date.now(); if(mode==='client') st.reportDate = iso(R);
  const json = JSON.stringify(st).replace(/</g,'\\u003c');
  const template=await standaloneTemplate();
  const i = template.indexOf(SEED_OPEN); const j = template.indexOf(SEED_CLOSE, i);
  if(i<0||j<0) throw new Error('The standalone report template is missing its data container.');
  const html = template.slice(0, i+SEED_OPEN.length) + json + template.slice(j);
  download(new Blob([html],{type:'text/html'}), fileBase() + (mode==='client'? '_Client_Report.html' : '_Working_Copy.html'));
  toast((mode==='client'? 'Client copy saved (read-only, data as on '+fd(R)+')' : 'Working copy saved – open it to continue on any computer') + (fi&&fi.count? ` · ${fi.count} file(s), ${fmtSize(fi.total)}` : '') + (fi&&fi.missing? ` · ${fi.missing} file(s) not on this computer` : ''));
}
function summaryText(){
  const it=C.items, n=it.length; const dA=C.docsAll.filter(d=>d.appr).length;
  const CL=ctxLabel();
  const lines=[`Daily Expediting Report – ${CL.project} – ${fd(R)}`, `Client: ${CL.client}${CL.ref?' | Ref: '+CL.ref:''}`, '',
    `Overall progress: actual ${pct(C.act)} vs planned ${pct(C.plan)} (variance ${(C.act-C.plan).toFixed(1)} pts)`,
    `Documents: ${dA}/${C.docsAll.length} approved | under review ${C.docsAll.filter(d=>d.status==='U/R').length} | awaiting re-submission ${C.docsAll.filter(d=>d.status==='U/RS').length} | overdue ${C.docsAll.filter(d=>d.overdueSub||d.overdueResub).length} | at R2 or later ${C.docsAll.filter(d=>d.cycles>=3).length}`,
    `Supply: ${it.filter(r=>r.dispatched).length}/${n} dispatched | ${it.filter(r=>!r.dispatched&&r.cdd!=null&&R>r.cdd).length} past CDD | ${it.filter(r=>!r.dispatched&&r.cdd!=null&&r.cdd>=R&&r.cdd<=R+14).length} due in 14 days`, ''];
  const crit = it.filter(r=>r.status==='CRIT'||r.status==='BEH').sort((a,b)=>a.var-b.var).slice(0,8);
  if(crit.length){ lines.push('Items needing attention:'); crit.forEach(r=>lines.push(`- #${r.it.no} ${r.it.desc}${r.vendor?' ('+r.vendor+')':''}: ${r.cur?r.cur.s.name:''}${r.cur&&r.cur.late?', late '+r.cur.late+' d':''} | plan ${pct0(r.planPct)}, actual ${pct0(r.actPct)}`)); lines.push(''); }
  const ups=ctxLog().filter(l=>dn(l.date)===R);
  if(ups.length){ lines.push(`Updates on ${fd(R)}:`); ups.forEach(l=>{ const x=S.items.find(i=>i.id===l.itemId)||{}; lines.push(`- ${x.no?'#'+x.no+' ':''}${x.desc||'General'}: ${l.text}${l.next?' | Next: '+l.next:''}${l.target?' by '+fd(l.target):''}`); }); lines.push(''); }
  lines.push(`Prepared by ${S.meta.preparedBy}${CL.expeditor?' ('+CL.expeditor+')':''}`);
  return lines.join('\n');
}
function wireHeader(){
  $('#bExport').onclick = ()=>authorizeReportIssue().then(()=>exportXlsx()).catch(err=>{ console.error(err); alert('Excel export failed: '+err.message); });
  $('#bImport').onclick = ()=>$('#fileIn').click();
  $('#bPrint').onclick = ()=>authorizeReportIssue().then(()=>window.print()).catch(err=>toast('Report cannot be issued: '+err.message));
  $('#bEmail').onclick = ()=>authorizeReportIssue().then(()=>{ const txt=summaryText(); (navigator.clipboard? navigator.clipboard.writeText(txt) : Promise.reject()).then(()=>toast('Summary copied – paste it into your email'), ()=>{ modal(`<h3>Email summary</h3><textarea class="in" style="min-height:300px">${esc(txt)}</textarea><div class="btngrp" style="margin-top:8px"><button class="btn" data-act="closeModal">Close</button></div>`); }); }).catch(err=>toast('Report cannot be issued: '+err.message));
  $('#bShare').onclick = ()=>authorizeReportIssue().then(()=>clientCopyModal()).catch(err=>toast('Report cannot be issued: '+err.message));
  $('#bLink').onclick = ()=>linkPick();
  $('#bReport').onclick = ()=>reportModal();
  $('#bZip').onclick = ()=>authorizeReportIssue().then(()=>exportZip()).catch(err=>{ console.error(err); alert('Export failed: '+err.message); });
  $('#bSave').onclick = ()=>snapshot('edit');
}

/* ===================== Excel writer (xlsx with native charts) ===================== */
const XE = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const colL = n => { let s=''; n++; while(n>0){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=Math.floor((n-1)/26); } return s; };
const XS = {def:0,hdr:1,title:2,cell:3,date:4,pct:5,num:6,wrap:7,bold:8,good:9,ok2:10,info:11,warn:12,ser:13,crit:14,neu:15,na:16,label:17,hint:18,subhdr:19,dateP:20,pctB:21,link:22,status:23};
const chipToX = {'c-good':'good','c-ok2':'ok2','c-info':'info','c-warn':'warn','c-ser':'ser','c-crit':'crit','c-neu':'neu','c-na':'na'};
const cD = (v,s) => ({v: (typeof v==='number'? v : dn(v)), t:'d', s:s||'date'});
const cP = (v,s) => ({v: v==null? null : v/100, s:s||'pct'});
const cS = (v,s) => ({v: v==null?'':v, s:s||'cell'});
// conditional-format styles: [font colour, fill]
const DXF = [['0A6E0A','E4F3E4'],['0F6A4C','DDF2EA'],['1C5CAB','E2EDFB'],['7D5200','FFF3D4'],['9C3D17','FDE8DE'],['9E2222','FAE1E1'],['596173','ECEEF2'],['9AA1AE','F3F4F7'],['C3C8D2','']];
const DX = {good:0,ok2:1,info:2,warn:3,ser:4,crit:5,neu:6,na:7,faint:8};
function stylesXml(){
  const fills = ['none','gray125','14235C','E9EDF5','E4F3E4','DDF2EA','E2EDFB','FFF3D4','FDE8DE','FAE1E1','ECEEF2','F3F4F7'];
  const fillXml = fills.map((f,i)=> i===0?'<fill><patternFill patternType="none"/></fill>': i===1?'<fill><patternFill patternType="gray125"/></fill>' : `<fill><patternFill patternType="solid"><fgColor rgb="FF${f}"/><bgColor indexed="64"/></patternFill></fill>`).join('');
  const B='<border><left style="thin"><color rgb="FFD5DAE3"/></left><right style="thin"><color rgb="FFD5DAE3"/></right><top style="thin"><color rgb="FFD5DAE3"/></top><bottom style="thin"><color rgb="FFD5DAE3"/></bottom><diagonal/></border>';
  const xf = (numFmt,font,fill,border,align) => `<xf numFmtId="${numFmt}" fontId="${font}" fillId="${fill}" borderId="${border}" xfId="0"${numFmt?' applyNumberFormat="1"':''}${font?' applyFont="1"':''}${fill?' applyFill="1"':''}${border?' applyBorder="1"':''}${align?` applyAlignment="1"><alignment ${align}/></xf>`:'/>'}`;
  const st = (fill,ink) => xf(0,6+ink,fill,1,'horizontal="center" vertical="center"');
  const xfs = [
    xf(0,0,0,0), xf(0,2,2,1,'vertical="center" wrapText="1"'), xf(0,3,0,0), xf(0,0,0,1,'vertical="top"'), xf(164,0,0,1,'horizontal="center" vertical="top"'), xf(165,0,0,1,'vertical="top"'), xf(0,0,0,1,'vertical="top"'), xf(0,0,0,1,'vertical="top" wrapText="1"'), xf(0,1,0,0),
    st(4,0), st(5,1), st(6,2), st(7,3), st(8,4), st(9,5), st(10,6), st(11,7),
    xf(0,5,0,0), xf(0,4,0,0), xf(0,1,3,1,'vertical="center" wrapText="1"'), xf(164,0,0,0,'horizontal="left"'), xf(165,1,0,1),
    xf(0,14,0,1,'vertical="top"'), xf(0,1,0,1,'horizontal="center" vertical="top"')
  ];
  const fonts = ['<font><sz val="10"/><name val="Calibri"/><family val="2"/></font>','<font><b/><sz val="10"/><name val="Calibri"/><family val="2"/></font>','<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/><family val="2"/></font>',
    '<font><b/><sz val="14"/><color rgb="FF14235C"/><name val="Calibri"/><family val="2"/></font>','<font><i/><sz val="9"/><color rgb="FF7A8293"/><name val="Calibri"/><family val="2"/></font>','<font><b/><sz val="11"/><color rgb="FF14235C"/><name val="Calibri"/><family val="2"/></font>',
    ...['0A6E0A','0F6A4C','1C5CAB','7D5200','9C3D17','9E2222','596173','9AA1AE'].map(c=>`<font><b/><sz val="10"/><color rgb="FF${c}"/><name val="Calibri"/><family val="2"/></font>`),
    '<font><u/><sz val="10"/><color rgb="FF0563C1"/><name val="Calibri"/><family val="2"/></font>'];
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="dd\\-mmm\\-yy"/><numFmt numFmtId="165" formatCode="0.0%"/><numFmt numFmtId="166" formatCode="0%"/></numFmts><fonts count="${fonts.length}">${fonts.join('')}</fonts><fills count="${fills.length}">${fillXml}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${B}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><dxfs count="${DXF.length}">${DXF.map(([f,b])=>`<dxf><font><b/><color rgb="FF${f}"/></font>${b?`<fill><patternFill patternType="solid"><fgColor rgb="FF${b}"/><bgColor rgb="FF${b}"/></patternFill></fill>`:''}</dxf>`).join('')}</dxfs></styleSheet>`;
}
function sheetXml(sh, idx){
  let rowsXml='';
  let maxC=0;
  sh.rows.forEach((row,ri)=>{
    if(!row) return; let cells='';
    row.forEach((c,ci)=>{
      if(c==null) return;
      const o = (typeof c==='object' && !(c instanceof Date)) ? c : {v:c};
      const ref = colL(ci)+(ri+1); const s = XS[o.s||'def']||0; maxC=Math.max(maxC,ci);
      if(o.f!==undefined){ cells+=`<c r="${ref}" s="${s}"><f>${XE(o.f.replace(/\b(MAXIFS|MINIFS|IFS|CONCAT|TEXTJOIN)\(/g,'_xlfn.$1('))}</f></c>`; return; }
      let v=o.v;
      if(o.t==='d'){ if(v==null||isNaN(v)) { cells+=`<c r="${ref}" s="${s}"/>`; return; } cells+=`<c r="${ref}" s="${s}"><v>${v+25569}</v></c>`; return; }
      if(v==null||v===''){ if(o.s) cells+=`<c r="${ref}" s="${s}"/>`; return; }
      if(typeof v==='number' && isFinite(v)) cells+=`<c r="${ref}" s="${s}"><v>${v}</v></c>`;
      else cells+=`<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${XE(v)}</t></is></c>`;
    });
    const ht = sh.heights && sh.heights[ri] ? ` ht="${sh.heights[ri]}" customHeight="1"` : '';
    rowsXml += `<row r="${ri+1}"${ht}>${cells}</row>`;
  });
  const fr = sh.freeze;
  const pane = fr ? `<pane ${fr.c?`xSplit="${fr.c}" `:''}${fr.r?`ySplit="${fr.r}" `:''}topLeftCell="${colL(fr.c||0)}${(fr.r||0)+1}" activePane="${fr.c&&fr.r?'bottomRight':fr.r?'bottomLeft':'topRight'}" state="frozen"/>` : '';
  const cols = sh.cols && sh.cols.length ? `<cols>${sh.cols.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols>` : '';
  const af = sh.filter ? `<autoFilter ref="${sh.filter}"/>` : '';
  const mg = sh.merges && sh.merges.length ? `<mergeCells count="${sh.merges.length}">${sh.merges.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>` : '';
  const dr = sh.charts && sh.charts.length ? `<drawing r:id="rId1"/>` : '';
  let prio=1;
  const cf = (sh.cf||[]).map(c=>`<conditionalFormatting sqref="${c.ref}">${c.rules.map(r=>{
      const tl = c.ref.split(':')[0];
      if(r.type==='eq') return `<cfRule type="cellIs" dxfId="${DX[r.st]}" priority="${prio++}" stopIfTrue="1" operator="equal"><formula>"${XE(r.v)}"</formula></cfRule>`;
      if(r.type==='has') return `<cfRule type="containsText" dxfId="${DX[r.st]}" priority="${prio++}" stopIfTrue="1" operator="containsText" text="${XE(r.v)}"><formula>NOT(ISERROR(SEARCH("${XE(r.v)}",${tl})))</formula></cfRule>`;
      if(r.type==='begins') return `<cfRule type="beginsWith" dxfId="${DX[r.st]}" priority="${prio++}" stopIfTrue="1" operator="beginsWith" text="${XE(r.v)}"><formula>LEFT(${tl},${r.v.length})="${XE(r.v)}"</formula></cfRule>`;
      if(r.type==='expr') return `<cfRule type="expression" dxfId="${DX[r.st]}" priority="${prio++}" stopIfTrue="1"><formula>${XE(r.v)}</formula></cfRule>`;
      return ''; }).join('')}</conditionalFormatting>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView ${idx===0?'tabSelected="1" ':''}workbookViewId="0"${sh.zoom?` zoomScale="${sh.zoom}"`:''}>${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>${cols}<sheetData>${rowsXml}</sheetData>${af}${mg}${cf}<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/>${dr}</worksheet>`;
}
function chartXml(ch){
  const sr = (c,r1,r2) => `'${ch.sheet.replace(/'/g,"''")}'!$${colL(c)}$${r1}:$${colL(c)}$${r2}`;
  const ser = ch.series.map((s,i)=>`<c:ser><c:idx val="${i}"/><c:order val="${i}"/><c:tx><c:v>${XE(s.name)}</c:v></c:tx><c:spPr><a:ln w="28575" cap="rnd"><a:solidFill><a:srgbClr val="${s.color}"/></a:solidFill>${s.dash?`<a:prstDash val="${s.dash}"/>`:''}<a:round/></a:ln></c:spPr><c:marker><c:symbol val="none"/></c:marker><c:cat><c:numRef><c:f>${sr(ch.catCol,ch.r1,ch.r2)}</c:f></c:numRef></c:cat><c:val><c:numRef><c:f>${sr(s.col,ch.r1,ch.r2)}</c:f></c:numRef></c:val><c:smooth val="0"/></c:ser>`).join('');
  const txt = (sz,b)=>`<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="${sz}"${b?' b="1"':''}><a:solidFill><a:srgbClr val="4F5869"/></a:solidFill></a:defRPr></a:pPr><a:endParaRPr lang="en-US"/></a:p></c:txPr>`;
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1200" b="1"/></a:pPr><a:r><a:rPr lang="en-US" sz="1200" b="1"><a:solidFill><a:srgbClr val="14235C"/></a:solidFill></a:rPr><a:t>${XE(ch.title)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/><c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>${ser}<c:marker val="1"/><c:axId val="5001"/><c:axId val="5002"/></c:lineChart><c:dateAx><c:axId val="5001"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:numFmt formatCode="dd\\-mmm\\-yy" sourceLinked="0"/><c:majorTickMark val="out"/><c:minorTickMark val="none"/><c:tickLblPos val="low"/><c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="9AA1B0"/></a:solidFill></a:ln></c:spPr>${txt(900)}<c:crossAx val="5002"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblOffset val="100"/><c:baseTimeUnit val="days"/><c:majorUnit val="${ch.major||14}"/><c:majorTimeUnit val="days"/></c:dateAx><c:valAx><c:axId val="5002"/><c:scaling><c:orientation val="minMax"/><c:max val="1"/><c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines><c:spPr><a:ln w="9525"><a:solidFill><a:srgbClr val="E6E8EE"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="0%" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${txt(900)}<c:crossAx val="5001"/><c:crosses val="autoZero"/><c:crossBetween val="midCat"/><c:majorUnit val="0.25"/></c:valAx><c:spPr><a:noFill/></c:spPr></c:plotArea><c:legend><c:legendPos val="b"/><c:overlay val="0"/>${txt(900)}</c:legend><c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln><a:solidFill><a:srgbClr val="E2E5EC"/></a:solidFill></a:ln></c:spPr></c:chartSpace>`;
}
function drawingXml(charts, startId){
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">${charts.map((ch,i)=>`<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${ch.anchor[0]}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${ch.anchor[1]}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${ch.anchor[2]}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${ch.anchor[3]}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i+2}" name="Chart ${i+1}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId${i+1}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`).join('')}</xdr:wsDr>`;
}
async function buildXlsx(sheets){
  const z = new JSZip();
  let ct = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>`;
  let wbRels = '', sheetsXml='', defNames='';
  let chartNo = 0, drawNo = 0;
  sheets.forEach((sh,i)=>{
    const n=i+1;
    z.file(`xl/worksheets/sheet${n}.xml`, sheetXml(sh,i));
    ct += `<Override PartName="/xl/worksheets/sheet${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`;
    wbRels += `<Relationship Id="rId${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${n}.xml"/>`;
    sheetsXml += `<sheet name="${XE(sh.name)}" sheetId="${n}"${sh.hidden?' state="hidden"':''} r:id="rId${n}"/>`;
    (sh.names||[]).forEach(nm=>{ defNames += `<definedName name="${nm.name}">'${XE(sh.name.replace(/'/g,"''"))}'!${nm.ref}</definedName>`; });
    if(sh.filter) defNames += `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${XE(sh.name.replace(/'/g,"''"))}'!${sh.filter.replace(/([A-Z]+)(\d+)/g,'$$$1$$$2')}</definedName>`;
    if(sh.charts && sh.charts.length){
      drawNo++;
      z.file(`xl/worksheets/_rels/sheet${n}.xml.rels`, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${drawNo}.xml"/></Relationships>`);
      z.file(`xl/drawings/drawing${drawNo}.xml`, drawingXml(sh.charts));
      ct += `<Override PartName="/xl/drawings/drawing${drawNo}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`;
      let dRels='';
      sh.charts.forEach((ch,ci)=>{ chartNo++; ch.sheet=sh.name; z.file(`xl/charts/chart${chartNo}.xml`, chartXml(ch)); ct += `<Override PartName="/xl/charts/chart${chartNo}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>`;
        dRels += `<Relationship Id="rId${ci+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart${chartNo}.xml"/>`; });
      z.file(`xl/drawings/_rels/drawing${drawNo}.xml.rels`, `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${dRels}</Relationships>`);
    }
  });
  const sn = sheets.length+1;
  wbRels += `<Relationship Id="rId${sn}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;
  z.file('[Content_Types].xml', ct+'</Types>');
  z.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>`);
  z.file('docProps/core.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${XE(ctxLabel().client+' – '+ctxLabel().project)} – Expediting Report</dc:title><dc:creator>DYC Global Private Limited</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`);
  z.file('docProps/app.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>DYC TRACKONE</Application></Properties>`);
  z.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="28800" windowHeight="15000" activeTab="0"/></bookViews><sheets>${sheetsXml}</sheets>${defNames?`<definedNames>${defNames}</definedNames>`:''}<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`);
  z.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wbRels}</Relationships>`);
  z.file('xl/styles.xml', stylesXml());
  return z.generateAsync({type:'blob', compression:'DEFLATE', mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const H = arr => arr.map(x=>({v:x, s:'hdr'}));
async function exportXlsx(){
  const blob = await buildXlsx(buildWorkbookSheets());
  download(blob, fileBase()+'_Expediting.xlsx'); toast('Excel exported');
  return blob;
}

/* ===================== Excel reader ===================== */
async function readXlsx(buf){
  const z = await JSZip.loadAsync(buf);
  const P = new DOMParser();
  const xml = async p => { const f=z.file(p); return f? P.parseFromString(await f.async('string'),'application/xml') : null; };
  const wb = await xml('xl/workbook.xml'), rels = await xml('xl/_rels/workbook.xml.rels');
  const relMap={}; [...rels.getElementsByTagName('Relationship')].forEach(r=>relMap[r.getAttribute('Id')]=r.getAttribute('Target'));
  const ssDoc = await xml('xl/sharedStrings.xml');
  const ss = ssDoc? [...ssDoc.getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join('')) : [];
  const out={};
  for(const s of wb.getElementsByTagName('sheet')){
    const name=s.getAttribute('name'); const rid=s.getAttribute('r:id')||s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
    let tgt=relMap[rid]; if(!tgt) continue; tgt = tgt.startsWith('/')? tgt.slice(1) : 'xl/'+tgt.replace(/^\.\//,'');
    const d = await xml(tgt); if(!d) continue;
    const rows=[];
    for(const row of d.getElementsByTagName('row')){
      const ri=(+row.getAttribute('r')||rows.length+1)-1; const arr=rows[ri]=[];
      for(const c of row.getElementsByTagName('c')){
        const ref=c.getAttribute('r')||''; const cl=ref.replace(/\d+/g,''); let ci=0; for(const ch of cl) ci=ci*26+(ch.charCodeAt(0)-64); ci--;
        const t=c.getAttribute('t'); const vEl=c.getElementsByTagName('v')[0]; let v = vEl? vEl.textContent : null;
        if(t==='s') v = ss[+v]; else if(t==='inlineStr') v=[...c.getElementsByTagName('t')].map(x=>x.textContent).join(''); else if(t==='str'||t==='e') v=v; else if(t==='b') v = v==='1'; else if(v!=null) v=+v;
        arr[ci]=v;
      }
    }
    out[name]=rows;
  }
  return out;
}
function tableObjs(rows){
  if(!rows||!rows.length) return [];
  const hdr=(rows[0]||[]).map(h=>String(h||'').trim());
  return rows.slice(1).filter(r=>r&&r.some(v=>v!=null&&v!=='')).map(r=>{ const o={}; hdr.forEach((h,i)=>o[h]=r[i]); return o; });
}
async function importXlsx(file){
  const backup = S;
  try{
    toast('Reading Excel file…');
    const wbk = await readXlsx(await file.arrayBuffer());
    if(!wbk['Items']){ alert('This file has no "Items" sheet. Import works with Excel files exported from this tracker (you can edit them in Excel first).'); return; }
    const s = (v)=> v==null? '' : String(v).trim();
    const fileItems = tableObjs(wbk['Items']).filter(o=>s(o['Description'])||s(o['ID']));
    const invalidQuantityRow=fileItems.find(o=>{
      const qtyText=s(o['Batch Qty']!==undefined&&o['Batch Qty']!==null&&s(o['Batch Qty'])!==''?o['Batch Qty']:o['Qty']);
      const qty=qtyText===''?NaN:Number(qtyText);
      const delivered=Object.prototype.hasOwnProperty.call(o,'Delivered Qty')?(s(o['Delivered Qty'])===''?0:Number(o['Delivered Qty'])):(Number(o['Qty Received'])||0);
      const manufactured=Object.prototype.hasOwnProperty.call(o,'Manufactured Qty')?(s(o['Manufactured Qty'])===''?0:Number(o['Manufactured Qty'])):delivered;
      const cycle=s(o['Cycle Time (calendar days)']);
      return (qtyText!==''&&(!Number.isFinite(qty)||qty<0))||!Number.isFinite(manufactured)||manufactured<0||!Number.isFinite(delivered)||delivered<0||delivered>manufactured||
        (Number.isFinite(qty)?manufactured>qty||delivered>qty:manufactured>0||delivered>0)||
        (cycle!==''&&(!Number.isInteger(Number(cycle))||Number(cycle)<0));
    });
    if(invalidQuantityRow) throw new Error(`Invalid batch quantity, completed quantity, delivery quantity, or cycle time for item ${s(invalidQuantityRow['Sr. No.'])||s(invalidQuantityRow['Description'])}.`);
    const emptyNow = !S.items.some(i=>i.poDate||i.poId||i.vendor||i.cdd||Object.keys(i.docs).length||Object.keys(i.stg).length) && !Object.keys(S.sharedDocs||{}).length && S.pos.length===0 && S.log.length===0;
    // an unused tracker (only the blank component list) is replaced completely by the imported file
    const st = emptyNow ? Object.assign(JSON.parse(JSON.stringify(S)), {clients:[], projects:[], pos:[], items:[], log:[]}) : JSON.parse(JSON.stringify(S));
    // settings
    if(wbk['_data']){ const txt=wbk['_data'].slice(1).map(r=>r&&r[0]||'').join(''); try{ const cfg=JSON.parse(txt);
      if(emptyNow){ Object.assign(st,{meta:Object.assign(st.meta,{preparedBy:cfg.meta.preparedBy||st.meta.preparedBy, weighting:cfg.meta.weighting||st.meta.weighting}), docTypes:cfg.docTypes, stages:cfg.stages, cats:cfg.cats, demo:!!cfg.demo}); }
      else { cfg.docTypes.forEach(d=>{ if(!st.docTypes.some(x=>x.id===d.id)) st.docTypes.push(d); }); cfg.stages.forEach((x,i)=>{ if(!st.stages.some(y=>y.id===x.id)) st.stages.splice(Math.max(1,Math.min(i,st.stages.length-1)),0,x); }); cfg.cats.forEach(c=>{ if(!st.cats.some(x=>x.id===c.id)) st.cats.push(c); }); }
      if(!cfg.meta.client && !wbk['Clients']) cfg.meta.client='Imported client';
      st._legacy = cfg.meta;
    }catch(e){ console.warn('settings not read',e); } }
    // clients / projects / POs (upsert by ID)
    const upsert = (L, o) => { const i=L.findIndex(x=>x.id===o.id); if(i>=0) L[i]=Object.assign(L[i],o); else L.push(o); };
    tableObjs(wbk['Clients']).forEach(o=>{ if(!s(o['Client ID'])) return; upsert(st.clients,{id:s(o['Client ID']), name:s(o['Client'])||'Client', code:s(o['Code']), contact:s(o['Contact Person']), email:s(o['Email']), phone:s(o['Phone']), address:s(o['Address']), notes:s(o['Notes'])}); });
    tableObjs(wbk['Projects']).forEach(o=>{ if(!s(o['Project ID'])) return; upsert(st.projects,{id:s(o['Project ID']), clientId:s(o['Client ID']), name:s(o['Project'])||'Project', ref:s(o['Client Ref.']), location:s(o['Location']), expeditor:s(o['Expeditor']), status:s(o['Status'])||'Active', start:parseDateAny(o['Start Date']), notes:s(o['Notes'])}); });
    const importedPoRows=tableObjs(wbk['Purchase Orders']);
    importedPoRows.forEach(o=>{ if(!s(o['PO ID'])) return; upsert(st.pos,{id:s(o['PO ID']), projectId:s(o['Project ID']), poNo:s(o['PO No.']), vendor:s(o['Vendor']), contact:s(o['Vendor Contact']), phone:s(o['Vendor Phone']), email:s(o['Vendor Email']), poDate:parseDateAny(o['PO Date']), cdd:parseDateAny(o['CDD']), edd:parseDateAny(o['Vendor EDD']||o['EDD']), value: o['PO Value']===''||o['PO Value']==null? '' : +o['PO Value'], currency:s(o['Currency'])||'INR', remarks:s(o['Remarks'])}); });
    if(wbk['Sub-vendors']){
      const byPo=new Map();
      tableObjs(wbk['Sub-vendors']).forEach(o=>{
        const poId=s(o['PO ID']), name=s(o['Business name']);
        if(!poId||!name) return;
        if(!byPo.has(poId)) byPo.set(poId,[]);
        byPo.get(poId).push({id:s(o['Sub-vendor ID'])||uid('SV'),name,contact:s(o['Contact person']),phone:s(o['Phone']),email:s(o['Email']),notes:s(o['Notes'])});
      });
      importedPoRows.forEach(row=>{
        const po=st.pos.find(value=>value.id===s(row['PO ID']));
        if(po) po.subvendors=byPo.get(po.id)||[];
      });
    }
    // files from the older single-project version: create a client/project for them
    let fallbackPj = null;
    if(fileItems.some(o=>!s(o['Project ID']) || !st.projects.some(p=>p.id===s(o['Project ID'])))){
      const lg = st._legacy||{}; const c={id:uid('C'), name:lg.client||'Imported client', code:'', contact:'', email:'', phone:'', address:'', notes:''};
      fallbackPj={id:uid('J'), clientId:c.id, name:lg.project||('Imported '+fd(dn(todayIso()))), ref:lg.ref||'', location:lg.location||'', expeditor:lg.expeditor||'', status:'Active', start:'', notes:''};
      st.clients.push(c); st.projects.push(fallbackPj);
    }
    delete st._legacy;
    const pjOfRow = o => { const id=s(o['Project ID']); return st.projects.some(p=>p.id===id) ? id : fallbackPj.id; };
    const filePj = new Set(fileItems.map(pjOfRow));
    const nReplace = S.items.filter(i=>filePj.has(i.projectId)).length;
    if(!emptyNow && !confirm(`Import ${fileItems.length} items into ${filePj.size} project(s)?\n\n${nReplace} existing item(s) of these project(s) will be replaced by the file. All other clients and projects stay as they are.`)) return;
    const replacedItems=st.items.filter(i=>filePj.has(i.projectId));
    const oldIds = new Set(replacedItems.map(i=>i.id));
    const oldGroupIds=new Set(replacedItems.map(i=>i.docGroupId).filter(Boolean));
    st.items = st.items.filter(i=>!filePj.has(i.projectId));
    st.sharedDocs=Object.keys(st.sharedDocs||{}).reduce((groups,groupId)=>{ if(!oldGroupIds.has(groupId)) groups[groupId]=st.sharedDocs[groupId]; return groups; },{});
    st.log = st.log.filter(l=>!(oldIds.has(l.itemId) || (!l.itemId && filePj.has(l.projectId))));
    S = st; // rules below need S
    const catByName = n => { n=s(n); const c=st.cats.find(c=>c.name.toLowerCase()===n.toLowerCase()||c.id===n.toUpperCase()); return c? c.id : guessCat(n); };
    const map={};
    fileItems.forEach(o=>{
      const matS=s(o['Material']).toUpperCase();
      const importedSupply=s(o['Delivery Status']||o['Supply Status']).toLowerCase();
      const hasDeliveredQty=Object.prototype.hasOwnProperty.call(o,'Delivered Qty');
      const hasManufacturedQty=Object.prototype.hasOwnProperty.call(o,'Manufactured Qty');
      const importedQty=s(o['Batch Qty']!==undefined&&o['Batch Qty']!==null&&s(o['Batch Qty'])!==''?o['Batch Qty']:o['Qty']);
      const oldReceivedQty=o['Qty Received']===''||o['Qty Received']==null?0:Number(o['Qty Received'])||0;
      const deliveredQty=hasDeliveredQty?(s(o['Delivered Qty'])===''?0:Number(o['Delivered Qty'])):oldReceivedQty||(importedSupply==='complete'?Number(importedQty)||0:0);
      const manufacturedQty=hasManufacturedQty?(s(o['Manufactured Qty'])===''?0:Number(o['Manufactured Qty'])):deliveredQty;
      const deliveryQtyTracked=hasDeliveredQty?s(o['Delivery Qty Tracked']).toUpperCase()!=='N':!(importedSupply==='partial'&&!oldReceivedQty);
      const it = newItem(st,{id:s(o['ID'])||uid('I'), projectId:pjOfRow(o), poId: st.pos.some(p=>p.id===s(o['PO ID']))? s(o['PO ID']) : '', no:+o['Sr. No.']||'', poLineNo:s(o['PO Item No.']), docGroupId:s(o['Shared Docs Group ID']), batchIndex:+o['Batch']||1, tag:s(o['Tag']), desc:s(o['Description']), cat:catByName(o['Category']||o['Description']),
        mat: ['CS','SS','LAS'].includes(matS)? matS : (matS?'Other':''),
         vendor:s(o['Vendor']), subvendor:s(o['Sub-vendor']), subvendorContact:s(o['Sub-vendor Contact']), subvendorPhone:s(o['Sub-vendor Phone']), subvendorEmail:s(o['Sub-vendor Email']), po:s(o['PO No.']), poDate:parseDateAny(o['PO Date']), qty:importedQty, manufacturedQty, deliveredQty, deliveryQtyTracked, productionStart:parseDateAny(o['Production Start']), cycleDays:s(o['Cycle Time (calendar days)'])===''?'':Number(o['Cycle Time (calendar days)']), receivedQty:oldReceivedQty, supplyStatus:Object.keys(SUPPLY_STATUS).find(value=>value.toLowerCase()===importedSupply)||'', uom:s(o['UoM']), cdd:parseDateAny(o['CDD']), edd:parseDateAny(o['Vendor EDD']||o['EDD']), weight: o['Weightage']===''||o['Weightage']==null? 1 : +o['Weightage'], priority:s(o['Priority']), remarks:s(o['Remarks']),
        cur:{stage:s(o['Current Stage']), pct:+o['Current Stage %']||0}});
      const po = st.pos.find(p=>p.id===it.poId);
      if(po) Object.keys(PO_MAP).forEach(k=>{ if(it[k] && it[k]===(po[PO_MAP[k]]||'')) it[k]=''; });   // same as PO → inherit
      if(!it.no) it.no = st.items.length+1;
      st.items.push(it); map[it.id]=it;
    });
    tableObjs(wbk['Doc Register']).forEach(o=>{
      const it=map[s(o['Item ID'])]; const k=s(o['Doc Code']); if(!it||!k) return;
      if(s(o['Item-specific']).toUpperCase()==='Y'){ if(!it.xdocs.some(x=>x.id===k)) it.xdocs.push({id:k, name:s(o['Document'])||k, ref:s(o['Reference']), submitDays: o['Submit Days (item-specific)']===''||o['Submit Days (item-specific)']==null? 14 : +o['Submit Days (item-specific)'], reviewDays:7, resubmitDays:7}); }
      else if(!st.docTypes.find(d=>d.id===k)) return;
      const dt = docTypesFor(it).find(d=>d.id===k);
      const d = it.docs[k] = {};
      const appX = s(o['Applicable']).toUpperCase();
      const def = dt.custom ? true : (()=>{ const c=catOf(it.cat); return ruleVal(c.docs[k]===undefined?0:c.docs[k],'doc',k,it.mat); })();
      if(appX==='Y'||appX==='N'){ const want=appX==='Y'; if(want!==def) d.app=want; }
      if(s(o['Doc No.'])) d.no=s(o['Doc No.']);
      const pl=parseDateAny(o['Plan R0 Submission (override)']); if(pl) d.plan=pl;
      const revs=[];
      for(let i=0;i<MAXREV_COLS;i++){ const sb=parseDateAny(o[`R${i} Submitted`]), rt=parseDateAny(o[`R${i} Returned`]); let cd=s(o[`R${i} Code`]).toUpperCase(); const reason=s(o[`R${i} Cause`]).toLowerCase()==='client'?'client':'vendor'; const cm=s(o[`R${i} Comments`]);
        if(cd==='U/R'||cd==='UR') cd=''; if(cd==='U/RS') cd='RS'; if(!REV_CODES.some(c=>c.id===cd)) cd='';
        if(sb||rt||cd||cm) revs.push({sub:sb, ret:rt, code:cd, reason, cmt:cm}); }
      if(s(o['Later Revisions R6+ (JSON)'])){ try{ JSON.parse(s(o['Later Revisions R6+ (JSON)'])).forEach(x=>revs.push(x)); }catch(e){} }
      if(s(o['Files (JSON)'])){ try{ JSON.parse(s(o['Files (JSON)'])).forEach(f=>{ const rv=f.rev; delete f.rev; while(revs.length<=rv) revs.push({sub:'',ret:'',code:'',cmt:''}); (revs[rv].files=revs[rv].files||[]).push(f); }); }catch(e){} }
      if(revs.length) d.revs=revs;
      if(!Object.keys(d).length) delete it.docs[k];
    });
    tableObjs(wbk['Stage Register']).forEach(o=>{
      const it=map[s(o['Item ID'])]; const k=s(o['Stage Code']); if(!it||!k) return;
      const isX = s(o['Item-specific']).toUpperCase()==='Y';
      if(isX){ if(!it.xstg.some(x=>x.id===k)) it.xstg.push({id:k, name:s(o['Stage'])||k, after:s(o['After Stage'])||'SURF', weight:+o['Weight']||0, pct: o['Timeline %']===''||o['Timeline %']==null? 80 : +o['Timeline %']}); }
      else if(!st.stages.find(x=>x.id===k)) return;
      const x = it.stg[k] = {};
      const appX=s(o['Applicable']).toUpperCase();
      const def = isX ? true : (()=>{ const c=catOf(it.cat); return ruleVal(c.stages[k]===undefined?1:c.stages[k],'stage',k,it.mat); })();
      if((appX==='Y'||appX==='N') && (appX==='Y')!==def) x.app = appX==='Y';
      if(!isX){ if(o['Weight']!==''&&o['Weight']!=null) x.w=String(+o['Weight']); if(o['Timeline %']!==''&&o['Timeline %']!=null) x.pct=String(+o['Timeline %']); }
      const pl=parseDateAny(o['Planned (override)']); if(pl) x.plan=pl; const ac=parseDateAny(o['Actual']); if(ac) x.act=ac;
      if(!Object.keys(x).length) delete it.stg[k];
    });
    tableObjs(wbk['Daily Log']).forEach(o=>{ const text=s(o['Update']); if(!text) return; const iid=s(o['Item ID']); const itx=map[iid];
      const pj = itx? itx.projectId : (st.projects.some(p=>p.id===s(o['Project ID']))? s(o['Project ID']) : (fallbackPj? fallbackPj.id : ''));
      st.log.push({id:s(o['Entry ID'])||uid('L'), date:parseDateAny(o['Date'])||iso(R), itemId:iid, projectId:pj, text, by:s(o['Action By']), next:s(o['Next Action']), target:parseDateAny(o['Target Date'])}); });
    normalise(st); S=st; repairStateIntegrity(S); save(); UI.sel.clear();
    const fileCl = new Set([...filePj].map(id=>(S.projects.find(p=>p.id===id)||{}).clientId));
    if(filePj.size===1){ UI.cProject=[...filePj][0]; UI.cClient=(S.projects.find(p=>p.id===UI.cProject)||{}).clientId||''; }
    else if(fileCl.size===1 && S.clients.length>1){ UI.cClient=[...fileCl][0]; UI.cProject=''; }
    else { UI.cClient=''; UI.cProject=''; }
    render();
    toast(`Imported ${fileItems.length} items into ${filePj.size} project(s)`);
  }catch(err){ S = backup; render(); console.error(err); alert('Could not read this Excel file: '+err.message); }
}

/* ===================== Demo data ===================== */
function loadDemo(){
  let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return (seed-1)/2147483646; }; const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)); const pick=a=>a[Math.floor(rnd()*a.length)];
  const st=freshState(true); st.demo=true;
  st.clients=[]; st.projects=[]; st.pos=[];
  const C1={id:uid('C'),name:'Sample Client A (demo)',code:'SCA',contact:'Project Manager',email:'pm@client-a.example',phone:'',address:'',notes:''};
  const C2={id:uid('C'),name:'Sample Client B (demo)',code:'SCB',contact:'Procurement Lead',email:'proc@client-b.example',phone:'',address:'',notes:''};
  st.clients.push(C1,C2);
  const P1={id:uid('J'),clientId:C1.id,name:'CETP Package (demo)',ref:'PO-DEMO-001',location:'Sample site 1',expeditor:'Desk Expeditor',status:'Active',start:'',notes:''};
  const P2={id:uid('J'),clientId:C1.id,name:'Water Treatment Plant (demo)',ref:'PO-DEMO-002',location:'Sample site 2',expeditor:'Desk Expeditor',status:'Active',start:'',notes:''};
  const P3={id:uid('J'),clientId:C2.id,name:'RO / UF Skid Supply (demo)',ref:'LOI-DEMO-17',location:'Sample site 3',expeditor:'Field Expeditor',status:'Active',start:'',notes:''};
  st.projects.push(P1,P2,P3);
  S=st;
  const vendors=['Vendor 01 (sample)','Vendor 02 (sample)','Vendor 03 (sample)','Vendor 04 (sample)','Vendor 05 (sample)','Vendor 06 (sample)','Vendor 07 (sample)','Vendor 08 (sample)'];
  const matFor = c => ({PUMP:['SS','Other','CS'],BLOWER:['Other','CS'],AGIT:['SS','CS'],VALVE:['CS','SS','LAS'],PIPE:['CS','SS','LAS'],SPOOL:['CS','SS','LAS'],PV:['CS','SS','LAS'],TANK:['CS','SS','Other'],HX:['SS','LAS'],STRUCT:['CS'],STRFAB:['CS'],PKG:['SS','CS'],ELEC:['Other'],INST:['SS'],MISC:['CS','Other']}[c]||['CS']);
  // one PO per vendor per project
  const poFor = (pj, v) => { let o=st.pos.find(x=>x.projectId===pj.id && x.vendor===v); if(!o){ const pd=R-ri(25,125); const lead=ri(80,140); o={id:uid('O'),projectId:pj.id,poNo:'DEMO/'+(4500+st.pos.length+1),vendor:v,contact:'Sales contact',email:'',phone:'',poDate:iso(pd),cdd:iso(pd+lead),edd:'',value:ri(5,90)*100000,currency:'INR',remarks:''}; st.pos.push(o);} return o; };
  st.items.forEach((it,i)=>{
    const pj = i<55? P1 : i<80? P2 : P3; it.projectId=pj.id;
    it.mat=pick(matFor(it.cat)); const v=pick(vendors); const o=poFor(pj,v); it.poId=o.id; it.tag=(it.cat.slice(0,2))+'-'+String(100+i);
    if(rnd()<.3) it.cdd=iso(dn(o.cdd)+ri(-20,20));            // some lines with their own delivery date
    if(rnd()<.35) it.edd=iso(dn(eff(it,'cdd'))+ri(-5,25));
  });
  computeAll();
  C.items.forEach(r=>{
    const it=r.it; const f = 0.9 + rnd()*0.45;
    r.docs.forEach(d=>{ if(!d.app) return; const o=it.docs[d.dt.id]={no:`${it.tag}-${d.dt.id}-01`, revs:[]};
      let sub=Math.round(r.po + (d.planSub-r.po)*f + ri(-2,4));
      for(let k=0;k<6;k++){
        if(sub>R) break;
        const rev={sub:iso(sub), ret:'', code:'', cmt:''}; o.revs.push(rev);
        const ret=sub+ri(4,12); if(ret>R) break;
        rev.ret=iso(ret);
        const x=rnd(); const bad = k===0? .32 : k===1? .25 : .12;
        if(x<bad){ rev.code = x<bad*0.2? 'RJ':'RS'; rev.cmt = pick(['Comments on nozzle orientation','Weld map not matching drawing','NDE extent not as per spec','Hold points missing in QAP','PWHT cycle details missing','Painting DFT not as per spec']); sub = ret + ri(3,14); }
        else { rev.code = x<.45? 'AC':'A'; break; }
      } });
    let curSet=false;
    r.stg.forEach(x=>{ if(!x.app||x.s.id==='PO'||x.s.id==='DOC') return; const a=Math.round(r.po+(x.plan-r.po)*f+ri(-3,5)); if(a<=R) it.stg[x.s.id]={act:iso(a)}; else if(!curSet){ curSet=true; it.cur={stage:x.s.id,pct:ri(10,70)}; } });
  });
  // item-specific examples
  S.items.filter(it=>/rubber lining|msrl/i.test(it.desc)).forEach(it=>{ it.xdocs.push({id:'XRUBLIN_d01',name:'Rubber Lining Procedure',ref:'IS 4682 / client lining spec',submitDays:21,reviewDays:7,resubmitDays:7});
    it.docs.XRUBLIN_d01={no:it.tag+'-RL-01',revs:[{sub:iso(dn(eff(it,'poDate'))+24),ret:iso(dn(eff(it,'poDate'))+33),code:'RS',cmt:'Spark test voltage to be stated'},{sub:iso(dn(eff(it,'poDate'))+41),ret:'',code:'',cmt:''}]};
    it.xstg.push({id:'XSRUBLN_d02',name:'Rubber lining & spark test',after:'SURF',weight:8,pct:90}); });
  S.items.filter(it=>it.cat==='PUMP').slice(0,3).forEach(it=>it.xstg.push({id:'XSPERF_d03',name:'Witness performance & NPSH test',after:'TEST',weight:5,pct:82}));
  computeAll();
  const T={RM:['Raw material received at vendor works; MTC review in progress','Plates received, heat numbers verified against MTC','Castings awaited from foundry; vendor to confirm date'],
    CUT:['Shell rolling and dish end forming in progress','Machining of casing and impeller in progress','Cutting and edge preparation completed for 60% of components'],
    WELD:['Long seam and circ seam welding in progress','Nozzle fit-up completed; welding to start tomorrow','Welder qualification records shared for review'],
    NDE:['RT of long seams completed; 2 repairs identified, re-RT planned','PT on nozzle welds completed – acceptable','UT scheduled after welding of remaining joints'],
    HT:['PWHT cycle planned; furnace availability being confirmed','PWHT chart submitted for review'],
    TEST:['Hydro test call raised; inspection requested','Performance test scheduled at vendor test bed','Hydro test completed – no leakage observed'],
    SURF:['Blasting to Sa 2½ done; primer applied, DFT check pending','Pickling & passivation completed; ferroxyl test to be witnessed','Final painting in progress'],
    FI:['Final inspection call raised; documents dossier under compilation','Final inspection done; IRN awaited','Punch points being closed before IRN'],
    DSP:['Packing in progress; dispatch planned after IRN','Vehicle arranged; dispatch documents under preparation']};
  [R,R-1,R-2].forEach(day=>{ const pool=C.items.filter(r=>r.cur && r.it.cur && !r.dispatched); for(let k=0;k<(day===R?12:7);k++){ if(!pool.length) break; const r=pool.splice(Math.floor(rnd()*pool.length),1)[0]; const t=T[r.cur.s.id]||['Follow-up with vendor on documents']; S.log.push({id:uid('L'), date:iso(day), itemId:r.it.id, projectId:r.it.projectId, text:pick(t), by:pick(['Vendor','Vendor','DYC','Client']), next:pick(['Vendor to confirm revised date','Raise inspection call','Submit revised document','Share photographs of progress','']), target: rnd()<.6? iso(day+ri(1,7)) : ''}); } });
  UI.cClient=''; UI.cProject=''; save(); UI.tab='dash'; render(); toast('Demo data loaded');
}

/* ===================== Start ===================== */
window.addEventListener('beforeunload',e=>{
  if(RO) return;
  const serverBacked=location.protocol!=='file:'&&!!ACTIVE_USER;
  if(!serverBacked&&saveTimer){ clearTimeout(saveTimer); saveTimer=null; persistNow(); }
  if(!serverBacked || !(saveTimer || PENDING_SERVER_SAVES || SERVER_SAVE_ERROR || LOCAL_SAVE_ERROR)) return;
  e.preventDefault();
  e.returnValue='';
});
initAuth();


})();
