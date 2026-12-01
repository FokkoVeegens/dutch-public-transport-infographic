/*! TabularJS 2.2.0, locally patched. See tabularjs.LICENSE.txt. */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/jszip/dist/jszip.js
var require_jszip = __commonJS({
  "node_modules/jszip/dist/jszip.js"(exports, module) {
    /*!
    
    JSZip v3.10.2 - A JavaScript class for generating and reading zip files
    <http://stuartk.com/jszip>
    
    (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
    Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
    
    JSZip uses the library pako released under the MIT license :
    https://github.com/nodeca/pako/blob/main/LICENSE
    */
    (function(f) {
      if (typeof exports === "object" && typeof module !== "undefined") {
        module.exports = f();
      } else if (typeof define === "function" && define.amd) {
        define([], f);
      } else {
        var g;
        if (typeof window !== "undefined") {
          g = window;
        } else if (typeof global !== "undefined") {
          g = global;
        } else if (typeof self !== "undefined") {
          g = self;
        } else {
          g = this;
        }
        g.JSZip = f();
      }
    })(function() {
      var define2, module2, exports2;
      return (function e(t, n, r) {
        function s(o2, u) {
          if (!n[o2]) {
            if (!t[o2]) {
              var a = typeof __require == "function" && __require;
              if (!u && a) return a(o2, true);
              if (i) return i(o2, true);
              var f = new Error("Cannot find module '" + o2 + "'");
              throw f.code = "MODULE_NOT_FOUND", f;
            }
            var l = n[o2] = { exports: {} };
            t[o2][0].call(l.exports, function(e2) {
              var n2 = t[o2][1][e2];
              return s(n2 ? n2 : e2);
            }, l, l.exports, e, t, n, r);
          }
          return n[o2].exports;
        }
        var i = typeof __require == "function" && __require;
        for (var o = 0; o < r.length; o++) s(r[o]);
        return s;
      })({ 1: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("./utils");
        var support = require2("./support");
        var _keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        exports3.encode = function(input) {
          var output = [];
          var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
          var i = 0, len = input.length, remainingBytes = len;
          var isArray = utils.getTypeOf(input) !== "string";
          while (i < input.length) {
            remainingBytes = len - i;
            if (!isArray) {
              chr1 = input.charCodeAt(i++);
              chr2 = i < len ? input.charCodeAt(i++) : 0;
              chr3 = i < len ? input.charCodeAt(i++) : 0;
            } else {
              chr1 = input[i++];
              chr2 = i < len ? input[i++] : 0;
              chr3 = i < len ? input[i++] : 0;
            }
            enc1 = chr1 >> 2;
            enc2 = (chr1 & 3) << 4 | chr2 >> 4;
            enc3 = remainingBytes > 1 ? (chr2 & 15) << 2 | chr3 >> 6 : 64;
            enc4 = remainingBytes > 2 ? chr3 & 63 : 64;
            output.push(_keyStr.charAt(enc1) + _keyStr.charAt(enc2) + _keyStr.charAt(enc3) + _keyStr.charAt(enc4));
          }
          return output.join("");
        };
        exports3.decode = function(input) {
          var chr1, chr2, chr3;
          var enc1, enc2, enc3, enc4;
          var i = 0, resultIndex = 0;
          var dataUrlPrefix = "data:";
          if (input.substr(0, dataUrlPrefix.length) === dataUrlPrefix) {
            throw new Error("Invalid base64 input, it looks like a data url.");
          }
          input = input.replace(/[^A-Za-z0-9+/=]/g, "");
          var totalLength = input.length * 3 / 4;
          if (input.charAt(input.length - 1) === _keyStr.charAt(64)) {
            totalLength--;
          }
          if (input.charAt(input.length - 2) === _keyStr.charAt(64)) {
            totalLength--;
          }
          if (totalLength % 1 !== 0) {
            throw new Error("Invalid base64 input, bad content length.");
          }
          var output;
          if (support.uint8array) {
            output = new Uint8Array(totalLength | 0);
          } else {
            output = new Array(totalLength | 0);
          }
          while (i < input.length) {
            enc1 = _keyStr.indexOf(input.charAt(i++));
            enc2 = _keyStr.indexOf(input.charAt(i++));
            enc3 = _keyStr.indexOf(input.charAt(i++));
            enc4 = _keyStr.indexOf(input.charAt(i++));
            chr1 = enc1 << 2 | enc2 >> 4;
            chr2 = (enc2 & 15) << 4 | enc3 >> 2;
            chr3 = (enc3 & 3) << 6 | enc4;
            output[resultIndex++] = chr1;
            if (enc3 !== 64) {
              output[resultIndex++] = chr2;
            }
            if (enc4 !== 64) {
              output[resultIndex++] = chr3;
            }
          }
          return output;
        };
      }, { "./support": 30, "./utils": 32 }], 2: [function(require2, module3, exports3) {
        "use strict";
        var external = require2("./external");
        var DataWorker = require2("./stream/DataWorker");
        var Crc32Probe = require2("./stream/Crc32Probe");
        var DataLengthProbe = require2("./stream/DataLengthProbe");
        function CompressedObject(compressedSize, uncompressedSize, crc32, compression, data) {
          this.compressedSize = compressedSize;
          this.uncompressedSize = uncompressedSize;
          this.crc32 = crc32;
          this.compression = compression;
          this.compressedContent = data;
        }
        CompressedObject.prototype = {
          /**
           * Create a worker to get the uncompressed content.
           * @return {GenericWorker} the worker.
           */
          getContentWorker: function() {
            var worker = new DataWorker(external.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new DataLengthProbe("data_length"));
            var that = this;
            worker.on("end", function() {
              if (this.streamInfo["data_length"] !== that.uncompressedSize) {
                throw new Error("Bug : uncompressed data size mismatch");
              }
            });
            return worker;
          },
          /**
           * Create a worker to get the compressed content.
           * @return {GenericWorker} the worker.
           */
          getCompressedWorker: function() {
            return new DataWorker(external.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          }
        };
        CompressedObject.createWorkerFrom = function(uncompressedWorker, compression, compressionOptions) {
          return uncompressedWorker.pipe(new Crc32Probe()).pipe(new DataLengthProbe("uncompressedSize")).pipe(compression.compressWorker(compressionOptions)).pipe(new DataLengthProbe("compressedSize")).withStreamInfo("compression", compression);
        };
        module3.exports = CompressedObject;
      }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(require2, module3, exports3) {
        "use strict";
        var GenericWorker = require2("./stream/GenericWorker");
        exports3.STORE = {
          magic: "\0\0",
          compressWorker: function() {
            return new GenericWorker("STORE compression");
          },
          uncompressWorker: function() {
            return new GenericWorker("STORE decompression");
          }
        };
        exports3.DEFLATE = require2("./flate");
      }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("./utils");
        function makeTable() {
          var c, table = [];
          for (var n = 0; n < 256; n++) {
            c = n;
            for (var k = 0; k < 8; k++) {
              c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
            }
            table[n] = c;
          }
          return table;
        }
        var crcTable = makeTable();
        function crc32(crc, buf, len, pos) {
          var t = crcTable, end = pos + len;
          crc = crc ^ -1;
          for (var i = pos; i < end; i++) {
            crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
          }
          return crc ^ -1;
        }
        function crc32str(crc, str, len, pos) {
          var t = crcTable, end = pos + len;
          crc = crc ^ -1;
          for (var i = pos; i < end; i++) {
            crc = crc >>> 8 ^ t[(crc ^ str.charCodeAt(i)) & 255];
          }
          return crc ^ -1;
        }
        module3.exports = function crc32wrapper(input, crc) {
          if (typeof input === "undefined" || !input.length) {
            return 0;
          }
          var isArray = utils.getTypeOf(input) !== "string";
          if (isArray) {
            return crc32(crc | 0, input, input.length, 0);
          } else {
            return crc32str(crc | 0, input, input.length, 0);
          }
        };
      }, { "./utils": 32 }], 5: [function(require2, module3, exports3) {
        "use strict";
        exports3.base64 = false;
        exports3.binary = false;
        exports3.dir = false;
        exports3.createFolders = true;
        exports3.date = null;
        exports3.compression = null;
        exports3.compressionOptions = null;
        exports3.comment = null;
        exports3.unixPermissions = null;
        exports3.dosPermissions = null;
      }, {}], 6: [function(require2, module3, exports3) {
        "use strict";
        var ES6Promise = null;
        if (typeof Promise !== "undefined") {
          ES6Promise = Promise;
        } else {
          ES6Promise = require2("lie");
        }
        module3.exports = {
          Promise: ES6Promise
        };
      }, { "lie": 37 }], 7: [function(require2, module3, exports3) {
        "use strict";
        var USE_TYPEDARRAY = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Uint32Array !== "undefined";
        var pako = require2("pako");
        var utils = require2("./utils");
        var GenericWorker = require2("./stream/GenericWorker");
        var ARRAY_TYPE = USE_TYPEDARRAY ? "uint8array" : "array";
        exports3.magic = "\b\0";
        function FlateWorker(action, options) {
          GenericWorker.call(this, "FlateWorker/" + action);
          this._pako = null;
          this._pakoAction = action;
          this._pakoOptions = options;
          this.meta = {};
        }
        utils.inherits(FlateWorker, GenericWorker);
        FlateWorker.prototype.processChunk = function(chunk) {
          this.meta = chunk.meta;
          if (this._pako === null) {
            this._createPako();
          }
          this._pako.push(utils.transformTo(ARRAY_TYPE, chunk.data), false);
        };
        FlateWorker.prototype.flush = function() {
          GenericWorker.prototype.flush.call(this);
          if (this._pako === null) {
            this._createPako();
          }
          this._pako.push([], true);
        };
        FlateWorker.prototype.cleanUp = function() {
          GenericWorker.prototype.cleanUp.call(this);
          this._pako = null;
        };
        FlateWorker.prototype._createPako = function() {
          this._pako = new pako[this._pakoAction]({
            raw: true,
            level: this._pakoOptions.level || -1
            // default compression
          });
          var self2 = this;
          this._pako.onData = function(data) {
            self2.push({
              data,
              meta: self2.meta
            });
          };
        };
        exports3.compressWorker = function(compressionOptions) {
          return new FlateWorker("Deflate", compressionOptions);
        };
        exports3.uncompressWorker = function() {
          return new FlateWorker("Inflate", {});
        };
      }, { "./stream/GenericWorker": 28, "./utils": 32, "pako": 38 }], 8: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var GenericWorker = require2("../stream/GenericWorker");
        var utf8 = require2("../utf8");
        var crc32 = require2("../crc32");
        var signature = require2("../signature");
        var decToHex = function(dec, bytes) {
          var hex = "", i;
          for (i = 0; i < bytes; i++) {
            hex += String.fromCharCode(dec & 255);
            dec = dec >>> 8;
          }
          return hex;
        };
        var generateUnixExternalFileAttr = function(unixPermissions, isDir) {
          var result = unixPermissions;
          if (!unixPermissions) {
            result = isDir ? 16893 : 33204;
          }
          return (result & 65535) << 16;
        };
        var generateDosExternalFileAttr = function(dosPermissions) {
          return (dosPermissions || 0) & 63;
        };
        var generateZipParts = function(streamInfo, streamedContent, streamingEnded, offset, platform, encodeFileName) {
          var file = streamInfo["file"], compression = streamInfo["compression"], useCustomEncoding = encodeFileName !== utf8.utf8encode, encodedFileName = utils.transformTo("string", encodeFileName(file.name)), utfEncodedFileName = utils.transformTo("string", utf8.utf8encode(file.name)), comment = file.comment, encodedComment = utils.transformTo("string", encodeFileName(comment)), utfEncodedComment = utils.transformTo("string", utf8.utf8encode(comment)), useUTF8ForFileName = utfEncodedFileName.length !== file.name.length, useUTF8ForComment = utfEncodedComment.length !== comment.length, dosTime, dosDate, extraFields = "", unicodePathExtraField = "", unicodeCommentExtraField = "", dir = file.dir, date = file.date;
          var dataInfo = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0
          };
          if (!streamedContent || streamingEnded) {
            dataInfo.crc32 = streamInfo["crc32"];
            dataInfo.compressedSize = streamInfo["compressedSize"];
            dataInfo.uncompressedSize = streamInfo["uncompressedSize"];
          }
          var bitflag = 0;
          if (streamedContent) {
            bitflag |= 8;
          }
          if (!useCustomEncoding && (useUTF8ForFileName || useUTF8ForComment)) {
            bitflag |= 2048;
          }
          var extFileAttr = 0;
          var versionMadeBy = 0;
          if (dir) {
            extFileAttr |= 16;
          }
          if (platform === "UNIX") {
            versionMadeBy = 798;
            extFileAttr |= generateUnixExternalFileAttr(file.unixPermissions, dir);
          } else {
            versionMadeBy = 20;
            extFileAttr |= generateDosExternalFileAttr(file.dosPermissions, dir);
          }
          dosTime = date.getUTCHours();
          dosTime = dosTime << 6;
          dosTime = dosTime | date.getUTCMinutes();
          dosTime = dosTime << 5;
          dosTime = dosTime | date.getUTCSeconds() / 2;
          dosDate = date.getUTCFullYear() - 1980;
          dosDate = dosDate << 4;
          dosDate = dosDate | date.getUTCMonth() + 1;
          dosDate = dosDate << 5;
          dosDate = dosDate | date.getUTCDate();
          if (useUTF8ForFileName) {
            unicodePathExtraField = // Version
            decToHex(1, 1) + // NameCRC32
            decToHex(crc32(encodedFileName), 4) + // UnicodeName
            utfEncodedFileName;
            extraFields += // Info-ZIP Unicode Path Extra Field
            "up" + // size
            decToHex(unicodePathExtraField.length, 2) + // content
            unicodePathExtraField;
          }
          if (useUTF8ForComment) {
            unicodeCommentExtraField = // Version
            decToHex(1, 1) + // CommentCRC32
            decToHex(crc32(encodedComment), 4) + // UnicodeName
            utfEncodedComment;
            extraFields += // Info-ZIP Unicode Path Extra Field
            "uc" + // size
            decToHex(unicodeCommentExtraField.length, 2) + // content
            unicodeCommentExtraField;
          }
          var header = "";
          header += "\n\0";
          header += decToHex(bitflag, 2);
          header += compression.magic;
          header += decToHex(dosTime, 2);
          header += decToHex(dosDate, 2);
          header += decToHex(dataInfo.crc32, 4);
          header += decToHex(dataInfo.compressedSize, 4);
          header += decToHex(dataInfo.uncompressedSize, 4);
          header += decToHex(encodedFileName.length, 2);
          header += decToHex(extraFields.length, 2);
          var fileRecord = signature.LOCAL_FILE_HEADER + header + encodedFileName + extraFields;
          var dirRecord = signature.CENTRAL_FILE_HEADER + // version made by (00: DOS)
          decToHex(versionMadeBy, 2) + // file header (common to file and central directory)
          header + // file comment length
          decToHex(encodedComment.length, 2) + // disk number start
          "\0\0\0\0" + // external file attributes
          decToHex(extFileAttr, 4) + // relative offset of local header
          decToHex(offset, 4) + // file name
          encodedFileName + // extra field
          extraFields + // file comment
          encodedComment;
          return {
            fileRecord,
            dirRecord
          };
        };
        var generateCentralDirectoryEnd = function(entriesCount, centralDirLength, localDirLength, comment, encodeFileName) {
          var dirEnd = "";
          var encodedComment = utils.transformTo("string", encodeFileName(comment));
          dirEnd = signature.CENTRAL_DIRECTORY_END + // number of this disk
          "\0\0\0\0" + // total number of entries in the central directory on this disk
          decToHex(entriesCount, 2) + // total number of entries in the central directory
          decToHex(entriesCount, 2) + // size of the central directory   4 bytes
          decToHex(centralDirLength, 4) + // offset of start of central directory with respect to the starting disk number
          decToHex(localDirLength, 4) + // .ZIP file comment length
          decToHex(encodedComment.length, 2) + // .ZIP file comment
          encodedComment;
          return dirEnd;
        };
        var generateDataDescriptors = function(streamInfo) {
          var descriptor = "";
          descriptor = signature.DATA_DESCRIPTOR + // crc-32                          4 bytes
          decToHex(streamInfo["crc32"], 4) + // compressed size                 4 bytes
          decToHex(streamInfo["compressedSize"], 4) + // uncompressed size               4 bytes
          decToHex(streamInfo["uncompressedSize"], 4);
          return descriptor;
        };
        function ZipFileWorker(streamFiles, comment, platform, encodeFileName) {
          GenericWorker.call(this, "ZipFileWorker");
          this.bytesWritten = 0;
          this.zipComment = comment;
          this.zipPlatform = platform;
          this.encodeFileName = encodeFileName;
          this.streamFiles = streamFiles;
          this.accumulate = false;
          this.contentBuffer = [];
          this.dirRecords = [];
          this.currentSourceOffset = 0;
          this.entriesCount = 0;
          this.currentFile = null;
          this._sources = [];
        }
        utils.inherits(ZipFileWorker, GenericWorker);
        ZipFileWorker.prototype.push = function(chunk) {
          var currentFilePercent = chunk.meta.percent || 0;
          var entriesCount = this.entriesCount;
          var remainingFiles = this._sources.length;
          if (this.accumulate) {
            this.contentBuffer.push(chunk);
          } else {
            this.bytesWritten += chunk.data.length;
            GenericWorker.prototype.push.call(this, {
              data: chunk.data,
              meta: {
                currentFile: this.currentFile,
                percent: entriesCount ? (currentFilePercent + 100 * (entriesCount - remainingFiles - 1)) / entriesCount : 100
              }
            });
          }
        };
        ZipFileWorker.prototype.openedSource = function(streamInfo) {
          this.currentSourceOffset = this.bytesWritten;
          this.currentFile = streamInfo["file"].name;
          var streamedContent = this.streamFiles && !streamInfo["file"].dir;
          if (streamedContent) {
            var record = generateZipParts(streamInfo, streamedContent, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({
              data: record.fileRecord,
              meta: { percent: 0 }
            });
          } else {
            this.accumulate = true;
          }
        };
        ZipFileWorker.prototype.closedSource = function(streamInfo) {
          this.accumulate = false;
          var streamedContent = this.streamFiles && !streamInfo["file"].dir;
          var record = generateZipParts(streamInfo, streamedContent, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          this.dirRecords.push(record.dirRecord);
          if (streamedContent) {
            this.push({
              data: generateDataDescriptors(streamInfo),
              meta: { percent: 100 }
            });
          } else {
            this.push({
              data: record.fileRecord,
              meta: { percent: 0 }
            });
            while (this.contentBuffer.length) {
              this.push(this.contentBuffer.shift());
            }
          }
          this.currentFile = null;
        };
        ZipFileWorker.prototype.flush = function() {
          var localDirLength = this.bytesWritten;
          for (var i = 0; i < this.dirRecords.length; i++) {
            this.push({
              data: this.dirRecords[i],
              meta: { percent: 100 }
            });
          }
          var centralDirLength = this.bytesWritten - localDirLength;
          var dirEnd = generateCentralDirectoryEnd(this.dirRecords.length, centralDirLength, localDirLength, this.zipComment, this.encodeFileName);
          this.push({
            data: dirEnd,
            meta: { percent: 100 }
          });
        };
        ZipFileWorker.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift();
          this.openedSource(this.previous.streamInfo);
          if (this.isPaused) {
            this.previous.pause();
          } else {
            this.previous.resume();
          }
        };
        ZipFileWorker.prototype.registerPrevious = function(previous) {
          this._sources.push(previous);
          var self2 = this;
          previous.on("data", function(chunk) {
            self2.processChunk(chunk);
          });
          previous.on("end", function() {
            self2.closedSource(self2.previous.streamInfo);
            if (self2._sources.length) {
              self2.prepareNextSource();
            } else {
              self2.end();
            }
          });
          previous.on("error", function(e) {
            self2.error(e);
          });
          return this;
        };
        ZipFileWorker.prototype.resume = function() {
          if (!GenericWorker.prototype.resume.call(this)) {
            return false;
          }
          if (!this.previous && this._sources.length) {
            this.prepareNextSource();
            return true;
          }
          if (!this.previous && !this._sources.length && !this.generatedError) {
            this.end();
            return true;
          }
        };
        ZipFileWorker.prototype.error = function(e) {
          var sources = this._sources;
          if (!GenericWorker.prototype.error.call(this, e)) {
            return false;
          }
          for (var i = 0; i < sources.length; i++) {
            try {
              sources[i].error(e);
            } catch (e2) {
            }
          }
          return true;
        };
        ZipFileWorker.prototype.lock = function() {
          GenericWorker.prototype.lock.call(this);
          var sources = this._sources;
          for (var i = 0; i < sources.length; i++) {
            sources[i].lock();
          }
        };
        module3.exports = ZipFileWorker;
      }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(require2, module3, exports3) {
        "use strict";
        var compressions = require2("../compressions");
        var ZipFileWorker = require2("./ZipFileWorker");
        var getCompression = function(fileCompression, zipCompression) {
          var compressionName = fileCompression || zipCompression;
          var compression = compressions[compressionName];
          if (!compression) {
            throw new Error(compressionName + " is not a valid compression method !");
          }
          return compression;
        };
        exports3.generateWorker = function(zip, options, comment) {
          var zipFileWorker = new ZipFileWorker(options.streamFiles, comment, options.platform, options.encodeFileName);
          var entriesCount = 0;
          try {
            zip.forEach(function(relativePath, file) {
              entriesCount++;
              var compression = getCompression(file.options.compression, options.compression);
              var compressionOptions = file.options.compressionOptions || options.compressionOptions || {};
              var dir = file.dir, date = file.date;
              file._compressWorker(compression, compressionOptions).withStreamInfo("file", {
                name: relativePath,
                dir,
                date,
                comment: file.comment || "",
                unixPermissions: file.unixPermissions,
                dosPermissions: file.dosPermissions
              }).pipe(zipFileWorker);
            });
            zipFileWorker.entriesCount = entriesCount;
          } catch (e) {
            zipFileWorker.error(e);
          }
          return zipFileWorker;
        };
      }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(require2, module3, exports3) {
        "use strict";
        function JSZip5() {
          if (!(this instanceof JSZip5)) {
            return new JSZip5();
          }
          if (arguments.length) {
            throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          }
          this.files = /* @__PURE__ */ Object.create(null);
          this.comment = null;
          this.root = "";
          this.clone = function() {
            var newObj = new JSZip5();
            for (var i in this) {
              if (typeof this[i] !== "function") {
                newObj[i] = this[i];
              }
            }
            return newObj;
          };
        }
        JSZip5.prototype = require2("./object");
        JSZip5.prototype.loadAsync = require2("./load");
        JSZip5.support = require2("./support");
        JSZip5.defaults = require2("./defaults");
        JSZip5.version = "3.10.2";
        JSZip5.loadAsync = function(content, options) {
          return new JSZip5().loadAsync(content, options);
        };
        JSZip5.external = require2("./external");
        module3.exports = JSZip5;
      }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("./utils");
        var external = require2("./external");
        var utf8 = require2("./utf8");
        var ZipEntries = require2("./zipEntries");
        var Crc32Probe = require2("./stream/Crc32Probe");
        var nodejsUtils = require2("./nodejsUtils");
        function checkEntryCRC32(zipEntry) {
          return new external.Promise(function(resolve2, reject) {
            var worker = zipEntry.decompressed.getContentWorker().pipe(new Crc32Probe());
            worker.on("error", function(e) {
              reject(e);
            }).on("end", function() {
              if (worker.streamInfo.crc32 !== zipEntry.decompressed.crc32) {
                reject(new Error("Corrupted zip : CRC32 mismatch"));
              } else {
                resolve2();
              }
            }).resume();
          });
        }
        module3.exports = function(data, options) {
          var zip = this;
          options = utils.extend(options || {}, {
            base64: false,
            checkCRC32: false,
            optimizedBinaryString: false,
            createFolders: false,
            decodeFileName: utf8.utf8decode
          });
          if (nodejsUtils.isNode && nodejsUtils.isStream(data)) {
            return external.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file."));
          }
          return utils.prepareContent("the loaded zip file", data, true, options.optimizedBinaryString, options.base64).then(function(data2) {
            var zipEntries = new ZipEntries(options);
            zipEntries.load(data2);
            return zipEntries;
          }).then(function checkCRC32(zipEntries) {
            var promises = [external.Promise.resolve(zipEntries)];
            var files = zipEntries.files;
            if (options.checkCRC32) {
              for (var i = 0; i < files.length; i++) {
                promises.push(checkEntryCRC32(files[i]));
              }
            }
            return external.Promise.all(promises);
          }).then(function addFiles(results) {
            var zipEntries = results.shift();
            var files = zipEntries.files;
            for (var i = 0; i < files.length; i++) {
              var input = files[i];
              var unsafeName = input.fileNameStr;
              var safeName = utils.resolve(input.fileNameStr);
              zip.file(safeName, input.decompressed, {
                binary: true,
                optimizedBinaryString: true,
                date: input.date,
                dir: input.dir,
                comment: input.fileCommentStr.length ? input.fileCommentStr : null,
                unixPermissions: input.unixPermissions,
                dosPermissions: input.dosPermissions,
                createFolders: options.createFolders
              });
              if (!input.dir) {
                zip.file(safeName).unsafeOriginalName = unsafeName;
              }
            }
            if (zipEntries.zipComment.length) {
              zip.comment = zipEntries.zipComment;
            }
            return zip;
          });
        };
      }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var GenericWorker = require2("../stream/GenericWorker");
        function NodejsStreamInputAdapter(filename, stream) {
          GenericWorker.call(this, "Nodejs stream input adapter for " + filename);
          this._upstreamEnded = false;
          this._bindStream(stream);
        }
        utils.inherits(NodejsStreamInputAdapter, GenericWorker);
        NodejsStreamInputAdapter.prototype._bindStream = function(stream) {
          var self2 = this;
          this._stream = stream;
          stream.pause();
          stream.on("data", function(chunk) {
            self2.push({
              data: chunk,
              meta: {
                percent: 0
              }
            });
          }).on("error", function(e) {
            if (self2.isPaused) {
              this.generatedError = e;
            } else {
              self2.error(e);
            }
          }).on("end", function() {
            if (self2.isPaused) {
              self2._upstreamEnded = true;
            } else {
              self2.end();
            }
          });
        };
        NodejsStreamInputAdapter.prototype.pause = function() {
          if (!GenericWorker.prototype.pause.call(this)) {
            return false;
          }
          this._stream.pause();
          return true;
        };
        NodejsStreamInputAdapter.prototype.resume = function() {
          if (!GenericWorker.prototype.resume.call(this)) {
            return false;
          }
          if (this._upstreamEnded) {
            this.end();
          } else {
            this._stream.resume();
          }
          return true;
        };
        module3.exports = NodejsStreamInputAdapter;
      }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(require2, module3, exports3) {
        "use strict";
        var Readable = require2("readable-stream").Readable;
        var utils = require2("../utils");
        utils.inherits(NodejsStreamOutputAdapter, Readable);
        function NodejsStreamOutputAdapter(helper, options, updateCb) {
          Readable.call(this, options);
          this._helper = helper;
          var self2 = this;
          helper.on("data", function(data, meta) {
            if (!self2.push(data)) {
              self2._helper.pause();
            }
            if (updateCb) {
              updateCb(meta);
            }
          }).on("error", function(e) {
            self2.emit("error", e);
          }).on("end", function() {
            self2.push(null);
          });
        }
        NodejsStreamOutputAdapter.prototype._read = function() {
          this._helper.resume();
        };
        module3.exports = NodejsStreamOutputAdapter;
      }, { "../utils": 32, "readable-stream": 16 }], 14: [function(require2, module3, exports3) {
        "use strict";
        module3.exports = {
          /**
           * True if this is running in Nodejs, will be undefined in a browser.
           * In a browser, browserify won't include this file and the whole module
           * will be resolved an empty object.
           */
          isNode: typeof Buffer !== "undefined",
          /**
           * Create a new nodejs Buffer from an existing content.
           * @param {Object} data the data to pass to the constructor.
           * @param {String} encoding the encoding to use.
           * @return {Buffer} a new Buffer.
           */
          newBufferFrom: function(data, encoding) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) {
              return Buffer.from(data, encoding);
            } else {
              if (typeof data === "number") {
                throw new Error('The "data" argument must not be a number');
              }
              return new Buffer(data, encoding);
            }
          },
          /**
           * Create a new nodejs Buffer with the specified size.
           * @param {Integer} size the size of the buffer.
           * @return {Buffer} a new Buffer.
           */
          allocBuffer: function(size) {
            if (Buffer.alloc) {
              return Buffer.alloc(size);
            } else {
              var buf = new Buffer(size);
              buf.fill(0);
              return buf;
            }
          },
          /**
           * Find out if an object is a Buffer.
           * @param {Object} b the object to test.
           * @return {Boolean} true if the object is a Buffer, false otherwise.
           */
          isBuffer: function(b) {
            return Buffer.isBuffer(b);
          },
          isStream: function(obj) {
            return obj && typeof obj.on === "function" && typeof obj.pause === "function" && typeof obj.resume === "function";
          }
        };
      }, {}], 15: [function(require2, module3, exports3) {
        "use strict";
        var utf8 = require2("./utf8");
        var utils = require2("./utils");
        var GenericWorker = require2("./stream/GenericWorker");
        var StreamHelper = require2("./stream/StreamHelper");
        var defaults = require2("./defaults");
        var CompressedObject = require2("./compressedObject");
        var ZipObject = require2("./zipObject");
        var generate = require2("./generate");
        var nodejsUtils = require2("./nodejsUtils");
        var NodejsStreamInputAdapter = require2("./nodejs/NodejsStreamInputAdapter");
        var fileAdd = function(name, data, originalOptions) {
          var dataType = utils.getTypeOf(data), parent;
          var o = utils.extend(originalOptions || {}, defaults);
          o.date = o.date || /* @__PURE__ */ new Date();
          if (o.compression !== null) {
            o.compression = o.compression.toUpperCase();
          }
          if (typeof o.unixPermissions === "string") {
            o.unixPermissions = parseInt(o.unixPermissions, 8);
          }
          if (o.unixPermissions && o.unixPermissions & 16384) {
            o.dir = true;
          }
          if (o.dosPermissions && o.dosPermissions & 16) {
            o.dir = true;
          }
          if (o.dir) {
            name = forceTrailingSlash(name);
          }
          if (o.createFolders && (parent = parentFolder(name))) {
            folderAdd.call(this, parent, true);
          }
          var isUnicodeString = dataType === "string" && o.binary === false && o.base64 === false;
          if (!originalOptions || typeof originalOptions.binary === "undefined") {
            o.binary = !isUnicodeString;
          }
          var isCompressedEmpty = data instanceof CompressedObject && data.uncompressedSize === 0;
          if (isCompressedEmpty || o.dir || !data || data.length === 0) {
            o.base64 = false;
            o.binary = true;
            data = "";
            o.compression = "STORE";
            dataType = "string";
          }
          var zipObjectContent = null;
          if (data instanceof CompressedObject || data instanceof GenericWorker) {
            zipObjectContent = data;
          } else if (nodejsUtils.isNode && nodejsUtils.isStream(data)) {
            zipObjectContent = new NodejsStreamInputAdapter(name, data);
          } else {
            zipObjectContent = utils.prepareContent(name, data, o.binary, o.optimizedBinaryString, o.base64);
          }
          var object = new ZipObject(name, zipObjectContent, o);
          this.files[name] = object;
        };
        var parentFolder = function(path) {
          if (path.slice(-1) === "/") {
            path = path.substring(0, path.length - 1);
          }
          var lastSlash = path.lastIndexOf("/");
          return lastSlash > 0 ? path.substring(0, lastSlash) : "";
        };
        var forceTrailingSlash = function(path) {
          if (path.slice(-1) !== "/") {
            path += "/";
          }
          return path;
        };
        var folderAdd = function(name, createFolders) {
          createFolders = typeof createFolders !== "undefined" ? createFolders : defaults.createFolders;
          name = forceTrailingSlash(name);
          if (!this.files[name]) {
            fileAdd.call(this, name, null, {
              dir: true,
              createFolders
            });
          }
          return this.files[name];
        };
        function isRegExp(object) {
          return Object.prototype.toString.call(object) === "[object RegExp]";
        }
        var out = {
          /**
           * @see loadAsync
           */
          load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          /**
           * Call a callback function for each entry at this folder level.
           * @param {Function} cb the callback function:
           * function (relativePath, file) {...}
           * It takes 2 arguments : the relative path and the file.
           */
          forEach: function(cb) {
            var filename, relativePath, file;
            for (filename in this.files) {
              file = this.files[filename];
              relativePath = filename.slice(this.root.length, filename.length);
              if (relativePath && filename.slice(0, this.root.length) === this.root) {
                cb(relativePath, file);
              }
            }
          },
          /**
           * Filter nested files/folders with the specified function.
           * @param {Function} search the predicate to use :
           * function (relativePath, file) {...}
           * It takes 2 arguments : the relative path and the file.
           * @return {Array} An array of matching elements.
           */
          filter: function(search) {
            var result = [];
            this.forEach(function(relativePath, entry) {
              if (search(relativePath, entry)) {
                result.push(entry);
              }
            });
            return result;
          },
          /**
           * Add a file to the zip file, or search a file.
           * @param   {string|RegExp} name The name of the file to add (if data is defined),
           * the name of the file to find (if no data) or a regex to match files.
           * @param   {String|ArrayBuffer|Uint8Array|Buffer} data  The file data, either raw or base64 encoded
           * @param   {Object} o     File options
           * @return  {JSZip|Object|Array} this JSZip object (when adding a file),
           * a file (when searching by string) or an array of files (when searching by regex).
           */
          file: function(name, data, o) {
            if (arguments.length === 1) {
              if (isRegExp(name)) {
                var regexp = name;
                return this.filter(function(relativePath, file) {
                  return !file.dir && regexp.test(relativePath);
                });
              } else {
                var obj = this.files[this.root + name];
                if (obj && !obj.dir) {
                  return obj;
                } else {
                  return null;
                }
              }
            } else {
              name = this.root + name;
              fileAdd.call(this, name, data, o);
            }
            return this;
          },
          /**
           * Add a directory to the zip file, or search.
           * @param   {String|RegExp} arg The name of the directory to add, or a regex to search folders.
           * @return  {JSZip} an object with the new directory as the root, or an array containing matching folders.
           */
          folder: function(arg) {
            if (!arg) {
              return this;
            }
            if (isRegExp(arg)) {
              return this.filter(function(relativePath, file) {
                return file.dir && arg.test(relativePath);
              });
            }
            var name = this.root + arg;
            var newFolder = folderAdd.call(this, name);
            var ret = this.clone();
            ret.root = newFolder.name;
            return ret;
          },
          /**
           * Delete a file, or a directory and all sub-files, from the zip
           * @param {string} name the name of the file to delete
           * @return {JSZip} this JSZip object
           */
          remove: function(name) {
            name = this.root + name;
            var file = this.files[name];
            if (!file) {
              if (name.slice(-1) !== "/") {
                name += "/";
              }
              file = this.files[name];
            }
            if (file && !file.dir) {
              delete this.files[name];
            } else {
              var kids = this.filter(function(relativePath, file2) {
                return file2.name.slice(0, name.length) === name;
              });
              for (var i = 0; i < kids.length; i++) {
                delete this.files[kids[i].name];
              }
            }
            return this;
          },
          /**
           * @deprecated This method has been removed in JSZip 3.0, please check the upgrade guide.
           */
          generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          /**
           * Generate the complete zip file as an internal stream.
           * @param {Object} options the options to generate the zip file :
           * - compression, "STORE" by default.
           * - type, "base64" by default. Values are : string, base64, uint8array, arraybuffer, blob.
           * @return {StreamHelper} the streamed zip file.
           */
          generateInternalStream: function(options) {
            var worker, opts = {};
            try {
              opts = utils.extend(options || {}, {
                streamFiles: false,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: utf8.utf8encode
              });
              opts.type = opts.type.toLowerCase();
              opts.compression = opts.compression.toUpperCase();
              if (opts.type === "binarystring") {
                opts.type = "string";
              }
              if (!opts.type) {
                throw new Error("No output type specified.");
              }
              utils.checkSupport(opts.type);
              if (opts.platform === "darwin" || opts.platform === "freebsd" || opts.platform === "linux" || opts.platform === "sunos") {
                opts.platform = "UNIX";
              }
              if (opts.platform === "win32") {
                opts.platform = "DOS";
              }
              var comment = opts.comment || this.comment || "";
              worker = generate.generateWorker(this, opts, comment);
            } catch (e) {
              worker = new GenericWorker("error");
              worker.error(e);
            }
            return new StreamHelper(worker, opts.type || "string", opts.mimeType);
          },
          /**
           * Generate the complete zip file asynchronously.
           * @see generateInternalStream
           */
          generateAsync: function(options, onUpdate) {
            return this.generateInternalStream(options).accumulate(onUpdate);
          },
          /**
           * Generate the complete zip file asynchronously.
           * @see generateInternalStream
           */
          generateNodeStream: function(options, onUpdate) {
            options = options || {};
            if (!options.type) {
              options.type = "nodebuffer";
            }
            return this.generateInternalStream(options).toNodejsStream(onUpdate);
          }
        };
        module3.exports = out;
      }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(require2, module3, exports3) {
        "use strict";
        module3.exports = require2("stream");
      }, { "stream": void 0 }], 17: [function(require2, module3, exports3) {
        "use strict";
        var DataReader = require2("./DataReader");
        var utils = require2("../utils");
        function ArrayReader(data) {
          DataReader.call(this, data);
          for (var i = 0; i < this.data.length; i++) {
            data[i] = data[i] & 255;
          }
        }
        utils.inherits(ArrayReader, DataReader);
        ArrayReader.prototype.byteAt = function(i) {
          return this.data[this.zero + i];
        };
        ArrayReader.prototype.lastIndexOfSignature = function(sig) {
          var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3);
          for (var i = this.length - 4; i >= 0; --i) {
            if (this.data[i] === sig0 && this.data[i + 1] === sig1 && this.data[i + 2] === sig2 && this.data[i + 3] === sig3) {
              return i - this.zero;
            }
          }
          return -1;
        };
        ArrayReader.prototype.readAndCheckSignature = function(sig) {
          var sig0 = sig.charCodeAt(0), sig1 = sig.charCodeAt(1), sig2 = sig.charCodeAt(2), sig3 = sig.charCodeAt(3), data = this.readData(4);
          return sig0 === data[0] && sig1 === data[1] && sig2 === data[2] && sig3 === data[3];
        };
        ArrayReader.prototype.readData = function(size) {
          this.checkOffset(size);
          if (size === 0) {
            return [];
          }
          var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
          this.index += size;
          return result;
        };
        module3.exports = ArrayReader;
      }, { "../utils": 32, "./DataReader": 18 }], 18: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        function DataReader(data) {
          this.data = data;
          this.length = data.length;
          this.index = 0;
          this.zero = 0;
        }
        DataReader.prototype = {
          /**
           * Check that the offset will not go too far.
           * @param {string} offset the additional offset to check.
           * @throws {Error} an Error if the offset is out of bounds.
           */
          checkOffset: function(offset) {
            this.checkIndex(this.index + offset);
          },
          /**
           * Check that the specified index will not be too far.
           * @param {string} newIndex the index to check.
           * @throws {Error} an Error if the index is out of bounds.
           */
          checkIndex: function(newIndex) {
            if (this.length < this.zero + newIndex || newIndex < 0) {
              throw new Error("End of data reached (data length = " + this.length + ", asked index = " + newIndex + "). Corrupted zip ?");
            }
          },
          /**
           * Change the index.
           * @param {number} newIndex The new index.
           * @throws {Error} if the new index is out of the data.
           */
          setIndex: function(newIndex) {
            this.checkIndex(newIndex);
            this.index = newIndex;
          },
          /**
           * Skip the next n bytes.
           * @param {number} n the number of bytes to skip.
           * @throws {Error} if the new index is out of the data.
           */
          skip: function(n) {
            this.setIndex(this.index + n);
          },
          /**
           * Get the byte at the specified index.
           * @param {number} i the index to use.
           * @return {number} a byte.
           */
          byteAt: function() {
          },
          /**
           * Get the next number with a given byte size.
           * @param {number} size the number of bytes to read.
           * @return {number} the corresponding number.
           */
          readInt: function(size) {
            var result = 0, i;
            this.checkOffset(size);
            for (i = this.index + size - 1; i >= this.index; i--) {
              result = (result << 8) + this.byteAt(i);
            }
            this.index += size;
            return result;
          },
          /**
           * Get the next string with a given byte size.
           * @param {number} size the number of bytes to read.
           * @return {string} the corresponding string.
           */
          readString: function(size) {
            return utils.transformTo("string", this.readData(size));
          },
          /**
           * Get raw data without conversion, <size> bytes.
           * @param {number} size the number of bytes to read.
           * @return {Object} the raw data, implementation specific.
           */
          readData: function() {
          },
          /**
           * Find the last occurrence of a zip signature (4 bytes).
           * @param {string} sig the signature to find.
           * @return {number} the index of the last occurrence, -1 if not found.
           */
          lastIndexOfSignature: function() {
          },
          /**
           * Read the signature (4 bytes) at the current position and compare it with sig.
           * @param {string} sig the expected signature
           * @return {boolean} true if the signature matches, false otherwise.
           */
          readAndCheckSignature: function() {
          },
          /**
           * Get the next date.
           * @return {Date} the date.
           */
          readDate: function() {
            var dostime = this.readInt(4);
            return new Date(Date.UTC(
              (dostime >> 25 & 127) + 1980,
              // year
              (dostime >> 21 & 15) - 1,
              // month
              dostime >> 16 & 31,
              // day
              dostime >> 11 & 31,
              // hour
              dostime >> 5 & 63,
              // minute
              (dostime & 31) << 1
            ));
          }
        };
        module3.exports = DataReader;
      }, { "../utils": 32 }], 19: [function(require2, module3, exports3) {
        "use strict";
        var Uint8ArrayReader = require2("./Uint8ArrayReader");
        var utils = require2("../utils");
        function NodeBufferReader(data) {
          Uint8ArrayReader.call(this, data);
        }
        utils.inherits(NodeBufferReader, Uint8ArrayReader);
        NodeBufferReader.prototype.readData = function(size) {
          this.checkOffset(size);
          var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
          this.index += size;
          return result;
        };
        module3.exports = NodeBufferReader;
      }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(require2, module3, exports3) {
        "use strict";
        var DataReader = require2("./DataReader");
        var utils = require2("../utils");
        function StringReader(data) {
          DataReader.call(this, data);
        }
        utils.inherits(StringReader, DataReader);
        StringReader.prototype.byteAt = function(i) {
          return this.data.charCodeAt(this.zero + i);
        };
        StringReader.prototype.lastIndexOfSignature = function(sig) {
          return this.data.lastIndexOf(sig) - this.zero;
        };
        StringReader.prototype.readAndCheckSignature = function(sig) {
          var data = this.readData(4);
          return sig === data;
        };
        StringReader.prototype.readData = function(size) {
          this.checkOffset(size);
          var result = this.data.slice(this.zero + this.index, this.zero + this.index + size);
          this.index += size;
          return result;
        };
        module3.exports = StringReader;
      }, { "../utils": 32, "./DataReader": 18 }], 21: [function(require2, module3, exports3) {
        "use strict";
        var ArrayReader = require2("./ArrayReader");
        var utils = require2("../utils");
        function Uint8ArrayReader(data) {
          ArrayReader.call(this, data);
        }
        utils.inherits(Uint8ArrayReader, ArrayReader);
        Uint8ArrayReader.prototype.readData = function(size) {
          this.checkOffset(size);
          if (size === 0) {
            return new Uint8Array(0);
          }
          var result = this.data.subarray(this.zero + this.index, this.zero + this.index + size);
          this.index += size;
          return result;
        };
        module3.exports = Uint8ArrayReader;
      }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var support = require2("../support");
        var ArrayReader = require2("./ArrayReader");
        var StringReader = require2("./StringReader");
        var NodeBufferReader = require2("./NodeBufferReader");
        var Uint8ArrayReader = require2("./Uint8ArrayReader");
        module3.exports = function(data) {
          var type = utils.getTypeOf(data);
          utils.checkSupport(type);
          if (type === "string" && !support.uint8array) {
            return new StringReader(data);
          }
          if (type === "nodebuffer") {
            return new NodeBufferReader(data);
          }
          if (support.uint8array) {
            return new Uint8ArrayReader(utils.transformTo("uint8array", data));
          }
          return new ArrayReader(utils.transformTo("array", data));
        };
      }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(require2, module3, exports3) {
        "use strict";
        exports3.LOCAL_FILE_HEADER = "PK";
        exports3.CENTRAL_FILE_HEADER = "PK";
        exports3.CENTRAL_DIRECTORY_END = "PK";
        exports3.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07";
        exports3.ZIP64_CENTRAL_DIRECTORY_END = "PK";
        exports3.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}], 24: [function(require2, module3, exports3) {
        "use strict";
        var GenericWorker = require2("./GenericWorker");
        var utils = require2("../utils");
        function ConvertWorker(destType) {
          GenericWorker.call(this, "ConvertWorker to " + destType);
          this.destType = destType;
        }
        utils.inherits(ConvertWorker, GenericWorker);
        ConvertWorker.prototype.processChunk = function(chunk) {
          this.push({
            data: utils.transformTo(this.destType, chunk.data),
            meta: chunk.meta
          });
        };
        module3.exports = ConvertWorker;
      }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(require2, module3, exports3) {
        "use strict";
        var GenericWorker = require2("./GenericWorker");
        var crc32 = require2("../crc32");
        var utils = require2("../utils");
        function Crc32Probe() {
          GenericWorker.call(this, "Crc32Probe");
          this.withStreamInfo("crc32", 0);
        }
        utils.inherits(Crc32Probe, GenericWorker);
        Crc32Probe.prototype.processChunk = function(chunk) {
          this.streamInfo.crc32 = crc32(chunk.data, this.streamInfo.crc32 || 0);
          this.push(chunk);
        };
        module3.exports = Crc32Probe;
      }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var GenericWorker = require2("./GenericWorker");
        function DataLengthProbe(propName) {
          GenericWorker.call(this, "DataLengthProbe for " + propName);
          this.propName = propName;
          this.withStreamInfo(propName, 0);
        }
        utils.inherits(DataLengthProbe, GenericWorker);
        DataLengthProbe.prototype.processChunk = function(chunk) {
          if (chunk) {
            var length = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = length + chunk.data.length;
          }
          GenericWorker.prototype.processChunk.call(this, chunk);
        };
        module3.exports = DataLengthProbe;
      }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var GenericWorker = require2("./GenericWorker");
        var DEFAULT_BLOCK_SIZE = 16 * 1024;
        function DataWorker(dataP) {
          GenericWorker.call(this, "DataWorker");
          var self2 = this;
          this.dataIsReady = false;
          this.index = 0;
          this.max = 0;
          this.data = null;
          this.type = "";
          this._tickScheduled = false;
          dataP.then(function(data) {
            self2.dataIsReady = true;
            self2.data = data;
            self2.max = data && data.length || 0;
            self2.type = utils.getTypeOf(data);
            if (!self2.isPaused) {
              self2._tickAndRepeat();
            }
          }, function(e) {
            self2.error(e);
          });
        }
        utils.inherits(DataWorker, GenericWorker);
        DataWorker.prototype.cleanUp = function() {
          GenericWorker.prototype.cleanUp.call(this);
          this.data = null;
        };
        DataWorker.prototype.resume = function() {
          if (!GenericWorker.prototype.resume.call(this)) {
            return false;
          }
          if (!this._tickScheduled && this.dataIsReady) {
            this._tickScheduled = true;
            utils.delay(this._tickAndRepeat, [], this);
          }
          return true;
        };
        DataWorker.prototype._tickAndRepeat = function() {
          this._tickScheduled = false;
          if (this.isPaused || this.isFinished) {
            return;
          }
          this._tick();
          if (!this.isFinished) {
            utils.delay(this._tickAndRepeat, [], this);
            this._tickScheduled = true;
          }
        };
        DataWorker.prototype._tick = function() {
          if (this.isPaused || this.isFinished) {
            return false;
          }
          var size = DEFAULT_BLOCK_SIZE;
          var data = null, nextIndex = Math.min(this.max, this.index + size);
          if (this.index >= this.max) {
            return this.end();
          } else {
            switch (this.type) {
              case "string":
                data = this.data.substring(this.index, nextIndex);
                break;
              case "uint8array":
                data = this.data.subarray(this.index, nextIndex);
                break;
              case "array":
              case "nodebuffer":
                data = this.data.slice(this.index, nextIndex);
                break;
            }
            this.index = nextIndex;
            return this.push({
              data,
              meta: {
                percent: this.max ? this.index / this.max * 100 : 0
              }
            });
          }
        };
        module3.exports = DataWorker;
      }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(require2, module3, exports3) {
        "use strict";
        function GenericWorker(name) {
          this.name = name || "default";
          this.streamInfo = {};
          this.generatedError = null;
          this.extraStreamInfo = {};
          this.isPaused = true;
          this.isFinished = false;
          this.isLocked = false;
          this._listeners = {
            "data": [],
            "end": [],
            "error": []
          };
          this.previous = null;
        }
        GenericWorker.prototype = {
          /**
           * Push a chunk to the next workers.
           * @param {Object} chunk the chunk to push
           */
          push: function(chunk) {
            this.emit("data", chunk);
          },
          /**
           * End the stream.
           * @return {Boolean} true if this call ended the worker, false otherwise.
           */
          end: function() {
            if (this.isFinished) {
              return false;
            }
            this.flush();
            try {
              this.emit("end");
              this.cleanUp();
              this.isFinished = true;
            } catch (e) {
              this.emit("error", e);
            }
            return true;
          },
          /**
           * End the stream with an error.
           * @param {Error} e the error which caused the premature end.
           * @return {Boolean} true if this call ended the worker with an error, false otherwise.
           */
          error: function(e) {
            if (this.isFinished) {
              return false;
            }
            if (this.isPaused) {
              this.generatedError = e;
            } else {
              this.isFinished = true;
              this.emit("error", e);
              if (this.previous) {
                this.previous.error(e);
              }
              this.cleanUp();
            }
            return true;
          },
          /**
           * Add a callback on an event.
           * @param {String} name the name of the event (data, end, error)
           * @param {Function} listener the function to call when the event is triggered
           * @return {GenericWorker} the current object for chainability
           */
          on: function(name, listener) {
            this._listeners[name].push(listener);
            return this;
          },
          /**
           * Clean any references when a worker is ending.
           */
          cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null;
            this._listeners = [];
          },
          /**
           * Trigger an event. This will call registered callback with the provided arg.
           * @param {String} name the name of the event (data, end, error)
           * @param {Object} arg the argument to call the callback with.
           */
          emit: function(name, arg) {
            if (this._listeners[name]) {
              for (var i = 0; i < this._listeners[name].length; i++) {
                this._listeners[name][i].call(this, arg);
              }
            }
          },
          /**
           * Chain a worker with an other.
           * @param {Worker} next the worker receiving events from the current one.
           * @return {worker} the next worker for chainability
           */
          pipe: function(next) {
            return next.registerPrevious(this);
          },
          /**
           * Same as `pipe` in the other direction.
           * Using an API with `pipe(next)` is very easy.
           * Implementing the API with the point of view of the next one registering
           * a source is easier, see the ZipFileWorker.
           * @param {Worker} previous the previous worker, sending events to this one
           * @return {Worker} the current worker for chainability
           */
          registerPrevious: function(previous) {
            if (this.isLocked) {
              throw new Error("The stream '" + this + "' has already been used.");
            }
            this.streamInfo = previous.streamInfo;
            this.mergeStreamInfo();
            this.previous = previous;
            var self2 = this;
            previous.on("data", function(chunk) {
              self2.processChunk(chunk);
            });
            previous.on("end", function() {
              self2.end();
            });
            previous.on("error", function(e) {
              self2.error(e);
            });
            return this;
          },
          /**
           * Pause the stream so it doesn't send events anymore.
           * @return {Boolean} true if this call paused the worker, false otherwise.
           */
          pause: function() {
            if (this.isPaused || this.isFinished) {
              return false;
            }
            this.isPaused = true;
            if (this.previous) {
              this.previous.pause();
            }
            return true;
          },
          /**
           * Resume a paused stream.
           * @return {Boolean} true if this call resumed the worker, false otherwise.
           */
          resume: function() {
            if (!this.isPaused || this.isFinished) {
              return false;
            }
            this.isPaused = false;
            var withError = false;
            if (this.generatedError) {
              this.error(this.generatedError);
              withError = true;
            }
            if (this.previous) {
              this.previous.resume();
            }
            return !withError;
          },
          /**
           * Flush any remaining bytes as the stream is ending.
           */
          flush: function() {
          },
          /**
           * Process a chunk. This is usually the method overridden.
           * @param {Object} chunk the chunk to process.
           */
          processChunk: function(chunk) {
            this.push(chunk);
          },
          /**
           * Add a key/value to be added in the workers chain streamInfo once activated.
           * @param {String} key the key to use
           * @param {Object} value the associated value
           * @return {Worker} the current worker for chainability
           */
          withStreamInfo: function(key, value) {
            this.extraStreamInfo[key] = value;
            this.mergeStreamInfo();
            return this;
          },
          /**
           * Merge this worker's streamInfo into the chain's streamInfo.
           */
          mergeStreamInfo: function() {
            for (var key in this.extraStreamInfo) {
              if (!Object.prototype.hasOwnProperty.call(this.extraStreamInfo, key)) {
                continue;
              }
              this.streamInfo[key] = this.extraStreamInfo[key];
            }
          },
          /**
           * Lock the stream to prevent further updates on the workers chain.
           * After calling this method, all calls to pipe will fail.
           */
          lock: function() {
            if (this.isLocked) {
              throw new Error("The stream '" + this + "' has already been used.");
            }
            this.isLocked = true;
            if (this.previous) {
              this.previous.lock();
            }
          },
          /**
           *
           * Pretty print the workers chain.
           */
          toString: function() {
            var me = "Worker " + this.name;
            if (this.previous) {
              return this.previous + " -> " + me;
            } else {
              return me;
            }
          }
        };
        module3.exports = GenericWorker;
      }, {}], 29: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils");
        var ConvertWorker = require2("./ConvertWorker");
        var GenericWorker = require2("./GenericWorker");
        var base64 = require2("../base64");
        var support = require2("../support");
        var external = require2("../external");
        var NodejsStreamOutputAdapter = null;
        if (support.nodestream) {
          try {
            NodejsStreamOutputAdapter = require2("../nodejs/NodejsStreamOutputAdapter");
          } catch (e) {
          }
        }
        function transformZipOutput(type, content, mimeType) {
          switch (type) {
            case "blob":
              return utils.newBlob(utils.transformTo("arraybuffer", content), mimeType);
            case "base64":
              return base64.encode(content);
            default:
              return utils.transformTo(type, content);
          }
        }
        function concat(type, dataArray) {
          var i, index = 0, res = null, totalLength = 0;
          for (i = 0; i < dataArray.length; i++) {
            totalLength += dataArray[i].length;
          }
          switch (type) {
            case "string":
              return dataArray.join("");
            case "array":
              return Array.prototype.concat.apply([], dataArray);
            case "uint8array":
              res = new Uint8Array(totalLength);
              for (i = 0; i < dataArray.length; i++) {
                res.set(dataArray[i], index);
                index += dataArray[i].length;
              }
              return res;
            case "nodebuffer":
              return Buffer.concat(dataArray);
            default:
              throw new Error("concat : unsupported type '" + type + "'");
          }
        }
        function accumulate(helper, updateCallback) {
          return new external.Promise(function(resolve2, reject) {
            var dataArray = [];
            var chunkType = helper._internalType, resultType = helper._outputType, mimeType = helper._mimeType;
            helper.on("data", function(data, meta) {
              dataArray.push(data);
              if (updateCallback) {
                updateCallback(meta);
              }
            }).on("error", function(err) {
              dataArray = [];
              reject(err);
            }).on("end", function() {
              try {
                var result = transformZipOutput(resultType, concat(chunkType, dataArray), mimeType);
                resolve2(result);
              } catch (e) {
                reject(e);
              }
              dataArray = [];
            }).resume();
          });
        }
        function StreamHelper(worker, outputType, mimeType) {
          var internalType = outputType;
          switch (outputType) {
            case "blob":
            case "arraybuffer":
              internalType = "uint8array";
              break;
            case "base64":
              internalType = "string";
              break;
          }
          try {
            this._internalType = internalType;
            this._outputType = outputType;
            this._mimeType = mimeType;
            utils.checkSupport(internalType);
            this._worker = worker.pipe(new ConvertWorker(internalType));
            worker.lock();
          } catch (e) {
            this._worker = new GenericWorker("error");
            this._worker.error(e);
          }
        }
        StreamHelper.prototype = {
          /**
           * Listen a StreamHelper, accumulate its content and concatenate it into a
           * complete block.
           * @param {Function} updateCb the update callback.
           * @return Promise the promise for the accumulation.
           */
          accumulate: function(updateCb) {
            return accumulate(this, updateCb);
          },
          /**
           * Add a listener on an event triggered on a stream.
           * @param {String} evt the name of the event
           * @param {Function} fn the listener
           * @return {StreamHelper} the current helper.
           */
          on: function(evt, fn) {
            var self2 = this;
            if (evt === "data") {
              this._worker.on(evt, function(chunk) {
                fn.call(self2, chunk.data, chunk.meta);
              });
            } else {
              this._worker.on(evt, function() {
                utils.delay(fn, arguments, self2);
              });
            }
            return this;
          },
          /**
           * Resume the flow of chunks.
           * @return {StreamHelper} the current helper.
           */
          resume: function() {
            utils.delay(this._worker.resume, [], this._worker);
            return this;
          },
          /**
           * Pause the flow of chunks.
           * @return {StreamHelper} the current helper.
           */
          pause: function() {
            this._worker.pause();
            return this;
          },
          /**
           * Return a nodejs stream for this helper.
           * @param {Function} updateCb the update callback.
           * @return {NodejsStreamOutputAdapter} the nodejs stream.
           */
          toNodejsStream: function(updateCb) {
            utils.checkSupport("nodestream");
            if (this._outputType !== "nodebuffer") {
              throw new Error(this._outputType + " is not supported by this method");
            }
            return new NodejsStreamOutputAdapter(this, {
              objectMode: this._outputType !== "nodebuffer"
            }, updateCb);
          }
        };
        module3.exports = StreamHelper;
      }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(require2, module3, exports3) {
        "use strict";
        exports3.base64 = true;
        exports3.array = true;
        exports3.string = true;
        exports3.arraybuffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined";
        exports3.nodebuffer = typeof Buffer !== "undefined";
        exports3.uint8array = typeof Uint8Array !== "undefined";
        if (typeof ArrayBuffer === "undefined") {
          exports3.blob = false;
        } else {
          var buffer = new ArrayBuffer(0);
          try {
            exports3.blob = new Blob([buffer], {
              type: "application/zip"
            }).size === 0;
          } catch (e) {
            try {
              var Builder = self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder;
              var builder = new Builder();
              builder.append(buffer);
              exports3.blob = builder.getBlob("application/zip").size === 0;
            } catch (e2) {
              exports3.blob = false;
            }
          }
        }
        try {
          exports3.nodestream = !!require2("readable-stream").Readable;
        } catch (e) {
          exports3.nodestream = false;
        }
      }, { "readable-stream": 16 }], 31: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("./utils");
        var support = require2("./support");
        var nodejsUtils = require2("./nodejsUtils");
        var GenericWorker = require2("./stream/GenericWorker");
        var _utf8len = new Array(256);
        for (var i = 0; i < 256; i++) {
          _utf8len[i] = i >= 252 ? 6 : i >= 248 ? 5 : i >= 240 ? 4 : i >= 224 ? 3 : i >= 192 ? 2 : 1;
        }
        _utf8len[254] = _utf8len[254] = 1;
        var string2buf = function(str) {
          var buf, c, c2, m_pos, i2, str_len = str.length, buf_len = 0;
          for (m_pos = 0; m_pos < str_len; m_pos++) {
            c = str.charCodeAt(m_pos);
            if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
              c2 = str.charCodeAt(m_pos + 1);
              if ((c2 & 64512) === 56320) {
                c = 65536 + (c - 55296 << 10) + (c2 - 56320);
                m_pos++;
              }
            }
            buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
          }
          if (support.uint8array) {
            buf = new Uint8Array(buf_len);
          } else {
            buf = new Array(buf_len);
          }
          for (i2 = 0, m_pos = 0; i2 < buf_len; m_pos++) {
            c = str.charCodeAt(m_pos);
            if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
              c2 = str.charCodeAt(m_pos + 1);
              if ((c2 & 64512) === 56320) {
                c = 65536 + (c - 55296 << 10) + (c2 - 56320);
                m_pos++;
              }
            }
            if (c < 128) {
              buf[i2++] = c;
            } else if (c < 2048) {
              buf[i2++] = 192 | c >>> 6;
              buf[i2++] = 128 | c & 63;
            } else if (c < 65536) {
              buf[i2++] = 224 | c >>> 12;
              buf[i2++] = 128 | c >>> 6 & 63;
              buf[i2++] = 128 | c & 63;
            } else {
              buf[i2++] = 240 | c >>> 18;
              buf[i2++] = 128 | c >>> 12 & 63;
              buf[i2++] = 128 | c >>> 6 & 63;
              buf[i2++] = 128 | c & 63;
            }
          }
          return buf;
        };
        var utf8border = function(buf, max) {
          var pos;
          max = max || buf.length;
          if (max > buf.length) {
            max = buf.length;
          }
          pos = max - 1;
          while (pos >= 0 && (buf[pos] & 192) === 128) {
            pos--;
          }
          if (pos < 0) {
            return max;
          }
          if (pos === 0) {
            return max;
          }
          return pos + _utf8len[buf[pos]] > max ? pos : max;
        };
        var buf2string = function(buf) {
          var i2, out, c, c_len;
          var len = buf.length;
          var utf16buf = new Array(len * 2);
          for (out = 0, i2 = 0; i2 < len; ) {
            c = buf[i2++];
            if (c < 128) {
              utf16buf[out++] = c;
              continue;
            }
            c_len = _utf8len[c];
            if (c_len > 4) {
              utf16buf[out++] = 65533;
              i2 += c_len - 1;
              continue;
            }
            c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
            while (c_len > 1 && i2 < len) {
              c = c << 6 | buf[i2++] & 63;
              c_len--;
            }
            if (c_len > 1) {
              utf16buf[out++] = 65533;
              continue;
            }
            if (c < 65536) {
              utf16buf[out++] = c;
            } else {
              c -= 65536;
              utf16buf[out++] = 55296 | c >> 10 & 1023;
              utf16buf[out++] = 56320 | c & 1023;
            }
          }
          if (utf16buf.length !== out) {
            if (utf16buf.subarray) {
              utf16buf = utf16buf.subarray(0, out);
            } else {
              utf16buf.length = out;
            }
          }
          return utils.applyFromCharCode(utf16buf);
        };
        exports3.utf8encode = function utf8encode(str) {
          if (support.nodebuffer) {
            return nodejsUtils.newBufferFrom(str, "utf-8");
          }
          return string2buf(str);
        };
        exports3.utf8decode = function utf8decode(buf) {
          if (support.nodebuffer) {
            return utils.transformTo("nodebuffer", buf).toString("utf-8");
          }
          buf = utils.transformTo(support.uint8array ? "uint8array" : "array", buf);
          return buf2string(buf);
        };
        function Utf8DecodeWorker() {
          GenericWorker.call(this, "utf-8 decode");
          this.leftOver = null;
        }
        utils.inherits(Utf8DecodeWorker, GenericWorker);
        Utf8DecodeWorker.prototype.processChunk = function(chunk) {
          var data = utils.transformTo(support.uint8array ? "uint8array" : "array", chunk.data);
          if (this.leftOver && this.leftOver.length) {
            if (support.uint8array) {
              var previousData = data;
              data = new Uint8Array(previousData.length + this.leftOver.length);
              data.set(this.leftOver, 0);
              data.set(previousData, this.leftOver.length);
            } else {
              data = this.leftOver.concat(data);
            }
            this.leftOver = null;
          }
          var nextBoundary = utf8border(data);
          var usableData = data;
          if (nextBoundary !== data.length) {
            if (support.uint8array) {
              usableData = data.subarray(0, nextBoundary);
              this.leftOver = data.subarray(nextBoundary, data.length);
            } else {
              usableData = data.slice(0, nextBoundary);
              this.leftOver = data.slice(nextBoundary, data.length);
            }
          }
          this.push({
            data: exports3.utf8decode(usableData),
            meta: chunk.meta
          });
        };
        Utf8DecodeWorker.prototype.flush = function() {
          if (this.leftOver && this.leftOver.length) {
            this.push({
              data: exports3.utf8decode(this.leftOver),
              meta: {}
            });
            this.leftOver = null;
          }
        };
        exports3.Utf8DecodeWorker = Utf8DecodeWorker;
        function Utf8EncodeWorker() {
          GenericWorker.call(this, "utf-8 encode");
        }
        utils.inherits(Utf8EncodeWorker, GenericWorker);
        Utf8EncodeWorker.prototype.processChunk = function(chunk) {
          this.push({
            data: exports3.utf8encode(chunk.data),
            meta: chunk.meta
          });
        };
        exports3.Utf8EncodeWorker = Utf8EncodeWorker;
      }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(require2, module3, exports3) {
        "use strict";
        var support = require2("./support");
        var base64 = require2("./base64");
        var nodejsUtils = require2("./nodejsUtils");
        var external = require2("./external");
        require2("setimmediate");
        function string2binary(str) {
          var result = null;
          if (support.uint8array) {
            result = new Uint8Array(str.length);
          } else {
            result = new Array(str.length);
          }
          return stringToArrayLike(str, result);
        }
        exports3.newBlob = function(part, type) {
          exports3.checkSupport("blob");
          try {
            return new Blob([part], {
              type
            });
          } catch (e) {
            try {
              var Builder = self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder;
              var builder = new Builder();
              builder.append(part);
              return builder.getBlob(type);
            } catch (e2) {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        function identity(input) {
          return input;
        }
        function stringToArrayLike(str, array) {
          for (var i = 0; i < str.length; ++i) {
            array[i] = str.charCodeAt(i) & 255;
          }
          return array;
        }
        var arrayToStringHelper = {
          /**
           * Transform an array of int into a string, chunk by chunk.
           * See the performances notes on arrayLikeToString.
           * @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to transform.
           * @param {String} type the type of the array.
           * @param {Integer} chunk the chunk size.
           * @return {String} the resulting string.
           * @throws Error if the chunk is too big for the stack.
           */
          stringifyByChunk: function(array, type, chunk) {
            var result = [], k = 0, len = array.length;
            if (len <= chunk) {
              return String.fromCharCode.apply(null, array);
            }
            while (k < len) {
              if (type === "array" || type === "nodebuffer") {
                result.push(String.fromCharCode.apply(null, array.slice(k, Math.min(k + chunk, len))));
              } else {
                result.push(String.fromCharCode.apply(null, array.subarray(k, Math.min(k + chunk, len))));
              }
              k += chunk;
            }
            return result.join("");
          },
          /**
           * Call String.fromCharCode on every item in the array.
           * This is the naive implementation, which generate A LOT of intermediate string.
           * This should be used when everything else fail.
           * @param {Array|ArrayBuffer|Uint8Array|Buffer} array the array to transform.
           * @return {String} the result.
           */
          stringifyByChar: function(array) {
            var resultStr = "";
            for (var i = 0; i < array.length; i++) {
              resultStr += String.fromCharCode(array[i]);
            }
            return resultStr;
          },
          applyCanBeUsed: {
            /**
             * true if the browser accepts to use String.fromCharCode on Uint8Array
             */
            uint8array: (function() {
              try {
                return support.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
              } catch (e) {
                return false;
              }
            })(),
            /**
             * true if the browser accepts to use String.fromCharCode on nodejs Buffer.
             */
            nodebuffer: (function() {
              try {
                return support.nodebuffer && String.fromCharCode.apply(null, nodejsUtils.allocBuffer(1)).length === 1;
              } catch (e) {
                return false;
              }
            })()
          }
        };
        function arrayLikeToString(array) {
          var chunk = 65536, type = exports3.getTypeOf(array), canUseApply = true;
          if (type === "uint8array") {
            canUseApply = arrayToStringHelper.applyCanBeUsed.uint8array;
          } else if (type === "nodebuffer") {
            canUseApply = arrayToStringHelper.applyCanBeUsed.nodebuffer;
          }
          if (canUseApply) {
            while (chunk > 1) {
              try {
                return arrayToStringHelper.stringifyByChunk(array, type, chunk);
              } catch (e) {
                chunk = Math.floor(chunk / 2);
              }
            }
          }
          return arrayToStringHelper.stringifyByChar(array);
        }
        exports3.applyFromCharCode = arrayLikeToString;
        function arrayLikeToArrayLike(arrayFrom, arrayTo) {
          for (var i = 0; i < arrayFrom.length; i++) {
            arrayTo[i] = arrayFrom[i];
          }
          return arrayTo;
        }
        var transform = {};
        transform["string"] = {
          "string": identity,
          "array": function(input) {
            return stringToArrayLike(input, new Array(input.length));
          },
          "arraybuffer": function(input) {
            return transform["string"]["uint8array"](input).buffer;
          },
          "uint8array": function(input) {
            return stringToArrayLike(input, new Uint8Array(input.length));
          },
          "nodebuffer": function(input) {
            return stringToArrayLike(input, nodejsUtils.allocBuffer(input.length));
          }
        };
        transform["array"] = {
          "string": arrayLikeToString,
          "array": identity,
          "arraybuffer": function(input) {
            return new Uint8Array(input).buffer;
          },
          "uint8array": function(input) {
            return new Uint8Array(input);
          },
          "nodebuffer": function(input) {
            return nodejsUtils.newBufferFrom(input);
          }
        };
        transform["arraybuffer"] = {
          "string": function(input) {
            return arrayLikeToString(new Uint8Array(input));
          },
          "array": function(input) {
            return arrayLikeToArrayLike(new Uint8Array(input), new Array(input.byteLength));
          },
          "arraybuffer": identity,
          "uint8array": function(input) {
            return new Uint8Array(input);
          },
          "nodebuffer": function(input) {
            return nodejsUtils.newBufferFrom(new Uint8Array(input));
          }
        };
        transform["uint8array"] = {
          "string": arrayLikeToString,
          "array": function(input) {
            return arrayLikeToArrayLike(input, new Array(input.length));
          },
          "arraybuffer": function(input) {
            return input.buffer;
          },
          "uint8array": identity,
          "nodebuffer": function(input) {
            return nodejsUtils.newBufferFrom(input);
          }
        };
        transform["nodebuffer"] = {
          "string": arrayLikeToString,
          "array": function(input) {
            return arrayLikeToArrayLike(input, new Array(input.length));
          },
          "arraybuffer": function(input) {
            return transform["nodebuffer"]["uint8array"](input).buffer;
          },
          "uint8array": function(input) {
            return arrayLikeToArrayLike(input, new Uint8Array(input.length));
          },
          "nodebuffer": identity
        };
        exports3.transformTo = function(outputType, input) {
          if (!input) {
            input = "";
          }
          if (!outputType) {
            return input;
          }
          exports3.checkSupport(outputType);
          var inputType = exports3.getTypeOf(input);
          var result = transform[inputType][outputType](input);
          return result;
        };
        exports3.resolve = function(path) {
          var parts = path.split("/");
          var result = [];
          for (var index = 0; index < parts.length; index++) {
            var part = parts[index];
            if (part === "." || part === "" && index !== 0 && index !== parts.length - 1) {
              continue;
            } else if (part === "..") {
              result.pop();
            } else {
              result.push(part);
            }
          }
          return result.join("/");
        };
        exports3.getTypeOf = function(input) {
          if (typeof input === "string") {
            return "string";
          }
          var proto = Object.prototype.toString.call(input);
          if (proto === "[object Array]") {
            return "array";
          }
          if (support.nodebuffer && nodejsUtils.isBuffer(input)) {
            return "nodebuffer";
          }
          if (support.uint8array && proto === "[object Uint8Array]") {
            return "uint8array";
          }
          if (support.arraybuffer && proto === "[object ArrayBuffer]") {
            return "arraybuffer";
          }
        };
        exports3.checkSupport = function(type) {
          var supported = support[type.toLowerCase()];
          if (!supported) {
            throw new Error(type + " is not supported by this platform");
          }
        };
        exports3.MAX_VALUE_16BITS = 65535;
        exports3.MAX_VALUE_32BITS = -1;
        exports3.pretty = function(str) {
          var res = "", code, i;
          for (i = 0; i < (str || "").length; i++) {
            code = str.charCodeAt(i);
            res += "\\x" + (code < 16 ? "0" : "") + code.toString(16).toUpperCase();
          }
          return res;
        };
        exports3.delay = function(callback, args, self2) {
          setImmediate(function() {
            callback.apply(self2 || null, args || []);
          });
        };
        exports3.inherits = function(ctor, superCtor) {
          var Obj = function() {
          };
          Obj.prototype = superCtor.prototype;
          ctor.prototype = new Obj();
        };
        exports3.extend = function() {
          var result = {}, i, attr;
          for (i = 0; i < arguments.length; i++) {
            for (attr in arguments[i]) {
              if (Object.prototype.hasOwnProperty.call(arguments[i], attr) && typeof result[attr] === "undefined") {
                result[attr] = arguments[i][attr];
              }
            }
          }
          return result;
        };
        exports3.prepareContent = function(name, inputData, isBinary, isOptimizedBinaryString, isBase64) {
          var promise = external.Promise.resolve(inputData).then(function(data) {
            var isBlob = support.blob && (data instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(data)) !== -1);
            if (isBlob) {
              if (typeof Blob.prototype.arrayBuffer !== "undefined") {
                return data.arrayBuffer();
              } else if (typeof FileReader !== "undefined") {
                return new external.Promise(function(resolve2, reject) {
                  var reader = new FileReader();
                  reader.onload = function(e) {
                    resolve2(e.target.result);
                  };
                  reader.onerror = function(e) {
                    reject(e.target.error);
                  };
                  reader.readAsArrayBuffer(data);
                });
              } else {
                return external.Promise.reject(
                  new Error(name + " is a Blob, but we have no way of reading it.")
                );
              }
            }
            return data;
          });
          return promise.then(function(data) {
            var dataType = exports3.getTypeOf(data);
            if (!dataType) {
              return external.Promise.reject(
                new Error("Can't read the data of '" + name + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?")
              );
            }
            if (dataType === "arraybuffer") {
              data = exports3.transformTo("uint8array", data);
            } else if (dataType === "string") {
              if (isBase64) {
                data = base64.decode(data);
              } else if (isBinary) {
                if (isOptimizedBinaryString !== true) {
                  data = string2binary(data);
                }
              }
            }
            return data;
          });
        };
      }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, "setimmediate": 54 }], 33: [function(require2, module3, exports3) {
        "use strict";
        var readerFor = require2("./reader/readerFor");
        var utils = require2("./utils");
        var sig = require2("./signature");
        var ZipEntry = require2("./zipEntry");
        var support = require2("./support");
        function ZipEntries(loadOptions) {
          this.files = [];
          this.loadOptions = loadOptions;
        }
        ZipEntries.prototype = {
          /**
           * Check that the reader is on the specified signature.
           * @param {string} expectedSignature the expected signature.
           * @throws {Error} if it is an other signature.
           */
          checkSignature: function(expectedSignature) {
            if (!this.reader.readAndCheckSignature(expectedSignature)) {
              this.reader.index -= 4;
              var signature = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + utils.pretty(signature) + ", expected " + utils.pretty(expectedSignature) + ")");
            }
          },
          /**
           * Check if the given signature is at the given index.
           * @param {number} askedIndex the index to check.
           * @param {string} expectedSignature the signature to expect.
           * @return {boolean} true if the signature is here, false otherwise.
           */
          isSignature: function(askedIndex, expectedSignature) {
            var currentIndex = this.reader.index;
            this.reader.setIndex(askedIndex);
            var signature = this.reader.readString(4);
            var result = signature === expectedSignature;
            this.reader.setIndex(currentIndex);
            return result;
          },
          /**
           * Read the end of the central directory.
           */
          readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2);
            this.diskWithCentralDirStart = this.reader.readInt(2);
            this.centralDirRecordsOnThisDisk = this.reader.readInt(2);
            this.centralDirRecords = this.reader.readInt(2);
            this.centralDirSize = this.reader.readInt(4);
            this.centralDirOffset = this.reader.readInt(4);
            this.zipCommentLength = this.reader.readInt(2);
            var zipComment = this.reader.readData(this.zipCommentLength);
            var decodeParamType = support.uint8array ? "uint8array" : "array";
            var decodeContent = utils.transformTo(decodeParamType, zipComment);
            this.zipComment = this.loadOptions.decodeFileName(decodeContent);
          },
          /**
           * Read the end of the Zip 64 central directory.
           * Not merged with the method readEndOfCentral :
           * The end of central can coexist with its Zip64 brother,
           * I don't want to read the wrong number of bytes !
           */
          readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8);
            this.reader.skip(4);
            this.diskNumber = this.reader.readInt(4);
            this.diskWithCentralDirStart = this.reader.readInt(4);
            this.centralDirRecordsOnThisDisk = this.reader.readInt(8);
            this.centralDirRecords = this.reader.readInt(8);
            this.centralDirSize = this.reader.readInt(8);
            this.centralDirOffset = this.reader.readInt(8);
            this.zip64ExtensibleData = {};
            var extraDataSize = this.zip64EndOfCentralSize - 44, index = 0, extraFieldId, extraFieldLength, extraFieldValue;
            while (index < extraDataSize) {
              extraFieldId = this.reader.readInt(2);
              extraFieldLength = this.reader.readInt(4);
              extraFieldValue = this.reader.readData(extraFieldLength);
              this.zip64ExtensibleData[extraFieldId] = {
                id: extraFieldId,
                length: extraFieldLength,
                value: extraFieldValue
              };
            }
          },
          /**
           * Read the end of the Zip 64 central directory locator.
           */
          readBlockZip64EndOfCentralLocator: function() {
            this.diskWithZip64CentralDirStart = this.reader.readInt(4);
            this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8);
            this.disksCount = this.reader.readInt(4);
            if (this.disksCount > 1) {
              throw new Error("Multi-volumes zip are not supported");
            }
          },
          /**
           * Read the local files, based on the offset read in the central part.
           */
          readLocalFiles: function() {
            var i, file;
            for (i = 0; i < this.files.length; i++) {
              file = this.files[i];
              this.reader.setIndex(file.localHeaderOffset);
              this.checkSignature(sig.LOCAL_FILE_HEADER);
              file.readLocalPart(this.reader);
              file.handleUTF8();
              file.processAttributes();
            }
          },
          /**
           * Read the central directory.
           */
          readCentralDir: function() {
            var file;
            this.reader.setIndex(this.centralDirOffset);
            while (this.reader.readAndCheckSignature(sig.CENTRAL_FILE_HEADER)) {
              file = new ZipEntry({
                zip64: this.zip64
              }, this.loadOptions);
              file.readCentralPart(this.reader);
              this.files.push(file);
            }
            if (this.centralDirRecords !== this.files.length) {
              if (this.centralDirRecords !== 0 && this.files.length === 0) {
                throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
              } else {
              }
            }
          },
          /**
           * Read the end of central directory.
           */
          readEndOfCentral: function() {
            var offset = this.reader.lastIndexOfSignature(sig.CENTRAL_DIRECTORY_END);
            if (offset < 0) {
              var isGarbage = !this.isSignature(0, sig.LOCAL_FILE_HEADER);
              if (isGarbage) {
                throw new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
              } else {
                throw new Error("Corrupted zip: can't find end of central directory");
              }
            }
            this.reader.setIndex(offset);
            var endOfCentralDirOffset = offset;
            this.checkSignature(sig.CENTRAL_DIRECTORY_END);
            this.readBlockEndOfCentral();
            if (this.diskNumber === utils.MAX_VALUE_16BITS || this.diskWithCentralDirStart === utils.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === utils.MAX_VALUE_16BITS || this.centralDirRecords === utils.MAX_VALUE_16BITS || this.centralDirSize === utils.MAX_VALUE_32BITS || this.centralDirOffset === utils.MAX_VALUE_32BITS) {
              this.zip64 = true;
              offset = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
              if (offset < 0) {
                throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              }
              this.reader.setIndex(offset);
              this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_LOCATOR);
              this.readBlockZip64EndOfCentralLocator();
              if (!this.isSignature(this.relativeOffsetEndOfZip64CentralDir, sig.ZIP64_CENTRAL_DIRECTORY_END)) {
                this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
                if (this.relativeOffsetEndOfZip64CentralDir < 0) {
                  throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
                }
              }
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir);
              this.checkSignature(sig.ZIP64_CENTRAL_DIRECTORY_END);
              this.readBlockZip64EndOfCentral();
            }
            var expectedEndOfCentralDirOffset = this.centralDirOffset + this.centralDirSize;
            if (this.zip64) {
              expectedEndOfCentralDirOffset += 20;
              expectedEndOfCentralDirOffset += 12 + this.zip64EndOfCentralSize;
            }
            var extraBytes = endOfCentralDirOffset - expectedEndOfCentralDirOffset;
            if (extraBytes > 0) {
              if (this.isSignature(endOfCentralDirOffset, sig.CENTRAL_FILE_HEADER)) {
              } else {
                this.reader.zero = extraBytes;
              }
            } else if (extraBytes < 0) {
              throw new Error("Corrupted zip: missing " + Math.abs(extraBytes) + " bytes.");
            }
          },
          prepareReader: function(data) {
            this.reader = readerFor(data);
          },
          /**
           * Read a zip file and create ZipEntries.
           * @param {String|ArrayBuffer|Uint8Array|Buffer} data the binary string representing a zip file.
           */
          load: function(data) {
            this.prepareReader(data);
            this.readEndOfCentral();
            this.readCentralDir();
            this.readLocalFiles();
          }
        };
        module3.exports = ZipEntries;
      }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(require2, module3, exports3) {
        "use strict";
        var readerFor = require2("./reader/readerFor");
        var utils = require2("./utils");
        var CompressedObject = require2("./compressedObject");
        var crc32fn = require2("./crc32");
        var utf8 = require2("./utf8");
        var compressions = require2("./compressions");
        var support = require2("./support");
        var MADE_BY_DOS = 0;
        var MADE_BY_UNIX = 3;
        var findCompression = function(compressionMethod) {
          for (var method in compressions) {
            if (!Object.prototype.hasOwnProperty.call(compressions, method)) {
              continue;
            }
            if (compressions[method].magic === compressionMethod) {
              return compressions[method];
            }
          }
          return null;
        };
        function ZipEntry(options, loadOptions) {
          this.options = options;
          this.loadOptions = loadOptions;
        }
        ZipEntry.prototype = {
          /**
           * say if the file is encrypted.
           * @return {boolean} true if the file is encrypted, false otherwise.
           */
          isEncrypted: function() {
            return (this.bitFlag & 1) === 1;
          },
          /**
           * say if the file has utf-8 filename/comment.
           * @return {boolean} true if the filename/comment is in utf-8, false otherwise.
           */
          useUTF8: function() {
            return (this.bitFlag & 2048) === 2048;
          },
          /**
           * Read the local part of a zip file and add the info in this object.
           * @param {DataReader} reader the reader to use.
           */
          readLocalPart: function(reader) {
            var compression, localExtraFieldsLength;
            reader.skip(22);
            this.fileNameLength = reader.readInt(2);
            localExtraFieldsLength = reader.readInt(2);
            this.fileName = reader.readData(this.fileNameLength);
            reader.skip(localExtraFieldsLength);
            if (this.compressedSize === -1 || this.uncompressedSize === -1) {
              throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            }
            compression = findCompression(this.compressionMethod);
            if (compression === null) {
              throw new Error("Corrupted zip : compression " + utils.pretty(this.compressionMethod) + " unknown (inner file : " + utils.transformTo("string", this.fileName) + ")");
            }
            this.decompressed = new CompressedObject(this.compressedSize, this.uncompressedSize, this.crc32, compression, reader.readData(this.compressedSize));
          },
          /**
           * Read the central part of a zip file and add the info in this object.
           * @param {DataReader} reader the reader to use.
           */
          readCentralPart: function(reader) {
            this.versionMadeBy = reader.readInt(2);
            reader.skip(2);
            this.bitFlag = reader.readInt(2);
            this.compressionMethod = reader.readString(2);
            this.date = reader.readDate();
            this.crc32 = reader.readInt(4);
            this.compressedSize = reader.readInt(4);
            this.uncompressedSize = reader.readInt(4);
            var fileNameLength = reader.readInt(2);
            this.extraFieldsLength = reader.readInt(2);
            this.fileCommentLength = reader.readInt(2);
            this.diskNumberStart = reader.readInt(2);
            this.internalFileAttributes = reader.readInt(2);
            this.externalFileAttributes = reader.readInt(4);
            this.localHeaderOffset = reader.readInt(4);
            if (this.isEncrypted()) {
              throw new Error("Encrypted zip are not supported");
            }
            reader.skip(fileNameLength);
            this.readExtraFields(reader);
            this.parseZIP64ExtraField(reader);
            this.fileComment = reader.readData(this.fileCommentLength);
          },
          /**
           * Parse the external file attributes and get the unix/dos permissions.
           */
          processAttributes: function() {
            this.unixPermissions = null;
            this.dosPermissions = null;
            var madeBy = this.versionMadeBy >> 8;
            this.dir = this.externalFileAttributes & 16 ? true : false;
            if (madeBy === MADE_BY_DOS) {
              this.dosPermissions = this.externalFileAttributes & 63;
            }
            if (madeBy === MADE_BY_UNIX) {
              this.unixPermissions = this.externalFileAttributes >> 16 & 65535;
            }
            if (!this.dir && this.fileNameStr.slice(-1) === "/") {
              this.dir = true;
            }
          },
          /**
           * Parse the ZIP64 extra field and merge the info in the current ZipEntry.
           * @param {DataReader} reader the reader to use.
           */
          parseZIP64ExtraField: function() {
            if (!this.extraFields[1]) {
              return;
            }
            var extraReader = readerFor(this.extraFields[1].value);
            if (this.uncompressedSize === utils.MAX_VALUE_32BITS) {
              this.uncompressedSize = extraReader.readInt(8);
            }
            if (this.compressedSize === utils.MAX_VALUE_32BITS) {
              this.compressedSize = extraReader.readInt(8);
            }
            if (this.localHeaderOffset === utils.MAX_VALUE_32BITS) {
              this.localHeaderOffset = extraReader.readInt(8);
            }
            if (this.diskNumberStart === utils.MAX_VALUE_32BITS) {
              this.diskNumberStart = extraReader.readInt(4);
            }
          },
          /**
           * Read the central part of a zip file and add the info in this object.
           * @param {DataReader} reader the reader to use.
           */
          readExtraFields: function(reader) {
            var end = reader.index + this.extraFieldsLength, extraFieldId, extraFieldLength, extraFieldValue;
            if (!this.extraFields) {
              this.extraFields = {};
            }
            while (reader.index + 4 < end) {
              extraFieldId = reader.readInt(2);
              extraFieldLength = reader.readInt(2);
              extraFieldValue = reader.readData(extraFieldLength);
              this.extraFields[extraFieldId] = {
                id: extraFieldId,
                length: extraFieldLength,
                value: extraFieldValue
              };
            }
            reader.setIndex(end);
          },
          /**
           * Apply an UTF8 transformation if needed.
           */
          handleUTF8: function() {
            var decodeParamType = support.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) {
              this.fileNameStr = utf8.utf8decode(this.fileName);
              this.fileCommentStr = utf8.utf8decode(this.fileComment);
            } else {
              var upath = this.findExtraFieldUnicodePath();
              if (upath !== null) {
                this.fileNameStr = upath;
              } else {
                var fileNameByteArray = utils.transformTo(decodeParamType, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(fileNameByteArray);
              }
              var ucomment = this.findExtraFieldUnicodeComment();
              if (ucomment !== null) {
                this.fileCommentStr = ucomment;
              } else {
                var commentByteArray = utils.transformTo(decodeParamType, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(commentByteArray);
              }
            }
          },
          /**
           * Find the unicode path declared in the extra field, if any.
           * @return {String} the unicode path, null otherwise.
           */
          findExtraFieldUnicodePath: function() {
            var upathField = this.extraFields[28789];
            if (upathField) {
              var extraReader = readerFor(upathField.value);
              if (extraReader.readInt(1) !== 1) {
                return null;
              }
              if (crc32fn(this.fileName) !== extraReader.readInt(4)) {
                return null;
              }
              return utf8.utf8decode(extraReader.readData(upathField.length - 5));
            }
            return null;
          },
          /**
           * Find the unicode comment declared in the extra field, if any.
           * @return {String} the unicode comment, null otherwise.
           */
          findExtraFieldUnicodeComment: function() {
            var ucommentField = this.extraFields[25461];
            if (ucommentField) {
              var extraReader = readerFor(ucommentField.value);
              if (extraReader.readInt(1) !== 1) {
                return null;
              }
              if (crc32fn(this.fileComment) !== extraReader.readInt(4)) {
                return null;
              }
              return utf8.utf8decode(extraReader.readData(ucommentField.length - 5));
            }
            return null;
          }
        };
        module3.exports = ZipEntry;
      }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(require2, module3, exports3) {
        "use strict";
        var StreamHelper = require2("./stream/StreamHelper");
        var DataWorker = require2("./stream/DataWorker");
        var utf8 = require2("./utf8");
        var CompressedObject = require2("./compressedObject");
        var GenericWorker = require2("./stream/GenericWorker");
        var ZipObject = function(name, data, options) {
          this.name = name;
          this.dir = options.dir;
          this.date = options.date;
          this.comment = options.comment;
          this.unixPermissions = options.unixPermissions;
          this.dosPermissions = options.dosPermissions;
          this._data = data;
          this._dataBinary = options.binary;
          this.options = {
            compression: options.compression,
            compressionOptions: options.compressionOptions
          };
        };
        ZipObject.prototype = {
          /**
           * Create an internal stream for the content of this object.
           * @param {String} type the type of each chunk.
           * @return StreamHelper the stream.
           */
          internalStream: function(type) {
            var result = null, outputType = "string";
            try {
              if (!type) {
                throw new Error("No output type specified.");
              }
              outputType = type.toLowerCase();
              var askUnicodeString = outputType === "string" || outputType === "text";
              if (outputType === "binarystring" || outputType === "text") {
                outputType = "string";
              }
              result = this._decompressWorker();
              var isUnicodeString = !this._dataBinary;
              if (isUnicodeString && !askUnicodeString) {
                result = result.pipe(new utf8.Utf8EncodeWorker());
              }
              if (!isUnicodeString && askUnicodeString) {
                result = result.pipe(new utf8.Utf8DecodeWorker());
              }
            } catch (e) {
              result = new GenericWorker("error");
              result.error(e);
            }
            return new StreamHelper(result, outputType, "");
          },
          /**
           * Prepare the content in the asked type.
           * @param {String} type the type of the result.
           * @param {Function} onUpdate a function to call on each internal update.
           * @return Promise the promise of the result.
           */
          async: function(type, onUpdate) {
            return this.internalStream(type).accumulate(onUpdate);
          },
          /**
           * Prepare the content as a nodejs stream.
           * @param {String} type the type of each chunk.
           * @param {Function} onUpdate a function to call on each internal update.
           * @return Stream the stream.
           */
          nodeStream: function(type, onUpdate) {
            return this.internalStream(type || "nodebuffer").toNodejsStream(onUpdate);
          },
          /**
           * Return a worker for the compressed content.
           * @private
           * @param {Object} compression the compression object to use.
           * @param {Object} compressionOptions the options to use when compressing.
           * @return Worker the worker.
           */
          _compressWorker: function(compression, compressionOptions) {
            if (this._data instanceof CompressedObject && this._data.compression.magic === compression.magic) {
              return this._data.getCompressedWorker();
            } else {
              var result = this._decompressWorker();
              if (!this._dataBinary) {
                result = result.pipe(new utf8.Utf8EncodeWorker());
              }
              return CompressedObject.createWorkerFrom(result, compression, compressionOptions);
            }
          },
          /**
           * Return a worker for the decompressed content.
           * @private
           * @return Worker the worker.
           */
          _decompressWorker: function() {
            if (this._data instanceof CompressedObject) {
              return this._data.getContentWorker();
            } else if (this._data instanceof GenericWorker) {
              return this._data;
            } else {
              return new DataWorker(this._data);
            }
          }
        };
        var removedMethods = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"];
        var removedFn = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        };
        for (var i = 0; i < removedMethods.length; i++) {
          ZipObject.prototype[removedMethods[i]] = removedFn;
        }
        module3.exports = ZipObject;
      }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(require2, module3, exports3) {
        (function(global2) {
          "use strict";
          var Mutation = global2.MutationObserver || global2.WebKitMutationObserver;
          var scheduleDrain;
          {
            if (Mutation) {
              var called = 0;
              var observer = new Mutation(nextTick);
              var element = global2.document.createTextNode("");
              observer.observe(element, {
                characterData: true
              });
              scheduleDrain = function() {
                element.data = called = ++called % 2;
              };
            } else if (!global2.setImmediate && typeof global2.MessageChannel !== "undefined") {
              var channel = new global2.MessageChannel();
              channel.port1.onmessage = nextTick;
              scheduleDrain = function() {
                channel.port2.postMessage(0);
              };
            } else if ("document" in global2 && "onreadystatechange" in global2.document.createElement("script")) {
              scheduleDrain = function() {
                var scriptEl = global2.document.createElement("script");
                scriptEl.onreadystatechange = function() {
                  nextTick();
                  scriptEl.onreadystatechange = null;
                  scriptEl.parentNode.removeChild(scriptEl);
                  scriptEl = null;
                };
                global2.document.documentElement.appendChild(scriptEl);
              };
            } else {
              scheduleDrain = function() {
                setTimeout(nextTick, 0);
              };
            }
          }
          var draining;
          var queue = [];
          function nextTick() {
            draining = true;
            var i, oldQueue;
            var len = queue.length;
            while (len) {
              oldQueue = queue;
              queue = [];
              i = -1;
              while (++i < len) {
                oldQueue[i]();
              }
              len = queue.length;
            }
            draining = false;
          }
          module3.exports = immediate;
          function immediate(task) {
            if (queue.push(task) === 1 && !draining) {
              scheduleDrain();
            }
          }
        }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
      }, {}], 37: [function(require2, module3, exports3) {
        "use strict";
        var immediate = require2("immediate");
        function INTERNAL() {
        }
        var handlers = {};
        var REJECTED = ["REJECTED"];
        var FULFILLED = ["FULFILLED"];
        var PENDING = ["PENDING"];
        module3.exports = Promise2;
        function Promise2(resolver) {
          if (typeof resolver !== "function") {
            throw new TypeError("resolver must be a function");
          }
          this.state = PENDING;
          this.queue = [];
          this.outcome = void 0;
          if (resolver !== INTERNAL) {
            safelyResolveThenable(this, resolver);
          }
        }
        Promise2.prototype["finally"] = function(callback) {
          if (typeof callback !== "function") {
            return this;
          }
          var p = this.constructor;
          return this.then(resolve3, reject2);
          function resolve3(value) {
            function yes() {
              return value;
            }
            return p.resolve(callback()).then(yes);
          }
          function reject2(reason) {
            function no() {
              throw reason;
            }
            return p.resolve(callback()).then(no);
          }
        };
        Promise2.prototype["catch"] = function(onRejected) {
          return this.then(null, onRejected);
        };
        Promise2.prototype.then = function(onFulfilled, onRejected) {
          if (typeof onFulfilled !== "function" && this.state === FULFILLED || typeof onRejected !== "function" && this.state === REJECTED) {
            return this;
          }
          var promise = new this.constructor(INTERNAL);
          if (this.state !== PENDING) {
            var resolver = this.state === FULFILLED ? onFulfilled : onRejected;
            unwrap(promise, resolver, this.outcome);
          } else {
            this.queue.push(new QueueItem(promise, onFulfilled, onRejected));
          }
          return promise;
        };
        function QueueItem(promise, onFulfilled, onRejected) {
          this.promise = promise;
          if (typeof onFulfilled === "function") {
            this.onFulfilled = onFulfilled;
            this.callFulfilled = this.otherCallFulfilled;
          }
          if (typeof onRejected === "function") {
            this.onRejected = onRejected;
            this.callRejected = this.otherCallRejected;
          }
        }
        QueueItem.prototype.callFulfilled = function(value) {
          handlers.resolve(this.promise, value);
        };
        QueueItem.prototype.otherCallFulfilled = function(value) {
          unwrap(this.promise, this.onFulfilled, value);
        };
        QueueItem.prototype.callRejected = function(value) {
          handlers.reject(this.promise, value);
        };
        QueueItem.prototype.otherCallRejected = function(value) {
          unwrap(this.promise, this.onRejected, value);
        };
        function unwrap(promise, func, value) {
          immediate(function() {
            var returnValue;
            try {
              returnValue = func(value);
            } catch (e) {
              return handlers.reject(promise, e);
            }
            if (returnValue === promise) {
              handlers.reject(promise, new TypeError("Cannot resolve promise with itself"));
            } else {
              handlers.resolve(promise, returnValue);
            }
          });
        }
        handlers.resolve = function(self2, value) {
          var result = tryCatch(getThen, value);
          if (result.status === "error") {
            return handlers.reject(self2, result.value);
          }
          var thenable = result.value;
          if (thenable) {
            safelyResolveThenable(self2, thenable);
          } else {
            self2.state = FULFILLED;
            self2.outcome = value;
            var i = -1;
            var len = self2.queue.length;
            while (++i < len) {
              self2.queue[i].callFulfilled(value);
            }
          }
          return self2;
        };
        handlers.reject = function(self2, error) {
          self2.state = REJECTED;
          self2.outcome = error;
          var i = -1;
          var len = self2.queue.length;
          while (++i < len) {
            self2.queue[i].callRejected(error);
          }
          return self2;
        };
        function getThen(obj) {
          var then = obj && obj.then;
          if (obj && (typeof obj === "object" || typeof obj === "function") && typeof then === "function") {
            return function appyThen() {
              then.apply(obj, arguments);
            };
          }
        }
        function safelyResolveThenable(self2, thenable) {
          var called = false;
          function onError(value) {
            if (called) {
              return;
            }
            called = true;
            handlers.reject(self2, value);
          }
          function onSuccess(value) {
            if (called) {
              return;
            }
            called = true;
            handlers.resolve(self2, value);
          }
          function tryToUnwrap() {
            thenable(onSuccess, onError);
          }
          var result = tryCatch(tryToUnwrap);
          if (result.status === "error") {
            onError(result.value);
          }
        }
        function tryCatch(func, value) {
          var out = {};
          try {
            out.value = func(value);
            out.status = "success";
          } catch (e) {
            out.status = "error";
            out.value = e;
          }
          return out;
        }
        Promise2.resolve = resolve2;
        function resolve2(value) {
          if (value instanceof this) {
            return value;
          }
          return handlers.resolve(new this(INTERNAL), value);
        }
        Promise2.reject = reject;
        function reject(reason) {
          var promise = new this(INTERNAL);
          return handlers.reject(promise, reason);
        }
        Promise2.all = all;
        function all(iterable) {
          var self2 = this;
          if (Object.prototype.toString.call(iterable) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var len = iterable.length;
          var called = false;
          if (!len) {
            return this.resolve([]);
          }
          var values = new Array(len);
          var resolved = 0;
          var i = -1;
          var promise = new this(INTERNAL);
          while (++i < len) {
            allResolver(iterable[i], i);
          }
          return promise;
          function allResolver(value, i2) {
            self2.resolve(value).then(resolveFromAll, function(error) {
              if (!called) {
                called = true;
                handlers.reject(promise, error);
              }
            });
            function resolveFromAll(outValue) {
              values[i2] = outValue;
              if (++resolved === len && !called) {
                called = true;
                handlers.resolve(promise, values);
              }
            }
          }
        }
        Promise2.race = race;
        function race(iterable) {
          var self2 = this;
          if (Object.prototype.toString.call(iterable) !== "[object Array]") {
            return this.reject(new TypeError("must be an array"));
          }
          var len = iterable.length;
          var called = false;
          if (!len) {
            return this.resolve([]);
          }
          var i = -1;
          var promise = new this(INTERNAL);
          while (++i < len) {
            resolver(iterable[i]);
          }
          return promise;
          function resolver(value) {
            self2.resolve(value).then(function(response) {
              if (!called) {
                called = true;
                handlers.resolve(promise, response);
              }
            }, function(error) {
              if (!called) {
                called = true;
                handlers.reject(promise, error);
              }
            });
          }
        }
      }, { "immediate": 36 }], 38: [function(require2, module3, exports3) {
        "use strict";
        var assign = require2("./lib/utils/common").assign;
        var deflate = require2("./lib/deflate");
        var inflate = require2("./lib/inflate");
        var constants = require2("./lib/zlib/constants");
        var pako = {};
        assign(pako, deflate, inflate, constants);
        module3.exports = pako;
      }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(require2, module3, exports3) {
        "use strict";
        var zlib_deflate = require2("./zlib/deflate");
        var utils = require2("./utils/common");
        var strings = require2("./utils/strings");
        var msg = require2("./zlib/messages");
        var ZStream = require2("./zlib/zstream");
        var toString = Object.prototype.toString;
        var Z_NO_FLUSH = 0;
        var Z_FINISH = 4;
        var Z_OK = 0;
        var Z_STREAM_END = 1;
        var Z_SYNC_FLUSH = 2;
        var Z_DEFAULT_COMPRESSION = -1;
        var Z_DEFAULT_STRATEGY = 0;
        var Z_DEFLATED = 8;
        function Deflate(options) {
          if (!(this instanceof Deflate)) return new Deflate(options);
          this.options = utils.assign({
            level: Z_DEFAULT_COMPRESSION,
            method: Z_DEFLATED,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: Z_DEFAULT_STRATEGY,
            to: ""
          }, options || {});
          var opt = this.options;
          if (opt.raw && opt.windowBits > 0) {
            opt.windowBits = -opt.windowBits;
          } else if (opt.gzip && opt.windowBits > 0 && opt.windowBits < 16) {
            opt.windowBits += 16;
          }
          this.err = 0;
          this.msg = "";
          this.ended = false;
          this.chunks = [];
          this.strm = new ZStream();
          this.strm.avail_out = 0;
          var status = zlib_deflate.deflateInit2(
            this.strm,
            opt.level,
            opt.method,
            opt.windowBits,
            opt.memLevel,
            opt.strategy
          );
          if (status !== Z_OK) {
            throw new Error(msg[status]);
          }
          if (opt.header) {
            zlib_deflate.deflateSetHeader(this.strm, opt.header);
          }
          if (opt.dictionary) {
            var dict;
            if (typeof opt.dictionary === "string") {
              dict = strings.string2buf(opt.dictionary);
            } else if (toString.call(opt.dictionary) === "[object ArrayBuffer]") {
              dict = new Uint8Array(opt.dictionary);
            } else {
              dict = opt.dictionary;
            }
            status = zlib_deflate.deflateSetDictionary(this.strm, dict);
            if (status !== Z_OK) {
              throw new Error(msg[status]);
            }
            this._dict_set = true;
          }
        }
        Deflate.prototype.push = function(data, mode) {
          var strm = this.strm;
          var chunkSize = this.options.chunkSize;
          var status, _mode;
          if (this.ended) {
            return false;
          }
          _mode = mode === ~~mode ? mode : mode === true ? Z_FINISH : Z_NO_FLUSH;
          if (typeof data === "string") {
            strm.input = strings.string2buf(data);
          } else if (toString.call(data) === "[object ArrayBuffer]") {
            strm.input = new Uint8Array(data);
          } else {
            strm.input = data;
          }
          strm.next_in = 0;
          strm.avail_in = strm.input.length;
          do {
            if (strm.avail_out === 0) {
              strm.output = new utils.Buf8(chunkSize);
              strm.next_out = 0;
              strm.avail_out = chunkSize;
            }
            status = zlib_deflate.deflate(strm, _mode);
            if (status !== Z_STREAM_END && status !== Z_OK) {
              this.onEnd(status);
              this.ended = true;
              return false;
            }
            if (strm.avail_out === 0 || strm.avail_in === 0 && (_mode === Z_FINISH || _mode === Z_SYNC_FLUSH)) {
              if (this.options.to === "string") {
                this.onData(strings.buf2binstring(utils.shrinkBuf(strm.output, strm.next_out)));
              } else {
                this.onData(utils.shrinkBuf(strm.output, strm.next_out));
              }
            }
          } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== Z_STREAM_END);
          if (_mode === Z_FINISH) {
            status = zlib_deflate.deflateEnd(this.strm);
            this.onEnd(status);
            this.ended = true;
            return status === Z_OK;
          }
          if (_mode === Z_SYNC_FLUSH) {
            this.onEnd(Z_OK);
            strm.avail_out = 0;
            return true;
          }
          return true;
        };
        Deflate.prototype.onData = function(chunk) {
          this.chunks.push(chunk);
        };
        Deflate.prototype.onEnd = function(status) {
          if (status === Z_OK) {
            if (this.options.to === "string") {
              this.result = this.chunks.join("");
            } else {
              this.result = utils.flattenChunks(this.chunks);
            }
          }
          this.chunks = [];
          this.err = status;
          this.msg = this.strm.msg;
        };
        function deflate(input, options) {
          var deflator = new Deflate(options);
          deflator.push(input, true);
          if (deflator.err) {
            throw deflator.msg || msg[deflator.err];
          }
          return deflator.result;
        }
        function deflateRaw(input, options) {
          options = options || {};
          options.raw = true;
          return deflate(input, options);
        }
        function gzip(input, options) {
          options = options || {};
          options.gzip = true;
          return deflate(input, options);
        }
        exports3.Deflate = Deflate;
        exports3.deflate = deflate;
        exports3.deflateRaw = deflateRaw;
        exports3.gzip = gzip;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(require2, module3, exports3) {
        "use strict";
        var zlib_inflate = require2("./zlib/inflate");
        var utils = require2("./utils/common");
        var strings = require2("./utils/strings");
        var c = require2("./zlib/constants");
        var msg = require2("./zlib/messages");
        var ZStream = require2("./zlib/zstream");
        var GZheader = require2("./zlib/gzheader");
        var toString = Object.prototype.toString;
        function Inflate(options) {
          if (!(this instanceof Inflate)) return new Inflate(options);
          this.options = utils.assign({
            chunkSize: 16384,
            windowBits: 0,
            to: ""
          }, options || {});
          var opt = this.options;
          if (opt.raw && opt.windowBits >= 0 && opt.windowBits < 16) {
            opt.windowBits = -opt.windowBits;
            if (opt.windowBits === 0) {
              opt.windowBits = -15;
            }
          }
          if (opt.windowBits >= 0 && opt.windowBits < 16 && !(options && options.windowBits)) {
            opt.windowBits += 32;
          }
          if (opt.windowBits > 15 && opt.windowBits < 48) {
            if ((opt.windowBits & 15) === 0) {
              opt.windowBits |= 15;
            }
          }
          this.err = 0;
          this.msg = "";
          this.ended = false;
          this.chunks = [];
          this.strm = new ZStream();
          this.strm.avail_out = 0;
          var status = zlib_inflate.inflateInit2(
            this.strm,
            opt.windowBits
          );
          if (status !== c.Z_OK) {
            throw new Error(msg[status]);
          }
          this.header = new GZheader();
          zlib_inflate.inflateGetHeader(this.strm, this.header);
        }
        Inflate.prototype.push = function(data, mode) {
          var strm = this.strm;
          var chunkSize = this.options.chunkSize;
          var dictionary = this.options.dictionary;
          var status, _mode;
          var next_out_utf8, tail, utf8str;
          var dict;
          var allowBufError = false;
          if (this.ended) {
            return false;
          }
          _mode = mode === ~~mode ? mode : mode === true ? c.Z_FINISH : c.Z_NO_FLUSH;
          if (typeof data === "string") {
            strm.input = strings.binstring2buf(data);
          } else if (toString.call(data) === "[object ArrayBuffer]") {
            strm.input = new Uint8Array(data);
          } else {
            strm.input = data;
          }
          strm.next_in = 0;
          strm.avail_in = strm.input.length;
          do {
            if (strm.avail_out === 0) {
              strm.output = new utils.Buf8(chunkSize);
              strm.next_out = 0;
              strm.avail_out = chunkSize;
            }
            status = zlib_inflate.inflate(strm, c.Z_NO_FLUSH);
            if (status === c.Z_NEED_DICT && dictionary) {
              if (typeof dictionary === "string") {
                dict = strings.string2buf(dictionary);
              } else if (toString.call(dictionary) === "[object ArrayBuffer]") {
                dict = new Uint8Array(dictionary);
              } else {
                dict = dictionary;
              }
              status = zlib_inflate.inflateSetDictionary(this.strm, dict);
            }
            if (status === c.Z_BUF_ERROR && allowBufError === true) {
              status = c.Z_OK;
              allowBufError = false;
            }
            if (status !== c.Z_STREAM_END && status !== c.Z_OK) {
              this.onEnd(status);
              this.ended = true;
              return false;
            }
            if (strm.next_out) {
              if (strm.avail_out === 0 || status === c.Z_STREAM_END || strm.avail_in === 0 && (_mode === c.Z_FINISH || _mode === c.Z_SYNC_FLUSH)) {
                if (this.options.to === "string") {
                  next_out_utf8 = strings.utf8border(strm.output, strm.next_out);
                  tail = strm.next_out - next_out_utf8;
                  utf8str = strings.buf2string(strm.output, next_out_utf8);
                  strm.next_out = tail;
                  strm.avail_out = chunkSize - tail;
                  if (tail) {
                    utils.arraySet(strm.output, strm.output, next_out_utf8, tail, 0);
                  }
                  this.onData(utf8str);
                } else {
                  this.onData(utils.shrinkBuf(strm.output, strm.next_out));
                }
              }
            }
            if (strm.avail_in === 0 && strm.avail_out === 0) {
              allowBufError = true;
            }
          } while ((strm.avail_in > 0 || strm.avail_out === 0) && status !== c.Z_STREAM_END);
          if (status === c.Z_STREAM_END) {
            _mode = c.Z_FINISH;
          }
          if (_mode === c.Z_FINISH) {
            status = zlib_inflate.inflateEnd(this.strm);
            this.onEnd(status);
            this.ended = true;
            return status === c.Z_OK;
          }
          if (_mode === c.Z_SYNC_FLUSH) {
            this.onEnd(c.Z_OK);
            strm.avail_out = 0;
            return true;
          }
          return true;
        };
        Inflate.prototype.onData = function(chunk) {
          this.chunks.push(chunk);
        };
        Inflate.prototype.onEnd = function(status) {
          if (status === c.Z_OK) {
            if (this.options.to === "string") {
              this.result = this.chunks.join("");
            } else {
              this.result = utils.flattenChunks(this.chunks);
            }
          }
          this.chunks = [];
          this.err = status;
          this.msg = this.strm.msg;
        };
        function inflate(input, options) {
          var inflator = new Inflate(options);
          inflator.push(input, true);
          if (inflator.err) {
            throw inflator.msg || msg[inflator.err];
          }
          return inflator.result;
        }
        function inflateRaw(input, options) {
          options = options || {};
          options.raw = true;
          return inflate(input, options);
        }
        exports3.Inflate = Inflate;
        exports3.inflate = inflate;
        exports3.inflateRaw = inflateRaw;
        exports3.ungzip = inflate;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(require2, module3, exports3) {
        "use strict";
        var TYPED_OK = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
        exports3.assign = function(obj) {
          var sources = Array.prototype.slice.call(arguments, 1);
          while (sources.length) {
            var source = sources.shift();
            if (!source) {
              continue;
            }
            if (typeof source !== "object") {
              throw new TypeError(source + "must be non-object");
            }
            for (var p in source) {
              if (source.hasOwnProperty(p)) {
                obj[p] = source[p];
              }
            }
          }
          return obj;
        };
        exports3.shrinkBuf = function(buf, size) {
          if (buf.length === size) {
            return buf;
          }
          if (buf.subarray) {
            return buf.subarray(0, size);
          }
          buf.length = size;
          return buf;
        };
        var fnTyped = {
          arraySet: function(dest, src, src_offs, len, dest_offs) {
            if (src.subarray && dest.subarray) {
              dest.set(src.subarray(src_offs, src_offs + len), dest_offs);
              return;
            }
            for (var i = 0; i < len; i++) {
              dest[dest_offs + i] = src[src_offs + i];
            }
          },
          // Join array of chunks to single array.
          flattenChunks: function(chunks) {
            var i, l, len, pos, chunk, result;
            len = 0;
            for (i = 0, l = chunks.length; i < l; i++) {
              len += chunks[i].length;
            }
            result = new Uint8Array(len);
            pos = 0;
            for (i = 0, l = chunks.length; i < l; i++) {
              chunk = chunks[i];
              result.set(chunk, pos);
              pos += chunk.length;
            }
            return result;
          }
        };
        var fnUntyped = {
          arraySet: function(dest, src, src_offs, len, dest_offs) {
            for (var i = 0; i < len; i++) {
              dest[dest_offs + i] = src[src_offs + i];
            }
          },
          // Join array of chunks to single array.
          flattenChunks: function(chunks) {
            return [].concat.apply([], chunks);
          }
        };
        exports3.setTyped = function(on) {
          if (on) {
            exports3.Buf8 = Uint8Array;
            exports3.Buf16 = Uint16Array;
            exports3.Buf32 = Int32Array;
            exports3.assign(exports3, fnTyped);
          } else {
            exports3.Buf8 = Array;
            exports3.Buf16 = Array;
            exports3.Buf32 = Array;
            exports3.assign(exports3, fnUntyped);
          }
        };
        exports3.setTyped(TYPED_OK);
      }, {}], 42: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("./common");
        var STR_APPLY_OK = true;
        var STR_APPLY_UIA_OK = true;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch (__) {
          STR_APPLY_OK = false;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (__) {
          STR_APPLY_UIA_OK = false;
        }
        var _utf8len = new utils.Buf8(256);
        for (var q = 0; q < 256; q++) {
          _utf8len[q] = q >= 252 ? 6 : q >= 248 ? 5 : q >= 240 ? 4 : q >= 224 ? 3 : q >= 192 ? 2 : 1;
        }
        _utf8len[254] = _utf8len[254] = 1;
        exports3.string2buf = function(str) {
          var buf, c, c2, m_pos, i, str_len = str.length, buf_len = 0;
          for (m_pos = 0; m_pos < str_len; m_pos++) {
            c = str.charCodeAt(m_pos);
            if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
              c2 = str.charCodeAt(m_pos + 1);
              if ((c2 & 64512) === 56320) {
                c = 65536 + (c - 55296 << 10) + (c2 - 56320);
                m_pos++;
              }
            }
            buf_len += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
          }
          buf = new utils.Buf8(buf_len);
          for (i = 0, m_pos = 0; i < buf_len; m_pos++) {
            c = str.charCodeAt(m_pos);
            if ((c & 64512) === 55296 && m_pos + 1 < str_len) {
              c2 = str.charCodeAt(m_pos + 1);
              if ((c2 & 64512) === 56320) {
                c = 65536 + (c - 55296 << 10) + (c2 - 56320);
                m_pos++;
              }
            }
            if (c < 128) {
              buf[i++] = c;
            } else if (c < 2048) {
              buf[i++] = 192 | c >>> 6;
              buf[i++] = 128 | c & 63;
            } else if (c < 65536) {
              buf[i++] = 224 | c >>> 12;
              buf[i++] = 128 | c >>> 6 & 63;
              buf[i++] = 128 | c & 63;
            } else {
              buf[i++] = 240 | c >>> 18;
              buf[i++] = 128 | c >>> 12 & 63;
              buf[i++] = 128 | c >>> 6 & 63;
              buf[i++] = 128 | c & 63;
            }
          }
          return buf;
        };
        function buf2binstring(buf, len) {
          if (len < 65537) {
            if (buf.subarray && STR_APPLY_UIA_OK || !buf.subarray && STR_APPLY_OK) {
              return String.fromCharCode.apply(null, utils.shrinkBuf(buf, len));
            }
          }
          var result = "";
          for (var i = 0; i < len; i++) {
            result += String.fromCharCode(buf[i]);
          }
          return result;
        }
        exports3.buf2binstring = function(buf) {
          return buf2binstring(buf, buf.length);
        };
        exports3.binstring2buf = function(str) {
          var buf = new utils.Buf8(str.length);
          for (var i = 0, len = buf.length; i < len; i++) {
            buf[i] = str.charCodeAt(i);
          }
          return buf;
        };
        exports3.buf2string = function(buf, max) {
          var i, out, c, c_len;
          var len = max || buf.length;
          var utf16buf = new Array(len * 2);
          for (out = 0, i = 0; i < len; ) {
            c = buf[i++];
            if (c < 128) {
              utf16buf[out++] = c;
              continue;
            }
            c_len = _utf8len[c];
            if (c_len > 4) {
              utf16buf[out++] = 65533;
              i += c_len - 1;
              continue;
            }
            c &= c_len === 2 ? 31 : c_len === 3 ? 15 : 7;
            while (c_len > 1 && i < len) {
              c = c << 6 | buf[i++] & 63;
              c_len--;
            }
            if (c_len > 1) {
              utf16buf[out++] = 65533;
              continue;
            }
            if (c < 65536) {
              utf16buf[out++] = c;
            } else {
              c -= 65536;
              utf16buf[out++] = 55296 | c >> 10 & 1023;
              utf16buf[out++] = 56320 | c & 1023;
            }
          }
          return buf2binstring(utf16buf, out);
        };
        exports3.utf8border = function(buf, max) {
          var pos;
          max = max || buf.length;
          if (max > buf.length) {
            max = buf.length;
          }
          pos = max - 1;
          while (pos >= 0 && (buf[pos] & 192) === 128) {
            pos--;
          }
          if (pos < 0) {
            return max;
          }
          if (pos === 0) {
            return max;
          }
          return pos + _utf8len[buf[pos]] > max ? pos : max;
        };
      }, { "./common": 41 }], 43: [function(require2, module3, exports3) {
        "use strict";
        function adler32(adler, buf, len, pos) {
          var s1 = adler & 65535 | 0, s2 = adler >>> 16 & 65535 | 0, n = 0;
          while (len !== 0) {
            n = len > 2e3 ? 2e3 : len;
            len -= n;
            do {
              s1 = s1 + buf[pos++] | 0;
              s2 = s2 + s1 | 0;
            } while (--n);
            s1 %= 65521;
            s2 %= 65521;
          }
          return s1 | s2 << 16 | 0;
        }
        module3.exports = adler32;
      }, {}], 44: [function(require2, module3, exports3) {
        "use strict";
        module3.exports = {
          /* Allowed flush values; see deflate() and inflate() below for details */
          Z_NO_FLUSH: 0,
          Z_PARTIAL_FLUSH: 1,
          Z_SYNC_FLUSH: 2,
          Z_FULL_FLUSH: 3,
          Z_FINISH: 4,
          Z_BLOCK: 5,
          Z_TREES: 6,
          /* Return codes for the compression/decompression functions. Negative values
          * are errors, positive values are used for special but normal events.
          */
          Z_OK: 0,
          Z_STREAM_END: 1,
          Z_NEED_DICT: 2,
          Z_ERRNO: -1,
          Z_STREAM_ERROR: -2,
          Z_DATA_ERROR: -3,
          //Z_MEM_ERROR:     -4,
          Z_BUF_ERROR: -5,
          //Z_VERSION_ERROR: -6,
          /* compression levels */
          Z_NO_COMPRESSION: 0,
          Z_BEST_SPEED: 1,
          Z_BEST_COMPRESSION: 9,
          Z_DEFAULT_COMPRESSION: -1,
          Z_FILTERED: 1,
          Z_HUFFMAN_ONLY: 2,
          Z_RLE: 3,
          Z_FIXED: 4,
          Z_DEFAULT_STRATEGY: 0,
          /* Possible values of the data_type field (though see inflate()) */
          Z_BINARY: 0,
          Z_TEXT: 1,
          //Z_ASCII:                1, // = Z_TEXT (deprecated)
          Z_UNKNOWN: 2,
          /* The deflate compression method */
          Z_DEFLATED: 8
          //Z_NULL:                 null // Use -1 or null inline, depending on var type
        };
      }, {}], 45: [function(require2, module3, exports3) {
        "use strict";
        function makeTable() {
          var c, table = [];
          for (var n = 0; n < 256; n++) {
            c = n;
            for (var k = 0; k < 8; k++) {
              c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
            }
            table[n] = c;
          }
          return table;
        }
        var crcTable = makeTable();
        function crc32(crc, buf, len, pos) {
          var t = crcTable, end = pos + len;
          crc ^= -1;
          for (var i = pos; i < end; i++) {
            crc = crc >>> 8 ^ t[(crc ^ buf[i]) & 255];
          }
          return crc ^ -1;
        }
        module3.exports = crc32;
      }, {}], 46: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils/common");
        var trees = require2("./trees");
        var adler32 = require2("./adler32");
        var crc32 = require2("./crc32");
        var msg = require2("./messages");
        var Z_NO_FLUSH = 0;
        var Z_PARTIAL_FLUSH = 1;
        var Z_FULL_FLUSH = 3;
        var Z_FINISH = 4;
        var Z_BLOCK = 5;
        var Z_OK = 0;
        var Z_STREAM_END = 1;
        var Z_STREAM_ERROR = -2;
        var Z_DATA_ERROR = -3;
        var Z_BUF_ERROR = -5;
        var Z_DEFAULT_COMPRESSION = -1;
        var Z_FILTERED = 1;
        var Z_HUFFMAN_ONLY = 2;
        var Z_RLE = 3;
        var Z_FIXED = 4;
        var Z_DEFAULT_STRATEGY = 0;
        var Z_UNKNOWN = 2;
        var Z_DEFLATED = 8;
        var MAX_MEM_LEVEL = 9;
        var MAX_WBITS = 15;
        var DEF_MEM_LEVEL = 8;
        var LENGTH_CODES = 29;
        var LITERALS = 256;
        var L_CODES = LITERALS + 1 + LENGTH_CODES;
        var D_CODES = 30;
        var BL_CODES = 19;
        var HEAP_SIZE = 2 * L_CODES + 1;
        var MAX_BITS = 15;
        var MIN_MATCH = 3;
        var MAX_MATCH = 258;
        var MIN_LOOKAHEAD = MAX_MATCH + MIN_MATCH + 1;
        var PRESET_DICT = 32;
        var INIT_STATE = 42;
        var EXTRA_STATE = 69;
        var NAME_STATE = 73;
        var COMMENT_STATE = 91;
        var HCRC_STATE = 103;
        var BUSY_STATE = 113;
        var FINISH_STATE = 666;
        var BS_NEED_MORE = 1;
        var BS_BLOCK_DONE = 2;
        var BS_FINISH_STARTED = 3;
        var BS_FINISH_DONE = 4;
        var OS_CODE = 3;
        function err(strm, errorCode) {
          strm.msg = msg[errorCode];
          return errorCode;
        }
        function rank(f) {
          return (f << 1) - (f > 4 ? 9 : 0);
        }
        function zero(buf) {
          var len = buf.length;
          while (--len >= 0) {
            buf[len] = 0;
          }
        }
        function flush_pending(strm) {
          var s = strm.state;
          var len = s.pending;
          if (len > strm.avail_out) {
            len = strm.avail_out;
          }
          if (len === 0) {
            return;
          }
          utils.arraySet(strm.output, s.pending_buf, s.pending_out, len, strm.next_out);
          strm.next_out += len;
          s.pending_out += len;
          strm.total_out += len;
          strm.avail_out -= len;
          s.pending -= len;
          if (s.pending === 0) {
            s.pending_out = 0;
          }
        }
        function flush_block_only(s, last) {
          trees._tr_flush_block(s, s.block_start >= 0 ? s.block_start : -1, s.strstart - s.block_start, last);
          s.block_start = s.strstart;
          flush_pending(s.strm);
        }
        function put_byte(s, b) {
          s.pending_buf[s.pending++] = b;
        }
        function putShortMSB(s, b) {
          s.pending_buf[s.pending++] = b >>> 8 & 255;
          s.pending_buf[s.pending++] = b & 255;
        }
        function read_buf(strm, buf, start, size) {
          var len = strm.avail_in;
          if (len > size) {
            len = size;
          }
          if (len === 0) {
            return 0;
          }
          strm.avail_in -= len;
          utils.arraySet(buf, strm.input, strm.next_in, len, start);
          if (strm.state.wrap === 1) {
            strm.adler = adler32(strm.adler, buf, len, start);
          } else if (strm.state.wrap === 2) {
            strm.adler = crc32(strm.adler, buf, len, start);
          }
          strm.next_in += len;
          strm.total_in += len;
          return len;
        }
        function longest_match(s, cur_match) {
          var chain_length = s.max_chain_length;
          var scan = s.strstart;
          var match;
          var len;
          var best_len = s.prev_length;
          var nice_match = s.nice_match;
          var limit = s.strstart > s.w_size - MIN_LOOKAHEAD ? s.strstart - (s.w_size - MIN_LOOKAHEAD) : 0;
          var _win = s.window;
          var wmask = s.w_mask;
          var prev = s.prev;
          var strend = s.strstart + MAX_MATCH;
          var scan_end1 = _win[scan + best_len - 1];
          var scan_end = _win[scan + best_len];
          if (s.prev_length >= s.good_match) {
            chain_length >>= 2;
          }
          if (nice_match > s.lookahead) {
            nice_match = s.lookahead;
          }
          do {
            match = cur_match;
            if (_win[match + best_len] !== scan_end || _win[match + best_len - 1] !== scan_end1 || _win[match] !== _win[scan] || _win[++match] !== _win[scan + 1]) {
              continue;
            }
            scan += 2;
            match++;
            do {
            } while (_win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && _win[++scan] === _win[++match] && scan < strend);
            len = MAX_MATCH - (strend - scan);
            scan = strend - MAX_MATCH;
            if (len > best_len) {
              s.match_start = cur_match;
              best_len = len;
              if (len >= nice_match) {
                break;
              }
              scan_end1 = _win[scan + best_len - 1];
              scan_end = _win[scan + best_len];
            }
          } while ((cur_match = prev[cur_match & wmask]) > limit && --chain_length !== 0);
          if (best_len <= s.lookahead) {
            return best_len;
          }
          return s.lookahead;
        }
        function fill_window(s) {
          var _w_size = s.w_size;
          var p, n, m, more, str;
          do {
            more = s.window_size - s.lookahead - s.strstart;
            if (s.strstart >= _w_size + (_w_size - MIN_LOOKAHEAD)) {
              utils.arraySet(s.window, s.window, _w_size, _w_size, 0);
              s.match_start -= _w_size;
              s.strstart -= _w_size;
              s.block_start -= _w_size;
              n = s.hash_size;
              p = n;
              do {
                m = s.head[--p];
                s.head[p] = m >= _w_size ? m - _w_size : 0;
              } while (--n);
              n = _w_size;
              p = n;
              do {
                m = s.prev[--p];
                s.prev[p] = m >= _w_size ? m - _w_size : 0;
              } while (--n);
              more += _w_size;
            }
            if (s.strm.avail_in === 0) {
              break;
            }
            n = read_buf(s.strm, s.window, s.strstart + s.lookahead, more);
            s.lookahead += n;
            if (s.lookahead + s.insert >= MIN_MATCH) {
              str = s.strstart - s.insert;
              s.ins_h = s.window[str];
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + 1]) & s.hash_mask;
              while (s.insert) {
                s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
                s.prev[str & s.w_mask] = s.head[s.ins_h];
                s.head[s.ins_h] = str;
                str++;
                s.insert--;
                if (s.lookahead + s.insert < MIN_MATCH) {
                  break;
                }
              }
            }
          } while (s.lookahead < MIN_LOOKAHEAD && s.strm.avail_in !== 0);
        }
        function deflate_stored(s, flush) {
          var max_block_size = 65535;
          if (max_block_size > s.pending_buf_size - 5) {
            max_block_size = s.pending_buf_size - 5;
          }
          for (; ; ) {
            if (s.lookahead <= 1) {
              fill_window(s);
              if (s.lookahead === 0 && flush === Z_NO_FLUSH) {
                return BS_NEED_MORE;
              }
              if (s.lookahead === 0) {
                break;
              }
            }
            s.strstart += s.lookahead;
            s.lookahead = 0;
            var max_start = s.block_start + max_block_size;
            if (s.strstart === 0 || s.strstart >= max_start) {
              s.lookahead = s.strstart - max_start;
              s.strstart = max_start;
              flush_block_only(s, false);
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            }
            if (s.strstart - s.block_start >= s.w_size - MIN_LOOKAHEAD) {
              flush_block_only(s, false);
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            }
          }
          s.insert = 0;
          if (flush === Z_FINISH) {
            flush_block_only(s, true);
            if (s.strm.avail_out === 0) {
              return BS_FINISH_STARTED;
            }
            return BS_FINISH_DONE;
          }
          if (s.strstart > s.block_start) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
          return BS_NEED_MORE;
        }
        function deflate_fast(s, flush) {
          var hash_head;
          var bflush;
          for (; ; ) {
            if (s.lookahead < MIN_LOOKAHEAD) {
              fill_window(s);
              if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
                return BS_NEED_MORE;
              }
              if (s.lookahead === 0) {
                break;
              }
            }
            hash_head = 0;
            if (s.lookahead >= MIN_MATCH) {
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
              hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
              s.head[s.ins_h] = s.strstart;
            }
            if (hash_head !== 0 && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
              s.match_length = longest_match(s, hash_head);
            }
            if (s.match_length >= MIN_MATCH) {
              bflush = trees._tr_tally(s, s.strstart - s.match_start, s.match_length - MIN_MATCH);
              s.lookahead -= s.match_length;
              if (s.match_length <= s.max_lazy_match && s.lookahead >= MIN_MATCH) {
                s.match_length--;
                do {
                  s.strstart++;
                  s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
                  hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
                  s.head[s.ins_h] = s.strstart;
                } while (--s.match_length !== 0);
                s.strstart++;
              } else {
                s.strstart += s.match_length;
                s.match_length = 0;
                s.ins_h = s.window[s.strstart];
                s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + 1]) & s.hash_mask;
              }
            } else {
              bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
              s.lookahead--;
              s.strstart++;
            }
            if (bflush) {
              flush_block_only(s, false);
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            }
          }
          s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
          if (flush === Z_FINISH) {
            flush_block_only(s, true);
            if (s.strm.avail_out === 0) {
              return BS_FINISH_STARTED;
            }
            return BS_FINISH_DONE;
          }
          if (s.last_lit) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
          return BS_BLOCK_DONE;
        }
        function deflate_slow(s, flush) {
          var hash_head;
          var bflush;
          var max_insert;
          for (; ; ) {
            if (s.lookahead < MIN_LOOKAHEAD) {
              fill_window(s);
              if (s.lookahead < MIN_LOOKAHEAD && flush === Z_NO_FLUSH) {
                return BS_NEED_MORE;
              }
              if (s.lookahead === 0) {
                break;
              }
            }
            hash_head = 0;
            if (s.lookahead >= MIN_MATCH) {
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
              hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
              s.head[s.ins_h] = s.strstart;
            }
            s.prev_length = s.match_length;
            s.prev_match = s.match_start;
            s.match_length = MIN_MATCH - 1;
            if (hash_head !== 0 && s.prev_length < s.max_lazy_match && s.strstart - hash_head <= s.w_size - MIN_LOOKAHEAD) {
              s.match_length = longest_match(s, hash_head);
              if (s.match_length <= 5 && (s.strategy === Z_FILTERED || s.match_length === MIN_MATCH && s.strstart - s.match_start > 4096)) {
                s.match_length = MIN_MATCH - 1;
              }
            }
            if (s.prev_length >= MIN_MATCH && s.match_length <= s.prev_length) {
              max_insert = s.strstart + s.lookahead - MIN_MATCH;
              bflush = trees._tr_tally(s, s.strstart - 1 - s.prev_match, s.prev_length - MIN_MATCH);
              s.lookahead -= s.prev_length - 1;
              s.prev_length -= 2;
              do {
                if (++s.strstart <= max_insert) {
                  s.ins_h = (s.ins_h << s.hash_shift ^ s.window[s.strstart + MIN_MATCH - 1]) & s.hash_mask;
                  hash_head = s.prev[s.strstart & s.w_mask] = s.head[s.ins_h];
                  s.head[s.ins_h] = s.strstart;
                }
              } while (--s.prev_length !== 0);
              s.match_available = 0;
              s.match_length = MIN_MATCH - 1;
              s.strstart++;
              if (bflush) {
                flush_block_only(s, false);
                if (s.strm.avail_out === 0) {
                  return BS_NEED_MORE;
                }
              }
            } else if (s.match_available) {
              bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
              if (bflush) {
                flush_block_only(s, false);
              }
              s.strstart++;
              s.lookahead--;
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            } else {
              s.match_available = 1;
              s.strstart++;
              s.lookahead--;
            }
          }
          if (s.match_available) {
            bflush = trees._tr_tally(s, 0, s.window[s.strstart - 1]);
            s.match_available = 0;
          }
          s.insert = s.strstart < MIN_MATCH - 1 ? s.strstart : MIN_MATCH - 1;
          if (flush === Z_FINISH) {
            flush_block_only(s, true);
            if (s.strm.avail_out === 0) {
              return BS_FINISH_STARTED;
            }
            return BS_FINISH_DONE;
          }
          if (s.last_lit) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
          return BS_BLOCK_DONE;
        }
        function deflate_rle(s, flush) {
          var bflush;
          var prev;
          var scan, strend;
          var _win = s.window;
          for (; ; ) {
            if (s.lookahead <= MAX_MATCH) {
              fill_window(s);
              if (s.lookahead <= MAX_MATCH && flush === Z_NO_FLUSH) {
                return BS_NEED_MORE;
              }
              if (s.lookahead === 0) {
                break;
              }
            }
            s.match_length = 0;
            if (s.lookahead >= MIN_MATCH && s.strstart > 0) {
              scan = s.strstart - 1;
              prev = _win[scan];
              if (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan]) {
                strend = s.strstart + MAX_MATCH;
                do {
                } while (prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && prev === _win[++scan] && scan < strend);
                s.match_length = MAX_MATCH - (strend - scan);
                if (s.match_length > s.lookahead) {
                  s.match_length = s.lookahead;
                }
              }
            }
            if (s.match_length >= MIN_MATCH) {
              bflush = trees._tr_tally(s, 1, s.match_length - MIN_MATCH);
              s.lookahead -= s.match_length;
              s.strstart += s.match_length;
              s.match_length = 0;
            } else {
              bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
              s.lookahead--;
              s.strstart++;
            }
            if (bflush) {
              flush_block_only(s, false);
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            }
          }
          s.insert = 0;
          if (flush === Z_FINISH) {
            flush_block_only(s, true);
            if (s.strm.avail_out === 0) {
              return BS_FINISH_STARTED;
            }
            return BS_FINISH_DONE;
          }
          if (s.last_lit) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
          return BS_BLOCK_DONE;
        }
        function deflate_huff(s, flush) {
          var bflush;
          for (; ; ) {
            if (s.lookahead === 0) {
              fill_window(s);
              if (s.lookahead === 0) {
                if (flush === Z_NO_FLUSH) {
                  return BS_NEED_MORE;
                }
                break;
              }
            }
            s.match_length = 0;
            bflush = trees._tr_tally(s, 0, s.window[s.strstart]);
            s.lookahead--;
            s.strstart++;
            if (bflush) {
              flush_block_only(s, false);
              if (s.strm.avail_out === 0) {
                return BS_NEED_MORE;
              }
            }
          }
          s.insert = 0;
          if (flush === Z_FINISH) {
            flush_block_only(s, true);
            if (s.strm.avail_out === 0) {
              return BS_FINISH_STARTED;
            }
            return BS_FINISH_DONE;
          }
          if (s.last_lit) {
            flush_block_only(s, false);
            if (s.strm.avail_out === 0) {
              return BS_NEED_MORE;
            }
          }
          return BS_BLOCK_DONE;
        }
        function Config(good_length, max_lazy, nice_length, max_chain, func) {
          this.good_length = good_length;
          this.max_lazy = max_lazy;
          this.nice_length = nice_length;
          this.max_chain = max_chain;
          this.func = func;
        }
        var configuration_table;
        configuration_table = [
          /*      good lazy nice chain */
          new Config(0, 0, 0, 0, deflate_stored),
          /* 0 store only */
          new Config(4, 4, 8, 4, deflate_fast),
          /* 1 max speed, no lazy matches */
          new Config(4, 5, 16, 8, deflate_fast),
          /* 2 */
          new Config(4, 6, 32, 32, deflate_fast),
          /* 3 */
          new Config(4, 4, 16, 16, deflate_slow),
          /* 4 lazy matches */
          new Config(8, 16, 32, 32, deflate_slow),
          /* 5 */
          new Config(8, 16, 128, 128, deflate_slow),
          /* 6 */
          new Config(8, 32, 128, 256, deflate_slow),
          /* 7 */
          new Config(32, 128, 258, 1024, deflate_slow),
          /* 8 */
          new Config(32, 258, 258, 4096, deflate_slow)
          /* 9 max compression */
        ];
        function lm_init(s) {
          s.window_size = 2 * s.w_size;
          zero(s.head);
          s.max_lazy_match = configuration_table[s.level].max_lazy;
          s.good_match = configuration_table[s.level].good_length;
          s.nice_match = configuration_table[s.level].nice_length;
          s.max_chain_length = configuration_table[s.level].max_chain;
          s.strstart = 0;
          s.block_start = 0;
          s.lookahead = 0;
          s.insert = 0;
          s.match_length = s.prev_length = MIN_MATCH - 1;
          s.match_available = 0;
          s.ins_h = 0;
        }
        function DeflateState() {
          this.strm = null;
          this.status = 0;
          this.pending_buf = null;
          this.pending_buf_size = 0;
          this.pending_out = 0;
          this.pending = 0;
          this.wrap = 0;
          this.gzhead = null;
          this.gzindex = 0;
          this.method = Z_DEFLATED;
          this.last_flush = -1;
          this.w_size = 0;
          this.w_bits = 0;
          this.w_mask = 0;
          this.window = null;
          this.window_size = 0;
          this.prev = null;
          this.head = null;
          this.ins_h = 0;
          this.hash_size = 0;
          this.hash_bits = 0;
          this.hash_mask = 0;
          this.hash_shift = 0;
          this.block_start = 0;
          this.match_length = 0;
          this.prev_match = 0;
          this.match_available = 0;
          this.strstart = 0;
          this.match_start = 0;
          this.lookahead = 0;
          this.prev_length = 0;
          this.max_chain_length = 0;
          this.max_lazy_match = 0;
          this.level = 0;
          this.strategy = 0;
          this.good_match = 0;
          this.nice_match = 0;
          this.dyn_ltree = new utils.Buf16(HEAP_SIZE * 2);
          this.dyn_dtree = new utils.Buf16((2 * D_CODES + 1) * 2);
          this.bl_tree = new utils.Buf16((2 * BL_CODES + 1) * 2);
          zero(this.dyn_ltree);
          zero(this.dyn_dtree);
          zero(this.bl_tree);
          this.l_desc = null;
          this.d_desc = null;
          this.bl_desc = null;
          this.bl_count = new utils.Buf16(MAX_BITS + 1);
          this.heap = new utils.Buf16(2 * L_CODES + 1);
          zero(this.heap);
          this.heap_len = 0;
          this.heap_max = 0;
          this.depth = new utils.Buf16(2 * L_CODES + 1);
          zero(this.depth);
          this.l_buf = 0;
          this.lit_bufsize = 0;
          this.last_lit = 0;
          this.d_buf = 0;
          this.opt_len = 0;
          this.static_len = 0;
          this.matches = 0;
          this.insert = 0;
          this.bi_buf = 0;
          this.bi_valid = 0;
        }
        function deflateResetKeep(strm) {
          var s;
          if (!strm || !strm.state) {
            return err(strm, Z_STREAM_ERROR);
          }
          strm.total_in = strm.total_out = 0;
          strm.data_type = Z_UNKNOWN;
          s = strm.state;
          s.pending = 0;
          s.pending_out = 0;
          if (s.wrap < 0) {
            s.wrap = -s.wrap;
          }
          s.status = s.wrap ? INIT_STATE : BUSY_STATE;
          strm.adler = s.wrap === 2 ? 0 : 1;
          s.last_flush = Z_NO_FLUSH;
          trees._tr_init(s);
          return Z_OK;
        }
        function deflateReset(strm) {
          var ret = deflateResetKeep(strm);
          if (ret === Z_OK) {
            lm_init(strm.state);
          }
          return ret;
        }
        function deflateSetHeader(strm, head) {
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          if (strm.state.wrap !== 2) {
            return Z_STREAM_ERROR;
          }
          strm.state.gzhead = head;
          return Z_OK;
        }
        function deflateInit2(strm, level, method, windowBits, memLevel, strategy) {
          if (!strm) {
            return Z_STREAM_ERROR;
          }
          var wrap = 1;
          if (level === Z_DEFAULT_COMPRESSION) {
            level = 6;
          }
          if (windowBits < 0) {
            wrap = 0;
            windowBits = -windowBits;
          } else if (windowBits > 15) {
            wrap = 2;
            windowBits -= 16;
          }
          if (memLevel < 1 || memLevel > MAX_MEM_LEVEL || method !== Z_DEFLATED || windowBits < 8 || windowBits > 15 || level < 0 || level > 9 || strategy < 0 || strategy > Z_FIXED) {
            return err(strm, Z_STREAM_ERROR);
          }
          if (windowBits === 8) {
            windowBits = 9;
          }
          var s = new DeflateState();
          strm.state = s;
          s.strm = strm;
          s.wrap = wrap;
          s.gzhead = null;
          s.w_bits = windowBits;
          s.w_size = 1 << s.w_bits;
          s.w_mask = s.w_size - 1;
          s.hash_bits = memLevel + 7;
          s.hash_size = 1 << s.hash_bits;
          s.hash_mask = s.hash_size - 1;
          s.hash_shift = ~~((s.hash_bits + MIN_MATCH - 1) / MIN_MATCH);
          s.window = new utils.Buf8(s.w_size * 2);
          s.head = new utils.Buf16(s.hash_size);
          s.prev = new utils.Buf16(s.w_size);
          s.lit_bufsize = 1 << memLevel + 6;
          s.pending_buf_size = s.lit_bufsize * 4;
          s.pending_buf = new utils.Buf8(s.pending_buf_size);
          s.d_buf = 1 * s.lit_bufsize;
          s.l_buf = (1 + 2) * s.lit_bufsize;
          s.level = level;
          s.strategy = strategy;
          s.method = method;
          return deflateReset(strm);
        }
        function deflateInit(strm, level) {
          return deflateInit2(strm, level, Z_DEFLATED, MAX_WBITS, DEF_MEM_LEVEL, Z_DEFAULT_STRATEGY);
        }
        function deflate(strm, flush) {
          var old_flush, s;
          var beg, val;
          if (!strm || !strm.state || flush > Z_BLOCK || flush < 0) {
            return strm ? err(strm, Z_STREAM_ERROR) : Z_STREAM_ERROR;
          }
          s = strm.state;
          if (!strm.output || !strm.input && strm.avail_in !== 0 || s.status === FINISH_STATE && flush !== Z_FINISH) {
            return err(strm, strm.avail_out === 0 ? Z_BUF_ERROR : Z_STREAM_ERROR);
          }
          s.strm = strm;
          old_flush = s.last_flush;
          s.last_flush = flush;
          if (s.status === INIT_STATE) {
            if (s.wrap === 2) {
              strm.adler = 0;
              put_byte(s, 31);
              put_byte(s, 139);
              put_byte(s, 8);
              if (!s.gzhead) {
                put_byte(s, 0);
                put_byte(s, 0);
                put_byte(s, 0);
                put_byte(s, 0);
                put_byte(s, 0);
                put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
                put_byte(s, OS_CODE);
                s.status = BUSY_STATE;
              } else {
                put_byte(
                  s,
                  (s.gzhead.text ? 1 : 0) + (s.gzhead.hcrc ? 2 : 0) + (!s.gzhead.extra ? 0 : 4) + (!s.gzhead.name ? 0 : 8) + (!s.gzhead.comment ? 0 : 16)
                );
                put_byte(s, s.gzhead.time & 255);
                put_byte(s, s.gzhead.time >> 8 & 255);
                put_byte(s, s.gzhead.time >> 16 & 255);
                put_byte(s, s.gzhead.time >> 24 & 255);
                put_byte(s, s.level === 9 ? 2 : s.strategy >= Z_HUFFMAN_ONLY || s.level < 2 ? 4 : 0);
                put_byte(s, s.gzhead.os & 255);
                if (s.gzhead.extra && s.gzhead.extra.length) {
                  put_byte(s, s.gzhead.extra.length & 255);
                  put_byte(s, s.gzhead.extra.length >> 8 & 255);
                }
                if (s.gzhead.hcrc) {
                  strm.adler = crc32(strm.adler, s.pending_buf, s.pending, 0);
                }
                s.gzindex = 0;
                s.status = EXTRA_STATE;
              }
            } else {
              var header = Z_DEFLATED + (s.w_bits - 8 << 4) << 8;
              var level_flags = -1;
              if (s.strategy >= Z_HUFFMAN_ONLY || s.level < 2) {
                level_flags = 0;
              } else if (s.level < 6) {
                level_flags = 1;
              } else if (s.level === 6) {
                level_flags = 2;
              } else {
                level_flags = 3;
              }
              header |= level_flags << 6;
              if (s.strstart !== 0) {
                header |= PRESET_DICT;
              }
              header += 31 - header % 31;
              s.status = BUSY_STATE;
              putShortMSB(s, header);
              if (s.strstart !== 0) {
                putShortMSB(s, strm.adler >>> 16);
                putShortMSB(s, strm.adler & 65535);
              }
              strm.adler = 1;
            }
          }
          if (s.status === EXTRA_STATE) {
            if (s.gzhead.extra) {
              beg = s.pending;
              while (s.gzindex < (s.gzhead.extra.length & 65535)) {
                if (s.pending === s.pending_buf_size) {
                  if (s.gzhead.hcrc && s.pending > beg) {
                    strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
                  }
                  flush_pending(strm);
                  beg = s.pending;
                  if (s.pending === s.pending_buf_size) {
                    break;
                  }
                }
                put_byte(s, s.gzhead.extra[s.gzindex] & 255);
                s.gzindex++;
              }
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              if (s.gzindex === s.gzhead.extra.length) {
                s.gzindex = 0;
                s.status = NAME_STATE;
              }
            } else {
              s.status = NAME_STATE;
            }
          }
          if (s.status === NAME_STATE) {
            if (s.gzhead.name) {
              beg = s.pending;
              do {
                if (s.pending === s.pending_buf_size) {
                  if (s.gzhead.hcrc && s.pending > beg) {
                    strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
                  }
                  flush_pending(strm);
                  beg = s.pending;
                  if (s.pending === s.pending_buf_size) {
                    val = 1;
                    break;
                  }
                }
                if (s.gzindex < s.gzhead.name.length) {
                  val = s.gzhead.name.charCodeAt(s.gzindex++) & 255;
                } else {
                  val = 0;
                }
                put_byte(s, val);
              } while (val !== 0);
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              if (val === 0) {
                s.gzindex = 0;
                s.status = COMMENT_STATE;
              }
            } else {
              s.status = COMMENT_STATE;
            }
          }
          if (s.status === COMMENT_STATE) {
            if (s.gzhead.comment) {
              beg = s.pending;
              do {
                if (s.pending === s.pending_buf_size) {
                  if (s.gzhead.hcrc && s.pending > beg) {
                    strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
                  }
                  flush_pending(strm);
                  beg = s.pending;
                  if (s.pending === s.pending_buf_size) {
                    val = 1;
                    break;
                  }
                }
                if (s.gzindex < s.gzhead.comment.length) {
                  val = s.gzhead.comment.charCodeAt(s.gzindex++) & 255;
                } else {
                  val = 0;
                }
                put_byte(s, val);
              } while (val !== 0);
              if (s.gzhead.hcrc && s.pending > beg) {
                strm.adler = crc32(strm.adler, s.pending_buf, s.pending - beg, beg);
              }
              if (val === 0) {
                s.status = HCRC_STATE;
              }
            } else {
              s.status = HCRC_STATE;
            }
          }
          if (s.status === HCRC_STATE) {
            if (s.gzhead.hcrc) {
              if (s.pending + 2 > s.pending_buf_size) {
                flush_pending(strm);
              }
              if (s.pending + 2 <= s.pending_buf_size) {
                put_byte(s, strm.adler & 255);
                put_byte(s, strm.adler >> 8 & 255);
                strm.adler = 0;
                s.status = BUSY_STATE;
              }
            } else {
              s.status = BUSY_STATE;
            }
          }
          if (s.pending !== 0) {
            flush_pending(strm);
            if (strm.avail_out === 0) {
              s.last_flush = -1;
              return Z_OK;
            }
          } else if (strm.avail_in === 0 && rank(flush) <= rank(old_flush) && flush !== Z_FINISH) {
            return err(strm, Z_BUF_ERROR);
          }
          if (s.status === FINISH_STATE && strm.avail_in !== 0) {
            return err(strm, Z_BUF_ERROR);
          }
          if (strm.avail_in !== 0 || s.lookahead !== 0 || flush !== Z_NO_FLUSH && s.status !== FINISH_STATE) {
            var bstate = s.strategy === Z_HUFFMAN_ONLY ? deflate_huff(s, flush) : s.strategy === Z_RLE ? deflate_rle(s, flush) : configuration_table[s.level].func(s, flush);
            if (bstate === BS_FINISH_STARTED || bstate === BS_FINISH_DONE) {
              s.status = FINISH_STATE;
            }
            if (bstate === BS_NEED_MORE || bstate === BS_FINISH_STARTED) {
              if (strm.avail_out === 0) {
                s.last_flush = -1;
              }
              return Z_OK;
            }
            if (bstate === BS_BLOCK_DONE) {
              if (flush === Z_PARTIAL_FLUSH) {
                trees._tr_align(s);
              } else if (flush !== Z_BLOCK) {
                trees._tr_stored_block(s, 0, 0, false);
                if (flush === Z_FULL_FLUSH) {
                  zero(s.head);
                  if (s.lookahead === 0) {
                    s.strstart = 0;
                    s.block_start = 0;
                    s.insert = 0;
                  }
                }
              }
              flush_pending(strm);
              if (strm.avail_out === 0) {
                s.last_flush = -1;
                return Z_OK;
              }
            }
          }
          if (flush !== Z_FINISH) {
            return Z_OK;
          }
          if (s.wrap <= 0) {
            return Z_STREAM_END;
          }
          if (s.wrap === 2) {
            put_byte(s, strm.adler & 255);
            put_byte(s, strm.adler >> 8 & 255);
            put_byte(s, strm.adler >> 16 & 255);
            put_byte(s, strm.adler >> 24 & 255);
            put_byte(s, strm.total_in & 255);
            put_byte(s, strm.total_in >> 8 & 255);
            put_byte(s, strm.total_in >> 16 & 255);
            put_byte(s, strm.total_in >> 24 & 255);
          } else {
            putShortMSB(s, strm.adler >>> 16);
            putShortMSB(s, strm.adler & 65535);
          }
          flush_pending(strm);
          if (s.wrap > 0) {
            s.wrap = -s.wrap;
          }
          return s.pending !== 0 ? Z_OK : Z_STREAM_END;
        }
        function deflateEnd(strm) {
          var status;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          status = strm.state.status;
          if (status !== INIT_STATE && status !== EXTRA_STATE && status !== NAME_STATE && status !== COMMENT_STATE && status !== HCRC_STATE && status !== BUSY_STATE && status !== FINISH_STATE) {
            return err(strm, Z_STREAM_ERROR);
          }
          strm.state = null;
          return status === BUSY_STATE ? err(strm, Z_DATA_ERROR) : Z_OK;
        }
        function deflateSetDictionary(strm, dictionary) {
          var dictLength = dictionary.length;
          var s;
          var str, n;
          var wrap;
          var avail;
          var next;
          var input;
          var tmpDict;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          s = strm.state;
          wrap = s.wrap;
          if (wrap === 2 || wrap === 1 && s.status !== INIT_STATE || s.lookahead) {
            return Z_STREAM_ERROR;
          }
          if (wrap === 1) {
            strm.adler = adler32(strm.adler, dictionary, dictLength, 0);
          }
          s.wrap = 0;
          if (dictLength >= s.w_size) {
            if (wrap === 0) {
              zero(s.head);
              s.strstart = 0;
              s.block_start = 0;
              s.insert = 0;
            }
            tmpDict = new utils.Buf8(s.w_size);
            utils.arraySet(tmpDict, dictionary, dictLength - s.w_size, s.w_size, 0);
            dictionary = tmpDict;
            dictLength = s.w_size;
          }
          avail = strm.avail_in;
          next = strm.next_in;
          input = strm.input;
          strm.avail_in = dictLength;
          strm.next_in = 0;
          strm.input = dictionary;
          fill_window(s);
          while (s.lookahead >= MIN_MATCH) {
            str = s.strstart;
            n = s.lookahead - (MIN_MATCH - 1);
            do {
              s.ins_h = (s.ins_h << s.hash_shift ^ s.window[str + MIN_MATCH - 1]) & s.hash_mask;
              s.prev[str & s.w_mask] = s.head[s.ins_h];
              s.head[s.ins_h] = str;
              str++;
            } while (--n);
            s.strstart = str;
            s.lookahead = MIN_MATCH - 1;
            fill_window(s);
          }
          s.strstart += s.lookahead;
          s.block_start = s.strstart;
          s.insert = s.lookahead;
          s.lookahead = 0;
          s.match_length = s.prev_length = MIN_MATCH - 1;
          s.match_available = 0;
          strm.next_in = next;
          strm.input = input;
          strm.avail_in = avail;
          s.wrap = wrap;
          return Z_OK;
        }
        exports3.deflateInit = deflateInit;
        exports3.deflateInit2 = deflateInit2;
        exports3.deflateReset = deflateReset;
        exports3.deflateResetKeep = deflateResetKeep;
        exports3.deflateSetHeader = deflateSetHeader;
        exports3.deflate = deflate;
        exports3.deflateEnd = deflateEnd;
        exports3.deflateSetDictionary = deflateSetDictionary;
        exports3.deflateInfo = "pako deflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(require2, module3, exports3) {
        "use strict";
        function GZheader() {
          this.text = 0;
          this.time = 0;
          this.xflags = 0;
          this.os = 0;
          this.extra = null;
          this.extra_len = 0;
          this.name = "";
          this.comment = "";
          this.hcrc = 0;
          this.done = false;
        }
        module3.exports = GZheader;
      }, {}], 48: [function(require2, module3, exports3) {
        "use strict";
        var BAD = 30;
        var TYPE = 12;
        module3.exports = function inflate_fast(strm, start) {
          var state;
          var _in;
          var last;
          var _out;
          var beg;
          var end;
          var dmax;
          var wsize;
          var whave;
          var wnext;
          var s_window;
          var hold;
          var bits;
          var lcode;
          var dcode;
          var lmask;
          var dmask;
          var here;
          var op;
          var len;
          var dist;
          var from;
          var from_source;
          var input, output;
          state = strm.state;
          _in = strm.next_in;
          input = strm.input;
          last = _in + (strm.avail_in - 5);
          _out = strm.next_out;
          output = strm.output;
          beg = _out - (start - strm.avail_out);
          end = _out + (strm.avail_out - 257);
          dmax = state.dmax;
          wsize = state.wsize;
          whave = state.whave;
          wnext = state.wnext;
          s_window = state.window;
          hold = state.hold;
          bits = state.bits;
          lcode = state.lencode;
          dcode = state.distcode;
          lmask = (1 << state.lenbits) - 1;
          dmask = (1 << state.distbits) - 1;
          top:
            do {
              if (bits < 15) {
                hold += input[_in++] << bits;
                bits += 8;
                hold += input[_in++] << bits;
                bits += 8;
              }
              here = lcode[hold & lmask];
              dolen:
                for (; ; ) {
                  op = here >>> 24;
                  hold >>>= op;
                  bits -= op;
                  op = here >>> 16 & 255;
                  if (op === 0) {
                    output[_out++] = here & 65535;
                  } else if (op & 16) {
                    len = here & 65535;
                    op &= 15;
                    if (op) {
                      if (bits < op) {
                        hold += input[_in++] << bits;
                        bits += 8;
                      }
                      len += hold & (1 << op) - 1;
                      hold >>>= op;
                      bits -= op;
                    }
                    if (bits < 15) {
                      hold += input[_in++] << bits;
                      bits += 8;
                      hold += input[_in++] << bits;
                      bits += 8;
                    }
                    here = dcode[hold & dmask];
                    dodist:
                      for (; ; ) {
                        op = here >>> 24;
                        hold >>>= op;
                        bits -= op;
                        op = here >>> 16 & 255;
                        if (op & 16) {
                          dist = here & 65535;
                          op &= 15;
                          if (bits < op) {
                            hold += input[_in++] << bits;
                            bits += 8;
                            if (bits < op) {
                              hold += input[_in++] << bits;
                              bits += 8;
                            }
                          }
                          dist += hold & (1 << op) - 1;
                          if (dist > dmax) {
                            strm.msg = "invalid distance too far back";
                            state.mode = BAD;
                            break top;
                          }
                          hold >>>= op;
                          bits -= op;
                          op = _out - beg;
                          if (dist > op) {
                            op = dist - op;
                            if (op > whave) {
                              if (state.sane) {
                                strm.msg = "invalid distance too far back";
                                state.mode = BAD;
                                break top;
                              }
                            }
                            from = 0;
                            from_source = s_window;
                            if (wnext === 0) {
                              from += wsize - op;
                              if (op < len) {
                                len -= op;
                                do {
                                  output[_out++] = s_window[from++];
                                } while (--op);
                                from = _out - dist;
                                from_source = output;
                              }
                            } else if (wnext < op) {
                              from += wsize + wnext - op;
                              op -= wnext;
                              if (op < len) {
                                len -= op;
                                do {
                                  output[_out++] = s_window[from++];
                                } while (--op);
                                from = 0;
                                if (wnext < len) {
                                  op = wnext;
                                  len -= op;
                                  do {
                                    output[_out++] = s_window[from++];
                                  } while (--op);
                                  from = _out - dist;
                                  from_source = output;
                                }
                              }
                            } else {
                              from += wnext - op;
                              if (op < len) {
                                len -= op;
                                do {
                                  output[_out++] = s_window[from++];
                                } while (--op);
                                from = _out - dist;
                                from_source = output;
                              }
                            }
                            while (len > 2) {
                              output[_out++] = from_source[from++];
                              output[_out++] = from_source[from++];
                              output[_out++] = from_source[from++];
                              len -= 3;
                            }
                            if (len) {
                              output[_out++] = from_source[from++];
                              if (len > 1) {
                                output[_out++] = from_source[from++];
                              }
                            }
                          } else {
                            from = _out - dist;
                            do {
                              output[_out++] = output[from++];
                              output[_out++] = output[from++];
                              output[_out++] = output[from++];
                              len -= 3;
                            } while (len > 2);
                            if (len) {
                              output[_out++] = output[from++];
                              if (len > 1) {
                                output[_out++] = output[from++];
                              }
                            }
                          }
                        } else if ((op & 64) === 0) {
                          here = dcode[(here & 65535) + (hold & (1 << op) - 1)];
                          continue dodist;
                        } else {
                          strm.msg = "invalid distance code";
                          state.mode = BAD;
                          break top;
                        }
                        break;
                      }
                  } else if ((op & 64) === 0) {
                    here = lcode[(here & 65535) + (hold & (1 << op) - 1)];
                    continue dolen;
                  } else if (op & 32) {
                    state.mode = TYPE;
                    break top;
                  } else {
                    strm.msg = "invalid literal/length code";
                    state.mode = BAD;
                    break top;
                  }
                  break;
                }
            } while (_in < last && _out < end);
          len = bits >> 3;
          _in -= len;
          bits -= len << 3;
          hold &= (1 << bits) - 1;
          strm.next_in = _in;
          strm.next_out = _out;
          strm.avail_in = _in < last ? 5 + (last - _in) : 5 - (_in - last);
          strm.avail_out = _out < end ? 257 + (end - _out) : 257 - (_out - end);
          state.hold = hold;
          state.bits = bits;
          return;
        };
      }, {}], 49: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils/common");
        var adler32 = require2("./adler32");
        var crc32 = require2("./crc32");
        var inflate_fast = require2("./inffast");
        var inflate_table = require2("./inftrees");
        var CODES = 0;
        var LENS = 1;
        var DISTS = 2;
        var Z_FINISH = 4;
        var Z_BLOCK = 5;
        var Z_TREES = 6;
        var Z_OK = 0;
        var Z_STREAM_END = 1;
        var Z_NEED_DICT = 2;
        var Z_STREAM_ERROR = -2;
        var Z_DATA_ERROR = -3;
        var Z_MEM_ERROR = -4;
        var Z_BUF_ERROR = -5;
        var Z_DEFLATED = 8;
        var HEAD = 1;
        var FLAGS = 2;
        var TIME = 3;
        var OS = 4;
        var EXLEN = 5;
        var EXTRA = 6;
        var NAME = 7;
        var COMMENT = 8;
        var HCRC = 9;
        var DICTID = 10;
        var DICT = 11;
        var TYPE = 12;
        var TYPEDO = 13;
        var STORED = 14;
        var COPY_ = 15;
        var COPY = 16;
        var TABLE = 17;
        var LENLENS = 18;
        var CODELENS = 19;
        var LEN_ = 20;
        var LEN = 21;
        var LENEXT = 22;
        var DIST = 23;
        var DISTEXT = 24;
        var MATCH = 25;
        var LIT = 26;
        var CHECK = 27;
        var LENGTH = 28;
        var DONE = 29;
        var BAD = 30;
        var MEM = 31;
        var SYNC = 32;
        var ENOUGH_LENS = 852;
        var ENOUGH_DISTS = 592;
        var MAX_WBITS = 15;
        var DEF_WBITS = MAX_WBITS;
        function zswap32(q) {
          return (q >>> 24 & 255) + (q >>> 8 & 65280) + ((q & 65280) << 8) + ((q & 255) << 24);
        }
        function InflateState() {
          this.mode = 0;
          this.last = false;
          this.wrap = 0;
          this.havedict = false;
          this.flags = 0;
          this.dmax = 0;
          this.check = 0;
          this.total = 0;
          this.head = null;
          this.wbits = 0;
          this.wsize = 0;
          this.whave = 0;
          this.wnext = 0;
          this.window = null;
          this.hold = 0;
          this.bits = 0;
          this.length = 0;
          this.offset = 0;
          this.extra = 0;
          this.lencode = null;
          this.distcode = null;
          this.lenbits = 0;
          this.distbits = 0;
          this.ncode = 0;
          this.nlen = 0;
          this.ndist = 0;
          this.have = 0;
          this.next = null;
          this.lens = new utils.Buf16(320);
          this.work = new utils.Buf16(288);
          this.lendyn = null;
          this.distdyn = null;
          this.sane = 0;
          this.back = 0;
          this.was = 0;
        }
        function inflateResetKeep(strm) {
          var state;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          strm.total_in = strm.total_out = state.total = 0;
          strm.msg = "";
          if (state.wrap) {
            strm.adler = state.wrap & 1;
          }
          state.mode = HEAD;
          state.last = 0;
          state.havedict = 0;
          state.dmax = 32768;
          state.head = null;
          state.hold = 0;
          state.bits = 0;
          state.lencode = state.lendyn = new utils.Buf32(ENOUGH_LENS);
          state.distcode = state.distdyn = new utils.Buf32(ENOUGH_DISTS);
          state.sane = 1;
          state.back = -1;
          return Z_OK;
        }
        function inflateReset(strm) {
          var state;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          state.wsize = 0;
          state.whave = 0;
          state.wnext = 0;
          return inflateResetKeep(strm);
        }
        function inflateReset2(strm, windowBits) {
          var wrap;
          var state;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          if (windowBits < 0) {
            wrap = 0;
            windowBits = -windowBits;
          } else {
            wrap = (windowBits >> 4) + 1;
            if (windowBits < 48) {
              windowBits &= 15;
            }
          }
          if (windowBits && (windowBits < 8 || windowBits > 15)) {
            return Z_STREAM_ERROR;
          }
          if (state.window !== null && state.wbits !== windowBits) {
            state.window = null;
          }
          state.wrap = wrap;
          state.wbits = windowBits;
          return inflateReset(strm);
        }
        function inflateInit2(strm, windowBits) {
          var ret;
          var state;
          if (!strm) {
            return Z_STREAM_ERROR;
          }
          state = new InflateState();
          strm.state = state;
          state.window = null;
          ret = inflateReset2(strm, windowBits);
          if (ret !== Z_OK) {
            strm.state = null;
          }
          return ret;
        }
        function inflateInit(strm) {
          return inflateInit2(strm, DEF_WBITS);
        }
        var virgin = true;
        var lenfix, distfix;
        function fixedtables(state) {
          if (virgin) {
            var sym;
            lenfix = new utils.Buf32(512);
            distfix = new utils.Buf32(32);
            sym = 0;
            while (sym < 144) {
              state.lens[sym++] = 8;
            }
            while (sym < 256) {
              state.lens[sym++] = 9;
            }
            while (sym < 280) {
              state.lens[sym++] = 7;
            }
            while (sym < 288) {
              state.lens[sym++] = 8;
            }
            inflate_table(LENS, state.lens, 0, 288, lenfix, 0, state.work, { bits: 9 });
            sym = 0;
            while (sym < 32) {
              state.lens[sym++] = 5;
            }
            inflate_table(DISTS, state.lens, 0, 32, distfix, 0, state.work, { bits: 5 });
            virgin = false;
          }
          state.lencode = lenfix;
          state.lenbits = 9;
          state.distcode = distfix;
          state.distbits = 5;
        }
        function updatewindow(strm, src, end, copy) {
          var dist;
          var state = strm.state;
          if (state.window === null) {
            state.wsize = 1 << state.wbits;
            state.wnext = 0;
            state.whave = 0;
            state.window = new utils.Buf8(state.wsize);
          }
          if (copy >= state.wsize) {
            utils.arraySet(state.window, src, end - state.wsize, state.wsize, 0);
            state.wnext = 0;
            state.whave = state.wsize;
          } else {
            dist = state.wsize - state.wnext;
            if (dist > copy) {
              dist = copy;
            }
            utils.arraySet(state.window, src, end - copy, dist, state.wnext);
            copy -= dist;
            if (copy) {
              utils.arraySet(state.window, src, end - copy, copy, 0);
              state.wnext = copy;
              state.whave = state.wsize;
            } else {
              state.wnext += dist;
              if (state.wnext === state.wsize) {
                state.wnext = 0;
              }
              if (state.whave < state.wsize) {
                state.whave += dist;
              }
            }
          }
          return 0;
        }
        function inflate(strm, flush) {
          var state;
          var input, output;
          var next;
          var put;
          var have, left;
          var hold;
          var bits;
          var _in, _out;
          var copy;
          var from;
          var from_source;
          var here = 0;
          var here_bits, here_op, here_val;
          var last_bits, last_op, last_val;
          var len;
          var ret;
          var hbuf = new utils.Buf8(4);
          var opts;
          var n;
          var order = (
            /* permutation of code lengths */
            [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
          );
          if (!strm || !strm.state || !strm.output || !strm.input && strm.avail_in !== 0) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          if (state.mode === TYPE) {
            state.mode = TYPEDO;
          }
          put = strm.next_out;
          output = strm.output;
          left = strm.avail_out;
          next = strm.next_in;
          input = strm.input;
          have = strm.avail_in;
          hold = state.hold;
          bits = state.bits;
          _in = have;
          _out = left;
          ret = Z_OK;
          inf_leave:
            for (; ; ) {
              switch (state.mode) {
                case HEAD:
                  if (state.wrap === 0) {
                    state.mode = TYPEDO;
                    break;
                  }
                  while (bits < 16) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if (state.wrap & 2 && hold === 35615) {
                    state.check = 0;
                    hbuf[0] = hold & 255;
                    hbuf[1] = hold >>> 8 & 255;
                    state.check = crc32(state.check, hbuf, 2, 0);
                    hold = 0;
                    bits = 0;
                    state.mode = FLAGS;
                    break;
                  }
                  state.flags = 0;
                  if (state.head) {
                    state.head.done = false;
                  }
                  if (!(state.wrap & 1) || /* check if zlib header allowed */
                  (((hold & 255) << 8) + (hold >> 8)) % 31) {
                    strm.msg = "incorrect header check";
                    state.mode = BAD;
                    break;
                  }
                  if ((hold & 15) !== Z_DEFLATED) {
                    strm.msg = "unknown compression method";
                    state.mode = BAD;
                    break;
                  }
                  hold >>>= 4;
                  bits -= 4;
                  len = (hold & 15) + 8;
                  if (state.wbits === 0) {
                    state.wbits = len;
                  } else if (len > state.wbits) {
                    strm.msg = "invalid window size";
                    state.mode = BAD;
                    break;
                  }
                  state.dmax = 1 << len;
                  strm.adler = state.check = 1;
                  state.mode = hold & 512 ? DICTID : TYPE;
                  hold = 0;
                  bits = 0;
                  break;
                case FLAGS:
                  while (bits < 16) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  state.flags = hold;
                  if ((state.flags & 255) !== Z_DEFLATED) {
                    strm.msg = "unknown compression method";
                    state.mode = BAD;
                    break;
                  }
                  if (state.flags & 57344) {
                    strm.msg = "unknown header flags set";
                    state.mode = BAD;
                    break;
                  }
                  if (state.head) {
                    state.head.text = hold >> 8 & 1;
                  }
                  if (state.flags & 512) {
                    hbuf[0] = hold & 255;
                    hbuf[1] = hold >>> 8 & 255;
                    state.check = crc32(state.check, hbuf, 2, 0);
                  }
                  hold = 0;
                  bits = 0;
                  state.mode = TIME;
                /* falls through */
                case TIME:
                  while (bits < 32) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if (state.head) {
                    state.head.time = hold;
                  }
                  if (state.flags & 512) {
                    hbuf[0] = hold & 255;
                    hbuf[1] = hold >>> 8 & 255;
                    hbuf[2] = hold >>> 16 & 255;
                    hbuf[3] = hold >>> 24 & 255;
                    state.check = crc32(state.check, hbuf, 4, 0);
                  }
                  hold = 0;
                  bits = 0;
                  state.mode = OS;
                /* falls through */
                case OS:
                  while (bits < 16) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if (state.head) {
                    state.head.xflags = hold & 255;
                    state.head.os = hold >> 8;
                  }
                  if (state.flags & 512) {
                    hbuf[0] = hold & 255;
                    hbuf[1] = hold >>> 8 & 255;
                    state.check = crc32(state.check, hbuf, 2, 0);
                  }
                  hold = 0;
                  bits = 0;
                  state.mode = EXLEN;
                /* falls through */
                case EXLEN:
                  if (state.flags & 1024) {
                    while (bits < 16) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    state.length = hold;
                    if (state.head) {
                      state.head.extra_len = hold;
                    }
                    if (state.flags & 512) {
                      hbuf[0] = hold & 255;
                      hbuf[1] = hold >>> 8 & 255;
                      state.check = crc32(state.check, hbuf, 2, 0);
                    }
                    hold = 0;
                    bits = 0;
                  } else if (state.head) {
                    state.head.extra = null;
                  }
                  state.mode = EXTRA;
                /* falls through */
                case EXTRA:
                  if (state.flags & 1024) {
                    copy = state.length;
                    if (copy > have) {
                      copy = have;
                    }
                    if (copy) {
                      if (state.head) {
                        len = state.head.extra_len - state.length;
                        if (!state.head.extra) {
                          state.head.extra = new Array(state.head.extra_len);
                        }
                        utils.arraySet(
                          state.head.extra,
                          input,
                          next,
                          // extra field is limited to 65536 bytes
                          // - no need for additional size check
                          copy,
                          /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
                          len
                        );
                      }
                      if (state.flags & 512) {
                        state.check = crc32(state.check, input, copy, next);
                      }
                      have -= copy;
                      next += copy;
                      state.length -= copy;
                    }
                    if (state.length) {
                      break inf_leave;
                    }
                  }
                  state.length = 0;
                  state.mode = NAME;
                /* falls through */
                case NAME:
                  if (state.flags & 2048) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    copy = 0;
                    do {
                      len = input[next + copy++];
                      if (state.head && len && state.length < 65536) {
                        state.head.name += String.fromCharCode(len);
                      }
                    } while (len && copy < have);
                    if (state.flags & 512) {
                      state.check = crc32(state.check, input, copy, next);
                    }
                    have -= copy;
                    next += copy;
                    if (len) {
                      break inf_leave;
                    }
                  } else if (state.head) {
                    state.head.name = null;
                  }
                  state.length = 0;
                  state.mode = COMMENT;
                /* falls through */
                case COMMENT:
                  if (state.flags & 4096) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    copy = 0;
                    do {
                      len = input[next + copy++];
                      if (state.head && len && state.length < 65536) {
                        state.head.comment += String.fromCharCode(len);
                      }
                    } while (len && copy < have);
                    if (state.flags & 512) {
                      state.check = crc32(state.check, input, copy, next);
                    }
                    have -= copy;
                    next += copy;
                    if (len) {
                      break inf_leave;
                    }
                  } else if (state.head) {
                    state.head.comment = null;
                  }
                  state.mode = HCRC;
                /* falls through */
                case HCRC:
                  if (state.flags & 512) {
                    while (bits < 16) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    if (hold !== (state.check & 65535)) {
                      strm.msg = "header crc mismatch";
                      state.mode = BAD;
                      break;
                    }
                    hold = 0;
                    bits = 0;
                  }
                  if (state.head) {
                    state.head.hcrc = state.flags >> 9 & 1;
                    state.head.done = true;
                  }
                  strm.adler = state.check = 0;
                  state.mode = TYPE;
                  break;
                case DICTID:
                  while (bits < 32) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  strm.adler = state.check = zswap32(hold);
                  hold = 0;
                  bits = 0;
                  state.mode = DICT;
                /* falls through */
                case DICT:
                  if (state.havedict === 0) {
                    strm.next_out = put;
                    strm.avail_out = left;
                    strm.next_in = next;
                    strm.avail_in = have;
                    state.hold = hold;
                    state.bits = bits;
                    return Z_NEED_DICT;
                  }
                  strm.adler = state.check = 1;
                  state.mode = TYPE;
                /* falls through */
                case TYPE:
                  if (flush === Z_BLOCK || flush === Z_TREES) {
                    break inf_leave;
                  }
                /* falls through */
                case TYPEDO:
                  if (state.last) {
                    hold >>>= bits & 7;
                    bits -= bits & 7;
                    state.mode = CHECK;
                    break;
                  }
                  while (bits < 3) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  state.last = hold & 1;
                  hold >>>= 1;
                  bits -= 1;
                  switch (hold & 3) {
                    case 0:
                      state.mode = STORED;
                      break;
                    case 1:
                      fixedtables(state);
                      state.mode = LEN_;
                      if (flush === Z_TREES) {
                        hold >>>= 2;
                        bits -= 2;
                        break inf_leave;
                      }
                      break;
                    case 2:
                      state.mode = TABLE;
                      break;
                    case 3:
                      strm.msg = "invalid block type";
                      state.mode = BAD;
                  }
                  hold >>>= 2;
                  bits -= 2;
                  break;
                case STORED:
                  hold >>>= bits & 7;
                  bits -= bits & 7;
                  while (bits < 32) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if ((hold & 65535) !== (hold >>> 16 ^ 65535)) {
                    strm.msg = "invalid stored block lengths";
                    state.mode = BAD;
                    break;
                  }
                  state.length = hold & 65535;
                  hold = 0;
                  bits = 0;
                  state.mode = COPY_;
                  if (flush === Z_TREES) {
                    break inf_leave;
                  }
                /* falls through */
                case COPY_:
                  state.mode = COPY;
                /* falls through */
                case COPY:
                  copy = state.length;
                  if (copy) {
                    if (copy > have) {
                      copy = have;
                    }
                    if (copy > left) {
                      copy = left;
                    }
                    if (copy === 0) {
                      break inf_leave;
                    }
                    utils.arraySet(output, input, next, copy, put);
                    have -= copy;
                    next += copy;
                    left -= copy;
                    put += copy;
                    state.length -= copy;
                    break;
                  }
                  state.mode = TYPE;
                  break;
                case TABLE:
                  while (bits < 14) {
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  state.nlen = (hold & 31) + 257;
                  hold >>>= 5;
                  bits -= 5;
                  state.ndist = (hold & 31) + 1;
                  hold >>>= 5;
                  bits -= 5;
                  state.ncode = (hold & 15) + 4;
                  hold >>>= 4;
                  bits -= 4;
                  if (state.nlen > 286 || state.ndist > 30) {
                    strm.msg = "too many length or distance symbols";
                    state.mode = BAD;
                    break;
                  }
                  state.have = 0;
                  state.mode = LENLENS;
                /* falls through */
                case LENLENS:
                  while (state.have < state.ncode) {
                    while (bits < 3) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    state.lens[order[state.have++]] = hold & 7;
                    hold >>>= 3;
                    bits -= 3;
                  }
                  while (state.have < 19) {
                    state.lens[order[state.have++]] = 0;
                  }
                  state.lencode = state.lendyn;
                  state.lenbits = 7;
                  opts = { bits: state.lenbits };
                  ret = inflate_table(CODES, state.lens, 0, 19, state.lencode, 0, state.work, opts);
                  state.lenbits = opts.bits;
                  if (ret) {
                    strm.msg = "invalid code lengths set";
                    state.mode = BAD;
                    break;
                  }
                  state.have = 0;
                  state.mode = CODELENS;
                /* falls through */
                case CODELENS:
                  while (state.have < state.nlen + state.ndist) {
                    for (; ; ) {
                      here = state.lencode[hold & (1 << state.lenbits) - 1];
                      here_bits = here >>> 24;
                      here_op = here >>> 16 & 255;
                      here_val = here & 65535;
                      if (here_bits <= bits) {
                        break;
                      }
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    if (here_val < 16) {
                      hold >>>= here_bits;
                      bits -= here_bits;
                      state.lens[state.have++] = here_val;
                    } else {
                      if (here_val === 16) {
                        n = here_bits + 2;
                        while (bits < n) {
                          if (have === 0) {
                            break inf_leave;
                          }
                          have--;
                          hold += input[next++] << bits;
                          bits += 8;
                        }
                        hold >>>= here_bits;
                        bits -= here_bits;
                        if (state.have === 0) {
                          strm.msg = "invalid bit length repeat";
                          state.mode = BAD;
                          break;
                        }
                        len = state.lens[state.have - 1];
                        copy = 3 + (hold & 3);
                        hold >>>= 2;
                        bits -= 2;
                      } else if (here_val === 17) {
                        n = here_bits + 3;
                        while (bits < n) {
                          if (have === 0) {
                            break inf_leave;
                          }
                          have--;
                          hold += input[next++] << bits;
                          bits += 8;
                        }
                        hold >>>= here_bits;
                        bits -= here_bits;
                        len = 0;
                        copy = 3 + (hold & 7);
                        hold >>>= 3;
                        bits -= 3;
                      } else {
                        n = here_bits + 7;
                        while (bits < n) {
                          if (have === 0) {
                            break inf_leave;
                          }
                          have--;
                          hold += input[next++] << bits;
                          bits += 8;
                        }
                        hold >>>= here_bits;
                        bits -= here_bits;
                        len = 0;
                        copy = 11 + (hold & 127);
                        hold >>>= 7;
                        bits -= 7;
                      }
                      if (state.have + copy > state.nlen + state.ndist) {
                        strm.msg = "invalid bit length repeat";
                        state.mode = BAD;
                        break;
                      }
                      while (copy--) {
                        state.lens[state.have++] = len;
                      }
                    }
                  }
                  if (state.mode === BAD) {
                    break;
                  }
                  if (state.lens[256] === 0) {
                    strm.msg = "invalid code -- missing end-of-block";
                    state.mode = BAD;
                    break;
                  }
                  state.lenbits = 9;
                  opts = { bits: state.lenbits };
                  ret = inflate_table(LENS, state.lens, 0, state.nlen, state.lencode, 0, state.work, opts);
                  state.lenbits = opts.bits;
                  if (ret) {
                    strm.msg = "invalid literal/lengths set";
                    state.mode = BAD;
                    break;
                  }
                  state.distbits = 6;
                  state.distcode = state.distdyn;
                  opts = { bits: state.distbits };
                  ret = inflate_table(DISTS, state.lens, state.nlen, state.ndist, state.distcode, 0, state.work, opts);
                  state.distbits = opts.bits;
                  if (ret) {
                    strm.msg = "invalid distances set";
                    state.mode = BAD;
                    break;
                  }
                  state.mode = LEN_;
                  if (flush === Z_TREES) {
                    break inf_leave;
                  }
                /* falls through */
                case LEN_:
                  state.mode = LEN;
                /* falls through */
                case LEN:
                  if (have >= 6 && left >= 258) {
                    strm.next_out = put;
                    strm.avail_out = left;
                    strm.next_in = next;
                    strm.avail_in = have;
                    state.hold = hold;
                    state.bits = bits;
                    inflate_fast(strm, _out);
                    put = strm.next_out;
                    output = strm.output;
                    left = strm.avail_out;
                    next = strm.next_in;
                    input = strm.input;
                    have = strm.avail_in;
                    hold = state.hold;
                    bits = state.bits;
                    if (state.mode === TYPE) {
                      state.back = -1;
                    }
                    break;
                  }
                  state.back = 0;
                  for (; ; ) {
                    here = state.lencode[hold & (1 << state.lenbits) - 1];
                    here_bits = here >>> 24;
                    here_op = here >>> 16 & 255;
                    here_val = here & 65535;
                    if (here_bits <= bits) {
                      break;
                    }
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if (here_op && (here_op & 240) === 0) {
                    last_bits = here_bits;
                    last_op = here_op;
                    last_val = here_val;
                    for (; ; ) {
                      here = state.lencode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                      here_bits = here >>> 24;
                      here_op = here >>> 16 & 255;
                      here_val = here & 65535;
                      if (last_bits + here_bits <= bits) {
                        break;
                      }
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    hold >>>= last_bits;
                    bits -= last_bits;
                    state.back += last_bits;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  state.back += here_bits;
                  state.length = here_val;
                  if (here_op === 0) {
                    state.mode = LIT;
                    break;
                  }
                  if (here_op & 32) {
                    state.back = -1;
                    state.mode = TYPE;
                    break;
                  }
                  if (here_op & 64) {
                    strm.msg = "invalid literal/length code";
                    state.mode = BAD;
                    break;
                  }
                  state.extra = here_op & 15;
                  state.mode = LENEXT;
                /* falls through */
                case LENEXT:
                  if (state.extra) {
                    n = state.extra;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    state.length += hold & (1 << state.extra) - 1;
                    hold >>>= state.extra;
                    bits -= state.extra;
                    state.back += state.extra;
                  }
                  state.was = state.length;
                  state.mode = DIST;
                /* falls through */
                case DIST:
                  for (; ; ) {
                    here = state.distcode[hold & (1 << state.distbits) - 1];
                    here_bits = here >>> 24;
                    here_op = here >>> 16 & 255;
                    here_val = here & 65535;
                    if (here_bits <= bits) {
                      break;
                    }
                    if (have === 0) {
                      break inf_leave;
                    }
                    have--;
                    hold += input[next++] << bits;
                    bits += 8;
                  }
                  if ((here_op & 240) === 0) {
                    last_bits = here_bits;
                    last_op = here_op;
                    last_val = here_val;
                    for (; ; ) {
                      here = state.distcode[last_val + ((hold & (1 << last_bits + last_op) - 1) >> last_bits)];
                      here_bits = here >>> 24;
                      here_op = here >>> 16 & 255;
                      here_val = here & 65535;
                      if (last_bits + here_bits <= bits) {
                        break;
                      }
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    hold >>>= last_bits;
                    bits -= last_bits;
                    state.back += last_bits;
                  }
                  hold >>>= here_bits;
                  bits -= here_bits;
                  state.back += here_bits;
                  if (here_op & 64) {
                    strm.msg = "invalid distance code";
                    state.mode = BAD;
                    break;
                  }
                  state.offset = here_val;
                  state.extra = here_op & 15;
                  state.mode = DISTEXT;
                /* falls through */
                case DISTEXT:
                  if (state.extra) {
                    n = state.extra;
                    while (bits < n) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    state.offset += hold & (1 << state.extra) - 1;
                    hold >>>= state.extra;
                    bits -= state.extra;
                    state.back += state.extra;
                  }
                  if (state.offset > state.dmax) {
                    strm.msg = "invalid distance too far back";
                    state.mode = BAD;
                    break;
                  }
                  state.mode = MATCH;
                /* falls through */
                case MATCH:
                  if (left === 0) {
                    break inf_leave;
                  }
                  copy = _out - left;
                  if (state.offset > copy) {
                    copy = state.offset - copy;
                    if (copy > state.whave) {
                      if (state.sane) {
                        strm.msg = "invalid distance too far back";
                        state.mode = BAD;
                        break;
                      }
                    }
                    if (copy > state.wnext) {
                      copy -= state.wnext;
                      from = state.wsize - copy;
                    } else {
                      from = state.wnext - copy;
                    }
                    if (copy > state.length) {
                      copy = state.length;
                    }
                    from_source = state.window;
                  } else {
                    from_source = output;
                    from = put - state.offset;
                    copy = state.length;
                  }
                  if (copy > left) {
                    copy = left;
                  }
                  left -= copy;
                  state.length -= copy;
                  do {
                    output[put++] = from_source[from++];
                  } while (--copy);
                  if (state.length === 0) {
                    state.mode = LEN;
                  }
                  break;
                case LIT:
                  if (left === 0) {
                    break inf_leave;
                  }
                  output[put++] = state.length;
                  left--;
                  state.mode = LEN;
                  break;
                case CHECK:
                  if (state.wrap) {
                    while (bits < 32) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold |= input[next++] << bits;
                      bits += 8;
                    }
                    _out -= left;
                    strm.total_out += _out;
                    state.total += _out;
                    if (_out) {
                      strm.adler = state.check = /*UPDATE(state.check, put - _out, _out);*/
                      state.flags ? crc32(state.check, output, _out, put - _out) : adler32(state.check, output, _out, put - _out);
                    }
                    _out = left;
                    if ((state.flags ? hold : zswap32(hold)) !== state.check) {
                      strm.msg = "incorrect data check";
                      state.mode = BAD;
                      break;
                    }
                    hold = 0;
                    bits = 0;
                  }
                  state.mode = LENGTH;
                /* falls through */
                case LENGTH:
                  if (state.wrap && state.flags) {
                    while (bits < 32) {
                      if (have === 0) {
                        break inf_leave;
                      }
                      have--;
                      hold += input[next++] << bits;
                      bits += 8;
                    }
                    if (hold !== (state.total & 4294967295)) {
                      strm.msg = "incorrect length check";
                      state.mode = BAD;
                      break;
                    }
                    hold = 0;
                    bits = 0;
                  }
                  state.mode = DONE;
                /* falls through */
                case DONE:
                  ret = Z_STREAM_END;
                  break inf_leave;
                case BAD:
                  ret = Z_DATA_ERROR;
                  break inf_leave;
                case MEM:
                  return Z_MEM_ERROR;
                case SYNC:
                /* falls through */
                default:
                  return Z_STREAM_ERROR;
              }
            }
          strm.next_out = put;
          strm.avail_out = left;
          strm.next_in = next;
          strm.avail_in = have;
          state.hold = hold;
          state.bits = bits;
          if (state.wsize || _out !== strm.avail_out && state.mode < BAD && (state.mode < CHECK || flush !== Z_FINISH)) {
            if (updatewindow(strm, strm.output, strm.next_out, _out - strm.avail_out)) {
              state.mode = MEM;
              return Z_MEM_ERROR;
            }
          }
          _in -= strm.avail_in;
          _out -= strm.avail_out;
          strm.total_in += _in;
          strm.total_out += _out;
          state.total += _out;
          if (state.wrap && _out) {
            strm.adler = state.check = /*UPDATE(state.check, strm.next_out - _out, _out);*/
            state.flags ? crc32(state.check, output, _out, strm.next_out - _out) : adler32(state.check, output, _out, strm.next_out - _out);
          }
          strm.data_type = state.bits + (state.last ? 64 : 0) + (state.mode === TYPE ? 128 : 0) + (state.mode === LEN_ || state.mode === COPY_ ? 256 : 0);
          if ((_in === 0 && _out === 0 || flush === Z_FINISH) && ret === Z_OK) {
            ret = Z_BUF_ERROR;
          }
          return ret;
        }
        function inflateEnd(strm) {
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          var state = strm.state;
          if (state.window) {
            state.window = null;
          }
          strm.state = null;
          return Z_OK;
        }
        function inflateGetHeader(strm, head) {
          var state;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          if ((state.wrap & 2) === 0) {
            return Z_STREAM_ERROR;
          }
          state.head = head;
          head.done = false;
          return Z_OK;
        }
        function inflateSetDictionary(strm, dictionary) {
          var dictLength = dictionary.length;
          var state;
          var dictid;
          var ret;
          if (!strm || !strm.state) {
            return Z_STREAM_ERROR;
          }
          state = strm.state;
          if (state.wrap !== 0 && state.mode !== DICT) {
            return Z_STREAM_ERROR;
          }
          if (state.mode === DICT) {
            dictid = 1;
            dictid = adler32(dictid, dictionary, dictLength, 0);
            if (dictid !== state.check) {
              return Z_DATA_ERROR;
            }
          }
          ret = updatewindow(strm, dictionary, dictLength, dictLength);
          if (ret) {
            state.mode = MEM;
            return Z_MEM_ERROR;
          }
          state.havedict = 1;
          return Z_OK;
        }
        exports3.inflateReset = inflateReset;
        exports3.inflateReset2 = inflateReset2;
        exports3.inflateResetKeep = inflateResetKeep;
        exports3.inflateInit = inflateInit;
        exports3.inflateInit2 = inflateInit2;
        exports3.inflate = inflate;
        exports3.inflateEnd = inflateEnd;
        exports3.inflateGetHeader = inflateGetHeader;
        exports3.inflateSetDictionary = inflateSetDictionary;
        exports3.inflateInfo = "pako inflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils/common");
        var MAXBITS = 15;
        var ENOUGH_LENS = 852;
        var ENOUGH_DISTS = 592;
        var CODES = 0;
        var LENS = 1;
        var DISTS = 2;
        var lbase = [
          /* Length codes 257..285 base */
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          15,
          17,
          19,
          23,
          27,
          31,
          35,
          43,
          51,
          59,
          67,
          83,
          99,
          115,
          131,
          163,
          195,
          227,
          258,
          0,
          0
        ];
        var lext = [
          /* Length codes 257..285 extra */
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          17,
          17,
          17,
          17,
          18,
          18,
          18,
          18,
          19,
          19,
          19,
          19,
          20,
          20,
          20,
          20,
          21,
          21,
          21,
          21,
          16,
          72,
          78
        ];
        var dbase = [
          /* Distance codes 0..29 base */
          1,
          2,
          3,
          4,
          5,
          7,
          9,
          13,
          17,
          25,
          33,
          49,
          65,
          97,
          129,
          193,
          257,
          385,
          513,
          769,
          1025,
          1537,
          2049,
          3073,
          4097,
          6145,
          8193,
          12289,
          16385,
          24577,
          0,
          0
        ];
        var dext = [
          /* Distance codes 0..29 extra */
          16,
          16,
          16,
          16,
          17,
          17,
          18,
          18,
          19,
          19,
          20,
          20,
          21,
          21,
          22,
          22,
          23,
          23,
          24,
          24,
          25,
          25,
          26,
          26,
          27,
          27,
          28,
          28,
          29,
          29,
          64,
          64
        ];
        module3.exports = function inflate_table(type, lens, lens_index, codes, table, table_index, work, opts) {
          var bits = opts.bits;
          var len = 0;
          var sym = 0;
          var min = 0, max = 0;
          var root = 0;
          var curr = 0;
          var drop = 0;
          var left = 0;
          var used = 0;
          var huff = 0;
          var incr;
          var fill;
          var low;
          var mask;
          var next;
          var base = null;
          var base_index = 0;
          var end;
          var count = new utils.Buf16(MAXBITS + 1);
          var offs = new utils.Buf16(MAXBITS + 1);
          var extra = null;
          var extra_index = 0;
          var here_bits, here_op, here_val;
          for (len = 0; len <= MAXBITS; len++) {
            count[len] = 0;
          }
          for (sym = 0; sym < codes; sym++) {
            count[lens[lens_index + sym]]++;
          }
          root = bits;
          for (max = MAXBITS; max >= 1; max--) {
            if (count[max] !== 0) {
              break;
            }
          }
          if (root > max) {
            root = max;
          }
          if (max === 0) {
            table[table_index++] = 1 << 24 | 64 << 16 | 0;
            table[table_index++] = 1 << 24 | 64 << 16 | 0;
            opts.bits = 1;
            return 0;
          }
          for (min = 1; min < max; min++) {
            if (count[min] !== 0) {
              break;
            }
          }
          if (root < min) {
            root = min;
          }
          left = 1;
          for (len = 1; len <= MAXBITS; len++) {
            left <<= 1;
            left -= count[len];
            if (left < 0) {
              return -1;
            }
          }
          if (left > 0 && (type === CODES || max !== 1)) {
            return -1;
          }
          offs[1] = 0;
          for (len = 1; len < MAXBITS; len++) {
            offs[len + 1] = offs[len] + count[len];
          }
          for (sym = 0; sym < codes; sym++) {
            if (lens[lens_index + sym] !== 0) {
              work[offs[lens[lens_index + sym]]++] = sym;
            }
          }
          if (type === CODES) {
            base = extra = work;
            end = 19;
          } else if (type === LENS) {
            base = lbase;
            base_index -= 257;
            extra = lext;
            extra_index -= 257;
            end = 256;
          } else {
            base = dbase;
            extra = dext;
            end = -1;
          }
          huff = 0;
          sym = 0;
          len = min;
          next = table_index;
          curr = root;
          drop = 0;
          low = -1;
          used = 1 << root;
          mask = used - 1;
          if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
            return 1;
          }
          for (; ; ) {
            here_bits = len - drop;
            if (work[sym] < end) {
              here_op = 0;
              here_val = work[sym];
            } else if (work[sym] > end) {
              here_op = extra[extra_index + work[sym]];
              here_val = base[base_index + work[sym]];
            } else {
              here_op = 32 + 64;
              here_val = 0;
            }
            incr = 1 << len - drop;
            fill = 1 << curr;
            min = fill;
            do {
              fill -= incr;
              table[next + (huff >> drop) + fill] = here_bits << 24 | here_op << 16 | here_val | 0;
            } while (fill !== 0);
            incr = 1 << len - 1;
            while (huff & incr) {
              incr >>= 1;
            }
            if (incr !== 0) {
              huff &= incr - 1;
              huff += incr;
            } else {
              huff = 0;
            }
            sym++;
            if (--count[len] === 0) {
              if (len === max) {
                break;
              }
              len = lens[lens_index + work[sym]];
            }
            if (len > root && (huff & mask) !== low) {
              if (drop === 0) {
                drop = root;
              }
              next += min;
              curr = len - drop;
              left = 1 << curr;
              while (curr + drop < max) {
                left -= count[curr + drop];
                if (left <= 0) {
                  break;
                }
                curr++;
                left <<= 1;
              }
              used += 1 << curr;
              if (type === LENS && used > ENOUGH_LENS || type === DISTS && used > ENOUGH_DISTS) {
                return 1;
              }
              low = huff & mask;
              table[low] = root << 24 | curr << 16 | next - table_index | 0;
            }
          }
          if (huff !== 0) {
            table[next + huff] = len - drop << 24 | 64 << 16 | 0;
          }
          opts.bits = root;
          return 0;
        };
      }, { "../utils/common": 41 }], 51: [function(require2, module3, exports3) {
        "use strict";
        module3.exports = {
          2: "need dictionary",
          /* Z_NEED_DICT       2  */
          1: "stream end",
          /* Z_STREAM_END      1  */
          0: "",
          /* Z_OK              0  */
          "-1": "file error",
          /* Z_ERRNO         (-1) */
          "-2": "stream error",
          /* Z_STREAM_ERROR  (-2) */
          "-3": "data error",
          /* Z_DATA_ERROR    (-3) */
          "-4": "insufficient memory",
          /* Z_MEM_ERROR     (-4) */
          "-5": "buffer error",
          /* Z_BUF_ERROR     (-5) */
          "-6": "incompatible version"
          /* Z_VERSION_ERROR (-6) */
        };
      }, {}], 52: [function(require2, module3, exports3) {
        "use strict";
        var utils = require2("../utils/common");
        var Z_FIXED = 4;
        var Z_BINARY = 0;
        var Z_TEXT = 1;
        var Z_UNKNOWN = 2;
        function zero(buf) {
          var len = buf.length;
          while (--len >= 0) {
            buf[len] = 0;
          }
        }
        var STORED_BLOCK = 0;
        var STATIC_TREES = 1;
        var DYN_TREES = 2;
        var MIN_MATCH = 3;
        var MAX_MATCH = 258;
        var LENGTH_CODES = 29;
        var LITERALS = 256;
        var L_CODES = LITERALS + 1 + LENGTH_CODES;
        var D_CODES = 30;
        var BL_CODES = 19;
        var HEAP_SIZE = 2 * L_CODES + 1;
        var MAX_BITS = 15;
        var Buf_size = 16;
        var MAX_BL_BITS = 7;
        var END_BLOCK = 256;
        var REP_3_6 = 16;
        var REPZ_3_10 = 17;
        var REPZ_11_138 = 18;
        var extra_lbits = (
          /* extra bits for each length code */
          [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
        );
        var extra_dbits = (
          /* extra bits for each distance code */
          [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
        );
        var extra_blbits = (
          /* extra bits for each bit length code */
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]
        );
        var bl_order = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
        var DIST_CODE_LEN = 512;
        var static_ltree = new Array((L_CODES + 2) * 2);
        zero(static_ltree);
        var static_dtree = new Array(D_CODES * 2);
        zero(static_dtree);
        var _dist_code = new Array(DIST_CODE_LEN);
        zero(_dist_code);
        var _length_code = new Array(MAX_MATCH - MIN_MATCH + 1);
        zero(_length_code);
        var base_length = new Array(LENGTH_CODES);
        zero(base_length);
        var base_dist = new Array(D_CODES);
        zero(base_dist);
        function StaticTreeDesc(static_tree, extra_bits, extra_base, elems, max_length) {
          this.static_tree = static_tree;
          this.extra_bits = extra_bits;
          this.extra_base = extra_base;
          this.elems = elems;
          this.max_length = max_length;
          this.has_stree = static_tree && static_tree.length;
        }
        var static_l_desc;
        var static_d_desc;
        var static_bl_desc;
        function TreeDesc(dyn_tree, stat_desc) {
          this.dyn_tree = dyn_tree;
          this.max_code = 0;
          this.stat_desc = stat_desc;
        }
        function d_code(dist) {
          return dist < 256 ? _dist_code[dist] : _dist_code[256 + (dist >>> 7)];
        }
        function put_short(s, w) {
          s.pending_buf[s.pending++] = w & 255;
          s.pending_buf[s.pending++] = w >>> 8 & 255;
        }
        function send_bits(s, value, length) {
          if (s.bi_valid > Buf_size - length) {
            s.bi_buf |= value << s.bi_valid & 65535;
            put_short(s, s.bi_buf);
            s.bi_buf = value >> Buf_size - s.bi_valid;
            s.bi_valid += length - Buf_size;
          } else {
            s.bi_buf |= value << s.bi_valid & 65535;
            s.bi_valid += length;
          }
        }
        function send_code(s, c, tree) {
          send_bits(
            s,
            tree[c * 2],
            tree[c * 2 + 1]
            /*.Len*/
          );
        }
        function bi_reverse(code, len) {
          var res = 0;
          do {
            res |= code & 1;
            code >>>= 1;
            res <<= 1;
          } while (--len > 0);
          return res >>> 1;
        }
        function bi_flush(s) {
          if (s.bi_valid === 16) {
            put_short(s, s.bi_buf);
            s.bi_buf = 0;
            s.bi_valid = 0;
          } else if (s.bi_valid >= 8) {
            s.pending_buf[s.pending++] = s.bi_buf & 255;
            s.bi_buf >>= 8;
            s.bi_valid -= 8;
          }
        }
        function gen_bitlen(s, desc) {
          var tree = desc.dyn_tree;
          var max_code = desc.max_code;
          var stree = desc.stat_desc.static_tree;
          var has_stree = desc.stat_desc.has_stree;
          var extra = desc.stat_desc.extra_bits;
          var base = desc.stat_desc.extra_base;
          var max_length = desc.stat_desc.max_length;
          var h;
          var n, m;
          var bits;
          var xbits;
          var f;
          var overflow = 0;
          for (bits = 0; bits <= MAX_BITS; bits++) {
            s.bl_count[bits] = 0;
          }
          tree[s.heap[s.heap_max] * 2 + 1] = 0;
          for (h = s.heap_max + 1; h < HEAP_SIZE; h++) {
            n = s.heap[h];
            bits = tree[tree[n * 2 + 1] * 2 + 1] + 1;
            if (bits > max_length) {
              bits = max_length;
              overflow++;
            }
            tree[n * 2 + 1] = bits;
            if (n > max_code) {
              continue;
            }
            s.bl_count[bits]++;
            xbits = 0;
            if (n >= base) {
              xbits = extra[n - base];
            }
            f = tree[n * 2];
            s.opt_len += f * (bits + xbits);
            if (has_stree) {
              s.static_len += f * (stree[n * 2 + 1] + xbits);
            }
          }
          if (overflow === 0) {
            return;
          }
          do {
            bits = max_length - 1;
            while (s.bl_count[bits] === 0) {
              bits--;
            }
            s.bl_count[bits]--;
            s.bl_count[bits + 1] += 2;
            s.bl_count[max_length]--;
            overflow -= 2;
          } while (overflow > 0);
          for (bits = max_length; bits !== 0; bits--) {
            n = s.bl_count[bits];
            while (n !== 0) {
              m = s.heap[--h];
              if (m > max_code) {
                continue;
              }
              if (tree[m * 2 + 1] !== bits) {
                s.opt_len += (bits - tree[m * 2 + 1]) * tree[m * 2];
                tree[m * 2 + 1] = bits;
              }
              n--;
            }
          }
        }
        function gen_codes(tree, max_code, bl_count) {
          var next_code = new Array(MAX_BITS + 1);
          var code = 0;
          var bits;
          var n;
          for (bits = 1; bits <= MAX_BITS; bits++) {
            next_code[bits] = code = code + bl_count[bits - 1] << 1;
          }
          for (n = 0; n <= max_code; n++) {
            var len = tree[n * 2 + 1];
            if (len === 0) {
              continue;
            }
            tree[n * 2] = bi_reverse(next_code[len]++, len);
          }
        }
        function tr_static_init() {
          var n;
          var bits;
          var length;
          var code;
          var dist;
          var bl_count = new Array(MAX_BITS + 1);
          length = 0;
          for (code = 0; code < LENGTH_CODES - 1; code++) {
            base_length[code] = length;
            for (n = 0; n < 1 << extra_lbits[code]; n++) {
              _length_code[length++] = code;
            }
          }
          _length_code[length - 1] = code;
          dist = 0;
          for (code = 0; code < 16; code++) {
            base_dist[code] = dist;
            for (n = 0; n < 1 << extra_dbits[code]; n++) {
              _dist_code[dist++] = code;
            }
          }
          dist >>= 7;
          for (; code < D_CODES; code++) {
            base_dist[code] = dist << 7;
            for (n = 0; n < 1 << extra_dbits[code] - 7; n++) {
              _dist_code[256 + dist++] = code;
            }
          }
          for (bits = 0; bits <= MAX_BITS; bits++) {
            bl_count[bits] = 0;
          }
          n = 0;
          while (n <= 143) {
            static_ltree[n * 2 + 1] = 8;
            n++;
            bl_count[8]++;
          }
          while (n <= 255) {
            static_ltree[n * 2 + 1] = 9;
            n++;
            bl_count[9]++;
          }
          while (n <= 279) {
            static_ltree[n * 2 + 1] = 7;
            n++;
            bl_count[7]++;
          }
          while (n <= 287) {
            static_ltree[n * 2 + 1] = 8;
            n++;
            bl_count[8]++;
          }
          gen_codes(static_ltree, L_CODES + 1, bl_count);
          for (n = 0; n < D_CODES; n++) {
            static_dtree[n * 2 + 1] = 5;
            static_dtree[n * 2] = bi_reverse(n, 5);
          }
          static_l_desc = new StaticTreeDesc(static_ltree, extra_lbits, LITERALS + 1, L_CODES, MAX_BITS);
          static_d_desc = new StaticTreeDesc(static_dtree, extra_dbits, 0, D_CODES, MAX_BITS);
          static_bl_desc = new StaticTreeDesc(new Array(0), extra_blbits, 0, BL_CODES, MAX_BL_BITS);
        }
        function init_block(s) {
          var n;
          for (n = 0; n < L_CODES; n++) {
            s.dyn_ltree[n * 2] = 0;
          }
          for (n = 0; n < D_CODES; n++) {
            s.dyn_dtree[n * 2] = 0;
          }
          for (n = 0; n < BL_CODES; n++) {
            s.bl_tree[n * 2] = 0;
          }
          s.dyn_ltree[END_BLOCK * 2] = 1;
          s.opt_len = s.static_len = 0;
          s.last_lit = s.matches = 0;
        }
        function bi_windup(s) {
          if (s.bi_valid > 8) {
            put_short(s, s.bi_buf);
          } else if (s.bi_valid > 0) {
            s.pending_buf[s.pending++] = s.bi_buf;
          }
          s.bi_buf = 0;
          s.bi_valid = 0;
        }
        function copy_block(s, buf, len, header) {
          bi_windup(s);
          if (header) {
            put_short(s, len);
            put_short(s, ~len);
          }
          utils.arraySet(s.pending_buf, s.window, buf, len, s.pending);
          s.pending += len;
        }
        function smaller(tree, n, m, depth) {
          var _n2 = n * 2;
          var _m2 = m * 2;
          return tree[_n2] < tree[_m2] || tree[_n2] === tree[_m2] && depth[n] <= depth[m];
        }
        function pqdownheap(s, tree, k) {
          var v = s.heap[k];
          var j = k << 1;
          while (j <= s.heap_len) {
            if (j < s.heap_len && smaller(tree, s.heap[j + 1], s.heap[j], s.depth)) {
              j++;
            }
            if (smaller(tree, v, s.heap[j], s.depth)) {
              break;
            }
            s.heap[k] = s.heap[j];
            k = j;
            j <<= 1;
          }
          s.heap[k] = v;
        }
        function compress_block(s, ltree, dtree) {
          var dist;
          var lc;
          var lx = 0;
          var code;
          var extra;
          if (s.last_lit !== 0) {
            do {
              dist = s.pending_buf[s.d_buf + lx * 2] << 8 | s.pending_buf[s.d_buf + lx * 2 + 1];
              lc = s.pending_buf[s.l_buf + lx];
              lx++;
              if (dist === 0) {
                send_code(s, lc, ltree);
              } else {
                code = _length_code[lc];
                send_code(s, code + LITERALS + 1, ltree);
                extra = extra_lbits[code];
                if (extra !== 0) {
                  lc -= base_length[code];
                  send_bits(s, lc, extra);
                }
                dist--;
                code = d_code(dist);
                send_code(s, code, dtree);
                extra = extra_dbits[code];
                if (extra !== 0) {
                  dist -= base_dist[code];
                  send_bits(s, dist, extra);
                }
              }
            } while (lx < s.last_lit);
          }
          send_code(s, END_BLOCK, ltree);
        }
        function build_tree(s, desc) {
          var tree = desc.dyn_tree;
          var stree = desc.stat_desc.static_tree;
          var has_stree = desc.stat_desc.has_stree;
          var elems = desc.stat_desc.elems;
          var n, m;
          var max_code = -1;
          var node;
          s.heap_len = 0;
          s.heap_max = HEAP_SIZE;
          for (n = 0; n < elems; n++) {
            if (tree[n * 2] !== 0) {
              s.heap[++s.heap_len] = max_code = n;
              s.depth[n] = 0;
            } else {
              tree[n * 2 + 1] = 0;
            }
          }
          while (s.heap_len < 2) {
            node = s.heap[++s.heap_len] = max_code < 2 ? ++max_code : 0;
            tree[node * 2] = 1;
            s.depth[node] = 0;
            s.opt_len--;
            if (has_stree) {
              s.static_len -= stree[node * 2 + 1];
            }
          }
          desc.max_code = max_code;
          for (n = s.heap_len >> 1; n >= 1; n--) {
            pqdownheap(s, tree, n);
          }
          node = elems;
          do {
            n = s.heap[
              1
              /*SMALLEST*/
            ];
            s.heap[
              1
              /*SMALLEST*/
            ] = s.heap[s.heap_len--];
            pqdownheap(
              s,
              tree,
              1
              /*SMALLEST*/
            );
            m = s.heap[
              1
              /*SMALLEST*/
            ];
            s.heap[--s.heap_max] = n;
            s.heap[--s.heap_max] = m;
            tree[node * 2] = tree[n * 2] + tree[m * 2];
            s.depth[node] = (s.depth[n] >= s.depth[m] ? s.depth[n] : s.depth[m]) + 1;
            tree[n * 2 + 1] = tree[m * 2 + 1] = node;
            s.heap[
              1
              /*SMALLEST*/
            ] = node++;
            pqdownheap(
              s,
              tree,
              1
              /*SMALLEST*/
            );
          } while (s.heap_len >= 2);
          s.heap[--s.heap_max] = s.heap[
            1
            /*SMALLEST*/
          ];
          gen_bitlen(s, desc);
          gen_codes(tree, max_code, s.bl_count);
        }
        function scan_tree(s, tree, max_code) {
          var n;
          var prevlen = -1;
          var curlen;
          var nextlen = tree[0 * 2 + 1];
          var count = 0;
          var max_count = 7;
          var min_count = 4;
          if (nextlen === 0) {
            max_count = 138;
            min_count = 3;
          }
          tree[(max_code + 1) * 2 + 1] = 65535;
          for (n = 0; n <= max_code; n++) {
            curlen = nextlen;
            nextlen = tree[(n + 1) * 2 + 1];
            if (++count < max_count && curlen === nextlen) {
              continue;
            } else if (count < min_count) {
              s.bl_tree[curlen * 2] += count;
            } else if (curlen !== 0) {
              if (curlen !== prevlen) {
                s.bl_tree[curlen * 2]++;
              }
              s.bl_tree[REP_3_6 * 2]++;
            } else if (count <= 10) {
              s.bl_tree[REPZ_3_10 * 2]++;
            } else {
              s.bl_tree[REPZ_11_138 * 2]++;
            }
            count = 0;
            prevlen = curlen;
            if (nextlen === 0) {
              max_count = 138;
              min_count = 3;
            } else if (curlen === nextlen) {
              max_count = 6;
              min_count = 3;
            } else {
              max_count = 7;
              min_count = 4;
            }
          }
        }
        function send_tree(s, tree, max_code) {
          var n;
          var prevlen = -1;
          var curlen;
          var nextlen = tree[0 * 2 + 1];
          var count = 0;
          var max_count = 7;
          var min_count = 4;
          if (nextlen === 0) {
            max_count = 138;
            min_count = 3;
          }
          for (n = 0; n <= max_code; n++) {
            curlen = nextlen;
            nextlen = tree[(n + 1) * 2 + 1];
            if (++count < max_count && curlen === nextlen) {
              continue;
            } else if (count < min_count) {
              do {
                send_code(s, curlen, s.bl_tree);
              } while (--count !== 0);
            } else if (curlen !== 0) {
              if (curlen !== prevlen) {
                send_code(s, curlen, s.bl_tree);
                count--;
              }
              send_code(s, REP_3_6, s.bl_tree);
              send_bits(s, count - 3, 2);
            } else if (count <= 10) {
              send_code(s, REPZ_3_10, s.bl_tree);
              send_bits(s, count - 3, 3);
            } else {
              send_code(s, REPZ_11_138, s.bl_tree);
              send_bits(s, count - 11, 7);
            }
            count = 0;
            prevlen = curlen;
            if (nextlen === 0) {
              max_count = 138;
              min_count = 3;
            } else if (curlen === nextlen) {
              max_count = 6;
              min_count = 3;
            } else {
              max_count = 7;
              min_count = 4;
            }
          }
        }
        function build_bl_tree(s) {
          var max_blindex;
          scan_tree(s, s.dyn_ltree, s.l_desc.max_code);
          scan_tree(s, s.dyn_dtree, s.d_desc.max_code);
          build_tree(s, s.bl_desc);
          for (max_blindex = BL_CODES - 1; max_blindex >= 3; max_blindex--) {
            if (s.bl_tree[bl_order[max_blindex] * 2 + 1] !== 0) {
              break;
            }
          }
          s.opt_len += 3 * (max_blindex + 1) + 5 + 5 + 4;
          return max_blindex;
        }
        function send_all_trees(s, lcodes, dcodes, blcodes) {
          var rank;
          send_bits(s, lcodes - 257, 5);
          send_bits(s, dcodes - 1, 5);
          send_bits(s, blcodes - 4, 4);
          for (rank = 0; rank < blcodes; rank++) {
            send_bits(s, s.bl_tree[bl_order[rank] * 2 + 1], 3);
          }
          send_tree(s, s.dyn_ltree, lcodes - 1);
          send_tree(s, s.dyn_dtree, dcodes - 1);
        }
        function detect_data_type(s) {
          var black_mask = 4093624447;
          var n;
          for (n = 0; n <= 31; n++, black_mask >>>= 1) {
            if (black_mask & 1 && s.dyn_ltree[n * 2] !== 0) {
              return Z_BINARY;
            }
          }
          if (s.dyn_ltree[9 * 2] !== 0 || s.dyn_ltree[10 * 2] !== 0 || s.dyn_ltree[13 * 2] !== 0) {
            return Z_TEXT;
          }
          for (n = 32; n < LITERALS; n++) {
            if (s.dyn_ltree[n * 2] !== 0) {
              return Z_TEXT;
            }
          }
          return Z_BINARY;
        }
        var static_init_done = false;
        function _tr_init(s) {
          if (!static_init_done) {
            tr_static_init();
            static_init_done = true;
          }
          s.l_desc = new TreeDesc(s.dyn_ltree, static_l_desc);
          s.d_desc = new TreeDesc(s.dyn_dtree, static_d_desc);
          s.bl_desc = new TreeDesc(s.bl_tree, static_bl_desc);
          s.bi_buf = 0;
          s.bi_valid = 0;
          init_block(s);
        }
        function _tr_stored_block(s, buf, stored_len, last) {
          send_bits(s, (STORED_BLOCK << 1) + (last ? 1 : 0), 3);
          copy_block(s, buf, stored_len, true);
        }
        function _tr_align(s) {
          send_bits(s, STATIC_TREES << 1, 3);
          send_code(s, END_BLOCK, static_ltree);
          bi_flush(s);
        }
        function _tr_flush_block(s, buf, stored_len, last) {
          var opt_lenb, static_lenb;
          var max_blindex = 0;
          if (s.level > 0) {
            if (s.strm.data_type === Z_UNKNOWN) {
              s.strm.data_type = detect_data_type(s);
            }
            build_tree(s, s.l_desc);
            build_tree(s, s.d_desc);
            max_blindex = build_bl_tree(s);
            opt_lenb = s.opt_len + 3 + 7 >>> 3;
            static_lenb = s.static_len + 3 + 7 >>> 3;
            if (static_lenb <= opt_lenb) {
              opt_lenb = static_lenb;
            }
          } else {
            opt_lenb = static_lenb = stored_len + 5;
          }
          if (stored_len + 4 <= opt_lenb && buf !== -1) {
            _tr_stored_block(s, buf, stored_len, last);
          } else if (s.strategy === Z_FIXED || static_lenb === opt_lenb) {
            send_bits(s, (STATIC_TREES << 1) + (last ? 1 : 0), 3);
            compress_block(s, static_ltree, static_dtree);
          } else {
            send_bits(s, (DYN_TREES << 1) + (last ? 1 : 0), 3);
            send_all_trees(s, s.l_desc.max_code + 1, s.d_desc.max_code + 1, max_blindex + 1);
            compress_block(s, s.dyn_ltree, s.dyn_dtree);
          }
          init_block(s);
          if (last) {
            bi_windup(s);
          }
        }
        function _tr_tally(s, dist, lc) {
          s.pending_buf[s.d_buf + s.last_lit * 2] = dist >>> 8 & 255;
          s.pending_buf[s.d_buf + s.last_lit * 2 + 1] = dist & 255;
          s.pending_buf[s.l_buf + s.last_lit] = lc & 255;
          s.last_lit++;
          if (dist === 0) {
            s.dyn_ltree[lc * 2]++;
          } else {
            s.matches++;
            dist--;
            s.dyn_ltree[(_length_code[lc] + LITERALS + 1) * 2]++;
            s.dyn_dtree[d_code(dist) * 2]++;
          }
          return s.last_lit === s.lit_bufsize - 1;
        }
        exports3._tr_init = _tr_init;
        exports3._tr_stored_block = _tr_stored_block;
        exports3._tr_flush_block = _tr_flush_block;
        exports3._tr_tally = _tr_tally;
        exports3._tr_align = _tr_align;
      }, { "../utils/common": 41 }], 53: [function(require2, module3, exports3) {
        "use strict";
        function ZStream() {
          this.input = null;
          this.next_in = 0;
          this.avail_in = 0;
          this.total_in = 0;
          this.output = null;
          this.next_out = 0;
          this.avail_out = 0;
          this.total_out = 0;
          this.msg = "";
          this.state = null;
          this.data_type = 2;
          this.adler = 0;
        }
        module3.exports = ZStream;
      }, {}], 54: [function(require2, module3, exports3) {
        (function(global2) {
          (function(global3, undefined2) {
            "use strict";
            if (global3.setImmediate) {
              return;
            }
            var nextHandle = 1;
            var tasksByHandle = {};
            var currentlyRunningATask = false;
            var doc = global3.document;
            var registerImmediate;
            function setImmediate2(callback) {
              if (typeof callback !== "function") {
                callback = new Function("" + callback);
              }
              var args = new Array(arguments.length - 1);
              for (var i = 0; i < args.length; i++) {
                args[i] = arguments[i + 1];
              }
              var task = { callback, args };
              tasksByHandle[nextHandle] = task;
              registerImmediate(nextHandle);
              return nextHandle++;
            }
            function clearImmediate(handle) {
              delete tasksByHandle[handle];
            }
            function run2(task) {
              var callback = task.callback;
              var args = task.args;
              switch (args.length) {
                case 0:
                  callback();
                  break;
                case 1:
                  callback(args[0]);
                  break;
                case 2:
                  callback(args[0], args[1]);
                  break;
                case 3:
                  callback(args[0], args[1], args[2]);
                  break;
                default:
                  callback.apply(undefined2, args);
                  break;
              }
            }
            function runIfPresent(handle) {
              if (currentlyRunningATask) {
                setTimeout(runIfPresent, 0, handle);
              } else {
                var task = tasksByHandle[handle];
                if (task) {
                  currentlyRunningATask = true;
                  try {
                    run2(task);
                  } finally {
                    clearImmediate(handle);
                    currentlyRunningATask = false;
                  }
                }
              }
            }
            function installNextTickImplementation() {
              registerImmediate = function(handle) {
                process.nextTick(function() {
                  runIfPresent(handle);
                });
              };
            }
            function canUsePostMessage() {
              if (global3.postMessage && !global3.importScripts) {
                var postMessageIsAsynchronous = true;
                var oldOnMessage = global3.onmessage;
                global3.onmessage = function() {
                  postMessageIsAsynchronous = false;
                };
                global3.postMessage("", "*");
                global3.onmessage = oldOnMessage;
                return postMessageIsAsynchronous;
              }
            }
            function installPostMessageImplementation() {
              var messagePrefix = "setImmediate$" + Math.random() + "$";
              var onGlobalMessage = function(event) {
                if (event.source === global3 && typeof event.data === "string" && event.data.indexOf(messagePrefix) === 0) {
                  runIfPresent(+event.data.slice(messagePrefix.length));
                }
              };
              if (global3.addEventListener) {
                global3.addEventListener("message", onGlobalMessage, false);
              } else {
                global3.attachEvent("onmessage", onGlobalMessage);
              }
              registerImmediate = function(handle) {
                global3.postMessage(messagePrefix + handle, "*");
              };
            }
            function installMessageChannelImplementation() {
              var channel = new MessageChannel();
              channel.port1.onmessage = function(event) {
                var handle = event.data;
                runIfPresent(handle);
              };
              registerImmediate = function(handle) {
                channel.port2.postMessage(handle);
              };
            }
            function installReadyStateChangeImplementation() {
              var html = doc.documentElement;
              registerImmediate = function(handle) {
                var script = doc.createElement("script");
                script.onreadystatechange = function() {
                  runIfPresent(handle);
                  script.onreadystatechange = null;
                  html.removeChild(script);
                  script = null;
                };
                html.appendChild(script);
              };
            }
            function installSetTimeoutImplementation() {
              registerImmediate = function(handle) {
                setTimeout(runIfPresent, 0, handle);
              };
            }
            var attachTo = Object.getPrototypeOf && Object.getPrototypeOf(global3);
            attachTo = attachTo && attachTo.setTimeout ? attachTo : global3;
            if ({}.toString.call(global3.process) === "[object process]") {
              installNextTickImplementation();
            } else if (canUsePostMessage()) {
              installPostMessageImplementation();
            } else if (global3.MessageChannel) {
              installMessageChannelImplementation();
            } else if (doc && "onreadystatechange" in doc.createElement("script")) {
              installReadyStateChangeImplementation();
            } else {
              installSetTimeoutImplementation();
            }
            attachTo.setImmediate = setImmediate2;
            attachTo.clearImmediate = clearImmediate;
          })(typeof self === "undefined" ? typeof global2 === "undefined" ? this : global2 : self);
        }).call(this, typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});
      }, {}] }, {}, [10])(10);
    });
  }
});

// node_modules/tabularjs/src/utils/loader.js
var fs = null;
var iconv = null;
async function loadAsBuffer(input) {
  if (input instanceof Uint8Array) return input;
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  if (typeof input === "string") {
    if (!fs) fs = await import("fs");
    return new Uint8Array(fs.readFileSync(input));
  }
  if (typeof File !== "undefined" && input instanceof File || typeof Blob !== "undefined" && input instanceof Blob) {
    return new Uint8Array(await input.arrayBuffer());
  }
  throw new Error("Invalid input: expected file path, File, Blob, Uint8Array, or Buffer");
}
function detectBOM(buffer) {
  if (buffer.length >= 3 && buffer[0] === 239 && buffer[1] === 187 && buffer[2] === 191) return "utf-8";
  if (buffer.length >= 2 && buffer[0] === 255 && buffer[1] === 254) return "utf-16le";
  if (buffer.length >= 2 && buffer[0] === 254 && buffer[1] === 255) return "utf-16be";
  return null;
}
async function loadAsString(input, encoding = "utf-8") {
  const buffer = await loadAsBuffer(input);
  const enc = detectBOM(buffer) || (encoding || "utf-8").toLowerCase();
  let decoder = null;
  try {
    decoder = new TextDecoder(enc);
  } catch (e) {
  }
  if (decoder) {
    return stripBOM(decoder.decode(buffer));
  }
  if (!iconv) {
    try {
      const iconvModule = await import("iconv-lite");
      iconv = iconvModule.default || iconvModule;
    } catch (e) {
      throw new Error(`Encoding '${encoding}' requires iconv-lite package. Install with: npm install iconv-lite`);
    }
  }
  return stripBOM(iconv.decode(Buffer.from(buffer), encoding));
}
function stripBOM(text) {
  return text.charCodeAt(0) === 65279 ? text.slice(1) : text;
}
async function detectEncoding(input) {
  try {
    const chardet = await import("chardet");
    let buffer;
    if (typeof input === "string") {
      if (!fs) fs = await import("fs");
      buffer = fs.readFileSync(input);
    } else if (input instanceof Uint8Array) {
      buffer = Buffer.from(input);
    } else if (typeof Buffer !== "undefined" && Buffer.isBuffer(input)) {
      buffer = input;
    } else {
      throw new Error("detectEncoding: expected file path, Uint8Array, or Buffer");
    }
    const detected = chardet.default.detect(buffer);
    const encodingMap = {
      "UTF-8": "utf-8",
      "UTF-16LE": "utf-16le",
      "UTF-16BE": "utf-16be",
      "ISO-8859-1": "latin1",
      "windows-1252": "windows-1252",
      "windows-1251": "windows-1251",
      "GB2312": "gb2312",
      "GB18030": "gb18030",
      "Big5": "big5",
      "EUC-JP": "euc-jp",
      "EUC-KR": "euc-kr",
      "Shift_JIS": "shift_jis"
    };
    return encodingMap[detected] || detected?.toLowerCase() || "utf-8";
  } catch (error) {
    console.warn("Encoding detection failed, using utf-8:", error.message);
    return "utf-8";
  }
}
async function parse(parserFn, input, options = {}) {
  try {
    const result = await parserFn(input, options);
    if (options.onload) options.onload(result);
    return result;
  } catch (error) {
    if (options.onerror) options.onerror(error);
    throw error;
  }
}

// node_modules/tabularjs/src/utils/helpers.js
var columnNames = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
var getColumnNameCache = {};
var getColumnName = function(num) {
  if (typeof num === "string") {
    num = parseInt(num);
  }
  let result = getColumnNameCache[num];
  if (typeof result !== "undefined") {
    return result;
  } else {
    let letter = "";
    let quotient = num + 1;
    let remainder;
    while (quotient > 0) {
      remainder = (quotient - 1) % 26;
      letter = columnNames[remainder] + letter;
      quotient = (quotient - remainder) / 26 | 0;
    }
    return getColumnNameCache[num] = letter;
  }
};
var getCellNameFromCoords = function(x, y) {
  if (typeof x === "string") {
    x = parseInt(x);
  }
  if (typeof y === "string") {
    y = parseInt(y);
  }
  return getColumnName(x) + (y + 1);
};
var getCoordsFromCellName = function(name) {
  if (!name) {
    return [];
  }
  let letter = null;
  let number = [];
  let size = name.length;
  let c;
  for (let i = 0; i < size; i++) {
    c = name.charCodeAt(i);
    if (c >= 65 && c <= 90) {
      letter = letter * 26 + (c - 64);
    } else if (c >= 48 && c <= 57) {
      number.push(c - 48);
    }
  }
  let total = null;
  size = number.length;
  if (size) {
    for (let i = 0; i < size; i++) {
      total = total * 10 + number[i];
    }
    if (total) {
      total = total - 1;
    }
  }
  if (letter === null) {
    return [letter, total];
  }
  return [letter - 1, total];
};
var getColumnIndex = function(letter) {
  let index = 0;
  for (let i = 0; i < letter.length; i++) {
    index = index * 26 + (letter.charCodeAt(i) - 65 + 1);
  }
  return index - 1;
};
var getProp = function(node, propName) {
  if (!node.props) return void 0;
  const prop = node.props.find((p) => p.name === propName || p.name.endsWith(":" + propName));
  return prop ? prop.value : void 0;
};
var getChildren = function(node, type) {
  if (!node.children) return [];
  return node.children.filter(
    (child) => child.type === type || child.type.endsWith(":" + type)
  );
};
var getTextContent = function(node) {
  if (!node) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) {
    return node.map((n) => getTextContent(n)).join("");
  }
  if (node.type === "#text" && node.props) {
    const textProp = node.props.find((p) => p.name === "textContent");
    if (textProp) return textProp.value;
  }
  if (node.children) {
    return getTextContent(node.children);
  }
  return "";
};
var parseAttributes = function(element) {
  const attrs = {};
  if (element && element.props) {
    element.props.forEach((attr) => {
      attrs[attr.name] = attr.value;
    });
  }
  if (element && element.attributes) {
    element.attributes.forEach((attr) => {
      attrs[attr.name] = attr.value;
    });
  }
  return attrs;
};
var findNodes = function(node, type) {
  const results = [];
  const search = (n) => {
    if (!n) return;
    if (Array.isArray(n)) {
      n.forEach(search);
      return;
    }
    if (typeof n === "object") {
      if (n.type === type) {
        results.push(n);
      }
      if (n.children) {
        search(n.children);
      }
    }
  };
  search(node);
  return results;
};
var readUInt8 = function(buffer, offset) {
  return buffer[offset];
};
var readUInt16LE = function(buffer, offset) {
  return buffer[offset] | buffer[offset + 1] << 8;
};
var readUInt32LE = function(buffer, offset) {
  return (buffer[offset] | buffer[offset + 1] << 8 | buffer[offset + 2] << 16 | buffer[offset + 3] << 24) >>> 0;
};
var readInt16LE = function(buffer, offset) {
  const val = readUInt16LE(buffer, offset);
  return val > 32767 ? val - 65536 : val;
};
var readFloat64LE = function(buffer, offset) {
  const view = new DataView(buffer.buffer, buffer.byteOffset + offset, 8);
  return view.getFloat64(0, true);
};
var XML_ENTITIES = { quot: '"', amp: "&", lt: "<", gt: ">", apos: "'" };
var decodeHTMLEntities = function(text) {
  return text.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(quot|amp|lt|gt|apos));/gi, (match, dec, hex, name) => {
    if (name) return XML_ENTITIES[name.toLowerCase()];
    const code = dec !== void 0 ? parseInt(dec, 10) : parseInt(hex, 16);
    return code <= 1114111 ? String.fromCodePoint(code) : "\uFFFD";
  });
};
var convertWidthToPixels = function(width, unit = "pt") {
  if (!width || isNaN(width)) return 100;
  switch (unit) {
    case "pt":
      return Math.round(parseFloat(width) * 7.15);
    case "char":
      return Math.round(parseFloat(width) * 8.43);
    case "px":
      return Math.round(parseFloat(width));
    default:
      return Math.round(parseFloat(width) * 7.15);
  }
};
var convertR1C1toA1 = function(formula, currentRow, currentCol) {
  if (!formula) return formula;
  formula = decodeHTMLEntities(formula);
  const r1c1Pattern = /R(\[?-?\d+\]?)?C(\[?-?\d+\]?)?/g;
  return formula.replace(r1c1Pattern, (match, rowPart, colPart) => {
    let row, col;
    let rowAbsolute = true;
    let colAbsolute = true;
    if (!rowPart) {
      row = currentRow;
      rowAbsolute = false;
    } else if (rowPart.startsWith("[")) {
      const offset = parseInt(rowPart.slice(1, -1));
      row = currentRow + offset;
      rowAbsolute = false;
    } else {
      row = parseInt(rowPart) - 1;
      rowAbsolute = true;
    }
    if (!colPart) {
      col = currentCol;
      colAbsolute = false;
    } else if (colPart.startsWith("[")) {
      const offset = parseInt(colPart.slice(1, -1));
      col = currentCol + offset;
      colAbsolute = false;
    } else {
      col = parseInt(colPart) - 1;
      colAbsolute = true;
    }
    const colLetter = getColumnName(col);
    const rowNumber = row + 1;
    const colPrefix = colAbsolute ? "$" : "";
    const rowPrefix = rowAbsolute ? "$" : "";
    return colPrefix + colLetter + rowPrefix + rowNumber;
  });
};
var getDefaultTheme = function() {
  return {
    arrayColors: [
      "FFFFFF",
      "000000",
      "E7E6E6",
      "44546A",
      "4472C4",
      "ED7D31",
      "A5A5A5",
      "FFC000",
      "5B9BD5",
      "70AD47",
      "0563C1",
      "954F72"
    ],
    objColors: {
      dk1: "000000",
      lt1: "FFFFFF",
      dk2: "44546A",
      lt2: "E7E6E6",
      accent1: "4472C4",
      accent2: "ED7D31",
      accent3: "A5A5A5",
      accent4: "FFC000",
      accent5: "5B9BD5",
      accent6: "70AD47",
      hlink: "0563C1",
      folHlink: "954F72",
      tx1: "000000",
      tx2: "44546A",
      bg1: "FFFFFF",
      bg2: "E7E6E6"
    }
  };
};
var borderStyles = {
  thin: ["solid", "1px"],
  medium: ["solid", "2px"],
  thick: ["solid", "3px"],
  dotted: ["dotted", "1px"],
  dashed: ["dashed", "1px"],
  double: ["double", "3px"],
  mediumDashed: ["dashed", "2px"]
};
var excelValidationTypes = {
  whole: "number",
  decimal: "number",
  list: "list",
  textLength: "textLength",
  date: "date",
  custom: "formula",
  time: "time"
};
var excelValidationOperations = {
  notBetween: "not between",
  equal: "=",
  notEqual: "!=",
  greaterThan: ">",
  lessThan: "<",
  greaterThanOrEqual: ">=",
  lessThanOrEqual: "<="
};
var exclusions = ["_xlfn.", "_xll.", "_xlws.", "_xlpm.", "_xleta.", "_xlnm."];

// node_modules/tabularjs/src/utils/cfb.js
/**
 * Custom Compound File Binary (CFB) / OLE2 Parser
 *
 * Lightweight MIT-licensed implementation for reading Microsoft Compound File Binary format.
 * Based on [MS-CFB] Microsoft Compound File Binary File Format specification.
 *
 * Only implements READ functionality - no write support needed.
 * Focused on extracting streams from XLS files.
 *
 * @license MIT
 */
var HEADER_SIGNATURE = [208, 207, 17, 224, 161, 177, 26, 225];
var HEADER_CLSID_NULL = new Array(16).fill(0);
var FREESECT = 4294967295;
var MAXREGSECT = 4294967290;
var ENTRY_TYPES = {
  UNKNOWN: 0,
  STORAGE: 1,
  STREAM: 2,
  ROOT: 5
};
function parseHeader(buffer) {
  for (let i = 0; i < 8; i++) {
    if (buffer[i] !== HEADER_SIGNATURE[i]) {
      throw new Error("Invalid CFB signature");
    }
  }
  const minorVersion = readUInt16LE(buffer, 24);
  const majorVersion = readUInt16LE(buffer, 26);
  const byteOrder = readUInt16LE(buffer, 28);
  if (byteOrder !== 65534) {
    throw new Error("Invalid byte order marker");
  }
  const sectorShift = readUInt16LE(buffer, 30);
  const miniSectorShift = readUInt16LE(buffer, 32);
  const sectorSize = 1 << sectorShift;
  const miniSectorSize = 1 << miniSectorShift;
  const totalSectors = readUInt32LE(buffer, 40);
  const fatSectors = readUInt32LE(buffer, 44);
  const firstDirSector = readUInt32LE(buffer, 48);
  const transactionSignature = readUInt32LE(buffer, 52);
  const miniStreamCutoff = readUInt32LE(buffer, 56);
  const firstMiniFatSector = readUInt32LE(buffer, 60);
  const miniFatSectors = readUInt32LE(buffer, 64);
  const firstDifatSector = readUInt32LE(buffer, 68);
  const difatSectors = readUInt32LE(buffer, 72);
  const difat = [];
  for (let i = 0; i < 109; i++) {
    const sector = readUInt32LE(buffer, 76 + i * 4);
    if (sector < MAXREGSECT) {
      difat.push(sector);
    }
  }
  return {
    minorVersion,
    majorVersion,
    sectorShift,
    miniSectorShift,
    sectorSize,
    miniSectorSize,
    totalSectors,
    fatSectors,
    firstDirSector,
    transactionSignature,
    miniStreamCutoff,
    firstMiniFatSector,
    miniFatSectors,
    firstDifatSector,
    difatSectors,
    difat
  };
}
function readSector(buffer, sectorId, sectorSize) {
  const offset = (sectorId + 1) * sectorSize;
  if (offset >= buffer.length) {
    return null;
  }
  if (offset + sectorSize > buffer.length) {
    const padded = new Uint8Array(sectorSize);
    padded.set(buffer.subarray(offset));
    return padded;
  }
  return buffer.slice(offset, offset + sectorSize);
}
function buildFAT(buffer, header) {
  const { sectorSize, difat, firstDifatSector, difatSectors } = header;
  const entriesPerSector = sectorSize / 4;
  const fat = [];
  let fatSectors = [...difat];
  let difatSector = firstDifatSector;
  for (let i = 0; i < difatSectors && difatSector < MAXREGSECT; i++) {
    const sector = readSector(buffer, difatSector, sectorSize);
    if (!sector) break;
    for (let j = 0; j < entriesPerSector - 1; j++) {
      const fatSectorNum = readUInt32LE(sector, j * 4);
      if (fatSectorNum < MAXREGSECT) {
        fatSectors.push(fatSectorNum);
      }
    }
    difatSector = readUInt32LE(sector, (entriesPerSector - 1) * 4);
  }
  for (const fatSectorNum of fatSectors) {
    const sector = readSector(buffer, fatSectorNum, sectorSize);
    if (!sector) {
      for (let i = 0; i < entriesPerSector; i++) fat.push(FREESECT);
      continue;
    }
    for (let i = 0; i < entriesPerSector; i++) {
      fat.push(readUInt32LE(sector, i * 4));
    }
  }
  return fat;
}
function buildMiniFAT(buffer, header, fat) {
  const { firstMiniFatSector, miniFatSectors, sectorSize } = header;
  if (firstMiniFatSector >= MAXREGSECT || miniFatSectors === 0) {
    return [];
  }
  const entriesPerSector = sectorSize / 4;
  const miniFat = [];
  let sector = firstMiniFatSector;
  let count = 0;
  while (sector < MAXREGSECT && count < miniFatSectors) {
    const sectorData = readSector(buffer, sector, sectorSize);
    if (!sectorData) break;
    for (let i = 0; i < entriesPerSector; i++) {
      miniFat.push(readUInt32LE(sectorData, i * 4));
    }
    sector = fat[sector];
    count++;
  }
  return miniFat;
}
function readChain(buffer, startSector, fat, sectorSize, maxSize = Infinity) {
  if (startSector >= MAXREGSECT) {
    return new Uint8Array(0);
  }
  const chunks = [];
  let sector = startSector;
  let totalSize = 0;
  const maxChainSectors = Math.ceil(buffer.length / sectorSize) + 1;
  while (sector < MAXREGSECT && totalSize < maxSize) {
    const sectorData = readSector(buffer, sector, sectorSize);
    if (!sectorData) break;
    chunks.push(sectorData);
    totalSize += sectorSize;
    sector = fat[sector];
    if (chunks.length > maxChainSectors) {
      throw new Error("FAT chain too long - possible corruption");
    }
  }
  const result = new Uint8Array(Math.min(totalSize, maxSize));
  let offset = 0;
  for (const chunk of chunks) {
    const copySize = Math.min(chunk.length, maxSize - offset);
    result.set(chunk.slice(0, copySize), offset);
    offset += copySize;
    if (offset >= maxSize) break;
  }
  return result;
}
function readMiniChain(miniStream, startSector, miniFat, miniSectorSize, size) {
  if (startSector >= MAXREGSECT) {
    return new Uint8Array(0);
  }
  size = Math.min(size, miniStream.length);
  const result = new Uint8Array(size);
  let sector = startSector;
  let offset = 0;
  while (sector < MAXREGSECT && offset < size) {
    const sectorOffset = sector * miniSectorSize;
    const copySize = Math.min(miniSectorSize, size - offset, miniStream.length - sectorOffset);
    if (sectorOffset + copySize > miniStream.length) {
      break;
    }
    result.set(miniStream.slice(sectorOffset, sectorOffset + copySize), offset);
    offset += copySize;
    sector = miniFat[sector];
    if (offset > size * 2) {
      throw new Error("MiniFAT chain too long - possible corruption");
    }
  }
  return result.slice(0, offset);
}
function parseDirectoryEntry(buffer, offset) {
  let nameLength = readUInt16LE(buffer, offset + 64);
  if (nameLength > 64) nameLength = 64;
  let name = "";
  for (let i = 0; i < nameLength - 2; i += 2) {
    const charCode = readUInt16LE(buffer, offset + i);
    if (charCode === 0) break;
    name += String.fromCharCode(charCode);
  }
  const type = buffer[offset + 66];
  const color = buffer[offset + 67];
  const leftSibling = readUInt32LE(buffer, offset + 68);
  const rightSibling = readUInt32LE(buffer, offset + 72);
  const childId = readUInt32LE(buffer, offset + 76);
  const stateBits = readUInt32LE(buffer, offset + 96);
  const startSector = readUInt32LE(buffer, offset + 116);
  const sizeLow = readUInt32LE(buffer, offset + 120);
  const sizeHigh = readUInt32LE(buffer, offset + 124);
  const size = sizeHigh === 0 ? sizeLow : sizeLow + sizeHigh * 4294967296;
  return {
    name,
    type,
    color,
    leftSibling,
    rightSibling,
    childId,
    stateBits,
    startSector,
    size
  };
}
function parseDirectory(buffer, header, fat) {
  const { firstDirSector, sectorSize } = header;
  const entriesPerSector = sectorSize / 128;
  const entries = [];
  const dirData = readChain(buffer, firstDirSector, fat, sectorSize);
  for (let i = 0; i < dirData.length; i += 128) {
    if (i + 128 > dirData.length) break;
    const entry = parseDirectoryEntry(dirData, i);
    entries.push(entry);
  }
  return entries;
}
function buildPaths(entries) {
  const paths = new Array(entries.length).fill("");
  if (entries.length === 0) return paths;
  paths[0] = "/";
  function buildPath(index, parentPath) {
    if (index >= entries.length || index < 0) return;
    const entry = entries[index];
    if (!entry.name) return;
    const currentPath = parentPath === "/" ? "/" + entry.name : parentPath + "/" + entry.name;
    paths[index] = currentPath;
    if (entry.childId < entries.length && entry.childId !== index) {
      buildPath(entry.childId, currentPath);
    }
    if (entry.leftSibling < entries.length && entry.leftSibling !== index) {
      buildPath(entry.leftSibling, parentPath);
    }
    if (entry.rightSibling < entries.length && entry.rightSibling !== index) {
      buildPath(entry.rightSibling, parentPath);
    }
  }
  if (entries[0].childId < entries.length) {
    buildPath(entries[0].childId, "/");
  }
  return paths;
}
function read(buffer, options = {}) {
  if (!(buffer instanceof Uint8Array)) {
    if (Buffer.isBuffer(buffer)) {
      buffer = new Uint8Array(buffer);
    } else {
      throw new Error("Buffer must be Uint8Array or Node Buffer");
    }
  }
  if (buffer.length < 512) {
    throw new Error(`File too small: ${buffer.length} bytes`);
  }
  const header = parseHeader(buffer);
  const fat = buildFAT(buffer, header);
  const miniFat = buildMiniFAT(buffer, header, fat);
  const entries = parseDirectory(buffer, header, fat);
  const paths = buildPaths(entries);
  let miniStream = new Uint8Array(0);
  if (entries.length > 0 && entries[0].startSector < MAXREGSECT) {
    miniStream = readChain(
      buffer,
      entries[0].startSector,
      fat,
      header.sectorSize,
      entries[0].size
    );
  }
  const cfb = {
    header,
    fat,
    miniFat,
    entries,
    paths,
    miniStream,
    buffer
  };
  return cfb;
}
function find(cfb, path) {
  if (!path) return null;
  let searchPath = path.trim();
  if (!searchPath.startsWith("/")) {
    searchPath = "/" + searchPath;
  }
  searchPath = searchPath.toUpperCase();
  for (let i = 0; i < cfb.paths.length; i++) {
    const entryPath = cfb.paths[i].toUpperCase();
    if (entryPath === searchPath) {
      return createEntryObject(cfb, i);
    }
  }
  const altPath = searchPath.replace(/^\//, "");
  for (let i = 0; i < cfb.paths.length; i++) {
    const entryPath = cfb.paths[i].toUpperCase().replace(/^\//, "");
    if (entryPath === altPath) {
      return createEntryObject(cfb, i);
    }
  }
  return null;
}
function createEntryObject(cfb, index) {
  const entry = cfb.entries[index];
  const path = cfb.paths[index];
  if (entry.type !== ENTRY_TYPES.STREAM) {
    return {
      name: entry.name,
      type: entry.type,
      size: entry.size
    };
  }
  let content;
  if (entry.size < cfb.header.miniStreamCutoff) {
    content = readMiniChain(
      cfb.miniStream,
      entry.startSector,
      cfb.miniFat,
      cfb.header.miniSectorSize,
      entry.size
    );
  } else {
    content = readChain(
      cfb.buffer,
      entry.startSector,
      cfb.fat,
      cfb.header.sectorSize,
      entry.size
    );
  }
  return {
    name: entry.name,
    type: entry.type,
    size: entry.size,
    content
  };
}
function listEntries(cfb) {
  return cfb.entries.map((entry, index) => ({
    name: entry.name,
    path: cfb.paths[index],
    type: entry.type,
    size: entry.size
  })).filter((e) => e.name && e.type !== ENTRY_TYPES.UNKNOWN);
}
var cfb_default = { read, find, listEntries };

// node_modules/tabularjs/src/utils/ptg-decoder.js
var FUNCTION_ARG_COUNTS = {
  2: 1,
  3: 1,
  10: 0,
  15: 1,
  16: 1,
  17: 1,
  18: 1,
  19: 0,
  20: 1,
  21: 1,
  22: 1,
  23: 1,
  24: 1,
  25: 1,
  26: 1,
  27: 2,
  30: 2,
  31: 3,
  32: 1,
  33: 1,
  34: 0,
  35: 0,
  38: 1,
  39: 2,
  40: 3,
  41: 3,
  42: 3,
  43: 3,
  44: 3,
  45: 3,
  47: 3,
  48: 2,
  53: 1,
  61: 3,
  63: 0,
  65: 3,
  66: 3,
  67: 1,
  68: 1,
  69: 1,
  70: 1,
  71: 1,
  72: 1,
  73: 1,
  74: 0,
  75: 1,
  76: 1,
  77: 1,
  79: 2,
  80: 2,
  83: 1,
  85: 0,
  86: 1,
  89: 0,
  90: 1,
  94: 0,
  95: 0,
  97: 2,
  98: 1,
  99: 1,
  101: 3,
  102: 3,
  105: 1,
  106: 1,
  108: 2,
  111: 1,
  112: 1,
  113: 1,
  114: 1,
  117: 2,
  118: 1,
  119: 4,
  121: 1,
  126: 1,
  127: 1,
  128: 1,
  129: 1,
  130: 1,
  131: 1,
  133: 1,
  134: 1,
  135: 1,
  136: 2,
  137: 2,
  138: 2,
  140: 1,
  141: 1,
  142: 3,
  143: 4,
  144: 4,
  161: 1,
  162: 1,
  163: 1,
  164: 1,
  165: 2,
  172: 1,
  175: 2,
  176: 2,
  177: 3,
  178: 2,
  179: 1,
  184: 1,
  186: 1,
  189: 3,
  190: 1,
  195: 3,
  196: 3,
  197: 1,
  198: 1,
  199: 3,
  201: 1,
  207: 4,
  210: 3,
  211: 1,
  212: 2,
  213: 2,
  214: 1,
  215: 1,
  225: 0,
  229: 1,
  230: 1,
  231: 1,
  232: 1,
  233: 1,
  234: 1,
  235: 3,
  244: 1,
  247: 4,
  252: 2,
  257: 1,
  261: 1,
  271: 1,
  273: 4,
  274: 2,
  275: 2,
  276: 2,
  277: 3,
  278: 3,
  279: 1,
  280: 3,
  281: 3,
  282: 3,
  283: 1,
  284: 1,
  285: 2,
  286: 4,
  287: 3,
  288: 2,
  289: 4,
  290: 3,
  291: 3,
  292: 3,
  293: 4,
  294: 1,
  295: 3,
  296: 1,
  297: 3,
  298: 1,
  299: 2,
  300: 3,
  301: 3,
  302: 4,
  303: 2,
  304: 2,
  305: 2,
  306: 2,
  307: 2,
  308: 2,
  309: 3,
  310: 2,
  311: 2,
  312: 2,
  313: 2,
  314: 2,
  315: 2,
  316: 4,
  325: 2,
  326: 2,
  327: 2,
  328: 2,
  331: 2,
  332: 2,
  337: 2,
  342: 1,
  343: 1,
  346: 2,
  347: 1,
  350: 4,
  351: 3,
  352: 1,
  353: 2,
  360: 1,
  368: 1,
  369: 1,
  370: 1,
  371: 1,
  372: 1,
  373: 1,
  374: 1,
  375: 1,
  376: 1,
  377: 1,
  378: 1,
  382: 3,
  385: 1,
  392: 1,
  393: 1,
  396: 2,
  397: 2,
  398: 2,
  399: 1,
  400: 1,
  401: 1,
  402: 1,
  403: 1,
  404: 1,
  405: 1,
  406: 1,
  407: 1,
  408: 1,
  409: 1,
  410: 1,
  414: 4,
  415: 1,
  416: 1,
  417: 2,
  420: 1,
  421: 1,
  422: 2,
  424: 1,
  425: 2,
  426: 2,
  427: 2,
  428: 2,
  430: 3,
  438: 3,
  439: 3,
  440: 3,
  443: 2,
  444: 2,
  445: 2,
  446: 2,
  447: 6,
  448: 6,
  449: 2,
  450: 2,
  464: 2,
  468: 3,
  476: 2,
  479: 1,
  480: 2,
  65535: 0
};
FUNCTION_ARG_COUNTS[221] = 0;

// node_modules/tabularjs/src/utils/xls-crypto.js
/**
 * Decryption of BIFF8 workbooks protected with Office 97 RC4 encryption ([MS-XLS] 2.2.10, [MS-OFFCRYPTO] 2.3.6).
 *
 * Excel encrypts "write-protected" / read-only recommended workbooks with the fixed password "VelvetSweatshop"
 * and opens them without asking; those are decrypted here. Other passwords, RC4 CryptoAPI and XOR obfuscation
 * raise an error that says the workbook is encrypted.
 *
 * @license MIT
 */
var DEFAULT_PASSWORD = "VelvetSweatshop";
var FILEPASS = 47;
var BOUNDSHEET = 133;
var PLAIN_RECORDS = /* @__PURE__ */ new Set([2057, FILEPASS, 404, 405, 225, 406, 312]);
var BLOCK = 1024;
var MD5_S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
var MD5_K = new Int32Array(64);
for (let i = 0; i < 64; i++) {
  MD5_K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
}
function md5(bytes) {
  const n = bytes.length;
  const padded = new Uint8Array((n + 8 >> 6) * 64 + 64);
  padded.set(bytes);
  padded[n] = 128;
  const bits = n * 8;
  for (let i = 0; i < 8; i++) {
    padded[padded.length - 8 + i] = i < 4 ? bits >>> 8 * i & 255 : Math.floor(bits / 2 ** (8 * i)) & 255;
  }
  let a0 = 1732584193, b0 = 4023233417 | 0, c0 = 2562383102 | 0, d0 = 271733878;
  const m = new Int32Array(16);
  for (let off = 0; off < padded.length; off += 64) {
    for (let i = 0; i < 16; i++) {
      const p = off + i * 4;
      m[i] = padded[p] | padded[p + 1] << 8 | padded[p + 2] << 16 | padded[p + 3] << 24;
    }
    let a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) {
        f = b & c | ~b & d;
        g = i;
      } else if (i < 32) {
        f = d & b | ~d & c;
        g = 5 * i + 1 & 15;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = 3 * i + 5 & 15;
      } else {
        f = c ^ (b | ~d);
        g = 7 * i & 15;
      }
      const t = d;
      d = c;
      c = b;
      const x = a + f + MD5_K[i] + m[g] | 0;
      const s = MD5_S[(i >> 4) * 4 + (i & 3)];
      b = b + (x << s | x >>> 32 - s) | 0;
      a = t;
    }
    a0 = a0 + a | 0;
    b0 = b0 + b | 0;
    c0 = c0 + c | 0;
    d0 = d0 + d | 0;
  }
  const out = new Uint8Array(16);
  [a0, b0, c0, d0].forEach((w, k) => {
    for (let i = 0; i < 4; i++) out[k * 4 + i] = w >>> 8 * i & 255;
  });
  return out;
}
function rc4Stream(key, length) {
  const s = new Uint8Array(256);
  for (let i = 0; i < 256; i++) s[i] = i;
  for (let i = 0, j = 0; i < 256; i++) {
    j = j + s[i] + key[i % key.length] & 255;
    const t = s[i];
    s[i] = s[j];
    s[j] = t;
  }
  const out = new Uint8Array(length);
  for (let k = 0, i = 0, j = 0; k < length; k++) {
    i = i + 1 & 255;
    j = j + s[i] & 255;
    const t = s[i];
    s[i] = s[j];
    s[j] = t;
    out[k] = s[s[i] + s[j] & 255];
  }
  return out;
}
function baseKey(password, salt) {
  const pw = new Uint8Array(password.length * 2);
  for (let i = 0; i < password.length; i++) {
    pw[i * 2] = password.charCodeAt(i) & 255;
    pw[i * 2 + 1] = password.charCodeAt(i) >> 8;
  }
  const h0 = md5(pw).slice(0, 5);
  const buf = new Uint8Array(21 * 16);
  for (let i = 0; i < 16; i++) {
    buf.set(h0, i * 21);
    buf.set(salt, i * 21 + 5);
  }
  return md5(buf).slice(0, 5);
}
function blockKey(base, block) {
  const b = new Uint8Array(9);
  b.set(base);
  b[5] = block & 255;
  b[6] = block >>> 8 & 255;
  b[7] = block >>> 16 & 255;
  b[8] = block >>> 24 & 255;
  return md5(b);
}
function verify(base, verifier, verifierHash) {
  const ks = rc4Stream(blockKey(base, 0), 32);
  const v = verifier.map((x, i) => x ^ ks[i]);
  const vh = verifierHash.map((x, i) => x ^ ks[16 + i]);
  const h = md5(v);
  return h.every((x, i) => x === vh[i]);
}
function findFilePass(data) {
  for (let off = 0; off + 4 <= data.length; ) {
    const type = readUInt16LE(data, off);
    const len = readUInt16LE(data, off + 2);
    if (type === FILEPASS) return data.subarray(off + 4, off + 4 + len);
    if (type === 10) return null;
    off += 4 + len;
  }
  return null;
}
function decryptWorkbook(data, password = DEFAULT_PASSWORD) {
  const fp = findFilePass(data);
  if (!fp) return data;
  const type = fp.length >= 2 ? readUInt16LE(fp, 0) : -1;
  const major = fp.length >= 4 ? readUInt16LE(fp, 2) : -1;
  const minor = fp.length >= 6 ? readUInt16LE(fp, 4) : -1;
  if (type !== 1 || major !== 1 || minor !== 1 || fp.length < 54) {
    const kind = type === 0 ? "XOR obfuscation" : type === 1 ? "RC4 CryptoAPI" : "unknown";
    throw new Error(`Workbook is encrypted (${kind}); decryption is not supported`);
  }
  const salt = fp.slice(6, 22);
  const base = baseKey(password, salt);
  if (!verify(base, fp.slice(22, 38), fp.slice(38, 54))) {
    throw new Error("Workbook is encrypted with a password");
  }
  const out = new Uint8Array(data);
  let ksBlock = -1;
  let ks = null;
  const xorRange = (from, to) => {
    for (let p = from; p < to; p++) {
      const blk = Math.floor(p / BLOCK);
      if (blk !== ksBlock) {
        ksBlock = blk;
        ks = rc4Stream(blockKey(base, blk), BLOCK);
      }
      out[p] ^= ks[p - blk * BLOCK];
    }
  };
  for (let off = 0; off + 4 <= data.length; ) {
    const type2 = readUInt16LE(data, off);
    const len = readUInt16LE(data, off + 2);
    const start = off + 4;
    const end = Math.min(start + len, data.length);
    if (type2 === FILEPASS) {
      out[off] = 0;
      out[off + 1] = 0;
    } else if (type2 === BOUNDSHEET) {
      xorRange(start + 4, end);
    } else if (!PLAIN_RECORDS.has(type2)) {
      xorRange(start, end);
    }
    off = start + len;
  }
  return out;
}

// node_modules/tabularjs/src/parser/xls.js
var BIFF_RECORDS = {
  BOF: 2057,
  EOF: 10,
  BOUNDSHEET: 133,
  SST: 252,
  LABELSST: 253,
  RK: 638,
  MULRK: 189,
  NUMBER: 515,
  LABEL: 516,
  BOOLERR: 517,
  FORMULA: 6,
  SHRFMLA: 1212,
  ARRAY: 545,
  NAME: 24,
  EXTERNSHEET: 23,
  SUPBOOK: 430,
  EXTERNNAME: 35,
  CONTINUE: 60,
  ROW: 520,
  DIMENSIONS: 512,
  XF: 224,
  FORMAT: 1054,
  FONT: 49,
  STYLE: 659,
  COLINFO: 125,
  MERGECELLS: 229,
  HLINK: 440,
  NOTE: 28,
  TXO: 438,
  MULBLANK: 190,
  BLANK: 513,
  STRING: 519
};
var BIFF_ERRORS = { 0: "#NULL!", 7: "#DIV/0!", 15: "#VALUE!", 23: "#REF!", 29: "#NAME?", 36: "#NUM!", 42: "#N/A" };
function parseSST(records, index) {
  const segments = [records[index].data];
  for (let k = index + 1; k < records.length && records[k].type === BIFF_RECORDS.CONTINUE; k++) {
    segments.push(records[k].data);
  }
  let seg = 0;
  let pos = 8;
  const unique = segments[0].length >= 8 ? readUInt32LE(segments[0], 4) : 0;
  const ensure = () => {
    while (seg < segments.length && pos >= segments[seg].length) {
      seg++;
      pos = 0;
    }
    return seg < segments.length;
  };
  const byte = () => {
    if (!ensure()) throw new RangeError("SST truncated");
    return segments[seg][pos++];
  };
  const u16 = () => byte() | byte() << 8;
  const u32 = () => (u16() | u16() << 16) >>> 0;
  const skip = (n) => {
    while (n > 0 && ensure()) {
      const take = Math.min(n, segments[seg].length - pos);
      pos += take;
      n -= take;
    }
  };
  const strings = [];
  try {
    while (strings.length < unique && ensure()) {
      const cch = u16();
      const flags = byte();
      let high = flags & 1;
      const runs = flags & 8 ? u16() : 0;
      const ext = flags & 4 ? u32() : 0;
      const chars = [];
      while (chars.length < cch) {
        if (pos >= segments[seg].length) {
          seg++;
          pos = 0;
          if (seg >= segments.length) break;
          high = segments[seg][pos++] & 1;
          continue;
        }
        const data = segments[seg];
        if (high) {
          if (pos + 1 >= data.length) {
            pos = data.length;
            continue;
          }
          chars.push(data[pos] | data[pos + 1] << 8);
          pos += 2;
        } else {
          chars.push(data[pos++]);
        }
      }
      let str = "";
      for (let i = 0; i < chars.length; i += 8192) {
        str += String.fromCharCode.apply(null, chars.slice(i, i + 8192));
      }
      strings.push(str);
      skip(runs * 4 + ext);
    }
  } catch (err) {
  }
  return strings;
}
function assignSheets(records, sheetOffsets) {
  const byOffset = new Map(sheetOffsets.map((off, i) => [off, i]));
  const stack = [];
  let nextByOrder = 0;
  for (const record of records) {
    if (record.type === BIFF_RECORDS.BOF) {
      const dt = record.data.length >= 4 ? readUInt16LE(record.data, 2) : 0;
      let sheet = -1;
      if (stack.length === 0 && dt !== 5) {
        sheet = byOffset.has(record.offset - 4) ? byOffset.get(record.offset - 4) : nextByOrder;
        nextByOrder = sheet + 1;
        if (dt === 32) sheet = -1;
      }
      stack.push(sheet);
      record.sheet = -1;
      continue;
    }
    record.sheet = stack.length === 1 ? stack[0] : -1;
    if (record.type === BIFF_RECORDS.EOF && stack.length) {
      stack.pop();
      record.sheet = -1;
    }
  }
}
function parseBIFFRecords(data) {
  const records = [];
  let offset = 0;
  while (offset + 4 <= data.length) {
    const type = readUInt16LE(data, offset);
    const length = readUInt16LE(data, offset + 2);
    if (offset + 4 + length > data.length) break;
    records.push({
      type,
      typeName: Object.keys(BIFF_RECORDS).find((k) => BIFF_RECORDS[k] === type) || `UNKNOWN_${type.toString(16)}`,
      length,
      offset: offset + 4,
      data: data.slice(offset + 4, offset + 4 + length)
    });
    offset += 4 + length;
  }
  return records;
}
function decodeRK(rk) {
  const num = readUInt32LE(new Uint8Array([rk[0], rk[1], rk[2], rk[3]]), 0);
  const isInteger = (num & 2) !== 0;
  const div100 = (num & 1) !== 0;
  let value;
  if (isInteger) {
    value = num >> 2;
  } else {
    const bytes = new Uint8Array(8);
    bytes[4] = rk[0] & 252;
    bytes[5] = rk[1];
    bytes[6] = rk[2];
    bytes[7] = rk[3];
    value = new DataView(bytes.buffer).getFloat64(0, true);
  }
  return div100 ? value / 100 : value;
}
function parseFonts(records) {
  const fonts = [];
  for (const record of records) {
    if (record.type === BIFF_RECORDS.FONT) {
      const data = record.data;
      const height = readUInt16LE(data, 0);
      const options = readUInt16LE(data, 2);
      const colorIndex = readUInt16LE(data, 4);
      const weight = readUInt16LE(data, 6);
      const escapement = readUInt16LE(data, 8);
      const underline = data[10];
      const family = data[11];
      const charset = data[12];
      const nameLen = data[14];
      const flags = data[15];
      let name = "";
      const isCompressed = (flags & 1) === 0;
      let pos = 16;
      if (isCompressed) {
        for (let i = 0; i < nameLen && pos < data.length; i++, pos++) {
          const byte = data[pos];
          if (byte >= 32) {
            name += String.fromCharCode(byte);
          }
        }
      } else {
        for (let i = 0; i < nameLen && pos + 1 < data.length; i++, pos += 2) {
          const char = readUInt16LE(data, pos);
          if (char >= 32) {
            name += String.fromCharCode(char);
          }
        }
      }
      fonts.push({
        name,
        height: height / 20,
        // Convert to points
        bold: false,
        // Don't trust FONT record weight field - it's unreliable in XLS files
        italic: (options & 2) !== 0,
        strikeout: (options & 8) !== 0,
        underline,
        colorIndex,
        family,
        charset
      });
    }
  }
  return fonts;
}
function parseFormats(records) {
  const formats = {};
  for (const record of records) {
    if (record.type === BIFF_RECORDS.FORMAT) {
      const data = record.data;
      const formatIndex = readUInt16LE(data, 0);
      const strLen = readUInt16LE(data, 2);
      const options = data[4];
      const isUnicode = (options & 1) !== 0;
      let formatString;
      if (isUnicode) {
        const chars = [];
        for (let i = 0; i < strLen; i++) {
          chars.push(readUInt16LE(data, 5 + i * 2));
        }
        formatString = String.fromCharCode(...chars);
      } else {
        formatString = String.fromCharCode(...data.slice(5, 5 + strLen));
      }
      formats[formatIndex] = formatString;
    }
  }
  return formats;
}
function parseXF(records, formats, fonts) {
  const xfStyles = [];
  for (const record of records) {
    if (record.type === BIFF_RECORDS.XF) {
      const data = record.data;
      const fontIndex = readUInt16LE(data, 0);
      const formatIndex = readUInt16LE(data, 2);
      const align1 = data[6];
      const align2 = data[8];
      const brdbkg1 = readUInt32LE(data, 10);
      const brdbkg2 = readUInt32LE(data, 14);
      const brdbkg3 = readUInt16LE(data, 18);
      const horizontalAlign = align1 & 7;
      const wrapText = (align1 >> 3 & 1) !== 0;
      const verticalAlign = align1 >> 4 & 7;
      const borders = {
        left: brdbkg1 & 15,
        right: brdbkg1 >> 4 & 15,
        top: brdbkg1 >> 8 & 15,
        bottom: brdbkg1 >> 12 & 15
      };
      const patternType = brdbkg2 >> 26 & 63;
      const icvFore = brdbkg3 & 127;
      const icvBack = brdbkg3 >> 7 & 127;
      xfStyles.push({
        fontIndex,
        font: fonts[fontIndex] ? { ...fonts[fontIndex] } : null,
        // Clone font object to avoid shared references
        formatIndex,
        format: formats[formatIndex] || null,
        alignment: {
          horizontal: horizontalAlign,
          vertical: verticalAlign,
          wrapText
        },
        borders,
        fill: {
          patternType,
          fgColor: icvFore,
          bgColor: icvBack
        }
      });
    }
  }
  return xfStyles;
}
function parseColumnInfo(records) {
  const columnsBySheet = {};
  for (const record of records) {
    const currentSheet = record.sheet;
    if (currentSheet === void 0 || currentSheet < 0) continue;
    if (!columnsBySheet[currentSheet]) {
      columnsBySheet[currentSheet] = [];
    }
    if (record.type === BIFF_RECORDS.COLINFO) {
      const data = record.data;
      const colFirst = readUInt16LE(data, 0);
      const colLast = readUInt16LE(data, 2);
      const width = readUInt16LE(data, 4);
      const xfIndex = readUInt16LE(data, 6);
      const options = readUInt16LE(data, 8);
      for (let col = colFirst; col <= colLast; col++) {
        columnsBySheet[currentSheet][col] = {
          width: width / 256,
          // Convert to character units
          hidden: (options & 1) !== 0,
          xfIndex
        };
      }
    }
  }
  return columnsBySheet;
}
function parseRowInfo(records) {
  const rowsBySheet = {};
  for (const record of records) {
    const currentSheet = record.sheet;
    if (currentSheet === void 0 || currentSheet < 0) continue;
    if (!rowsBySheet[currentSheet]) {
      rowsBySheet[currentSheet] = {};
    }
    if (record.type === BIFF_RECORDS.ROW) {
      const data = record.data;
      const rowIndex = readUInt16LE(data, 0);
      const height = readUInt16LE(data, 6);
      const options = readUInt16LE(data, 12);
      rowsBySheet[currentSheet][rowIndex] = {
        height: height / 20,
        // Convert to points
        hidden: (options & 32) !== 0
      };
    }
  }
  return rowsBySheet;
}
function parseMergedCells(records) {
  const mergedCellsBySheet = {};
  for (const record of records) {
    const currentSheet = record.sheet;
    if (currentSheet === void 0 || currentSheet < 0) continue;
    if (!mergedCellsBySheet[currentSheet]) {
      mergedCellsBySheet[currentSheet] = [];
    }
    if (record.type === BIFF_RECORDS.MERGECELLS) {
      const data = record.data;
      const count = readUInt16LE(data, 0);
      for (let i = 0; i < count; i++) {
        const offset = 2 + i * 8;
        const rowFirst = readUInt16LE(data, offset);
        const rowLast = readUInt16LE(data, offset + 2);
        const colFirst = readUInt16LE(data, offset + 4);
        const colLast = readUInt16LE(data, offset + 6);
        mergedCellsBySheet[currentSheet].push({
          rowFirst,
          rowLast,
          colFirst,
          colLast
        });
      }
    }
  }
  return mergedCellsBySheet;
}
function readXLString(data, pos, cchBytes) {
  const cch = cchBytes === 2 ? readUInt16LE(data, pos) : data[pos];
  pos += cchBytes;
  const unicode = data[pos] & 1;
  pos++;
  let str = "";
  for (let i = 0; i < cch && pos < data.length; i++) {
    str += String.fromCharCode(unicode ? readUInt16LE(data, pos) : data[pos]);
    pos += unicode ? 2 : 1;
  }
  return [str, pos];
}
function parseCellRecords(records, sst, xfStyles, workbookData) {
  const cells = [];
  const shrfmlaRecords = [];
  let lastFormulaCell = null;
  for (const record of records) {
    const data = record.data;
    const sheetIndex = record.sheet;
    if (sheetIndex === void 0 || sheetIndex < 0) continue;
    if (record.type === BIFF_RECORDS.LABEL) {
      cells.push({
        row: readUInt16LE(data, 0),
        col: readUInt16LE(data, 2),
        value: readXLString(data, 6, 2)[0],
        type: "string",
        style: xfStyles[readUInt16LE(data, 4)] || null,
        sheetIndex
      });
    }
    if (record.type === BIFF_RECORDS.LABELSST) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      const sstIndex = readUInt32LE(data, 6);
      cells.push({
        row,
        col,
        value: sst[sstIndex] || "",
        type: "string",
        style: xfStyles[xfIndex] || null,
        sheetIndex
      });
    }
    if (record.type === BIFF_RECORDS.RK) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      const value = decodeRK(data.slice(6, 10));
      cells.push({
        row,
        col,
        value,
        type: "number",
        style: xfStyles[xfIndex] || null,
        sheetIndex
      });
    }
    if (record.type === BIFF_RECORDS.NUMBER) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      const value = readFloat64LE(data, 6);
      cells.push({
        row,
        col,
        value,
        type: "number",
        style: xfStyles[xfIndex] || null,
        sheetIndex
      });
    }
    if (record.type === BIFF_RECORDS.FORMULA) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      const resultBytes = data.slice(6, 14);
      let value = null;
      let formulaType = "number";
      if (resultBytes[6] === 255 && resultBytes[7] === 255) {
        const kind = resultBytes[0];
        if (kind === 0) {
          formulaType = "string";
        } else if (kind === 1) {
          formulaType = "boolean";
          value = resultBytes[2] !== 0;
        } else if (kind === 2) {
          formulaType = "error";
          value = BIFF_ERRORS[resultBytes[2]] || "#N/A";
        } else {
          formulaType = "string";
          value = "";
        }
      } else {
        value = readFloat64LE(resultBytes, 0);
      }
      const formulaLen = readUInt16LE(data, 20);
      const formulaTokens = data.slice(22, 22 + formulaLen);
      const formulaExtra = data.slice(22 + formulaLen);
      lastFormulaCell = {
        row,
        col,
        value,
        type: "formula",
        formulaType,
        formula: Array.from(formulaTokens),
        // Store raw tokens
        formulaExtra,
        style: xfStyles[xfIndex] || null,
        sheetIndex
      };
      cells.push(lastFormulaCell);
    }
    if (record.type === BIFF_RECORDS.STRING && lastFormulaCell) {
      const strLen = readUInt16LE(data, 0);
      const flags = data[2];
      const isCompressed = (flags & 1) === 0;
      let str = "";
      let pos = 3;
      if (isCompressed) {
        for (let i = 0; i < strLen && pos < data.length; i++, pos++) {
          str += String.fromCharCode(data[pos]);
        }
      } else {
        for (let i = 0; i < strLen && pos + 1 < data.length; i++, pos += 2) {
          str += String.fromCharCode(readUInt16LE(data, pos));
        }
      }
      lastFormulaCell.value = str;
      lastFormulaCell = null;
    }
    if (record.type === BIFF_RECORDS.SHRFMLA) {
      const firstRow = readUInt16LE(data, 0);
      const lastRow = readUInt16LE(data, 2);
      const firstCol = data[4];
      const lastCol = data[5];
      const formulaLen = readUInt16LE(data, 8);
      const sharedFormula = data.slice(10, 10 + formulaLen);
      const sharedExtra = data.slice(10 + formulaLen);
      shrfmlaRecords.push({
        sheetIndex,
        firstRow,
        lastRow,
        firstCol,
        lastCol,
        formula: Array.from(sharedFormula),
        extra: sharedExtra
      });
    }
    if (record.type === BIFF_RECORDS.ARRAY) {
      const formulaLen = readUInt16LE(data, 12);
      shrfmlaRecords.push({
        sheetIndex,
        firstRow: readUInt16LE(data, 0),
        lastRow: readUInt16LE(data, 2),
        firstCol: data[4],
        lastCol: data[5],
        formula: Array.from(data.slice(14, 14 + formulaLen)),
        extra: data.slice(14 + formulaLen),
        array: true
      });
    }
    if (record.type === BIFF_RECORDS.BLANK) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      cells.push({
        row,
        col,
        value: "",
        type: "blank",
        style: xfStyles[xfIndex] || null,
        sheetIndex
      });
    }
    if (record.type === BIFF_RECORDS.MULBLANK) {
      const row = readUInt16LE(data, 0);
      const colFirst = readUInt16LE(data, 2);
      const colLast = readUInt16LE(data, data.length - 2);
      let pos = 4;
      for (let col = colFirst; col <= colLast; col++) {
        const xfIndex = readUInt16LE(data, pos);
        cells.push({
          row,
          col,
          value: "",
          type: "blank",
          style: xfStyles[xfIndex] || null,
          sheetIndex
        });
        pos += 2;
      }
    }
    if (record.type === BIFF_RECORDS.MULRK) {
      const row = readUInt16LE(data, 0);
      const colFirst = readUInt16LE(data, 2);
      const colLast = readUInt16LE(data, data.length - 2);
      let pos = 4;
      for (let col = colFirst; col <= colLast; col++) {
        const xfIndex = readUInt16LE(data, pos);
        const rkValue = data.slice(pos + 2, pos + 6);
        const value = decodeRK(rkValue);
        cells.push({
          row,
          col,
          value,
          type: "number",
          style: xfStyles[xfIndex] || null,
          sheetIndex
        });
        pos += 6;
      }
    }
    if (record.type === BIFF_RECORDS.BOOLERR) {
      const row = readUInt16LE(data, 0);
      const col = readUInt16LE(data, 2);
      const xfIndex = readUInt16LE(data, 4);
      const boolErr = data[6];
      const isError = data[7];
      cells.push({
        row,
        col,
        value: isError ? BIFF_ERRORS[boolErr] || "#N/A" : boolErr !== 0,
        type: isError ? "error" : "boolean",
        style: xfStyles[xfIndex] || null,
        sheetIndex
      });
    }
  }
  const shrByBase = /* @__PURE__ */ new Map();
  for (const shr of shrfmlaRecords) {
    shrByBase.set(`${shr.sheetIndex}:${shr.firstRow}:${shr.firstCol}`, shr);
  }
  for (const cell of cells) {
    if (cell.type === "formula" && cell.formula && cell.formula.length >= 5 && cell.formula[0] === 1) {
      const baseRow = cell.formula[1] | cell.formula[2] << 8;
      const baseCol = cell.formula[3] | cell.formula[4] << 8;
      const shr = shrByBase.get(`${cell.sheetIndex}:${baseRow}:${baseCol}`);
      if (shr && cell.row >= shr.firstRow && cell.row <= shr.lastRow && cell.col >= shr.firstCol && cell.col <= shr.lastCol) {
        cell.formula = shr.formula;
        cell.formulaExtra = shr.extra;
        if (shr.array) {
          cell.arrayFormula = true;
        } else {
          cell.sharedFormulaBase = { row: shr.firstRow, col: shr.firstCol };
        }
      }
    }
  }
  return cells;
}
function styleToCss(style) {
  if (!style) return "";
  const css = [];
  if (style.font) {
    if (style.font.name) css.push(`font-family: ${style.font.name}`);
    if (style.font.height) css.push(`font-size: ${style.font.height}pt`);
    if (style.font.bold) css.push("font-weight: bold");
    if (style.font.italic) css.push("font-style: italic");
    if (style.font.underline) css.push("text-decoration: underline");
    if (style.font.strikeout) css.push("text-decoration: line-through");
  }
  if (style.alignment) {
    const hAlign = ["left", "center", "right", "fill", "justify", "center-across-selection", "distributed"][style.alignment.horizontal];
    const vAlign = ["top", "middle", "bottom", "justify", "distributed"][style.alignment.vertical];
    if (hAlign) css.push(`text-align: ${hAlign}`);
    if (vAlign) css.push(`vertical-align: ${vAlign}`);
    if (style.alignment.wrapText) css.push("white-space: pre-wrap");
  }
  const excelDefaultPalette = [
    "#000000",
    "#FFFFFF",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#000000",
    "#FFFFFF",
    "#FF0000",
    "#00FF00",
    "#0000FF",
    "#FFFF00",
    "#FF00FF",
    "#00FFFF",
    "#800000",
    "#008000",
    "#000080",
    "#808000",
    "#800080",
    "#008080",
    "#C0C0C0",
    "#808080",
    "#9999FF",
    "#993366",
    "#FFFFCC",
    "#CCFFFF",
    "#660066",
    "#FF8080",
    "#0066CC",
    "#CCCCFF",
    "#000080",
    "#FF00FF",
    "#FFFF00",
    "#00FFFF",
    "#800080",
    "#800000",
    "#008080",
    "#0000FF",
    "#00CCFF",
    "#CCFFFF",
    "#CCFFCC",
    "#FFFF99",
    "#99CCFF",
    "#FF99CC",
    "#CC99FF",
    "#FFCC99",
    "#3366FF",
    "#33CCCC",
    "#99CC00",
    "#FFCC00",
    "#FF9900",
    "#FF6600",
    "#666699",
    "#969696",
    "#003366",
    "#339966",
    "#003300",
    "#333300",
    "#993300",
    "#993366",
    "#333399",
    "#333333",
    // System/automatic colors (64+)
    // Index 64: Window Text/Foreground (typically black, but for fills often renders as light color)
    // Index 65: Window Background (typically white)
    "#000000",
    "#FFFFFF",
    "#000000",
    "#000000",
    "#000000",
    "#000000",
    "#000000",
    "#000000"
  ];
  if (style.fill) {
    const patternType = style.fill.patternType;
    const fgColorIdx = style.fill.fgColor;
    const bgColorIdx = style.fill.bgColor;
    if (patternType === 1 && fgColorIdx >= 0 && fgColorIdx < 64 && fgColorIdx < excelDefaultPalette.length) {
      css.push(`background-color: ${excelDefaultPalette[fgColorIdx]}`);
    } else if (patternType > 1 && bgColorIdx >= 0 && bgColorIdx < 64 && bgColorIdx < excelDefaultPalette.length) {
      css.push(`background-color: ${excelDefaultPalette[bgColorIdx]}`);
    }
  }
  if (style.font && style.font.color) {
    const colorIdx = style.font.color;
    if (colorIdx >= 0 && colorIdx < excelDefaultPalette.length) {
      css.push(`color: ${excelDefaultPalette[colorIdx]}`);
    }
  }
  if (style.borders) {
    if (style.borders.left) css.push("border-left: 1px solid #000");
    if (style.borders.right) css.push("border-right: 1px solid #000");
    if (style.borders.top) css.push("border-top: 1px solid #000");
    if (style.borders.bottom) css.push("border-bottom: 1px solid #000");
  }
  return css.join("; ");
}
function cellsToJspreadsheet(cells, columns, rows, mergedCells, formats) {
  if (cells.length === 0) return {
    data: [],
    columns: [],
    rows: {},
    cells: {},
    style: {},
    mergeCells: {}
  };
  let maxRow = 0;
  let maxCol = 0;
  for (const c of cells) {
    if (c.row > maxRow) maxRow = c.row;
    if (c.col > maxCol) maxCol = c.col;
  }
  mergedCells.forEach((merge) => {
    if (merge.rowLast > maxRow) maxRow = merge.rowLast;
    if (merge.colLast > maxCol) maxCol = merge.colLast;
  });
  const data = [];
  for (let r = 0; r <= maxRow; r++) {
    data[r] = [];
    for (let c = 0; c <= maxCol; c++) {
      data[r][c] = "";
    }
  }
  const cellsObj = {};
  const styleObj = {};
  cells.forEach((cell) => {
    const address = getCellNameFromCoords(cell.col, cell.row);
    if (cell.type === "formula" && (cell.value == null || typeof cell.value === "number" && !Number.isFinite(cell.value))) {
      throw new Error("A formula has no saved result. Recalculate and save the workbook, then try again.");
    }
    data[cell.row][cell.col] = cell.value;
    if (cell.style) {
      const cssString = styleToCss(cell.style);
      if (cssString) {
        styleObj[address] = cssString;
      }
      const cellProps = {};
      if (cell.style.format && !cell.style.format.toUpperCase().startsWith("GENERAL")) {
        cellProps.format = cell.style.format;
      }
      if (cell.style.alignment) {
        const hAlign = ["left", "center", "right", "fill", "justify"][cell.style.alignment.horizontal];
        if (hAlign) {
          cellProps.align = hAlign;
        }
        if (cell.style.alignment.wrapText) {
          cellProps.wrap = true;
        }
      }
      if (Object.keys(cellProps).length > 0) {
        if (cellsObj[address]) {
          cellsObj[address] = { ...cellsObj[address], ...cellProps };
        } else {
          cellsObj[address] = cellProps;
        }
      }
    }
  });
  const columnsArray = [];
  for (let c = 0; c <= maxCol; c++) {
    const col = columns[c] || {};
    const column = {
      width: col.width ? convertWidthToPixels(col.width, "char") : 100,
      title: col.title || getColumnName(c),
      type: "text"
    };
    if (col.hidden) {
      column.visible = false;
    }
    columnsArray.push(column);
  }
  const rowsObj = {};
  for (let r = 0; r <= maxRow; r++) {
    if (rows[r]) {
      const row = {
        height: rows[r].height || 21
      };
      if (rows[r].hidden) {
        row.visible = false;
      }
      rowsObj[r] = row;
    }
  }
  const mergeCellsObj = {};
  mergedCells.forEach((merge) => {
    const address = getCellNameFromCoords(merge.colFirst, merge.rowFirst);
    const colspan = merge.colLast - merge.colFirst + 1;
    const rowspan = merge.rowLast - merge.rowFirst + 1;
    mergeCellsObj[address] = [colspan, rowspan];
  });
  return {
    data,
    columns: columnsArray,
    rows: rowsObj,
    cells: cellsObj,
    style: styleObj,
    mergeCells: mergeCellsObj,
    minDimensions: [maxCol + 1, maxRow + 1]
  };
}
function parseXLSBuffer(buffer) {
  const cfb = cfb_default.read(buffer, { type: "buffer" });
  const workbookEntry = cfb_default.find(cfb, "Workbook") || cfb_default.find(cfb, "Book");
  if (!workbookEntry) {
    throw new Error("No Workbook stream found in XLS file");
  }
  return parseWorkbookStream(new Uint8Array(workbookEntry.content));
}
function parseWorkbookStream(stream) {
  const workbookData = decryptWorkbook(stream);
  const records = parseBIFFRecords(workbookData);
  const dateModeRecord = records.find((r) => r.type === 34);
  if (dateModeRecord && dateModeRecord.data.length < 2) {
    throw new Error("Invalid XLS date mode");
  }
  const dateMode = dateModeRecord ? readUInt16LE(dateModeRecord.data, 0) : 0;
  if (dateMode > 1) throw new Error("Invalid XLS date mode");
  const date1904 = dateMode === 1;
  let sst = [];
  const sstIndex = records.findIndex((r) => r.type === BIFF_RECORDS.SST);
  if (sstIndex >= 0) {
    sst = parseSST(records, sstIndex);
  }
  const boundsheetRecords = records.filter((r) => r.type === BIFF_RECORDS.BOUNDSHEET);
  assignSheets(records, boundsheetRecords.map((r) => readUInt32LE(r.data, 0)));
  const fonts = parseFonts(records);
  const formats = parseFormats(records);
  const xfStyles = parseXF(records, formats, fonts);
  const columnsBySheet = parseColumnInfo(records);
  const rowsBySheet = parseRowInfo(records);
  const mergedCellsBySheet = parseMergedCells(records);
  const sheets = [];
  const boundsheets = records.filter((r) => r.type === BIFF_RECORDS.BOUNDSHEET);
  boundsheets.forEach((bs) => {
    const sheetState = bs.data[4];
    const nameLen = bs.data[6];
    const flags = bs.data[7];
    const isCompressed = (flags & 1) === 0;
    let name = "";
    let pos = 8;
    if (isCompressed) {
      for (let i = 0; i < nameLen && pos < bs.data.length; i++, pos++) {
        const byte = bs.data[pos];
        if (byte >= 32) {
          name += String.fromCharCode(byte);
        }
      }
    } else {
      for (let i = 0; i < nameLen && pos + 1 < bs.data.length; i++, pos += 2) {
        const char = readUInt16LE(bs.data, pos);
        if (char >= 32) {
          name += String.fromCharCode(char);
        }
      }
    }
    sheets.push({
      name,
      visibility: sheetState
      // 0=visible, 1=hidden, 2=very hidden
    });
  });
  const allCells = parseCellRecords(records, sst, xfStyles, workbookData);
  const cellsBySheet = {};
  allCells.forEach((cell) => {
    if (!cellsBySheet[cell.sheetIndex]) {
      cellsBySheet[cell.sheetIndex] = [];
    }
    cellsBySheet[cell.sheetIndex].push(cell);
  });
  const globalStyles = [];
  const styleMap = /* @__PURE__ */ new Map();
  const worksheets = sheets.slice(0, 1).map((sheet, index) => {
    const sheetCells = cellsBySheet[index] || [];
    const sheetMergedCells = mergedCellsBySheet[index] || [];
    const sheetColumns = columnsBySheet[index] || [];
    const sheetRows = rowsBySheet[index] || {};
    const sheetData = cellsToJspreadsheet(sheetCells, sheetColumns, sheetRows, sheetMergedCells, formats);
    const worksheetStyleIndices = {};
    if (sheetData.style) {
      Object.keys(sheetData.style).forEach((cellRef) => {
        const cssString = sheetData.style[cellRef];
        if (!styleMap.has(cssString)) {
          styleMap.set(cssString, globalStyles.length);
          globalStyles.push(cssString);
        }
        worksheetStyleIndices[cellRef] = styleMap.get(cssString);
      });
    }
    const worksheet = {
      worksheetName: sheet.name,
      ...sheetData,
      style: worksheetStyleIndices
    };
    if (sheet.visibility === 1) {
      worksheet.worksheetState = "hidden";
    } else if (sheet.visibility === 2) {
      worksheet.worksheetState = "veryHidden";
    }
    return worksheet;
  });
  return {
    worksheets,
    style: globalStyles,
    date1904
  };
}
async function parseXLS(input, options = {}) {
  return parse(async (inp) => {
    const buffer = await loadAsBuffer(inp);
    return parseXLSBuffer(buffer);
  }, input, options);
}

// node_modules/tabularjs/src/utils/zip-utils.js
var DEFAULT_MAX_ENTRY_BYTES = 256 * 1024 * 1024;
function concatChunks(chunks, total) {
  const result = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return result;
}
function toBase64(bytes) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes).toString("base64");
  }
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
function readZipEntry(entry, type, maxBytes = DEFAULT_MAX_ENTRY_BYTES) {
  return new Promise((resolve2, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    const stream = entry.internalStream("uint8array");
    stream.on("data", (chunk) => {
      if (settled) {
        return;
      }
      total += chunk.length;
      if (total > maxBytes) {
        settled = true;
        stream.pause();
        reject(new Error(
          `Zip entry '${entry.name}' exceeds the decompression limit of ${maxBytes} bytes (possible zip bomb)`
        ));
        return;
      }
      chunks.push(chunk);
    });
    stream.on("error", (error) => {
      if (!settled) {
        settled = true;
        reject(error);
      }
    });
    stream.on("end", () => {
      if (settled) {
        return;
      }
      settled = true;
      const bytes = concatChunks(chunks, total);
      switch (type) {
        case "string":
          resolve2(new TextDecoder("utf-8").decode(bytes));
          break;
        case "base64":
          resolve2(toBase64(bytes));
          break;
        case "nodebuffer":
          resolve2(typeof Buffer !== "undefined" ? Buffer.from(bytes) : bytes);
          break;
        default:
          resolve2(bytes);
      }
    });
    stream.resume();
  });
}

// node_modules/tabularjs/src/parser/xlsx.js
var import_jszip = __toESM(require_jszip(), 1);

// node_modules/@lemonadejs/html-to-json/src/parser.js
function parser(html, options) {
  if (!options || typeof options !== "object") {
    options = {};
  }
  const ignoreTags = new Set((options.ignore || []).map((tag) => tag.toLowerCase()));
  function isSelfClosing(type) {
    if (!type) {
      return false;
    }
    const selfClosingTags = [
      "area",
      "base",
      "br",
      "col",
      "embed",
      "hr",
      "img",
      "input",
      "link",
      "meta",
      "source",
      "track",
      "wbr"
    ];
    return selfClosingTags.includes(type.toLowerCase());
  }
  const createTextNode = function(tag) {
    if (!this.current.children) {
      this.current.children = [];
    }
    this.current.children.push({
      type: "#text",
      props: [tag]
    });
  };
  const findParentByTagName = function(type) {
    for (let i = this.stack.length - 1; i >= 0; i--) {
      if (this.stack[i].type === type) {
        return this.stack[i];
      }
    }
    return void 0;
  };
  const commitText = function() {
    if (typeof this.text !== "undefined") {
      if (this.ignoreDepth === 0) {
        let text = this.text;
        if (text) {
          createTextNode.call(this, { name: "textContent", value: text });
        }
      }
      delete this.text;
    }
  };
  const commitComments = function() {
    if (typeof this.comments !== "undefined") {
      if (this.ignoreDepth === 0) {
        let comments = this.comments;
        if (comments) {
          comments = comments.replace("<!--", "").replace("-->", "");
          if (!this.current.children) {
            this.current.children = [];
          }
          this.current.children.push({
            type: "#comments",
            props: [{ name: "text", value: comments }]
          });
        }
      }
      delete this.comments;
    }
  };
  const commitAttribute = function() {
    if (this.tag.attributeName) {
      if (!this.tag.props) {
        this.tag.props = [];
      }
      let k = this.tag.attributeName;
      let v = this.tag.attributeValue;
      if (typeof v === "undefined") {
        v = k;
      }
      this.tag.props.push({
        name: k,
        value: v
      });
      delete this.tag.attributeName;
      delete this.tag.attributeValue;
      if (this.tag.attributeIsReadyToClose) {
        delete this.tag.attributeIsReadyToClose;
      }
    }
  };
  const actions = function(control2, char) {
    const method = control2.action || "text";
    if (typeof actions[method] === "function") {
      actions[method].call(control2, char);
    }
  };
  actions.processTag = function(char) {
    commitText.call(this);
    if (char === "<") {
      this.tag = {
        type: ""
      };
    } else if (char.match(/[a-zA-Z0-9-:]/)) {
      this.tag.type += char;
    } else {
      this.action = "attributeName";
    }
  };
  actions.closeTag = function(char) {
    commitAttribute.call(this);
    if (char === ">") {
      const shouldIgnore = ignoreTags.has(this.tag.type.toLowerCase());
      if (this.tag.closingTag && shouldIgnore && this.ignoreDepth > 0) {
        this.ignoreDepth--;
        this.tag = null;
        this.action = "text";
        return;
      }
      if (this.ignoreDepth > 0) {
        this.tag = null;
        this.action = "text";
        return;
      }
      if (shouldIgnore && !this.tag.closingTag) {
        this.ignoreDepth++;
        this.tag = null;
        this.action = "text";
        return;
      }
      if (isSelfClosing(this.tag.type)) {
        if (!this.current.children) {
          this.current.children = [];
        }
        this.current.children.push(this.tag);
      } else if (this.tag.closingTag) {
        const parentNode = findParentByTagName.call(this, this.tag.type);
        if (parentNode) {
          while (this.stack.length > 0 && this.stack[this.stack.length - 1] !== parentNode) {
            this.stack.pop();
          }
          if (this.stack.length > 0) {
            this.stack.pop();
          }
          this.current = this.stack.length > 0 ? this.stack[this.stack.length - 1] : this.root;
        }
      } else {
        if (this.tag.closing) {
          if (!this.current.children) {
            this.current.children = [];
          }
          this.current.children.push(this.tag);
        } else {
          if (!this.current.children) {
            this.current.children = [];
          }
          this.current.children.push(this.tag);
          this.stack.push(this.tag);
          this.current = this.tag;
        }
      }
      delete this.tag.insideQuote;
      delete this.tag.closingTag;
      delete this.tag.closing;
      delete this.tag.locked;
      this.tag = null;
      this.action = "text";
    } else if (!this.tag.locked) {
      if (char === "/") {
        if (!this.tag.type) {
          this.tag.closingTag = true;
        }
        this.tag.closing = true;
      } else if (char.match(/[a-zA-Z0-9-:]/)) {
        if (this.tag.closingTag) {
          this.tag.type += char;
        }
      } else {
        if (this.tag.type) {
          this.tag.locked = true;
        }
      }
    }
  };
  actions.attributeName = function(char) {
    if (this.tag.attributeIsReadyToClose) {
      commitAttribute.call(this);
    }
    if (char.match(/[a-zA-Z0-9-:]/)) {
      if (!this.tag.attributeName) {
        this.tag.attributeName = "";
      }
      this.tag.attributeName += char;
    } else if (char === "=") {
      if (this.tag.attributeName) {
        this.action = "attributeValue";
        delete this.tag.attributeIsReadyToClose;
      }
    } else if (char.match(/\s/)) {
      if (this.tag.attributeName) {
        this.tag.attributeIsReadyToClose = true;
      }
    }
  };
  actions.attributeValue = function(char) {
    if (!this.tag.attributeValue) {
      this.tag.attributeValue = "";
    }
    if (char === '"' || char === "'") {
      if (this.tag.insideQuote) {
        if (this.tag.insideQuote === char) {
          this.tag.insideQuote = false;
        } else {
          this.tag.attributeValue += char;
        }
      } else {
        this.tag.insideQuote = char;
      }
    } else {
      if (this.tag.insideQuote) {
        if (this.tag.attributeValue) {
          this.tag.attributeValue += char;
        } else {
          this.tag.attributeValue = char;
        }
      } else if (typeof char === "string" && char.match(/\s/)) {
        if (this.tag.attributeValue) {
          this.action = "attributeName";
        }
        this.tag.attributeIsReadyToClose = true;
      } else {
        if (this.tag.attributeIsReadyToClose) {
          this.action = "attributeName";
          actions.attributeName.call(this, char);
        } else {
          if (this.tag.attributeValue) {
            this.tag.attributeValue += char;
          } else {
            this.tag.attributeValue = char;
          }
        }
      }
    }
  };
  actions.text = function(char) {
    if (!this.text) {
      this.text = "";
    }
    this.text += char;
  };
  actions.comments = function(char) {
    if (!this.comments) {
      this.comments = "";
    }
    this.comments += char;
    if (this.comments.endsWith("-->")) {
      commitComments.call(this);
      this.action = "text";
    }
  };
  const result = { type: "template" };
  const control = {
    root: result,
    current: result,
    stack: [],
    // Stack to track open tags
    action: "text",
    ignoreDepth: 0
    // Track depth of ignored tags
  };
  if (typeof html !== "string") {
    throw new TypeError("HTML input must be a string");
  }
  for (let i = 0; i < html.length; i++) {
    let char = html[i];
    if (control.action === "text" && char === "<" && html[i + 1] === "!" && html[i + 2] === "-" && html[i + 3] === "-") {
      control.action = "comments";
    }
    if (control.action !== "comments") {
      if (control.tag) {
        if (char === ">" || char === "/") {
          if (!control.tag.insideQuote) {
            control.action = "closeTag";
          }
        }
      } else {
        if (char === "<") {
          control.action = "processTag";
        }
      }
    }
    actions(control, char);
  }
  commitText.call(control);
  let finalResult;
  if (result.children) {
    if (result.children.length === 1) {
      finalResult = result.children[0];
    } else if (result.children.length > 1) {
      finalResult = result;
    }
  }
  return finalResult;
}

// node_modules/tabularjs/src/parser/xlsx.js
function cellRefToCoords(ref) {
  const coords = getCoordsFromCellName(ref);
  if (!coords || coords[0] === null || coords[1] === null) return null;
  return {
    col: coords[0],
    row: coords[1]
  };
}
function cleanFormula(formula) {
  if (!formula) return formula;
  formula = decodeXmlEntities(formula);
  exclusions.forEach((prefix) => {
    const regex = new RegExp(prefix.replace(".", "\\."), "gi");
    formula = formula.replace(regex, "");
  });
  formula = formula.replace(/_xlnm\./gi, "");
  return formula;
}
var xmlEntities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decodeXmlEntities(text) {
  return text.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi, (match, entity) => {
    if (entity[0] !== "#") return xmlEntities[entity.toLowerCase()];
    const code = entity[1] === "x" || entity[1] === "X" ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
    return code <= 1114111 ? String.fromCodePoint(code) : match;
  });
}
function getStringItemText(isNode) {
  let text = "";
  (isNode.children || []).forEach((child) => {
    if (child.type === "t") {
      text += getTextContent(child);
    } else if (child.type === "r") {
      text += findNodes(child, "t").map((t) => getTextContent(t)).join("");
    }
  });
  return decodeXmlEntities(text);
}
async function parseSharedStrings(zip) {
  const sharedStrings = [];
  const file = zip.file("xl/sharedStrings.xml");
  if (!file) return sharedStrings;
  const xml = await readZipEntry(file, "string");
  const parsed = parser(xml);
  const stringItems = findNodes(parsed, "si");
  stringItems.forEach((si) => {
    sharedStrings.push(getStringItemText(si));
  });
  return sharedStrings;
}
async function parseStyles(zip) {
  const styles = {
    fonts: [],
    fills: [],
    borders: [],
    cellXfs: [],
    numFmts: {}
  };
  const file = zip.file("xl/styles.xml");
  if (!file) return styles;
  const xml = await readZipEntry(file, "string");
  const parsed = parser(xml);
  const theme = getDefaultTheme();
  const resolveColor = (colorAttrs) => {
    if (!colorAttrs) return null;
    if (colorAttrs.rgb) {
      return colorAttrs.rgb;
    } else if (colorAttrs.theme !== void 0) {
      const themeIndex = parseInt(colorAttrs.theme);
      if (themeIndex >= 0 && themeIndex < theme.arrayColors.length) {
        return theme.arrayColors[themeIndex];
      }
    }
    return null;
  };
  const numFmts = findNodes(parsed, "numFmt");
  numFmts.forEach((fmt) => {
    const attrs = parseAttributes(fmt);
    styles.numFmts[attrs.numFmtId] = attrs.formatCode;
  });
  const fonts = findNodes(parsed, "font");
  fonts.forEach((font) => {
    const fontData = {};
    const name = findNodes(font, "name")[0];
    if (name) fontData.name = parseAttributes(name).val;
    const size = findNodes(font, "sz")[0];
    if (size) fontData.size = parseAttributes(size).val;
    const color = findNodes(font, "color")[0];
    if (color) fontData.color = resolveColor(parseAttributes(color));
    const bold = findNodes(font, "b")[0];
    if (bold) fontData.bold = true;
    const italic = findNodes(font, "i")[0];
    if (italic) fontData.italic = true;
    const underline = findNodes(font, "u")[0];
    if (underline) fontData.underline = true;
    const strike = findNodes(font, "strike")[0];
    if (strike) fontData.strike = true;
    styles.fonts.push(fontData);
  });
  const fills = findNodes(parsed, "fill");
  fills.forEach((fill) => {
    const fillData = {};
    const patternFill = findNodes(fill, "patternFill")[0];
    if (patternFill) {
      const attrs = parseAttributes(patternFill);
      fillData.patternType = attrs.patternType;
      const fgColor = findNodes(patternFill, "fgColor")[0];
      if (fgColor) {
        fillData.fgColor = resolveColor(parseAttributes(fgColor));
      }
      const bgColor = findNodes(patternFill, "bgColor")[0];
      if (bgColor) {
        fillData.bgColor = resolveColor(parseAttributes(bgColor));
      }
    }
    styles.fills.push(fillData);
  });
  const borders = findNodes(parsed, "border");
  borders.forEach((border) => {
    const borderData = {};
    ["left", "right", "top", "bottom", "diagonal"].forEach((side) => {
      const sideNode = findNodes(border, side)[0];
      if (sideNode) {
        const attrs = parseAttributes(sideNode);
        borderData[side] = {
          style: attrs.style
        };
        const color = findNodes(sideNode, "color")[0];
        if (color) {
          borderData[side].color = resolveColor(parseAttributes(color));
        }
      }
    });
    styles.borders.push(borderData);
  });
  const cellXfs = findNodes(parsed, "cellXfs")[0];
  if (cellXfs) {
    const xfs = findNodes(cellXfs, "xf");
    xfs.forEach((xf) => {
      const attrs = parseAttributes(xf);
      const xfData = {
        numFmtId: attrs.numFmtId,
        fontId: attrs.fontId,
        fillId: attrs.fillId,
        borderId: attrs.borderId,
        xfId: attrs.xfId
      };
      const alignment = findNodes(xf, "alignment")[0];
      if (alignment) {
        const alignAttrs = parseAttributes(alignment);
        xfData.alignment = {
          horizontal: alignAttrs.horizontal,
          vertical: alignAttrs.vertical,
          wrapText: alignAttrs.wrapText === "1"
        };
      }
      styles.cellXfs.push(xfData);
    });
  }
  const dxfs = findNodes(parsed, "dxfs")[0];
  if (dxfs) {
    const dxfNodes = findNodes(dxfs, "dxf");
    styles.dxfs = [];
    dxfNodes.forEach((dxf) => {
      const dxfData = {};
      const font = findNodes(dxf, "font")[0];
      if (font) {
        const fontColor = findNodes(font, "color")[0];
        if (fontColor) {
          dxfData.fontColor = resolveColor(parseAttributes(fontColor));
        }
        const bold = findNodes(font, "b")[0];
        if (bold) dxfData.bold = true;
        const italic = findNodes(font, "i")[0];
        if (italic) dxfData.italic = true;
      }
      const fill = findNodes(dxf, "fill")[0];
      if (fill) {
        const patternFill = findNodes(fill, "patternFill")[0];
        if (patternFill) {
          const bgColor = findNodes(patternFill, "bgColor")[0];
          if (bgColor) {
            dxfData.bgColor = resolveColor(parseAttributes(bgColor));
          }
        }
      }
      const border = findNodes(dxf, "border")[0];
      if (border) {
        dxfData.border = {};
        ["left", "right", "top", "bottom"].forEach((side) => {
          const sideNode = findNodes(border, side)[0];
          if (sideNode) {
            const attrs = parseAttributes(sideNode);
            if (attrs.style) {
              dxfData.border[side] = {
                style: attrs.style
              };
              const color = findNodes(sideNode, "color")[0];
              if (color) {
                dxfData.border[side].color = resolveColor(parseAttributes(color));
              }
            }
          }
        });
      }
      styles.dxfs.push(dxfData);
    });
  }
  return styles;
}
function styleToCSS(styleIndex, styles) {
  if (!styleIndex || !styles.cellXfs[styleIndex]) return "";
  const xf = styles.cellXfs[styleIndex];
  const css = [];
  if (xf.fontId && styles.fonts[xf.fontId]) {
    const font = styles.fonts[xf.fontId];
    if (font.name) css.push(`font-family: ${font.name}`);
    if (font.size) css.push(`font-size: ${font.size}pt`);
    if (font.bold) css.push("font-weight: bold");
    if (font.italic) css.push("font-style: italic");
    if (font.underline) css.push("text-decoration: underline");
    if (font.strike) css.push("text-decoration: line-through");
    if (font.color && font.color.startsWith("FF")) {
      css.push(`color: #${font.color.substring(2)}`);
    }
  }
  if (xf.fillId && styles.fills[xf.fillId]) {
    const fill = styles.fills[xf.fillId];
    if (fill.fgColor && fill.fgColor.startsWith("FF")) {
      css.push(`background-color: #${fill.fgColor.substring(2)}`);
    }
  }
  if (xf.borderId && styles.borders[xf.borderId]) {
    const border = styles.borders[xf.borderId];
    const getBorderStyle = (side) => {
      if (!side || !side.style) return null;
      const color = side.color ? `#${side.color.substring(2)}` : "#000";
      const excelStyle = side.style;
      const cssStyle = borderStyles[excelStyle] || borderStyles.thin;
      const [lineStyle, width] = cssStyle;
      return `${width} ${lineStyle} ${color}`;
    };
    if (border.left && border.left.style) {
      css.push(`border-left: ${getBorderStyle(border.left)}`);
    }
    if (border.right && border.right.style) {
      css.push(`border-right: ${getBorderStyle(border.right)}`);
    }
    if (border.top && border.top.style) {
      css.push(`border-top: ${getBorderStyle(border.top)}`);
    }
    if (border.bottom && border.bottom.style) {
      css.push(`border-bottom: ${getBorderStyle(border.bottom)}`);
    }
  }
  if (xf.alignment) {
    if (xf.alignment.horizontal) {
      css.push(`text-align: ${xf.alignment.horizontal}`);
    }
    if (xf.alignment.vertical) {
      const vAlign = { top: "top", center: "middle", bottom: "bottom" };
      css.push(`vertical-align: ${vAlign[xf.alignment.vertical] || "middle"}`);
    }
    if (xf.alignment.wrapText) {
      css.push("white-space: pre-wrap");
    }
  }
  return css.join("; ");
}
var shapeMap = {
  "rect": "rectangle",
  "roundRect": "rounded-rectangle",
  "triangle": "triangle",
  "rtTriangle": "right-triangle",
  "ellipse": "ellipse",
  "diamond": "diamond",
  "trapezoid": "trapezium",
  "pentagon": "pentagon",
  "parallelogram": "parallelogram",
  "hexagon": "hexagon",
  "octagon": "octagon",
  "plus": "drawCrossIcon",
  "star5": "star",
  "rightArrow": "drawRightBlockArrow",
  "leftArrow": "drawLeftBlockArrow",
  "upArrow": "drawUpBlockArrow",
  "downArrow": "drawDownBlockArrow",
  "leftRightArrow": "drawLeftRightArrow",
  "upDownArrow": "drawUpDownArrow",
  "heart": "drawHeart",
  "cloud": "drawCloud",
  "smileyFace": "drawSmileyFace"
  // Add more mappings as needed
};
function getDrawingColor(colorNode) {
  if (!colorNode) return null;
  const tagName = colorNode.tagName || colorNode.type;
  const attrs = parseAttributes(colorNode);
  if (tagName === "srgbClr" && attrs.val) {
    return "#" + attrs.val;
  } else if (tagName === "schemeClr") {
    const themeColors = {
      "lt1": "#FFFFFF",
      "dk1": "#000000",
      "accent1": "#4472C4",
      "accent2": "#ED7D31",
      "accent3": "#A5A5A5",
      "accent4": "#FFC000",
      "accent5": "#5B9BD5",
      "accent6": "#70AD47"
    };
    return themeColors[attrs.val] || "#000000";
  }
  return null;
}
async function parseDrawings(zip, sheetIndex) {
  const drawingsFile = zip.file(`xl/drawings/drawing${sheetIndex}.xml`);
  if (!drawingsFile) return [];
  const xml = await readZipEntry(drawingsFile, "string");
  const parsed = parser(xml);
  const media = [];
  const anchors = [
    ...findNodes(parsed, "xdr:twoCellAnchor"),
    ...findNodes(parsed, "xdr:oneCellAnchor"),
    ...findNodes(parsed, "xdr:absoluteAnchor")
  ];
  for (const anchor of anchors) {
    const picNode = findNodes(anchor, "xdr:pic")[0];
    if (picNode) {
      const mediaObj = await parseImage(zip, sheetIndex, anchor, picNode);
      if (mediaObj) media.push(mediaObj);
      continue;
    }
    const spNode = findNodes(anchor, "xdr:sp")[0];
    if (spNode) {
      const shapeObj = parseShape(anchor, spNode);
      if (shapeObj) media.push(shapeObj);
      continue;
    }
    const graphicFrameNode = findNodes(anchor, "xdr:graphicFrame")[0];
    if (graphicFrameNode) {
      const chartObj = await parseChart(zip, sheetIndex, anchor, graphicFrameNode);
      if (chartObj) media.push(chartObj);
      continue;
    }
  }
  return media;
}
function resolveZipPath(baseDir, target) {
  if (!target) {
    return "";
  }
  const parts = target.startsWith("/") ? [] : baseDir.split("/").filter(Boolean);
  for (const segment of target.replace(/^\//, "").split("/")) {
    if (segment === "..") {
      parts.pop();
    } else if (segment && segment !== ".") {
      parts.push(segment);
    }
  }
  return parts.join("/");
}
async function parseImage(zip, sheetIndex, anchor, pic) {
  const mediaObj = {};
  const blipNode = findNodes(pic, "blip")[0];
  if (!blipNode) return null;
  const blipAttrs = parseAttributes(blipNode);
  const rId = blipAttrs["r:embed"];
  if (rId) {
    const relsFile = zip.file(`xl/drawings/_rels/drawing${sheetIndex}.xml.rels`);
    if (relsFile) {
      const relsXml = await readZipEntry(relsFile, "string");
      const relsParsed = parser(relsXml);
      const relationships = findNodes(relsParsed, "Relationship");
      for (const rel of relationships) {
        const relAttrs = parseAttributes(rel);
        if (relAttrs.Id === rId) {
          const imagePath = resolveZipPath("xl/drawings", relAttrs.Target);
          const imageFile = zip.file(imagePath);
          if (imageFile) {
            const imageData = await readZipEntry(imageFile, "base64");
            const extension = imagePath.split(".").pop().toLowerCase();
            const mimeType = {
              "png": "image/png",
              "jpg": "image/jpeg",
              "jpeg": "image/jpeg",
              "gif": "image/gif",
              "bmp": "image/bmp",
              "svg": "image/svg+xml"
            }[extension] || "image/png";
            mediaObj.src = `data:${mimeType};base64,${imageData}`;
          }
          break;
        }
      }
    }
  }
  const anchorData = getAnchorData(anchor);
  Object.assign(mediaObj, anchorData);
  return mediaObj.src ? mediaObj : null;
}
function parseShape(anchor, spNode) {
  const shapeObj = {
    type: "shape"
  };
  const spPrNode = findNodes(spNode, "spPr")[0];
  if (!spPrNode) return null;
  const prstGeomNode = findNodes(spPrNode, "prstGeom")[0];
  if (prstGeomNode) {
    const attrs = parseAttributes(prstGeomNode);
    const excelShape = attrs.prst;
    shapeObj.options = {
      type: shapeMap[excelShape] || "rectangle"
    };
  } else {
    shapeObj.options = { type: "rectangle" };
  }
  const solidFillNode = findNodes(spPrNode, "solidFill")[0];
  if (solidFillNode) {
    const colorNodes = solidFillNode.children || [];
    if (colorNodes.length > 0) {
      const color = getDrawingColor(colorNodes[0]);
      if (color) shapeObj.options.backgroundColor = color;
    }
  } else if (findNodes(spPrNode, "noFill")[0]) {
    shapeObj.options.backgroundColor = "transparent";
  }
  const lnNode = findNodes(spPrNode, "ln")[0];
  if (lnNode) {
    const lnAttrs = parseAttributes(lnNode);
    if (lnAttrs.w) {
      const emu = parseInt(lnAttrs.w);
      shapeObj.options.borderWidth = Math.round(emu / 9525 * 1.333);
    }
    const lnSolidFillNode = findNodes(lnNode, "solidFill")[0];
    if (lnSolidFillNode) {
      const colorNodes = lnSolidFillNode.children || [];
      if (colorNodes.length > 0) {
        const color = getDrawingColor(colorNodes[0]);
        if (color) shapeObj.options.borderColor = color;
      }
    } else if (findNodes(lnNode, "noFill")[0]) {
      shapeObj.options.borderWidth = 0;
    }
  }
  const txBodyNode = findNodes(spNode, "txBody")[0];
  if (txBodyNode) {
    const textParts = [];
    const pNodes = findNodes(txBodyNode, "p");
    for (const pNode of pNodes) {
      const tNodes = findNodes(pNode, "t");
      const lineText = tNodes.map((t) => getTextContent(t)).join("");
      if (lineText) textParts.push(lineText);
    }
    if (textParts.length > 0) {
      shapeObj.options.text = textParts.join("\n");
    }
    const rPrNode = findNodes(txBodyNode, "rPr")[0];
    if (rPrNode) {
      const solidFillNode2 = findNodes(rPrNode, "solidFill")[0];
      if (solidFillNode2) {
        const colorNodes = solidFillNode2.children || [];
        if (colorNodes.length > 0) {
          const color = getDrawingColor(colorNodes[0]);
          if (color) shapeObj.options.fontColor = color;
        }
      }
    }
  }
  const anchorData = getAnchorData(anchor);
  Object.assign(shapeObj, anchorData);
  return shapeObj;
}
function joinExcelRanges(ranges) {
  if (!ranges || ranges.length === 0) return null;
  if (ranges.length === 1) return ranges[0];
  const firstRange = ranges[0];
  const exclamationIndex = firstRange.lastIndexOf("!");
  const sheetPrefix = exclamationIndex > -1 ? firstRange.substring(0, exclamationIndex + 1) : "";
  let minCol = Infinity, minRow = Infinity, maxCol = -Infinity, maxRow = -Infinity;
  for (const range of ranges) {
    let cellRange = range;
    if (exclamationIndex > -1) {
      cellRange = range.substring(range.lastIndexOf("!") + 1);
    }
    const rangeParts = cellRange.split(":");
    const startCell = rangeParts[0];
    const endCell = rangeParts[1] || startCell;
    const startCoords = cellRefToCoords(startCell);
    if (startCoords) {
      minCol = Math.min(minCol, startCoords.col);
      minRow = Math.min(minRow, startCoords.row);
      maxCol = Math.max(maxCol, startCoords.col);
      maxRow = Math.max(maxRow, startCoords.row);
    }
    if (rangeParts[1]) {
      const endCoords = cellRefToCoords(endCell);
      if (endCoords) {
        minCol = Math.min(minCol, endCoords.col);
        minRow = Math.min(minRow, endCoords.row);
        maxCol = Math.max(maxCol, endCoords.col);
        maxRow = Math.max(maxRow, endCoords.row);
      }
    }
  }
  const startCellName = getCellNameFromCoords(minCol, minRow);
  const endCellName = getCellNameFromCoords(maxCol, maxRow);
  return sheetPrefix + startCellName + ":" + endCellName;
}
function generateGUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
function parseExcelRange(range) {
  if (!range) return null;
  const parts = range.split("!");
  const rangeStr = parts.length > 1 ? parts[1] : parts[0];
  const match = rangeStr.match(/\$?([A-Z]+)\$?(\d+):\$?([A-Z]+)\$?(\d+)/);
  if (!match) return null;
  const startCol = getColumnIndex(match[1]);
  const startRow = parseInt(match[2]) - 1;
  const endCol = getColumnIndex(match[3]);
  const endRow = parseInt(match[4]) - 1;
  return { startCol, startRow, endCol, endRow };
}
function parseGenericAxis(axNode) {
  const axisConfig = {};
  const deleteNode = findNodes(axNode, "c:delete")[0];
  if (deleteNode) {
    const deleteAttrs = parseAttributes(deleteNode);
    if (deleteAttrs.val === "1") {
      axisConfig.display = false;
    }
  }
  const scalingNode = findNodes(axNode, "c:scaling")[0];
  if (scalingNode) {
    const orientationNode = findNodes(scalingNode, "c:orientation")[0];
    if (orientationNode) {
      const orientationAttrs = parseAttributes(orientationNode);
      if (orientationAttrs.val === "maxMin") {
        axisConfig.reverse = true;
      }
    }
  }
  const titleNode = findNodes(axNode, "c:title")[0];
  if (titleNode) {
    const txNode = findNodes(titleNode, "c:tx")[0];
    if (txNode) {
      const richNode = findNodes(txNode, "c:rich")[0];
      if (richNode) {
        const tNodes = findNodes(richNode, "a:t");
        const titleText = tNodes.map((t) => getTextContent(t)).join("");
        if (titleText) {
          axisConfig.title = { text: titleText };
        }
      }
    }
  }
  return axisConfig;
}
function parseLinearAxis(axNode) {
  const axisConfig = parseGenericAxis(axNode);
  const scalingNode = findNodes(axNode, "c:scaling")[0];
  if (scalingNode) {
    const minNode = findNodes(scalingNode, "c:min")[0];
    if (minNode) {
      const minAttrs = parseAttributes(minNode);
      if (minAttrs.val) {
        axisConfig.min = parseFloat(minAttrs.val);
      }
    }
    const maxNode = findNodes(scalingNode, "c:max")[0];
    if (maxNode) {
      const maxAttrs = parseAttributes(maxNode);
      if (maxAttrs.val) {
        axisConfig.max = parseFloat(maxAttrs.val);
      }
    }
    if (axisConfig.min !== void 0 || axisConfig.max !== void 0) {
      axisConfig.forceTheLimits = true;
    }
  }
  return axisConfig;
}
async function parseChart(zip, sheetIndex, anchor, graphicFrameNode) {
  const chartObj = {
    id: generateGUID(),
    type: "chart"
  };
  const chartNode = findNodes(graphicFrameNode, "c:chart")[0];
  if (!chartNode) return null;
  const chartAttrs = parseAttributes(chartNode);
  const rId = chartAttrs["r:id"];
  if (!rId) return null;
  const relsFile = zip.file(`xl/drawings/_rels/drawing${sheetIndex}.xml.rels`);
  if (!relsFile) return null;
  const relsXml = await readZipEntry(relsFile, "string");
  const relsParsed = parser(relsXml);
  const relationships = findNodes(relsParsed, "Relationship");
  let chartPath = null;
  for (const rel of relationships) {
    const relAttrs = parseAttributes(rel);
    if (relAttrs.Id === rId) {
      chartPath = resolveZipPath("xl/drawings", relAttrs.Target);
      break;
    }
  }
  if (!chartPath) return null;
  const chartFile = zip.file(chartPath);
  if (!chartFile) return null;
  const chartXml = await readZipEntry(chartFile, "string");
  const chartParsed = parser(chartXml);
  const plotAreaNode = findNodes(chartParsed, "c:plotArea")[0];
  if (!plotAreaNode) return null;
  let chartType = "bar";
  const chartOptions = {
    type: chartType
  };
  if (findNodes(plotAreaNode, "c:barChart")[0]) {
    chartType = "bar";
    chartOptions.type = "bar";
  } else if (findNodes(plotAreaNode, "c:lineChart")[0]) {
    chartType = "line";
    chartOptions.type = "line";
  } else if (findNodes(plotAreaNode, "c:pieChart")[0]) {
    chartType = "pie";
    chartOptions.type = "pie";
  } else if (findNodes(plotAreaNode, "c:doughnutChart")[0]) {
    chartType = "doughnut";
    chartOptions.type = "doughnut";
  } else if (findNodes(plotAreaNode, "c:areaChart")[0]) {
    chartType = "area";
    chartOptions.type = "area";
  } else if (findNodes(plotAreaNode, "c:scatterChart")[0]) {
    chartType = "scatter";
    chartOptions.type = "scatter";
  } else if (findNodes(plotAreaNode, "c:radarChart")[0]) {
    chartType = "radar";
    chartOptions.type = "radar";
  }
  const titleNode = findNodes(chartParsed, "c:title")[0];
  if (titleNode) {
    const txNode = findNodes(titleNode, "tx")[0];
    if (txNode) {
      const richNode = findNodes(txNode, "rich")[0];
      if (richNode) {
        const tNodes = findNodes(richNode, "t");
        const titleText = tNodes.map((t) => getTextContent(t)).join("");
        if (titleText) {
          chartOptions.title = {
            display: true,
            text: titleText
          };
        }
      }
    }
  }
  const legendNode = findNodes(chartParsed, "c:legend")[0];
  if (legendNode) {
    chartOptions.legend = {
      display: true
    };
    const legendPosNode = findNodes(legendNode, "legendPos")[0];
    if (legendPosNode) {
      const posAttrs = parseAttributes(legendPosNode);
      const pos = posAttrs.val;
      const posMap = {
        "r": "right",
        "l": "left",
        "t": "top",
        "b": "bottom",
        "tr": "top"
      };
      chartOptions.legend.position = posMap[pos] || "right";
    }
  }
  const catAxNode = findNodes(plotAreaNode, "c:catAx")[0];
  const valAxNode = findNodes(plotAreaNode, "c:valAx")[0];
  if (catAxNode && valAxNode) {
    const axis = {
      base: parseGenericAxis(catAxNode),
      side: parseLinearAxis(valAxNode)
    };
    chartOptions.axis = axis;
  }
  const serNodes = findNodes(plotAreaNode, "c:ser");
  const datasetRanges = [];
  let categoryRange = null;
  if (serNodes.length > 0) {
    const seriesStyles = [];
    for (let i = 0; i < serNodes.length; i++) {
      const serNode = serNodes[i];
      const valNode = findNodes(serNode, "c:val")[0];
      if (valNode) {
        const numRefNode = findNodes(valNode, "c:numRef")[0];
        if (numRefNode) {
          const fNode = findNodes(numRefNode, "c:f")[0];
          if (fNode) {
            const dataRange = getTextContent(fNode);
            if (dataRange) {
              datasetRanges.push(dataRange);
            }
          }
        }
      }
      if (!categoryRange) {
        const catNode = findNodes(serNode, "c:cat")[0];
        if (catNode) {
          const strRefNode = findNodes(catNode, "c:strRef")[0] || findNodes(catNode, "c:numRef")[0];
          if (strRefNode) {
            const fNode = findNodes(strRefNode, "c:f")[0];
            if (fNode) {
              categoryRange = getTextContent(fNode);
            }
          }
        }
      }
      const seriesStyle = {};
      const spPrNode = findNodes(serNode, "c:spPr")[0];
      if (spPrNode) {
        const solidFillNode = findNodes(spPrNode, "a:solidFill")[0];
        if (solidFillNode) {
          const colorNodes = solidFillNode.children || [];
          if (colorNodes.length > 0) {
            const color = getDrawingColor(colorNodes[0]);
            if (color) seriesStyle.color = color;
          }
        }
        const lnNode = findNodes(spPrNode, "a:ln")[0];
        if (lnNode) {
          const lnSolidFillNode = findNodes(lnNode, "a:solidFill")[0];
          if (lnSolidFillNode) {
            const colorNodes = lnSolidFillNode.children || [];
            if (colorNodes.length > 0) {
              const borderColor = getDrawingColor(colorNodes[0]);
              if (borderColor) seriesStyle.borderColor = borderColor;
            }
          }
        }
      }
      seriesStyles.push(seriesStyle);
    }
    const allRanges = [...datasetRanges];
    if (categoryRange) {
      allRanges.push(categoryRange);
    }
    if (allRanges.length > 0) {
      chartOptions.range = joinExcelRanges(allRanges);
      chartOptions.headers = true;
      if (datasetRanges.length > 0) {
        const firstDatasetCoords = parseExcelRange(datasetRanges[0]);
        if (firstDatasetCoords) {
          chartOptions.orientation = firstDatasetCoords.startCol === firstDatasetCoords.endCol;
        }
      }
      const totalRangeCoords = parseExcelRange(chartOptions.range);
      if (totalRangeCoords) {
        const coordIndex = chartOptions.orientation ? 0 : 1;
        chartOptions.datasets = datasetRanges.map((range) => {
          const rangeCoords = parseExcelRange(range);
          if (!rangeCoords) return 0;
          const datasetPos = chartOptions.orientation ? rangeCoords.startCol : rangeCoords.startRow;
          const totalStart = chartOptions.orientation ? totalRangeCoords.startCol : totalRangeCoords.startRow;
          return datasetPos - totalStart;
        });
        if (categoryRange) {
          const labelCoords = parseExcelRange(categoryRange);
          if (labelCoords) {
            const labelPos = chartOptions.orientation ? labelCoords.startCol : labelCoords.startRow;
            const totalStart = chartOptions.orientation ? totalRangeCoords.startCol : totalRangeCoords.startRow;
            chartOptions.labels = labelPos - totalStart;
          }
        }
      }
      if (seriesStyles.length > 0) {
        chartOptions.series = seriesStyles;
      }
    }
  }
  chartObj.options = chartOptions;
  const anchorData = getAnchorData(anchor);
  Object.assign(chartObj, anchorData);
  return chartObj;
}
function emuToPixels(emu) {
  return Math.round(emu / 9525);
}
function getAnchorData(anchor) {
  const data = {};
  const xfrmNode = findNodes(anchor, "xdr:xfrm")[0];
  if (xfrmNode) {
    const offNode = findNodes(xfrmNode, "off")[0];
    const extNode = findNodes(xfrmNode, "ext")[0];
    if (offNode) {
      const offAttrs = parseAttributes(offNode);
      const xEmu = parseInt(offAttrs.x) || 0;
      const yEmu = parseInt(offAttrs.y) || 0;
      data.left = emuToPixels(xEmu);
      data.top = emuToPixels(yEmu);
    }
    if (extNode) {
      const extAttrs = parseAttributes(extNode);
      const widthEmu = parseInt(extAttrs.cx) || 0;
      const heightEmu = parseInt(extAttrs.cy) || 0;
      data.width = emuToPixels(widthEmu);
      data.height = emuToPixels(heightEmu);
    }
  }
  if (!data.left && !data.top) {
    const fromNode = findNodes(anchor, "xdr:from")[0];
    const toNode = findNodes(anchor, "xdr:to")[0];
    if (fromNode && toNode) {
      const fromCol = parseInt(getTextContent(findNodes(fromNode, "xdr:col")[0] || {}) || 0);
      const fromRow = parseInt(getTextContent(findNodes(fromNode, "xdr:row")[0] || {}) || 0);
      const fromColOff = parseInt(getTextContent(findNodes(fromNode, "xdr:colOff")[0] || {}) || 0);
      const fromRowOff = parseInt(getTextContent(findNodes(fromNode, "xdr:rowOff")[0] || {}) || 0);
      const toCol = parseInt(getTextContent(findNodes(toNode, "xdr:col")[0] || {}) || 0);
      const toRow = parseInt(getTextContent(findNodes(toNode, "xdr:row")[0] || {}) || 0);
      const toColOff = parseInt(getTextContent(findNodes(toNode, "xdr:colOff")[0] || {}) || 0);
      const toRowOff = parseInt(getTextContent(findNodes(toNode, "xdr:rowOff")[0] || {}) || 0);
      const avgColWidth = 64;
      const avgRowHeight = 20;
      data.left = Math.round(fromCol * avgColWidth + emuToPixels(fromColOff));
      data.top = Math.round(fromRow * avgRowHeight + emuToPixels(fromRowOff));
      data.width = Math.round((toCol - fromCol) * avgColWidth + emuToPixels(toColOff - fromColOff));
      data.height = Math.round((toRow - fromRow) * avgRowHeight + emuToPixels(toRowOff - fromRowOff));
    }
  }
  const fromNode2 = findNodes(anchor, "xdr:from")[0];
  if (fromNode2) {
    const colNode = findNodes(fromNode2, "xdr:col")[0];
    const rowNode = findNodes(fromNode2, "xdr:row")[0];
    if (colNode && rowNode) {
      const col = parseInt(getTextContent(colNode));
      const row = parseInt(getTextContent(rowNode));
      data.cellAnchor = getCellNameFromCoords(col, row);
    }
  }
  return data;
}
async function parseComments(zip, sheetIndex) {
  const commentsFile = zip.file(`xl/comments${sheetIndex}.xml`);
  if (!commentsFile) return {};
  const xml = await readZipEntry(commentsFile, "string");
  const parsed = parser(xml);
  const comments = {};
  const commentList = findNodes(parsed, "comment");
  commentList.forEach((comment) => {
    const attrs = parseAttributes(comment);
    const ref = attrs.ref;
    const textNode = findNodes(comment, "text")[0];
    if (textNode) {
      const tNodes = findNodes(textNode, "t");
      const commentText = tNodes.map((t) => getTextContent(t)).join("");
      if (commentText) {
        comments[ref] = commentText;
      }
    }
  });
  return comments;
}
async function parseHyperlinks(zip, sheetIndex, sheetParsed) {
  const hyperlinksNode = findNodes(sheetParsed, "hyperlinks")[0];
  if (!hyperlinksNode) return {};
  const hyperlinks = {};
  const relsFile = zip.file(`xl/worksheets/_rels/sheet${sheetIndex}.xml.rels`);
  if (!relsFile) return {};
  const relsXml = await readZipEntry(relsFile, "string");
  const relsParsed = parser(relsXml);
  const hyperlinkNodes = findNodes(hyperlinksNode, "hyperlink");
  hyperlinkNodes.forEach((hyperlink) => {
    const attrs = parseAttributes(hyperlink);
    const ref = attrs.ref;
    const rId = attrs["r:id"];
    if (ref && rId) {
      const relationships = findNodes(relsParsed, "Relationship");
      for (const rel of relationships) {
        const relAttrs = parseAttributes(rel);
        if (relAttrs.Id === rId) {
          const target = relAttrs.Target;
          if (target) {
            hyperlinks[ref] = {
              url: target
            };
          }
          break;
        }
      }
    } else if (ref && attrs.location) {
      hyperlinks[ref] = {
        url: attrs.location
      };
    }
  });
  return hyperlinks;
}
async function parseWorksheet(zip, sheetPath, sheetIndex, sharedStrings, styles) {
  const file = zip.file(sheetPath);
  if (!file) return null;
  const xml = await readZipEntry(file, "string");
  const parsed = parser(xml);
  const result = {
    data: [],
    columns: [],
    rows: {},
    cells: {},
    style: {},
    mergeCells: {},
    comments: {},
    media: []
  };
  const dimension = findNodes(parsed, "dimension")[0];
  let maxRow = 0;
  let maxCol = 0;
  if (dimension) {
    const ref = parseAttributes(dimension).ref;
    if (ref && ref.includes(":")) {
      const [, end] = ref.split(":");
      const coords = cellRefToCoords(end);
      if (coords) {
        maxRow = coords.row;
        maxCol = coords.col;
      }
    }
  }
  const sheetFormatPr = findNodes(parsed, "sheetFormatPr")[0];
  if (sheetFormatPr) {
    const formatAttrs = parseAttributes(sheetFormatPr);
    if (formatAttrs.defaultColWidth) {
      const defaultWidth = parseFloat(formatAttrs.defaultColWidth);
      result.defaultColWidth = convertWidthToPixels(defaultWidth, "char") + "px";
    }
  }
  const cols = findNodes(parsed, "col");
  cols.forEach((col) => {
    const attrs = parseAttributes(col);
    const min = parseInt(attrs.min) - 1;
    let max = parseInt(attrs.max) - 1;
    const width = parseFloat(attrs.width) || 10;
    const hidden = attrs.hidden === "1";
    if (max > maxCol) {
      max = maxCol;
    }
    for (let c = min; c <= max; c++) {
      const column = {
        width: convertWidthToPixels(width, "char"),
        title: getColumnName(c),
        type: "text"
      };
      if (hidden) {
        column.visible = false;
      }
      result.columns[c] = column;
    }
  });
  const rows = findNodes(parsed, "row");
  rows.forEach((row) => {
    const attrs = parseAttributes(row);
    const rowNum = parseInt(attrs.r) - 1;
    const rowProps = {
      height: parseFloat(attrs.ht) || 21
    };
    if (attrs.hidden === "1") {
      rowProps.visible = false;
    }
    result.rows[rowNum] = rowProps;
    if (rowNum > maxRow) maxRow = rowNum;
    const cells = findNodes(row, "c");
    cells.forEach((cell) => {
      const cellAttrs = parseAttributes(cell);
      const ref = cellAttrs.r;
      const coords = cellRefToCoords(ref);
      if (!coords) return;
      if (coords.col > maxCol) maxCol = coords.col;
      const cellType = cellAttrs.t;
      const styleIdx = cellAttrs.s;
      let value = "";
      const vNode = findNodes(cell, "v")[0];
      if (vNode) {
        const rawValue = getTextContent(vNode);
        if (cellType === "s") {
          const idx = parseInt(rawValue);
          value = sharedStrings[idx] || "";
        } else if (cellType === "b") {
          value = rawValue === "1";
        } else if (cellType === "e") {
          value = rawValue.startsWith("#") ? rawValue : `#${rawValue}`;
        } else if (cellType === "str") {
          value = decodeXmlEntities(rawValue);
        } else {
          const num = rawValue.trim() === "" ? NaN : Number(rawValue);
          value = isNaN(num) ? rawValue : num === 0 ? 0 : num;
        }
      } else if (cellType === "inlineStr") {
        const isNode = findNodes(cell, "is")[0];
        if (isNode) {
          value = getStringItemText(isNode);
        }
      }
      const fNode = findNodes(cell, "f")[0];
      if (fNode && (!vNode || cellType !== "str" && !getTextContent(vNode).trim())) {
        throw new Error("A formula has no saved result. Recalculate and save the workbook, then try again.");
      }
      if (!result.data[coords.row]) result.data[coords.row] = [];
      result.data[coords.row][coords.col] = value;
      if (styleIdx) {
        const cssStyle = styleToCSS(parseInt(styleIdx), styles);
        if (cssStyle) {
          result.style[ref] = cssStyle;
        }
        const xf = styles.cellXfs[parseInt(styleIdx)];
        if (xf) {
          const cellProps = {};
          if (xf.numFmtId) {
            const numFmtId = parseInt(xf.numFmtId);
            let formatCode = null;
            if (styles.numFmts[numFmtId]) {
              formatCode = styles.numFmts[numFmtId];
            } else {
              const builtInFormats = {
                1: "0",
                2: "0.00",
                3: "#,##0",
                4: "#,##0.00",
                9: "0%",
                10: "0.00%",
                11: "0.00E+00",
                12: "# ?/?",
                13: "# ??/??",
                14: "mm-dd-yy",
                15: "d-mmm-yy",
                16: "d-mmm",
                17: "mmm-yy",
                18: "h:mm AM/PM",
                19: "h:mm:ss AM/PM",
                20: "h:mm",
                21: "h:mm:ss",
                22: "m/d/yy h:mm",
                37: "#,##0 ;(#,##0)",
                38: "#,##0 ;[Red](#,##0)",
                39: "#,##0.00;(#,##0.00)",
                40: "#,##0.00;[Red](#,##0.00)",
                45: "mm:ss",
                46: "[h]:mm:ss",
                47: "mmss.0",
                48: "##0.0E+0",
                49: "@"
              };
              formatCode = builtInFormats[numFmtId];
            }
            if (formatCode) {
              cellProps.format = decodeXmlEntities(formatCode);
            }
          }
          if (xf.alignment) {
            if (xf.alignment.horizontal) {
              cellProps.align = xf.alignment.horizontal;
            }
            if (xf.alignment.wrapText) {
              cellProps.wrap = true;
            }
          }
          if (Object.keys(cellProps).length > 0) {
            result.cells[ref] = cellProps;
          }
        }
      }
    });
  });
  const mergeCells = findNodes(parsed, "mergeCell");
  mergeCells.forEach((merge) => {
    const ref = parseAttributes(merge).ref;
    if (ref && ref.includes(":")) {
      const [start, end] = ref.split(":");
      const startCoords = cellRefToCoords(start);
      const endCoords = cellRefToCoords(end);
      if (startCoords && endCoords) {
        const colspan = endCoords.col - startCoords.col + 1;
        const rowspan = endCoords.row - startCoords.row + 1;
        result.mergeCells[start] = [colspan, rowspan];
        if (endCoords.row > maxRow) maxRow = endCoords.row;
        if (endCoords.col > maxCol) maxCol = endCoords.col;
      }
    }
  });
  const comments = await parseComments(zip, sheetIndex);
  if (Object.keys(comments).length > 0) {
    result.comments = comments;
  }
  const hyperlinks = await parseHyperlinks(zip, sheetIndex, parsed);
  if (Object.keys(hyperlinks).length > 0) {
    Object.keys(hyperlinks).forEach((cellRef) => {
      if (!result.cells[cellRef]) {
        result.cells[cellRef] = {};
      }
      if (!result.cells[cellRef].options) {
        result.cells[cellRef].options = {};
      }
      result.cells[cellRef].options.url = hyperlinks[cellRef].url;
      if (!result.cells[cellRef].type) {
        result.cells[cellRef].type = "text";
      }
    });
  }
  const sheetViews = findNodes(parsed, "sheetView");
  for (const sheetView of sheetViews) {
    const viewAttrs = parseAttributes(sheetView);
    if (viewAttrs.showGridLines === "0") {
      result.gridline = false;
      break;
    }
  }
  const sheetProtectionNode = findNodes(parsed, "sheetProtection")[0];
  if (sheetProtectionNode) {
    const protAttrs = parseAttributes(sheetProtectionNode);
    if (protAttrs.sheet === "1") {
      const configObj = {};
      if (protAttrs.insertColumns === "0") {
        configObj.allowInsertColumn = true;
      }
      if (protAttrs.deleteColumns === "0") {
        configObj.allowDeleteColumn = true;
      }
      if (protAttrs.insertRows === "0") {
        configObj.allowInsertRow = true;
      }
      if (protAttrs.deleteRows === "0") {
        configObj.allowDeleteRow = true;
      }
      result.locked = Object.keys(configObj).length > 0 ? configObj : true;
      if (protAttrs.selectUnlockedCells === "1") {
        result.selectUnLockedCells = false;
      }
      if (protAttrs.selectLockedCells === "1") {
        result.selectLockedCells = false;
      }
      const protectedRangesNode = findNodes(parsed, "protectedRanges")[0];
      if (protectedRangesNode) {
        const protectedRangeNodes = findNodes(protectedRangesNode, "protectedRange");
        protectedRangeNodes.forEach((rangeNode) => {
          const rangeAttrs = parseAttributes(rangeNode);
          const sqref = rangeAttrs.sqref;
          if (sqref) {
            const ranges = sqref.split(" ");
            ranges.forEach((range) => {
              if (range.includes(":")) {
                const [start, end] = range.split(":");
                const startCoords = cellRefToCoords(start);
                const endCoords = cellRefToCoords(end);
                if (startCoords && endCoords) {
                  for (let r = startCoords.row; r <= endCoords.row; r++) {
                    for (let c = startCoords.col; c <= endCoords.col; c++) {
                      const cellRef = getCellNameFromCoords(c, r);
                      if (!result.cells[cellRef]) {
                        result.cells[cellRef] = {};
                      }
                      result.cells[cellRef].locked = true;
                    }
                  }
                }
              } else {
                if (!result.cells[range]) {
                  result.cells[range] = {};
                }
                result.cells[range].locked = true;
              }
            });
          }
        });
      }
    }
  }
  const paneNode = findNodes(parsed, "pane").find((pane) => {
    const attrs = parseAttributes(pane);
    return attrs.state === "frozen" || attrs.state === "frozenSplit";
  });
  if (paneNode) {
    const paneAttrs = parseAttributes(paneNode);
    const sheetViews2 = findNodes(parsed, "sheetView");
    let topLeftCell = null;
    for (const sheetView of sheetViews2) {
      const viewAttrs = parseAttributes(sheetView);
      if (viewAttrs.topLeftCell) {
        topLeftCell = viewAttrs.topLeftCell;
        break;
      }
    }
    let firstFrozenColumn = 0;
    let firstFrozenRow = 0;
    if (topLeftCell) {
      const coords = cellRefToCoords(topLeftCell);
      if (coords) {
        firstFrozenColumn = coords.col;
        firstFrozenRow = coords.row;
      }
    }
    const xSplit = paneAttrs.xSplit;
    if (xSplit) {
      const xCoord = parseInt(xSplit);
      const freezeColumns = [];
      for (let x = 0; x < xCoord; x++) {
        freezeColumns.push(x + firstFrozenColumn);
      }
      result.freezeColumns = freezeColumns;
    }
    const ySplit = paneAttrs.ySplit;
    if (ySplit) {
      const yCoord = parseInt(ySplit);
      const freezeRows = [];
      for (let y = 0; y < yCoord; y++) {
        freezeRows.push(y + firstFrozenRow);
      }
      result.freezeRows = freezeRows;
    }
  }
  const validations = [];
  const dataValidations = findNodes(parsed, "dataValidation");
  dataValidations.forEach((validation) => {
    const attrs = parseAttributes(validation);
    const sqref = attrs.sqref;
    if (sqref) {
      const validationObj = {
        range: sqref
      };
      const excelType = attrs.type;
      if (excelType && excelValidationTypes[excelType]) {
        validationObj.type = excelValidationTypes[excelType];
      } else if (excelType === "custom") {
        validationObj.type = "formula";
      } else {
        validationObj.type = "text";
      }
      const errorStyle = attrs.errorStyle || "stop";
      validationObj.action = errorStyle === "stop" ? "reject" : "warning";
      const operator = attrs.operator;
      if (operator && excelValidationOperations[operator]) {
        validationObj.criteria = excelValidationOperations[operator];
      }
      if (attrs.error) {
        validationObj.text = attrs.error;
      } else if (attrs.errorTitle) {
        validationObj.text = attrs.errorTitle;
      }
      if (attrs.allowBlank === "1") {
        validationObj.allowBlank = true;
      }
      const formula1Node = findNodes(validation, "formula1")[0];
      const formula2Node = findNodes(validation, "formula2")[0];
      if (formula1Node) {
        const formula1 = cleanFormula(getTextContent(formula1Node));
        if (excelType === "list") {
          validationObj.dropdown = true;
          if (formula1 && !formula1.includes("!") && !formula1.includes(":")) {
            validationObj.value = formula1.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
          } else {
            validationObj.value = [formula1];
          }
        } else {
          const values = [formula1];
          if (formula2Node) {
            const formula2 = cleanFormula(getTextContent(formula2Node));
            values.push(formula2);
          }
          validationObj.value = values;
        }
      }
      validations.push(validationObj);
    }
  });
  if (validations.length > 0) {
    result.validations = validations;
  }
  const conditionalFormattingNodes = findNodes(parsed, "conditionalFormatting");
  conditionalFormattingNodes.forEach((cfNode) => {
    const cfAttrs = parseAttributes(cfNode);
    const sqref = cfAttrs.sqref;
    if (!sqref) return;
    const cfRuleNodes = findNodes(cfNode, "cfRule");
    cfRuleNodes.forEach((cfRule) => {
      const ruleAttrs = parseAttributes(cfRule);
      const ruleType = ruleAttrs.type;
      if (!ruleType) return;
      const cfObj = {
        range: sqref,
        action: "format"
        // Conditional formatting uses action:'format'
      };
      const excelCFSimpleTypes = {
        "containsBlanks": "empty",
        "notContainsBlanks": "notEmpty"
      };
      const excelCFTextTypes = {
        "containsText": "contains",
        "notContainsText": "not contains",
        "beginsWith": "begins with",
        "endsWith": "ends with"
      };
      const excelCFNumericOperators = {
        "equal": "=",
        "notEqual": "!=",
        "greaterThan": ">",
        "lessThan": "<",
        "greaterThanOrEqual": ">=",
        "lessThanOrEqual": "<=",
        "between": "between",
        "notBetween": "not between"
      };
      if (excelCFSimpleTypes[ruleType]) {
        cfObj.type = excelCFSimpleTypes[ruleType];
      } else if (excelCFTextTypes[ruleType]) {
        cfObj.type = "text";
        cfObj.criteria = excelCFTextTypes[ruleType];
        if (ruleAttrs.text) {
          cfObj.value = [ruleAttrs.text];
        }
      } else if (ruleType === "cellIs") {
        const operator = ruleAttrs.operator;
        const criteria = excelCFNumericOperators[operator];
        if (criteria) {
          const formulaNodes = findNodes(cfRule, "formula");
          const values = [];
          formulaNodes.forEach((fNode) => {
            const formulaText = getTextContent(fNode);
            if (formulaText) {
              const numValue = parseFloat(formulaText);
              if (!isNaN(numValue)) {
                values.push(numValue);
              } else if (formulaText.startsWith('"') && formulaText.endsWith('"')) {
                cfObj.type = "text";
                values.push(formulaText.slice(1, -1));
              }
            }
          });
          cfObj.type = cfObj.type || "number";
          cfObj.criteria = criteria;
          if (values.length > 0) {
            cfObj.value = values;
          }
        }
      } else if (ruleType === "expression") {
        const formulaNode = findNodes(cfRule, "formula")[0];
        if (formulaNode) {
          const formula = getTextContent(formulaNode);
          if (formula) {
            cfObj.type = "formula";
            cfObj.value = ["=" + cleanFormula(formula)];
          }
        }
      } else if (ruleType === "dataBar") {
        cfObj.type = "dataBar";
      } else if (ruleType === "colorScale") {
        cfObj.type = "colorScale";
      } else if (ruleType === "iconSet") {
        cfObj.type = "iconSet";
      }
      const dxfId = ruleAttrs.dxfId;
      if (dxfId && styles.dxfs && styles.dxfs[parseInt(dxfId)]) {
        const dxf = styles.dxfs[parseInt(dxfId)];
        const cssProps = [];
        if (dxf.fontColor && dxf.fontColor.startsWith("FF")) {
          cssProps.push(`color: #${dxf.fontColor.substring(2)}`);
        }
        if (dxf.bgColor && dxf.bgColor.startsWith("FF")) {
          cssProps.push(`background-color: #${dxf.bgColor.substring(2)}`);
        }
        if (dxf.bold) {
          cssProps.push("font-weight: bold");
        }
        if (dxf.italic) {
          cssProps.push("font-style: italic");
        }
        if (dxf.border) {
          ["left", "right", "top", "bottom"].forEach((side) => {
            if (dxf.border[side]) {
              const borderInfo = dxf.border[side];
              const color = borderInfo.color && borderInfo.color.startsWith("FF") ? `#${borderInfo.color.substring(2)}` : "#000";
              const cssStyle = borderStyles[borderInfo.style] || borderStyles.thin;
              cssProps.push(`border-${side}: ${cssStyle[1]} ${cssStyle[0]} ${color}`);
            }
          });
        }
        if (cssProps.length > 0) {
          cfObj.format = {};
          cssProps.forEach((prop) => {
            const [key, value] = prop.split(":").map((s) => s.trim());
            cfObj.format[key] = value;
          });
        }
      }
      if (cfObj.type) {
        validations.push(cfObj);
      }
    });
  });
  const media = await parseDrawings(zip, sheetIndex);
  if (media.length > 0) {
    result.media = media;
  }
  for (let r = 0; r <= maxRow; r++) {
    if (!result.data[r]) result.data[r] = [];
    for (let c = 0; c <= maxCol; c++) {
      if (result.data[r][c] === void 0) {
        result.data[r][c] = "";
      }
    }
  }
  for (let c = 0; c <= maxCol; c++) {
    if (!result.columns[c]) {
      result.columns[c] = {
        width: 100,
        title: getColumnName(c),
        type: "text"
      };
    }
  }
  result.minDimensions = [maxCol + 1, maxRow + 1];
  return result;
}
async function parseWorkbook(zip) {
  const file = zip.file("xl/workbook.xml");
  if (!file) throw new Error("workbook.xml not found");
  const xml = await readZipEntry(file, "string");
  const parsed = parser(xml);
  const workbookPr = findNodes(parsed, "workbookPr")[0];
  const date1904 = workbookPr ? ["1", "true"].includes(parseAttributes(workbookPr).date1904) : false;
  const relsFile = zip.file("xl/_rels/workbook.xml.rels");
  if (!relsFile) throw new Error("Workbook relationships are missing");
  const rels = parser(await readZipEntry(relsFile, "string"));
  const sheetPaths = /* @__PURE__ */ new Map();
  findNodes(rels, "Relationship").forEach((rel) => {
    const attrs = parseAttributes(rel);
    if (attrs.Type?.endsWith("/worksheet") && attrs.TargetMode !== "External") {
      sheetPaths.set(attrs.Id, resolveZipPath("xl", attrs.Target));
    }
  });
  const sheets = [];
  const sheetNodes = findNodes(parsed, "sheet");
  sheetNodes.forEach((sheet) => {
    const attrs = parseAttributes(sheet);
    sheets.push({
      name: attrs.name,
      sheetId: attrs.sheetId,
      id: attrs["r:id"],
      state: attrs.state
      // hidden, veryHidden, or undefined for visible
    });
  });
  const definedNames = {};
  const definedNameNodes = findNodes(parsed, "definedName");
  definedNameNodes.forEach((node) => {
    const attrs = parseAttributes(node);
    let name = attrs.name;
    const content = getTextContent(node);
    if (name && content) {
      definedNames[name] = cleanFormula(content);
    }
  });
  return { sheets, definedNames, date1904, sheetPaths };
}
async function parseXLSX(input, options = {}) {
  return parse(async (inp) => {
    let zipInput;
    if (typeof File !== "undefined" && inp instanceof File) {
      zipInput = inp;
    } else {
      zipInput = await loadAsBuffer(inp);
    }
    const zip = await import_jszip.default.loadAsync(zipInput);
    const sharedStrings = await parseSharedStrings(zip);
    const styles = await parseStyles(zip);
    const { sheets, definedNames, date1904, sheetPaths } = await parseWorkbook(zip);
    const worksheets = [];
    const allValidations = [];
    const globalStyles = [];
    const styleMap = /* @__PURE__ */ new Map();
    for (let i = 0; i < Math.min(sheets.length, 1); i++) {
      const sheet = sheets[i];
      const sheetPath = sheetPaths.get(sheet.id);
      if (!sheetPath) throw new Error("The first worksheet is missing or unsupported");
      const sheetData = await parseWorksheet(zip, sheetPath, i + 1, sharedStrings, styles);
      if (!sheetData) throw new Error("The first worksheet is missing");
      if (sheetData) {
        const worksheet = {
          worksheetName: sheet.name,
          ...sheetData
        };
        const cellsWithoutTopBorder = /* @__PURE__ */ new Set();
        const cellsWithoutLeftBorder = /* @__PURE__ */ new Set();
        if (worksheet.style) {
          Object.keys(worksheet.style).forEach((cellRef) => {
            const cssString = worksheet.style[cellRef];
            if (cssString.includes("border-right:")) {
              const coords = cellRefToCoords(cellRef);
              if (coords) {
                const rightCell = getCellNameFromCoords(coords.col + 1, coords.row);
                cellsWithoutLeftBorder.add(rightCell);
              }
            }
            if (cssString.includes("border-bottom:")) {
              const coords = cellRefToCoords(cellRef);
              if (coords) {
                const belowCell = getCellNameFromCoords(coords.col, coords.row + 1);
                cellsWithoutTopBorder.add(belowCell);
              }
            }
          });
          Object.keys(worksheet.style).forEach((cellRef) => {
            let cssString = worksheet.style[cellRef];
            if (cellsWithoutTopBorder.has(cellRef)) {
              cssString = cssString.replace(/border-top:\s*[^;]+;?\s*/g, "");
            }
            if (cellsWithoutLeftBorder.has(cellRef)) {
              cssString = cssString.replace(/border-left:\s*[^;]+;?\s*/g, "");
            }
            worksheet.style[cellRef] = cssString;
          });
        }
        const worksheetStyleIndices = {};
        if (worksheet.style) {
          Object.keys(worksheet.style).forEach((cellRef) => {
            const cssString = worksheet.style[cellRef];
            if (!styleMap.has(cssString)) {
              styleMap.set(cssString, globalStyles.length);
              globalStyles.push(cssString);
            }
            worksheetStyleIndices[cellRef] = styleMap.get(cssString);
          });
          worksheet.style = worksheetStyleIndices;
        }
        if (worksheet.validations) {
          worksheet.validations.forEach((validation) => {
            if (!validation.range.includes("!")) {
              validation.range = `${sheet.name}!${validation.range}`;
            }
            allValidations.push(validation);
          });
          delete worksheet.validations;
        }
        if (sheet.state === "hidden" || sheet.state === "veryHidden") {
          worksheet.worksheetState = "hidden";
        }
        worksheets.push(worksheet);
      }
    }
    const result = { worksheets, date1904 };
    if (globalStyles.length > 0) {
      result.style = globalStyles;
    }
    if (Object.keys(definedNames).length > 0) {
      result.definedNames = definedNames;
    }
    if (allValidations.length > 0) {
      result.validations = allValidations;
    }
    return result;
  }, input, options);
}

// node_modules/tabularjs/src/parser/ods.js
var import_jszip2 = __toESM(require_jszip(), 1);
function parseNumberFormat(node) {
  if (!node || !node.children) return null;
  const attrs = parseAttributes(node);
  const styleName = attrs["style:name"] || attrs["number:style-name"];
  let decimalPlaces = 0;
  let minDecimalPlaces = 0;
  let minIntegerDigits = 1;
  let isPercentage = node.type === "number:percentage-style";
  let isCurrency = node.type === "number:currency-style";
  let currencySymbol = "";
  const findNumberProps = (n) => {
    if (!n) return;
    if (Array.isArray(n)) {
      n.forEach(findNumberProps);
      return;
    }
    if (typeof n === "object") {
      if (n.type === "number:number") {
        const nattrs = parseAttributes(n);
        if (nattrs["number:decimal-places"]) {
          decimalPlaces = parseInt(nattrs["number:decimal-places"]) || 0;
        }
        if (nattrs["number:min-decimal-places"]) {
          minDecimalPlaces = parseInt(nattrs["number:min-decimal-places"]) || 0;
        }
        if (nattrs["number:min-integer-digits"]) {
          minIntegerDigits = parseInt(nattrs["number:min-integer-digits"]) || 1;
        }
      } else if (n.type === "number:currency-symbol") {
        currencySymbol = getTextContent(n) || "$";
      }
      if (n.children) findNumberProps(n.children);
    }
  };
  findNumberProps(node);
  let mask = "";
  if (isCurrency) {
    mask = currencySymbol + "#,##0";
    if (decimalPlaces > 0) {
      mask += "." + "0".repeat(decimalPlaces);
    }
  } else if (isPercentage) {
    mask = "0";
    if (decimalPlaces > 0) {
      mask += "." + "0".repeat(decimalPlaces);
    }
    mask += "%";
  } else {
    if (decimalPlaces > 0 || minDecimalPlaces > 0) {
      const decimals = Math.max(decimalPlaces, minDecimalPlaces);
      mask = "0." + "0".repeat(decimals);
    } else {
      mask = "0";
    }
  }
  return mask;
}
function parseNumberFormats(xml) {
  const formats = {};
  if (!xml) return formats;
  const parsed = parser(xml);
  const findFormats = (node) => {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(findFormats);
      return;
    }
    if (typeof node === "object") {
      if (node.type === "number:number-style" || node.type === "number:percentage-style" || node.type === "number:currency-style" || node.type === "number:date-style" || node.type === "number:time-style") {
        const attrs = parseAttributes(node);
        const name = attrs["style:name"];
        if (name) {
          const mask = parseNumberFormat(node);
          if (mask) {
            formats[name] = mask;
          }
        }
      }
      if (node.children) {
        findFormats(node.children);
      }
    }
  };
  findFormats(parsed);
  return formats;
}
function parseStyles2(stylesXml) {
  const styles = {};
  if (!stylesXml) return styles;
  const parsed = parser(stylesXml);
  const findStyles = (node) => {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(findStyles);
      return;
    }
    if (typeof node === "object") {
      if (node.type === "style:style") {
        const attrs = parseAttributes(node);
        const styleName = attrs["style:name"];
        if (styleName) {
          styles[styleName] = {
            family: attrs["style:family"],
            parentStyleName: attrs["style:parent-style-name"],
            dataStyleName: attrs["style:data-style-name"]
            // Store number format reference
          };
          if (node.children) {
            node.children.forEach((child) => {
              if (child.type === "style:text-properties") {
                styles[styleName].text = parseAttributes(child);
              } else if (child.type === "style:paragraph-properties") {
                styles[styleName].paragraph = parseAttributes(child);
              } else if (child.type === "style:table-cell-properties") {
                styles[styleName].cell = parseAttributes(child);
              } else if (child.type === "style:table-column-properties") {
                styles[styleName].column = parseAttributes(child);
              } else if (child.type === "style:table-row-properties") {
                styles[styleName].row = parseAttributes(child);
              }
            });
          }
        }
      }
      if (node.children) {
        findStyles(node.children);
      }
    }
  };
  findStyles(parsed);
  return styles;
}
function parseTableStyles(xml) {
  const tableStyles = {};
  if (!xml) return tableStyles;
  const parsed = parser(xml);
  const findTableStyles = (node) => {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(findTableStyles);
      return;
    }
    if (typeof node === "object") {
      if (node.type === "style:style") {
        const attrs = parseAttributes(node);
        if (attrs["style:family"] === "table") {
          const styleName = attrs["style:name"];
          tableStyles[styleName] = { name: styleName };
          if (node.children) {
            node.children.forEach((child) => {
              if (child.type === "style:table-properties") {
                const props = parseAttributes(child);
                tableStyles[styleName].display = props["table:display"];
              }
            });
          }
        }
      }
      if (node.children) {
        findTableStyles(node.children);
      }
    }
  };
  findTableStyles(parsed);
  return tableStyles;
}
function styleToCSS2(styleName, styles) {
  if (!styleName || !styles[styleName]) return "";
  const style = styles[styleName];
  const css = [];
  if (style.text) {
    const t = style.text;
    if (t["fo:font-family"]) css.push(`font-family: ${t["fo:font-family"]}`);
    if (t["fo:font-size"]) css.push(`font-size: ${t["fo:font-size"]}`);
    if (t["fo:font-weight"]) css.push(`font-weight: ${t["fo:font-weight"]}`);
    if (t["fo:font-style"]) css.push(`font-style: ${t["fo:font-style"]}`);
    if (t["style:text-underline-style"]) css.push("text-decoration: underline");
    if (t["fo:color"]) css.push(`color: ${t["fo:color"]}`);
  }
  const normalizeBorder = (border) => {
    if (!border) return border;
    return border.replace(/\bthin\b/g, "1px").replace(/\bmedium\b/g, "2px").replace(/\bthick\b/g, "3px");
  };
  if (style.cell) {
    const c = style.cell;
    if (c["fo:background-color"]) css.push(`background-color: ${c["fo:background-color"]}`);
    if (c["fo:border"]) {
      const normalizedBorder = normalizeBorder(c["fo:border"]);
      css.push(`border-left: ${normalizedBorder}`);
      css.push(`border-right: ${normalizedBorder}`);
      css.push(`border-top: ${normalizedBorder}`);
      css.push(`border-bottom: ${normalizedBorder}`);
    }
    if (c["fo:border-left"] && c["fo:border-left"] !== "none") {
      css.push(`border-left: ${normalizeBorder(c["fo:border-left"])}`);
    }
    if (c["fo:border-right"] && c["fo:border-right"] !== "none") {
      css.push(`border-right: ${normalizeBorder(c["fo:border-right"])}`);
    }
    if (c["fo:border-top"] && c["fo:border-top"] !== "none") {
      css.push(`border-top: ${normalizeBorder(c["fo:border-top"])}`);
    }
    if (c["fo:border-bottom"] && c["fo:border-bottom"] !== "none") {
      css.push(`border-bottom: ${normalizeBorder(c["fo:border-bottom"])}`);
    }
  }
  if (style.paragraph) {
    const p = style.paragraph;
    if (p["fo:text-align"]) css.push(`text-align: ${p["fo:text-align"]}`);
  }
  return css.join("; ");
}
function parseRichText(node) {
  if (!node) return null;
  const segments = [];
  let hasFormatting = false;
  const processTextNode = (n, inFormattedNode = false) => {
    if (!n) return;
    if (Array.isArray(n)) {
      n.forEach((child) => processTextNode(child, inFormattedNode));
      return;
    }
    if (typeof n === "object") {
      if (n.type === "office:annotation") {
        return;
      }
      if (n.type === "text:span") {
        hasFormatting = true;
        const attrs = parseAttributes(n);
        const styleName = attrs["text:style-name"];
        const text = getTextContent(n);
        if (text) {
          segments.push({
            text,
            style: styleName || null
          });
        }
        return;
      } else if (n.type === "text:a") {
        hasFormatting = true;
        const attrs = parseAttributes(n);
        const text = getTextContent(n);
        if (text) {
          segments.push({
            text,
            link: attrs["xlink:href"] || null
          });
        }
        return;
      } else if (n.type === "text:p") {
        if (n.children) {
          processTextNode(n.children, inFormattedNode);
        }
        return;
      } else if (n.type === "#text" && !inFormattedNode) {
        const text = getTextContent(n);
        if (text) {
          segments.push({ text });
        }
      }
      if (n.children && n.type !== "text:span" && n.type !== "text:a") {
        processTextNode(n.children, inFormattedNode);
      }
    }
  };
  processTextNode(node);
  return hasFormatting && segments.length > 0 ? segments : null;
}
function parseImage2(frameNode, rowIndex, colIndex) {
  const attrs = parseAttributes(frameNode);
  const image = {
    type: "image",
    anchorType: attrs["text:anchor-type"] || "cell",
    x: attrs["svg:x"] || "0",
    y: attrs["svg:y"] || "0",
    width: attrs["svg:width"] || "0",
    height: attrs["svg:height"] || "0",
    row: rowIndex,
    col: colIndex,
    zIndex: parseInt(attrs["draw:z-index"]) || 0
  };
  const findImage = (node) => {
    if (!node) return null;
    if (Array.isArray(node)) {
      for (let n of node) {
        const result = findImage(n);
        if (result) return result;
      }
      return null;
    }
    if (typeof node === "object") {
      if (node.type === "draw:image") {
        const imgAttrs = parseAttributes(node);
        return {
          href: imgAttrs["xlink:href"],
          type: imgAttrs["xlink:type"]
        };
      }
      if (node.children) {
        return findImage(node.children);
      }
    }
    return null;
  };
  const imageData = findImage(frameNode);
  if (imageData) {
    image.href = imageData.href;
  }
  return image;
}
function parseChart2(objectNode, rowIndex, colIndex) {
  const attrs = parseAttributes(objectNode);
  return {
    type: "chart",
    href: attrs["xlink:href"],
    x: attrs["svg:x"] || "0",
    y: attrs["svg:y"] || "0",
    width: attrs["svg:width"] || "0",
    height: attrs["svg:height"] || "0",
    row: rowIndex,
    col: colIndex,
    zIndex: parseInt(attrs["draw:z-index"]) || 0
  };
}
function getTextWithoutAnnotations(node) {
  if (!node) return "";
  if (Array.isArray(node)) {
    let text = "";
    let paragraphs = 0;
    for (const n of node) {
      const part = getTextWithoutAnnotations(n);
      if (n && n.type === "text:p" && paragraphs++ > 0) {
        text += "\n";
      }
      text += part;
    }
    return text;
  }
  if (typeof node === "object" && node.type === "office:annotation") {
    return "";
  }
  if (typeof node === "object" && node.type !== "#text" && node.children) {
    return getTextWithoutAnnotations(node.children);
  }
  return getTextContent(node);
}
function parseComment(annotationNode, rowIndex, colIndex) {
  const attrs = parseAttributes(annotationNode);
  const children = annotationNode.children || [];
  const findChild = (type) => children.find((n) => n.type === type);
  const paragraphs = children.filter((n) => n.type !== "dc:creator" && n.type !== "dc:date" && n.type !== "meta:date-string").map((n) => getTextContent(n));
  const comment = {
    author: getTextContent(findChild("dc:creator")) || attrs["office:author"] || "",
    date: getTextContent(findChild("dc:date")) || attrs["office:date"] || "",
    text: paragraphs.join("\n")
  };
  if (attrs["office:display"] === "true") {
    comment.visible = true;
  }
  return comment;
}
function decodeXMLEntities(text) {
  const named = { quot: '"', amp: "&", lt: "<", gt: ">", apos: "'" };
  return text.replace(/&(?:#(\d+)|#x([0-9a-fA-F]+)|(quot|amp|lt|gt|apos));/g, (match, dec, hex, name) => {
    if (name) return named[name];
    const code = dec !== void 0 ? parseInt(dec, 10) : parseInt(hex, 16);
    return code > 0 && code <= 1114111 ? String.fromCodePoint(code) : match;
  });
}
function formatSheetName(name) {
  const plain = /^[A-Za-z_À-￿][A-Za-z0-9_.À-￿]*$/.test(name) && !/^[A-Za-z]{1,3}\d+$/.test(name) && !/^[Rr]\d*[Cc]\d*$/.test(name) && !/^(TRUE|FALSE)$/i.test(name);
  return plain ? name : "'" + name.replace(/'/g, "''") + "'";
}
var odsSheet = "\\$?(?:'(?:[^']|'')*'|[^.':\\[\\]]+)";
var odsCell = "\\$?[A-Za-z]+\\$?\\d+|\\$?[A-Za-z]+|\\$?\\d+";
var odsReference = new RegExp("^(" + odsSheet + ")?\\.(" + odsCell + ")(?::(" + odsSheet + ")?\\.(" + odsCell + "))?$");
function convertODSReference(inner) {
  const match = inner.match(odsReference);
  if (!match) return null;
  const unquote = (sheet) => {
    if (!sheet) return "";
    sheet = sheet.replace(/^\$/, "");
    return sheet.startsWith("'") ? sheet.slice(1, -1).replace(/''/g, "'") : sheet;
  };
  const sheet1 = unquote(match[1]);
  const sheet2 = unquote(match[3]);
  const cell1 = match[2].toUpperCase();
  const cell2 = match[4] ? match[4].toUpperCase() : null;
  let prefix = "";
  if (sheet1 && sheet2 && sheet2 !== sheet1) {
    const plain = formatSheetName(sheet1) === sheet1 && formatSheetName(sheet2) === sheet2;
    prefix = plain ? `${sheet1}:${sheet2}!` : "'" + `${sheet1}:${sheet2}`.replace(/'/g, "''") + "'!";
  } else if (sheet1 || sheet2) {
    prefix = formatSheetName(sheet1 || sheet2) + "!";
  }
  return prefix + cell1 + (cell2 ? ":" + cell2 : "");
}
function convertODSFormula(formula) {
  const source = decodeXMLEntities(formula.replace(/^[a-z]+:(?==)/, ""));
  let output = "";
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (ch === '"') {
      let j = i + 1;
      while (j < source.length && !(source[j] === '"' && source[j + 1] !== '"')) {
        j += source[j] === '"' ? 2 : 1;
      }
      output += source.slice(i, j + 1);
      i = j + 1;
    } else if (ch === "[") {
      let j = i + 1;
      while (j < source.length && source[j] !== "]") {
        if (source[j] === "'") {
          j++;
          while (j < source.length && !(source[j] === "'" && source[j + 1] !== "'")) {
            j += source[j] === "'" ? 2 : 1;
          }
        }
        j++;
      }
      const converted = convertODSReference(source.slice(i + 1, j));
      output += converted !== null ? converted : source.slice(i, j + 1);
      i = j + 1;
    } else if (ch === ";") {
      output += ",";
      i++;
    } else {
      output += ch;
      i++;
    }
  }
  return output;
}
function parseTable(tableNode, styles, numberFormats, tableStyles = {}) {
  const result = {
    name: "",
    data: [],
    columns: [],
    rows: {},
    cells: {},
    style: {},
    mergeCells: {},
    media: [],
    // Unified array for images, charts, and shapes
    comments: {}
  };
  if (!tableNode) return result;
  const attrs = parseAttributes(tableNode);
  result.name = attrs["table:name"] || "Sheet1";
  if (attrs["table:display"] === "false") {
    result.gridline = false;
  }
  const tableStyleName = attrs["table:style-name"];
  const tableStyle = tableStyles[tableStyleName];
  if (attrs["table:display"] === "false" || tableStyle?.display === "false") {
    result.worksheetState = "hidden";
  }
  if (attrs["table:protected"] === "true") {
    result.locked = true;
    if (attrs["table:protection-key"]) {
      result.locked = { password: true };
    }
  }
  if (tableStyleName && styles[tableStyleName] && styles[tableStyleName].table) {
    const tableProps = styles[tableStyleName].table;
    const defaultWidth = tableProps["table:default-column-width"];
    if (defaultWidth) {
      const match = defaultWidth.match(/^([\d.]+)(cm|in|pt|px)?$/);
      if (match) {
        const value = parseFloat(match[1]);
        const unit = match[2] || "cm";
        let widthPx;
        if (unit === "cm") {
          widthPx = Math.round(value * 37.795);
        } else if (unit === "in") {
          widthPx = Math.round(value * 96);
        } else if (unit === "pt") {
          widthPx = convertWidthToPixels(value, "pt");
        } else if (unit === "px") {
          widthPx = Math.round(value);
        }
        result.defaultColWidth = widthPx + "px";
      }
    }
  }
  let rowIndex = 0;
  let maxCol = 0;
  const processNode = (node) => {
    if (!node) return;
    if (Array.isArray(node)) {
      node.forEach(processNode);
      return;
    }
    if (node.type === "table:table-column") {
      const colAttrs = parseAttributes(node);
      let repeat = parseInt(colAttrs["table:number-columns-repeated"]) || 1;
      const styleName = colAttrs["table:style-name"];
      const visibility = colAttrs["table:visibility"];
      if (!styleName && repeat > 100) {
        repeat = 0;
      }
      for (let i = 0; i < repeat; i++) {
        let width = 100;
        if (styleName && styles[styleName] && styles[styleName].column) {
          const colProps = styles[styleName].column;
          const styleWidth = colProps["style:column-width"];
          if (styleWidth) {
            const match = styleWidth.match(/^([\d.]+)(cm|in|pt|px)?$/);
            if (match) {
              const value = parseFloat(match[1]);
              const unit = match[2] || "cm";
              if (unit === "cm") {
                width = Math.round(value * 37.795);
              } else if (unit === "in") {
                width = Math.round(value * 96);
              } else if (unit === "pt") {
                width = convertWidthToPixels(value, "pt");
              } else if (unit === "px") {
                width = Math.round(value);
              }
            }
          }
        }
        const col = {
          width,
          title: getColumnName(result.columns.length),
          type: "text"
        };
        if (styleName) {
          col.style = styleName;
        }
        if (visibility === "collapse" || visibility === "filter") {
          col.visible = false;
        }
        result.columns.push(col);
      }
    }
    if (node.type === "table:table-row") {
      const rowAttrs = parseAttributes(node);
      let rowRepeat = parseInt(rowAttrs["table:number-rows-repeated"]) || 1;
      const visibility = rowAttrs["table:visibility"];
      let isEmptyRow = true;
      if (node.children) {
        for (let cellNode of node.children) {
          if (cellNode.type === "table:table-cell" || cellNode.type === "table:covered-table-cell") {
            const cellAttrs = parseAttributes(cellNode);
            const valueType = cellAttrs["office:value-type"];
            const textContent = getTextContent(cellNode);
            if (valueType || textContent || cellAttrs["table:formula"]) {
              isEmptyRow = false;
              break;
            }
          }
        }
      }
      if (isEmptyRow && rowRepeat > 100) {
        rowRepeat = 0;
      }
      for (let r = 0; r < rowRepeat; r++) {
        const currentRow = rowIndex + r;
        result.data[currentRow] = [];
        if (visibility === "collapse" || visibility === "filter") {
          if (!result.rows[currentRow]) result.rows[currentRow] = {};
          result.rows[currentRow].visible = false;
        }
        let colIndex = 0;
        if (node.children) {
          node.children.forEach((cellNode) => {
            if (cellNode.type === "table:table-cell" || cellNode.type === "table:covered-table-cell") {
              const cellAttrs = parseAttributes(cellNode);
              let colRepeat = parseInt(cellAttrs["table:number-columns-repeated"]) || 1;
              const colspan = parseInt(cellAttrs["table:number-columns-spanned"]) || 1;
              const rowspan = parseInt(cellAttrs["table:number-rows-spanned"]) || 1;
              const valueType = cellAttrs["office:value-type"];
              const cellStyleName = cellAttrs["table:style-name"];
              let value = "";
              if (valueType === "string") {
                value = getTextWithoutAnnotations(cellNode);
              } else if (valueType === "float") {
                value = parseFloat(cellAttrs["office:value"]) || 0;
              } else if (valueType === "percentage") {
                value = parseFloat(cellAttrs["office:value"]) || 0;
              } else if (valueType === "currency") {
                value = parseFloat(cellAttrs["office:value"]) || 0;
              } else if (valueType === "date") {
                value = cellAttrs["office:date-value"] || "";
              } else if (valueType === "time") {
                value = cellAttrs["office:time-value"] || "";
              } else if (valueType === "boolean") {
                value = cellAttrs["office:boolean-value"] === "true";
              } else {
                value = getTextWithoutAnnotations(cellNode);
              }
              const formula = cellAttrs["table:formula"];
              const cellProtected = cellAttrs["table:protected"] === "true";
              let richText = null;
              let hyperlink = null;
              if (cellNode.children) {
                const findHyperlink = (n) => {
                  if (!n) return null;
                  if (Array.isArray(n)) {
                    for (let item of n) {
                      const result2 = findHyperlink(item);
                      if (result2) return result2;
                    }
                    return null;
                  }
                  if (typeof n === "object") {
                    if (n.type === "text:a") {
                      const attrs2 = parseAttributes(n);
                      return attrs2["xlink:href"];
                    }
                    if (n.children) return findHyperlink(n.children);
                  }
                  return null;
                };
                hyperlink = findHyperlink(cellNode.children);
                richText = parseRichText(cellNode);
                const findDrawElements = (n) => {
                  if (!n) return;
                  if (Array.isArray(n)) {
                    n.forEach(findDrawElements);
                    return;
                  }
                  if (typeof n === "object") {
                    if (n.type === "draw:frame") {
                      const image = parseImage2(n, currentRow, colIndex);
                      if (image) {
                        image.type = "image";
                        result.media.push(image);
                      }
                    } else if (n.type === "draw:object") {
                      const chart = parseChart2(n, currentRow, colIndex);
                      if (chart) {
                        chart.type = "chart";
                        result.media.push(chart);
                      }
                    } else if (n.type === "office:annotation") {
                      const cellAddr = getCellNameFromCoords(colIndex, currentRow);
                      result.comments[cellAddr] = parseComment(n, currentRow, colIndex);
                    }
                    if (n.children) findDrawElements(n.children);
                  }
                };
                findDrawElements(cellNode.children);
              }
              if (!valueType && !value && !formula && colRepeat > 100) {
                colRepeat = 0;
              }
              for (let c = 0; c < colRepeat; c++) {
                const col = colIndex + c;
                if (formula && c === 0) {
                  const cleanFormula2 = convertODSFormula(formula);
                  result.data[currentRow][col] = cleanFormula2;
                } else {
                  result.data[currentRow][col] = value;
                }
                if (col > maxCol) maxCol = col;
                if (cellStyleName) {
                  const cellAddr = getCellNameFromCoords(col, currentRow);
                  const cssStyle = styleToCSS2(cellStyleName, styles);
                  if (cssStyle) {
                    result.style[cellAddr] = cssStyle;
                  }
                  const isNumericType = valueType === "float" || valueType === "percentage" || valueType === "currency" || valueType === "date" || valueType === "time";
                  if (isNumericType && styles[cellStyleName] && styles[cellStyleName].dataStyleName) {
                    const dataStyleName = styles[cellStyleName].dataStyleName;
                    if (numberFormats && numberFormats[dataStyleName]) {
                      const format = numberFormats[dataStyleName];
                      const isDefaultFormat = format === "0" || format === "General";
                      const hasDecimal = value && typeof value === "number" && value % 1 !== 0;
                      if (!isDefaultFormat || !hasDecimal) {
                        if (!result.cells[cellAddr]) result.cells[cellAddr] = {};
                        if (!result.cells[cellAddr].format) {
                          result.cells[cellAddr].format = format;
                        }
                      }
                    }
                  }
                }
                if (hyperlink && c === 0) {
                  const cellAddr = getCellNameFromCoords(col, currentRow);
                  if (!result.cells[cellAddr]) result.cells[cellAddr] = {};
                  result.cells[cellAddr].url = hyperlink;
                }
                if ((colspan > 1 || rowspan > 1) && c === 0) {
                  const cellAddr = getCellNameFromCoords(col, currentRow);
                  result.mergeCells[cellAddr] = [colspan, rowspan];
                }
              }
              colIndex += colRepeat;
            }
          });
        }
      }
      rowIndex += rowRepeat;
    }
    if (node.children) {
      processNode(node.children);
    }
  };
  if (tableNode.children) {
    processNode(tableNode.children);
  }
  for (let r = 0; r < result.data.length; r++) {
    if (!result.data[r]) result.data[r] = [];
    for (let c = 0; c <= maxCol; c++) {
      if (result.data[r][c] === void 0) {
        result.data[r][c] = "";
      }
    }
  }
  if (result.columns.length > maxCol + 1) {
    result.columns = result.columns.slice(0, maxCol + 1);
  }
  while (result.columns.length <= maxCol) {
    result.columns.push({
      width: 100,
      title: getColumnName(result.columns.length),
      type: "text"
    });
  }
  result.minDimensions = [maxCol + 1, result.data.length];
  return result;
}
async function parseODS(input, options = {}) {
  return parse(async (inp) => {
    let zipInput;
    if (typeof File !== "undefined" && inp instanceof File) {
      zipInput = inp;
    } else {
      zipInput = await loadAsBuffer(inp);
    }
    const zip = await import_jszip2.default.loadAsync(zipInput);
    const contentFile = zip.file("content.xml");
    if (!contentFile) {
      throw new Error("content.xml not found in ODS file");
    }
    const contentXml = await readZipEntry(contentFile, "string");
    const content = parser(contentXml);
    let styles = {};
    const stylesFile = zip.file("styles.xml");
    if (stylesFile) {
      const stylesXml = await readZipEntry(stylesFile, "string");
      styles = parseStyles2(stylesXml);
    }
    const contentStyles = parseStyles2(contentXml);
    styles = { ...styles, ...contentStyles };
    let tableStyles = {};
    if (stylesFile) {
      const stylesXml = await readZipEntry(stylesFile, "string");
      tableStyles = parseTableStyles(stylesXml);
    }
    const contentTableStyles = parseTableStyles(contentXml);
    tableStyles = { ...tableStyles, ...contentTableStyles };
    let numberFormats = {};
    if (stylesFile) {
      const stylesXml = await readZipEntry(stylesFile, "string");
      numberFormats = parseNumberFormats(stylesXml);
    }
    const contentFormats = parseNumberFormats(contentXml);
    numberFormats = { ...numberFormats, ...contentFormats };
    const definedNames = {};
    const parseDocumentFeatures = (node) => {
      if (!node) return;
      if (Array.isArray(node)) {
        node.forEach(parseDocumentFeatures);
        return;
      }
      if (typeof node === "object") {
        if (node.type === "table:named-range") {
          const attrs = parseAttributes(node);
          const name = attrs["table:name"];
          const range = attrs["table:cell-range-address"];
          if (name && range) {
            definedNames[name] = range;
          }
        }
        if (node.children) {
          parseDocumentFeatures(node.children);
        }
      }
    };
    parseDocumentFeatures(content);
    let frozenPanes = {};
    const settingsFile = zip.file("settings.xml");
    if (settingsFile) {
      const settingsXml = await readZipEntry(settingsFile, "string");
      const settings = parser(settingsXml);
      const findConfig = (node, sheetName) => {
        if (!node) return null;
        if (Array.isArray(node)) {
          for (let n of node) {
            const result2 = findConfig(n, sheetName);
            if (result2) return result2;
          }
          return null;
        }
        if (typeof node === "object") {
          if (node.type === "config:config-item-map-entry") {
            const attrs = parseAttributes(node);
            const name = attrs["config:name"];
            if (name && node.children) {
              const panes = {};
              const findPaneSettings = (n) => {
                if (!n) return;
                if (Array.isArray(n)) {
                  n.forEach(findPaneSettings);
                  return;
                }
                if (typeof n === "object" && n.type === "config:config-item") {
                  const itemAttrs = parseAttributes(n);
                  const itemName = itemAttrs["config:name"];
                  const value = getTextContent(n);
                  if (itemName === "HorizontalSplitMode" && value === "2") {
                    panes.horizontalSplit = true;
                  } else if (itemName === "VerticalSplitMode" && value === "2") {
                    panes.verticalSplit = true;
                  } else if (itemName === "PositionRight") {
                    panes.frozenColumns = parseInt(value) || 0;
                  } else if (itemName === "PositionBottom") {
                    panes.frozenRows = parseInt(value) || 0;
                  }
                  if (n.children) findPaneSettings(n.children);
                } else if (n.children) {
                  findPaneSettings(n.children);
                }
              };
              findPaneSettings(node.children);
              if (panes.frozenRows || panes.frozenColumns) {
                frozenPanes[name] = panes;
              }
            }
          }
          if (node.children) {
            const result2 = findConfig(node.children, sheetName);
            if (result2) return result2;
          }
        }
        return null;
      };
      findConfig(settings);
    }
    const worksheets = [];
    const allValidations = [];
    const findTables = (node) => {
      if (!node) return;
      if (Array.isArray(node)) {
        node.forEach(findTables);
        return;
      }
      if (typeof node === "object") {
        if (node.type === "table:table") {
          const tableData = parseTable(node, styles, numberFormats, tableStyles);
          const sheetFrozenPanes = frozenPanes[tableData.name] || {};
          const worksheet = {
            worksheetName: tableData.name,
            data: tableData.data,
            columns: tableData.columns,
            rows: tableData.rows,
            cells: tableData.cells,
            style: tableData.style,
            mergeCells: tableData.mergeCells,
            media: tableData.media,
            comments: tableData.comments,
            minDimensions: tableData.minDimensions,
            freezeRows: sheetFrozenPanes.frozenRows || 0,
            freezeColumns: sheetFrozenPanes.frozenColumns || 0
          };
          if (tableData.gridline !== void 0) {
            worksheet.gridline = tableData.gridline;
          }
          if (tableData.locked !== void 0) {
            worksheet.locked = tableData.locked;
          }
          if (tableData.defaultColWidth !== void 0) {
            worksheet.defaultColWidth = tableData.defaultColWidth;
          }
          if (tableData.worksheetState !== void 0) {
            worksheet.worksheetState = tableData.worksheetState;
          }
          if (tableData.validations) {
            tableData.validations.forEach((validation) => {
              if (!validation.range.includes("!")) {
                validation.range = `${tableData.name}!${validation.range}`;
              }
              allValidations.push(validation);
            });
          }
          worksheets.push(worksheet);
          return;
        }
        if (node.children) {
          findTables(node.children);
        }
      }
    };
    findTables(content);
    const styleNames = Object.keys(styles);
    const globalStyles = styleNames.map((name) => styleToCSS2(name, styles));
    const styleIndexMap = {};
    styleNames.forEach((name, index) => {
      styleIndexMap[name] = index;
    });
    worksheets.forEach((worksheet) => {
      worksheet.columns.forEach((col) => {
        if (col.style && styleIndexMap[col.style] !== void 0) {
          col.style = styleIndexMap[col.style];
        } else if (col.style) {
          delete col.style;
        }
      });
      const cellsWithoutTopBorder = /* @__PURE__ */ new Set();
      const cellsWithoutLeftBorder = /* @__PURE__ */ new Set();
      Object.keys(worksheet.style).forEach((cellAddr) => {
        const cssString = worksheet.style[cellAddr];
        if (cssString.includes("border-right:")) {
          const coords = getCoordsFromCellName(cellAddr);
          if (coords && coords[0] !== null && coords[1] !== null) {
            const mergeInfo = worksheet.mergeCells?.[cellAddr];
            if (mergeInfo && Array.isArray(mergeInfo)) {
              const [colSpan, rowSpan] = mergeInfo;
              for (let rowOffset = 0; rowOffset < rowSpan; rowOffset++) {
                const rightCell = getCellNameFromCoords(coords[0] + colSpan, coords[1] + rowOffset);
                cellsWithoutLeftBorder.add(rightCell);
              }
            } else {
              const rightCell = getCellNameFromCoords(coords[0] + 1, coords[1]);
              cellsWithoutLeftBorder.add(rightCell);
            }
          }
        }
        if (cssString.includes("border-bottom:")) {
          const coords = getCoordsFromCellName(cellAddr);
          if (coords && coords[0] !== null && coords[1] !== null) {
            const mergeInfo = worksheet.mergeCells?.[cellAddr];
            if (mergeInfo && Array.isArray(mergeInfo)) {
              const [colSpan, rowSpan] = mergeInfo;
              for (let colOffset = 0; colOffset < colSpan; colOffset++) {
                const belowCell = getCellNameFromCoords(coords[0] + colOffset, coords[1] + rowSpan);
                cellsWithoutTopBorder.add(belowCell);
              }
            } else {
              const belowCell = getCellNameFromCoords(coords[0], coords[1] + 1);
              cellsWithoutTopBorder.add(belowCell);
            }
          }
        }
      });
      Object.keys(worksheet.style).forEach((cellAddr) => {
        let cssString = worksheet.style[cellAddr];
        if (cellsWithoutTopBorder.has(cellAddr)) {
          cssString = cssString.replace(/border-top:\s*[^;]+;?\s*/g, "");
        }
        if (cellsWithoutLeftBorder.has(cellAddr)) {
          cssString = cssString.replace(/border-left:\s*[^;]+;?\s*/g, "");
        }
        worksheet.style[cellAddr] = cssString;
      });
      const newStyleObj = {};
      Object.keys(worksheet.style).forEach((cellAddr) => {
        const cssString = worksheet.style[cellAddr];
        const matchingIndex = globalStyles.findIndex((css) => css === cssString);
        if (matchingIndex !== -1) {
          newStyleObj[cellAddr] = matchingIndex;
        } else {
          globalStyles.push(cssString);
          newStyleObj[cellAddr] = globalStyles.length - 1;
        }
      });
      worksheet.style = newStyleObj;
    });
    const result = { worksheets };
    if (globalStyles.length > 0) {
      result.style = globalStyles;
    }
    if (Object.keys(definedNames).length > 0) {
      result.definedNames = definedNames;
    }
    if (allValidations.length > 0) {
      result.validations = allValidations;
    }
    return result;
  }, input, options);
}

// node_modules/tabularjs/src/parser/lotus.js
var LOTUS_RECORDS = {
  BOF: 0,
  // Beginning of File
  EOF: 1,
  // End of File
  CALCMODE: 2,
  // Calculation mode
  CALCORDER: 3,
  // Calculation order
  SPLIT: 4,
  // Split window
  SYNC: 5,
  // Synchronize windows
  RANGE: 6,
  // Active range
  WINDOW1: 7,
  // Window settings
  COLW1: 8,
  // Column width
  WINTWO: 9,
  // Window 2 settings
  NAME: 11,
  // Range name
  BLANK: 12,
  // Blank cell
  INTEGER: 13,
  // Integer cell
  NUMBER: 14,
  // Number cell
  LABEL: 15,
  // Label/String cell
  FORMULA: 16,
  // Formula cell
  TABLE: 24,
  // Data table
  QRANGE: 25,
  // Query range
  PRANGE: 26,
  // Print range
  SRANGE: 27,
  // Sort range
  FRANGE: 28,
  // Fill range
  KRANGE1: 29,
  // Primary sort key
  HRANGE: 32,
  // Distribution range
  KRANGE2: 35,
  // Secondary sort key
  PROTEC: 36,
  // Protection
  FOOTER: 37,
  // Page footer
  HEADER: 38,
  // Page header
  SETUP: 39,
  // Print setup
  MARGINS: 40,
  // Print margins
  LABELFMT: 41,
  // Label format
  TITLES: 42,
  // Print titles
  SHEETJS: 43,
  // Sheet settings
  GRAPH: 45,
  // Graph settings
  NGRAPH: 46,
  // Named graph
  CALCCOUNT: 47,
  // Calculation count
  UNFORMATTED: 48,
  // Unformatted mode
  CURSORW12: 49,
  // Cursor position
  WINDOW: 50,
  // Window settings
  STRING: 51,
  // String formula result
  PASSWORD: 55,
  // File password
  LOCKED: 56,
  // Locked ranges
  QUERY: 60,
  // Query settings
  QUERYNAME: 61,
  // Query name
  PRINT: 62,
  // Print record
  PRINTNAME: 63,
  // Print range name
  GRAPH2: 64,
  // Graph settings 2
  GRAPHNAME: 65,
  // Graph name
  ZOOM: 66,
  // Zoom factor
  SYMSPLIT: 67,
  // Symmetric split
  NSROWS: 68,
  // Number of rows
  NSCOLS: 69,
  // Number of columns
  RULER: 70,
  // Ruler settings
  NNAME: 71,
  // Named range
  ACOMM: 72,
  // Attached comment
  AMACRO: 73,
  // Attached macro
  PARSE: 74,
  // Parse information
  // WK3/WK4 Extended records
  FONTFACE: 126,
  // Font face name
  STYLE: 127,
  // Style definition
  SHEETNAME: 141,
  // Sheet name (WK3+)
  SHEETINFO: 142
  // Sheet information (WK3+)
};
var FORMAT_CODES = {
  0: "Fixed",
  // Fixed decimal
  1: "Scientific",
  // Scientific notation
  2: "Currency",
  // Currency
  3: "Percent",
  // Percent
  4: "Comma",
  // Comma separated
  5: "General",
  // General
  6: "+/-",
  // +/- format
  7: "General",
  // General
  15: "Date",
  // Date formats (various)
  16: "Time"
  // Time formats
};
function parseLotusRecords(data) {
  const records = [];
  let offset = 0;
  while (offset + 4 <= data.length) {
    const type = readUInt16LE(data, offset);
    const length = readUInt16LE(data, offset + 2);
    if (offset + 4 + length > data.length) break;
    records.push({
      type,
      typeName: Object.keys(LOTUS_RECORDS).find((k) => LOTUS_RECORDS[k] === type) || `UNKNOWN_${type.toString(16)}`,
      length,
      offset: offset + 4,
      data: data.slice(offset + 4, offset + 4 + length)
    });
    offset += 4 + length;
  }
  return records;
}
function parseLabelFormat(format) {
  const alignment = {
    39: "left",
    // ' (apostrophe) - left align
    34: "right",
    // " (quote) - right align
    94: "center",
    // ^ (caret) - center
    92: "fill"
    // \ (backslash) - fill/repeat
  };
  return alignment[format] || "left";
}
function parseFormatting(attrs) {
  const style = {
    format: null,
    font: {},
    alignment: {},
    colors: {},
    borders: {}
  };
  if (!attrs) return style;
  const formatCode = attrs & 127;
  style.format = FORMAT_CODES[formatCode] || "General";
  style.protected = (attrs & 128) !== 0;
  return style;
}
function parseColumnWidths(records) {
  const columns = {};
  records.forEach((record) => {
    if (record.type === LOTUS_RECORDS.COLW1) {
      const data = record.data;
      const col = readUInt8(data, 0);
      const width = readUInt8(data, 1);
      columns[col] = {
        width: width * 8.43,
        // Convert to approximate pixels
        hidden: width === 0
      };
    }
  });
  return columns;
}
function parseCells(records) {
  const cells = [];
  const sheetNames = {};
  let currentSheet = 0;
  records.forEach((record) => {
    const data = record.data;
    if (record.type === LOTUS_RECORDS.SHEETNAME) {
      const sheetNum = readUInt16LE(data, 0);
      const nameLen = readUInt8(data, 2);
      const name = String.fromCharCode(...data.slice(3, 3 + nameLen));
      sheetNames[sheetNum] = name;
    }
    if (record.type === LOTUS_RECORDS.BLANK) {
      const format = readUInt8(data, 0);
      const col = readUInt16LE(data, 1);
      const row = readUInt16LE(data, 3);
      cells.push({
        row,
        col,
        sheet: currentSheet,
        value: "",
        type: "blank",
        format: parseFormatting(format)
      });
    }
    if (record.type === LOTUS_RECORDS.INTEGER) {
      const format = readUInt8(data, 0);
      const col = readUInt16LE(data, 1);
      const row = readUInt16LE(data, 3);
      const value = readInt16LE(data, 5);
      cells.push({
        row,
        col,
        sheet: currentSheet,
        value,
        type: "number",
        format: parseFormatting(format)
      });
    }
    if (record.type === LOTUS_RECORDS.NUMBER) {
      const format = readUInt8(data, 0);
      const col = readUInt16LE(data, 1);
      const row = readUInt16LE(data, 3);
      const value = readFloat64LE(data, 5);
      cells.push({
        row,
        col,
        sheet: currentSheet,
        value,
        type: "number",
        format: parseFormatting(format)
      });
    }
    if (record.type === LOTUS_RECORDS.LABEL) {
      const format = readUInt8(data, 0);
      const col = readUInt16LE(data, 1);
      const row = readUInt16LE(data, 3);
      const labelFormat = String.fromCharCode(readUInt8(data, 5));
      const value = String.fromCharCode(...data.slice(6)).replace(/\0/g, "");
      const alignment = parseLabelFormat(labelFormat.charCodeAt(0));
      cells.push({
        row,
        col,
        sheet: currentSheet,
        value,
        type: "string",
        format: parseFormatting(format),
        alignment
      });
    }
    if (record.type === LOTUS_RECORDS.FORMULA) {
      const format = readUInt8(data, 0);
      const col = readUInt16LE(data, 1);
      const row = readUInt16LE(data, 3);
      const value = readFloat64LE(data, 5);
      cells.push({
        row,
        col,
        sheet: currentSheet,
        value,
        type: "formula",
        format: parseFormatting(format)
      });
    }
    if (record.type === LOTUS_RECORDS.STRING) {
      const value = String.fromCharCode(...data.slice(5)).replace(/\0/g, "");
      if (cells.length > 0 && cells[cells.length - 1].type === "formula") {
        cells[cells.length - 1].value = value;
      }
    }
  });
  return { cells, sheetNames };
}
var WK3_RECORDS = {
  EOF: 1,
  PASSWORD: 2,
  // WK3/WK4: file is password protected
  COLUMNWIDTH: 7,
  // WK3/WK4: sheet u8, window u8, 2 bytes, then (col u8, width u8) pairs
  HIDDENCOLUMN: 8,
  // WK3/WK4: sheet u8, window u8, 2 bytes, then col u8 list
  ERRCELL: 20,
  // WK3/WK4: address only, cell shows ERR
  NACELL: 21,
  // WK3/WK4: address only, cell shows NA
  LABEL: 22,
  // address, then null-terminated text whose first byte is the alignment prefix
  NUMBER: 23,
  // WK3/WK4: address, 10-byte extended float
  SMALLNUMBER: 24,
  // WK3/WK4: address, 16-bit packed number
  FORMULA: 25,
  // WK3/WK4: address, 10-byte cached result, then the formula tokens
  STRING: 26,
  // address, null-terminated text: string result of the formula at that address
  EXTENDED: 27,
  // u16 subtype, then the subtype's payload
  SHEETNAME: 35,
  // .123: u16 subtype (14000), sheet u16, null-terminated name
  NUMBER32: 37,
  // .123: address, 32-bit packed number
  NOTE: 38,
  // .123: address, null-terminated comment text
  IEEENUMBER: 39,
  // .123: address, IEEE 754 double
  IEEEFORMULA: 40
  // .123: address, IEEE 754 double cached result, then the formula tokens
};
var EXTENDED_NAMED_SHEET = 14e3;
var WK3_VERSIONS = [4096, 4097, 4098];
var WK123_VERSIONS = [4099, 4100, 4101, 4102];
var MAX_WK3_GRID_CELLS = 1 << 25;
var CP850_HIGH = "\xC7\xFC\xE9\xE2\xE4\xE0\xE5\xE7\xEA\xEB\xE8\xEF\xEE\xEC\xC4\xC5\xC9\xE6\xC6\xF4\xF6\xF2\xFB\xF9\xFF\xD6\xDC\xF8\xA3\xD8\xD7\u0192\xE1\xED\xF3\xFA\xF1\xD1\xAA\xBA\xBF\xAE\xAC\xBD\xBC\xA1\xAB\xBB\u2591\u2592\u2593\u2502\u2524\xC1\xC2\xC0\xA9\u2563\u2551\u2557\u255D\xA2\xA5\u2510\u2514\u2534\u252C\u251C\u2500\u253C\xE3\xC3\u255A\u2554\u2569\u2566\u2560\u2550\u256C\xA4\xF0\xD0\xCA\xCB\xC8\u0131\xCD\xCE\xCF\u2518\u250C\u2588\u2584\xA6\xCC\u2580\xD3\xDF\xD4\xD2\xF5\xD5\xB5\xFE\xDE\xDA\xDB\xD9\xFD\xDD\xAF\xB4\xAD\xB1\u2017\xBE\xB6\xA7\xF7\xB8\xB0\xA8\xB7\xB9\xB3\xB2\u25A0\xA0";
function detectLotusFamily(data) {
  if (data.length >= 6 && readUInt16LE(data, 2) >= 2) {
    const version = readUInt16LE(data, 4);
    if (WK3_VERSIONS.includes(version)) return "wk3";
    if (WK123_VERSIONS.includes(version)) return "123";
  }
  return "wk1";
}
function decodeLMBCS(bytes, start) {
  let text = "";
  let i = start;
  while (i < bytes.length && bytes[i] !== 0) {
    const b = bytes[i++];
    if (b >= 128) {
      text += CP850_HIGH[b - 128];
    } else if (b >= 32) {
      text += String.fromCharCode(b);
    } else if (b === 1) {
      if (i >= bytes.length || bytes[i] === 0) break;
      const c = bytes[i++];
      text += c >= 128 ? CP850_HIGH[c - 128] : String.fromCharCode(c);
    } else if (b === 15) {
      if (i >= bytes.length || bytes[i] === 0) break;
      const c = bytes[i++];
      text += String.fromCharCode(c >= 32 && c < 64 ? c - 32 : c);
    } else if (b === 20) {
      if (i + 1 >= bytes.length) break;
      text += String.fromCharCode(bytes[i] << 8 | bytes[i + 1]);
      i += 2;
    } else if (b >= 16 && b <= 19) {
      i += 2;
      text += "\uFFFD";
    } else if (b >= 2 && b <= 11) {
      if (i >= bytes.length || bytes[i] === 0) break;
      const c = bytes[i++];
      text += c < 128 ? String.fromCharCode(c) : "\uFFFD";
    } else {
      text += String.fromCharCode(b);
    }
  }
  return text;
}
function readFloat80LE(data, offset) {
  const lo = data[offset] | data[offset + 1] << 8 | data[offset + 2] << 16 | data[offset + 3] << 24;
  const hi = data[offset + 4] | data[offset + 5] << 8 | data[offset + 6] << 16 | data[offset + 7] << 24;
  const signExp = data[offset + 8] | data[offset + 9] << 8;
  const sign = signExp & 32768 ? -1 : 1;
  const exp = signExp & 32767;
  const mantHi = hi >>> 0;
  const mantLo = lo >>> 0;
  if (exp === 32767) {
    return (mantHi & 2147483647) === 0 && mantLo === 0 ? sign * Infinity : NaN;
  }
  if (mantHi === 0 && mantLo === 0) {
    return sign * 0;
  }
  const mantissa = mantHi * 2 ** -31 + mantLo * 2 ** -63;
  let e = (exp === 0 ? 1 : exp) - 16383;
  if (e > 1100) return sign * Infinity;
  if (e < -1200) return sign * 0;
  const half = Math.trunc(e / 2);
  return sign * mantissa * 2 ** half * 2 ** (e - half);
}
function smallNumberToDouble(raw) {
  const value = raw > 32767 ? raw - 65536 : raw;
  if (value & 1) {
    const factors = [5e3, 500, 0.05, 5e-3, 5e-4, 5e-5, 0.0625, 0.015625];
    return factors[value >> 1 & 7] * (value >> 4);
  }
  return value >> 1;
}
function number32ToDouble(raw) {
  let value = raw >>> 6;
  const power = raw & 15;
  if (power) {
    value = raw & 16 ? value / 10 ** power : value * 10 ** power;
  }
  return raw & 32 ? -value : value;
}
function splitLabel(text) {
  const prefix = text.charCodeAt(0);
  if (prefix === 39 || prefix === 34 || prefix === 94 || prefix === 92) {
    return { value: text.slice(1), alignment: parseLabelFormat(prefix) };
  }
  if (prefix === 124) {
    return null;
  }
  return { value: text, alignment: null };
}
function parseWK3Records(data, family) {
  const is123 = family === "123";
  const cells = /* @__PURE__ */ new Map();
  const sheetNames = {};
  const sheetColumns = {};
  const notes = [];
  const setCell = (cell) => {
    cells.set(`${cell.sheet}:${cell.row}:${cell.col}`, cell);
  };
  const address = (rec) => ({
    row: readUInt16LE(rec, 0),
    sheet: rec[2],
    col: rec[3]
  });
  const columnsOf = (sheet) => sheetColumns[sheet] || (sheetColumns[sheet] = {});
  let offset = 4 + readUInt16LE(data, 2);
  while (offset + 4 <= data.length) {
    const type = readUInt16LE(data, offset);
    const length = readUInt16LE(data, offset + 2);
    if (offset + 4 + length > data.length) break;
    const rec = data.subarray(offset + 4, offset + 4 + length);
    offset += 4 + length;
    if (type === WK3_RECORDS.EOF) break;
    if (!is123) {
      switch (type) {
        case WK3_RECORDS.PASSWORD:
          throw new Error("Password-protected Lotus files are not supported");
        case WK3_RECORDS.COLUMNWIDTH:
          if (length >= 4 && rec[1] === 0) {
            const columns = columnsOf(rec[0]);
            for (let i = 4; i + 1 < length; i += 2) {
              const width = rec[i + 1];
              columns[rec[i]] = Object.assign(columns[rec[i]] || {}, {
                width: width * 8.43
              });
            }
          }
          continue;
        case WK3_RECORDS.HIDDENCOLUMN:
          if (length >= 4 && rec[1] === 0) {
            const columns = columnsOf(rec[0]);
            for (let i = 4; i < length; i++) {
              columns[rec[i]] = Object.assign(columns[rec[i]] || {}, { hidden: true });
            }
          }
          continue;
        case WK3_RECORDS.ERRCELL:
        case WK3_RECORDS.NACELL:
          if (length >= 4) {
            setCell({
              ...address(rec),
              value: type === WK3_RECORDS.ERRCELL ? "#ERR!" : "#N/A",
              type: "error"
            });
          }
          continue;
        case WK3_RECORDS.NUMBER:
          if (length >= 14) {
            setCell({ ...address(rec), value: readFloat80LE(rec, 4), type: "number" });
          }
          continue;
        case WK3_RECORDS.SMALLNUMBER:
          if (length >= 6) {
            setCell({ ...address(rec), value: smallNumberToDouble(readUInt16LE(rec, 4)), type: "number" });
          }
          continue;
        case WK3_RECORDS.FORMULA:
          if (length >= 14) {
            const value = readFloat80LE(rec, 4);
            setCell({ ...address(rec), value: Number.isNaN(value) ? "" : value, type: "formula" });
          }
          continue;
      }
    } else {
      switch (type) {
        case WK3_RECORDS.SHEETNAME:
          if (length > 4) {
            sheetNames[readUInt16LE(rec, 2)] = decodeLMBCS(rec, 4);
          }
          continue;
        case WK3_RECORDS.NUMBER32:
          if (length >= 8) {
            const raw = (rec[4] | rec[5] << 8 | rec[6] << 16 | rec[7] << 24) >>> 0;
            setCell({ ...address(rec), value: number32ToDouble(raw), type: "number" });
          }
          continue;
        case WK3_RECORDS.IEEENUMBER:
          if (length >= 12) {
            setCell({ ...address(rec), value: readFloat64LE(rec, 4), type: "number" });
          }
          continue;
        case WK3_RECORDS.IEEEFORMULA:
          if (length >= 12) {
            const value = readFloat64LE(rec, 4);
            setCell({ ...address(rec), value: Number.isNaN(value) ? "" : value, type: "formula" });
          }
          continue;
        case WK3_RECORDS.NOTE:
          if (length >= 4) {
            notes.push({ ...address(rec), text: decodeLMBCS(rec, 4) });
          }
          continue;
      }
    }
    switch (type) {
      case WK3_RECORDS.LABEL:
        if (length >= 4) {
          const label = splitLabel(decodeLMBCS(rec, 4));
          if (label) {
            setCell({ ...address(rec), value: label.value, type: "string", alignment: label.alignment });
          }
        }
        break;
      case WK3_RECORDS.STRING:
        if (length >= 4) {
          const addr = address(rec);
          const cell = cells.get(`${addr.sheet}:${addr.row}:${addr.col}`);
          if (cell && cell.type === "formula") {
            cell.value = decodeLMBCS(rec, 4);
          }
        }
        break;
      case WK3_RECORDS.EXTENDED:
        if (length > 4 && readUInt16LE(rec, 0) === EXTENDED_NAMED_SHEET) {
          sheetNames[readUInt16LE(rec, 2)] = decodeLMBCS(rec, 4);
        }
        break;
    }
  }
  return { cells: [...cells.values()], sheetNames, sheetColumns, notes };
}
function formatToCSS(format, alignment) {
  const css = [];
  if (alignment) {
    css.push(`text-align: ${alignment}`);
  }
  if (format && format.protected) {
    css.push("pointer-events: none");
  }
  return css.join("; ");
}
function convertToJspreadsheet(cells, columns, sheetNames, extra = {}) {
  const sheets = {};
  const notesBySheet = {};
  cells.forEach((cell) => {
    if (!sheets[cell.sheet]) {
      sheets[cell.sheet] = [];
    }
    sheets[cell.sheet].push(cell);
  });
  (extra.notes || []).forEach((note) => {
    if (!sheets[note.sheet]) {
      sheets[note.sheet] = [];
    }
    (notesBySheet[note.sheet] = notesBySheet[note.sheet] || []).push(note);
  });
  if (extra.sheetColumns) {
    Object.keys(sheetNames).forEach((sheetNum) => {
      if (!sheets[sheetNum]) {
        sheets[sheetNum] = [];
      }
    });
  }
  const worksheets = [];
  Object.keys(sheets).forEach((sheetNum) => {
    const sheetCells = sheets[sheetNum];
    const sheetNotes = notesBySheet[sheetNum] || [];
    const sheetColumns = extra.sheetColumns ? extra.sheetColumns[sheetNum] || {} : columns;
    if (sheetCells.length === 0 && sheetNotes.length === 0) {
      if (extra.sheetColumns && sheetNames[sheetNum] !== void 0) {
        worksheets.push({
          worksheetName: sheetNames[sheetNum],
          data: [],
          columns: [],
          rows: {},
          cells: {},
          style: {},
          mergeCells: {}
        });
      }
      return;
    }
    let maxRow = -1;
    let maxCol = -1;
    for (const c of sheetCells.concat(sheetNotes)) {
      if (c.row > maxRow) maxRow = c.row;
      if (c.col > maxCol) maxCol = c.col;
    }
    const data = [];
    for (let r = 0; r <= maxRow; r++) {
      data[r] = [];
      for (let c = 0; c <= maxCol; c++) {
        data[r][c] = "";
      }
    }
    const cellsObj = {};
    const styleObj = {};
    sheetCells.forEach((cell) => {
      const address = getCellNameFromCoords(cell.col, cell.row);
      data[cell.row][cell.col] = cell.value;
      const cssStyle = formatToCSS(cell.format, cell.alignment);
      if (cssStyle) {
        styleObj[address] = cssStyle;
      }
    });
    const columnsArray = [];
    for (let c = 0; c <= maxCol; c++) {
      const col = sheetColumns[c] || {};
      columnsArray.push({
        width: col.width || 100,
        title: getColumnName(c),
        type: "text",
        hidden: col.hidden || false
      });
    }
    const worksheet = {
      worksheetName: sheetNames[sheetNum] || `Sheet${parseInt(sheetNum) + 1}`,
      data,
      columns: columnsArray,
      rows: {},
      cells: cellsObj,
      style: styleObj,
      mergeCells: {}
    };
    if (sheetNotes.length > 0) {
      worksheet.comments = {};
      sheetNotes.forEach((note) => {
        worksheet.comments[getCellNameFromCoords(note.col, note.row)] = note.text;
      });
    }
    worksheets.push(worksheet);
  });
  return worksheets;
}
function parseLotusBuffer(buffer) {
  const data = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  const bof = readUInt16LE(data, 0);
  if (bof !== LOTUS_RECORDS.BOF) {
    throw new Error("Invalid Lotus file format");
  }
  const family = detectLotusFamily(data);
  if (family !== "wk1") {
    const { cells: cells2, sheetNames: sheetNames2, sheetColumns, notes } = parseWK3Records(data, family);
    const extents = {};
    for (const c of cells2.concat(notes)) {
      const e = extents[c.sheet] || (extents[c.sheet] = { rows: 0, cols: 0 });
      if (c.row >= e.rows) e.rows = c.row + 1;
      if (c.col >= e.cols) e.cols = c.col + 1;
    }
    const gridSize = Object.values(extents).reduce((sum, e) => sum + e.rows * e.cols, 0);
    if (gridSize > MAX_WK3_GRID_CELLS) {
      throw new Error("Invalid Lotus file: cell addresses exceed the supported sheet size");
    }
    return { worksheets: convertToJspreadsheet(cells2, {}, sheetNames2, { sheetColumns, notes }) };
  }
  const records = parseLotusRecords(data);
  const columns = parseColumnWidths(records);
  const { cells, sheetNames } = parseCells(records);
  const worksheets = convertToJspreadsheet(cells, columns, sheetNames);
  return { worksheets };
}
async function parseLotus(input, options = {}) {
  return parse(async (inp) => {
    const buffer = await loadAsBuffer(inp);
    return parseLotusBuffer(buffer);
  }, input, options);
}

// node_modules/tabularjs/src/parser/csv.js
function parseCSV(str, delimiter) {
  delimiter = delimiter || ",";
  let col = 0;
  let row = 0;
  let data = [[]];
  let limit = 0;
  let flag = null;
  let inside = false;
  let closed = false;
  for (let i = 0; i < str.length; i++) {
    let r = data[row];
    if (!r) {
      r = data[row] = [];
    }
    if (!r[col]) {
      r[col] = "";
    }
    let char = str[i];
    if (char === "\r") {
      continue;
    }
    if ((char === "\n" || char === delimiter) && (inside === false || closed === true || !flag)) {
      flag = null;
      inside = false;
      closed = false;
      if (r[col][0] === '"') {
        let val = r[col].trim();
        if (val[val.length - 1] === '"') {
          r[col] = val.substr(1, val.length - 2);
        }
      }
      if (char === "\n") {
        col = 0;
        row++;
      } else {
        col++;
        if (col > limit) {
          limit = col;
        }
      }
    } else {
      if (char === '"') {
        inside = !inside;
      }
      if (flag === null) {
        flag = inside;
        if (flag === true) {
          continue;
        }
      } else if (flag === true && !closed) {
        if (char === '"') {
          if (str[i + 1] === '"') {
            inside = true;
            r[col] += char;
            i++;
          } else {
            closed = true;
          }
          continue;
        }
      }
      r[col] += char;
    }
  }
  for (let j = 0; j < data.length; j++) {
    for (let i = 0; i <= limit; i++) {
      if (typeof data[j][i] === "undefined") {
        data[j][i] = "";
      }
    }
  }
  return data;
}
function parseCSVString(content, delimiter = ",") {
  if (content.charCodeAt(0) === 65279) {
    content = content.slice(1);
  }
  const data = parseCSV(content, delimiter);
  const numColumns = data.length > 0 ? data[0].length : 0;
  const columns = [];
  for (let i = 0; i < numColumns; i++) {
    columns.push({
      title: getColumnName(i)
    });
  }
  return {
    worksheets: [
      {
        data,
        columns
      }
    ]
  };
}
async function parseCSVFile(input, options = {}) {
  return parse(async (inp, opts) => {
    const delimiter = typeof options === "string" ? options : opts.delimiter || ",";
    const content = await loadAsString(inp, opts.encoding);
    return parseCSVString(content, delimiter);
  }, input, typeof options === "string" ? {} : options);
}

// node_modules/tabularjs/src/parser/xml.js
function findAllNodes(node, type, results = []) {
  if (!node) return results;
  if (node.type === type || node.type.endsWith(":" + type)) {
    results.push(node);
  }
  if (node.children) {
    node.children.forEach((child) => findAllNodes(child, type, results));
  }
  return results;
}
function getChild(node, type) {
  const children = getChildren(node, type);
  return children.length > 0 ? children[0] : null;
}
function parseStyles3(tree) {
  const styles = {};
  const styleNodes = findAllNodes(tree, "Style");
  styleNodes.forEach((styleNode) => {
    const styleId = getProp(styleNode, "ID");
    if (!styleId) return;
    const style = {};
    const fontNode = getChild(styleNode, "Font");
    if (fontNode) {
      const fontName = getProp(fontNode, "FontName");
      const fontSize = getProp(fontNode, "Size");
      const fontColor = getProp(fontNode, "Color");
      const bold = getProp(fontNode, "Bold");
      const italic = getProp(fontNode, "Italic");
      const underline = getProp(fontNode, "Underline");
      style.font = {
        name: fontName,
        size: fontSize,
        color: fontColor,
        bold: bold === "1",
        italic: italic === "1",
        underline: underline !== void 0
      };
    }
    const interiorNode = getChild(styleNode, "Interior");
    if (interiorNode) {
      const color = getProp(interiorNode, "Color");
      const pattern = getProp(interiorNode, "Pattern");
      if (color) {
        style.interior = { color, pattern };
      }
    }
    const bordersNode = getChild(styleNode, "Borders");
    if (bordersNode) {
      const borderChildren = getChildren(bordersNode, "Border");
      if (borderChildren.length > 0) {
        style.borders = {};
        borderChildren.forEach((border) => {
          const position = getProp(border, "Position");
          const lineStyle = getProp(border, "LineStyle");
          const weight = getProp(border, "Weight");
          const color = getProp(border, "Color");
          if (position) {
            style.borders[position.toLowerCase()] = {
              style: lineStyle || "Continuous",
              // Default to Continuous if not specified
              weight,
              color
            };
          }
        });
      }
    }
    const alignmentNode = getChild(styleNode, "Alignment");
    if (alignmentNode) {
      const horizontal = getProp(alignmentNode, "Horizontal");
      const vertical = getProp(alignmentNode, "Vertical");
      const wrapText = getProp(alignmentNode, "WrapText");
      style.alignment = {
        horizontal,
        vertical,
        wrapText: wrapText === "1"
      };
    }
    const numberFormatNode = getChild(styleNode, "NumberFormat");
    if (numberFormatNode) {
      const format = getProp(numberFormatNode, "Format");
      if (format) {
        style.numberFormat = format;
      }
    }
    styles[styleId] = style;
  });
  return styles;
}
function convertExcelFormatToMask(format) {
  if (!format) return null;
  let mask = format;
  const conversions = {
    // Date formats
    "yyyy-mm-dd": "YYYY-MM-DD",
    "dd/mm/yyyy": "DD/MM/YYYY",
    "mm/dd/yyyy": "MM/DD/YYYY",
    "dd-mmm-yy": "DD-MMM-YY",
    "dddd, mmmm dd, yyyy": "dddd, MMMM DD, YYYY",
    // Currency
    "[$\u20AC-407]#,##0.00": "#,##0.00",
    "[$\xA3-809]#,##0.00": "#,##0.00",
    "[$\xA5-411]#,##0": "#,##0",
    // Percentage
    "0.00%": "0.00%",
    "0%": "0%",
    // Number
    "#,##0.00": "#,##0.00",
    "#,##0": "#,##0",
    "0.00": "0.00",
    "0": "0",
    // Scientific notation
    "0.00E+00": "0.00E+00",
    "0.000E+00": "0.000E+00",
    "0.0000E+00": "0.0000E+00",
    "0.00000E+00": "0.00000E+00"
  };
  if (conversions[format]) {
    return conversions[format];
  }
  if (/^0\.0+E\+00$/i.test(format)) {
    return format.toUpperCase();
  }
  mask = mask.replace(/\[\$[^\]]+\]/g, "").replace(/_;/g, "").replace(/\\/g, "").replace(/"/g, "").trim();
  if (/^0\.0+E\+00$/i.test(mask)) {
    return mask.toUpperCase();
  }
  if (mask) {
    return mask;
  }
  return null;
}
function styleToCSS3(style) {
  if (!style) return "";
  const css = [];
  if (style.font) {
    if (style.font.name) css.push(`font-family: ${style.font.name}`);
    if (style.font.size) css.push(`font-size: ${style.font.size}pt`);
    if (style.font.color) css.push(`color: ${style.font.color}`);
    if (style.font.bold) css.push("font-weight: bold");
    if (style.font.italic) css.push("font-style: italic");
    if (style.font.underline) css.push("text-decoration: underline");
  }
  if (style.interior && style.interior.color) {
    css.push(`background-color: ${style.interior.color}`);
  }
  if (style.borders) {
    const styleMap = {
      "None": null,
      // No border
      "Continuous": "solid",
      "Dash": "dashed",
      "Dot": "dotted",
      "DashDot": "dashed",
      "DashDotDot": "dashed",
      "SlantDashDot": "dashed",
      "Double": "double"
    };
    ["left", "right", "top", "bottom", "diagonal"].forEach((position) => {
      const border = style.borders[position];
      if (border) {
        const cssStyle = styleMap[border.style];
        if (cssStyle === null) return;
        const borderStyle = cssStyle || "solid";
        const weight = border.weight ? parseInt(border.weight) : 1;
        const width = weight === 0 ? "1" : weight;
        const color = border.color || "#000000";
        css.push(`border-${position}: ${width}px ${borderStyle} ${color}`);
      }
    });
  }
  if (style.alignment) {
    if (style.alignment.horizontal) {
      const align = style.alignment.horizontal.toLowerCase();
      css.push(`text-align: ${align}`);
    }
    if (style.alignment.vertical) {
      const vAlign = {
        "top": "top",
        "center": "middle",
        "bottom": "bottom"
      };
      const align = vAlign[style.alignment.vertical.toLowerCase()] || "middle";
      css.push(`vertical-align: ${align}`);
    }
    if (style.alignment.wrapText) {
      css.push("white-space: pre-wrap");
    }
  }
  return css.join("; ");
}
function parseXMLSpreadsheetString(fileContent) {
  const tree = parser(fileContent, { ignore: [] });
  if (!tree) {
    throw new Error("Failed to parse XML file");
  }
  const styles = parseStyles3(tree);
  const worksheetNodes = findAllNodes(tree, "Worksheet");
  if (worksheetNodes.length === 0) {
    throw new Error("No Worksheet elements found in XML");
  }
  const worksheets = worksheetNodes.map((worksheetNode) => {
    const worksheetName = getProp(worksheetNode, "Name") || "Sheet1";
    const tableNode = getChild(worksheetNode, "Table");
    if (!tableNode) {
      return {
        name: worksheetName,
        data: [],
        columns: []
      };
    }
    const columnNodes = getChildren(tableNode, "Column");
    const columns = [];
    let columnIndex = 0;
    columnNodes.forEach((colNode) => {
      const width = getProp(colNode, "Width");
      const span = getProp(colNode, "Span");
      const index = getProp(colNode, "Index");
      const hidden = getProp(colNode, "Hidden");
      const styleId = getProp(colNode, "StyleID");
      if (index) {
        const targetIndex = parseInt(index) - 1;
        while (columnIndex < targetIndex) {
          columns.push({
            title: getColumnName(columnIndex),
            width: 100
          });
          columnIndex++;
        }
      }
      const column = {
        title: getColumnName(columnIndex)
      };
      if (width) {
        column.width = parseFloat(width);
      }
      if (hidden === "1") {
        column.visible = false;
      }
      if (styleId) {
        column.styleId = styleId;
      }
      columns.push(column);
      columnIndex++;
      if (span) {
        const spanCount = parseInt(span);
        for (let i = 0; i < spanCount; i++) {
          const spanColumn = {
            title: getColumnName(columnIndex),
            width: width ? parseFloat(width) : 100
          };
          if (hidden === "1") {
            spanColumn.visible = false;
          }
          if (styleId) {
            spanColumn.styleId = styleId;
          }
          columns.push(spanColumn);
          columnIndex++;
        }
      }
    });
    const rowNodes = getChildren(tableNode, "Row");
    const data = [];
    const rows = [];
    const mergeCells = {};
    const comments = {};
    const cellStyles = {};
    const cells = {};
    let rowIndex = 0;
    let maxColumns = columns.length;
    rowNodes.forEach((rowNode) => {
      const index = getProp(rowNode, "Index");
      if (index) {
        const targetIndex = parseInt(index) - 1;
        while (rowIndex < targetIndex) {
          data.push([]);
          rows.push({});
          rowIndex++;
        }
      }
      const rowProps = {};
      const height = getProp(rowNode, "Height");
      const hidden = getProp(rowNode, "Hidden");
      if (height) {
        rowProps.height = parseFloat(height);
      }
      if (hidden === "1") {
        rowProps.visible = false;
      }
      rows.push(rowProps);
      const cellNodes = getChildren(rowNode, "Cell");
      const row = [];
      let cellIndex = 0;
      cellNodes.forEach((cellNode) => {
        const index2 = getProp(cellNode, "Index");
        if (index2) {
          const targetIndex = parseInt(index2) - 1;
          while (cellIndex < targetIndex) {
            row.push("");
            cellIndex++;
          }
        }
        let formula = getProp(cellNode, "Formula");
        const dataNode = getChild(cellNode, "Data");
        let value = "";
        if (dataNode) {
          const dataType = getProp(dataNode, "Type");
          if (dataNode.children && dataNode.children.length > 0) {
            const textNode = dataNode.children.find((child) => child.type === "#text");
            if (textNode) {
              value = getTextContent(textNode);
            }
          }
          if (dataType === "Number") {
            const numValue = parseFloat(value);
            value = isNaN(numValue) ? value : numValue;
          } else if (dataType === "Boolean") {
            value = value === "1" || value.toLowerCase() === "true";
          }
        }
        if (formula) {
          formula = convertR1C1toA1(formula, rowIndex, cellIndex);
          value = formula.startsWith("=") ? formula : "=" + formula;
        }
        row.push(value);
        const currentCellAddress = getCellNameFromCoords(cellIndex, rowIndex);
        const mergeAcross = getProp(cellNode, "MergeAcross");
        const mergeDown = getProp(cellNode, "MergeDown");
        if (mergeAcross || mergeDown) {
          const colspan = mergeAcross ? parseInt(mergeAcross) + 1 : 1;
          const rowspan = mergeDown ? parseInt(mergeDown) + 1 : 1;
          mergeCells[currentCellAddress] = [colspan, rowspan];
        }
        const commentNode = getChild(cellNode, "Comment");
        if (commentNode) {
          const commentData = getChild(commentNode, "Data");
          if (commentData && commentData.children) {
            const textNode = commentData.children.find((child) => child.type === "#text");
            if (textNode) {
              const commentText = getTextContent(textNode);
              comments[currentCellAddress] = commentText;
            }
          }
        }
        const styleId = getProp(cellNode, "StyleID");
        if (styleId && styles[styleId]) {
          const style = styles[styleId];
          const cssStyle = styleToCSS3(style);
          if (cssStyle) {
            cellStyles[currentCellAddress] = cssStyle;
          }
          if (style.numberFormat) {
            const mask = convertExcelFormatToMask(style.numberFormat);
            if (mask) {
              if (!cells[currentCellAddress]) {
                cells[currentCellAddress] = {};
              }
              cells[currentCellAddress].mask = mask;
            }
          }
        }
        cellIndex++;
        if (mergeAcross) {
          const mergeCount = parseInt(mergeAcross);
          for (let i = 0; i < mergeCount; i++) {
            row.push("");
            cellIndex++;
          }
        }
      });
      if (row.length > maxColumns) {
        maxColumns = row.length;
      }
      data.push(row);
      rowIndex++;
    });
    data.forEach((row) => {
      while (row.length < maxColumns) {
        row.push("");
      }
    });
    while (columns.length < maxColumns) {
      columns.push({
        title: getColumnName(columns.length),
        width: 100
      });
    }
    const worksheetVisible = getProp(worksheetNode, "Visible");
    const defaultColumnWidth = getProp(tableNode, "DefaultColumnWidth");
    const defaultRowHeight = getProp(tableNode, "DefaultRowHeight");
    const worksheetOptionsNode = getChild(worksheetNode, "WorksheetOptions");
    let freezeColumns = null;
    let freezeRows = null;
    let protectObjects = null;
    let protectScenarios = null;
    let pageSetup = null;
    let visibleState = null;
    let displayGridlines = true;
    let panes = null;
    let enableSelection = null;
    if (worksheetOptionsNode) {
      const splitNode = getChild(worksheetOptionsNode, "SplitHorizontal");
      const splitVertical = getChild(worksheetOptionsNode, "SplitVertical");
      const freezePanesNode = getChild(worksheetOptionsNode, "FreezePanes");
      if (freezePanesNode) {
        if (splitNode) {
          const splitValue = getTextContent(splitNode.children?.[0]);
          if (splitValue) {
            freezeRows = parseInt(splitValue);
          }
        }
        if (splitVertical) {
          const splitValue = getTextContent(splitVertical.children?.[0]);
          if (splitValue) {
            freezeColumns = parseInt(splitValue);
          }
        }
      }
      const protectObjectsNode = getChild(worksheetOptionsNode, "ProtectObjects");
      if (protectObjectsNode && protectObjectsNode.children?.[0]) {
        const value = getTextContent(protectObjectsNode.children[0]);
        protectObjects = value.toLowerCase() === "true";
      }
      const protectScenariosNode = getChild(worksheetOptionsNode, "ProtectScenarios");
      if (protectScenariosNode && protectScenariosNode.children?.[0]) {
        const value = getTextContent(protectScenariosNode.children[0]);
        protectScenarios = value.toLowerCase() === "true";
      }
      const visibleNode = getChild(worksheetOptionsNode, "Visible");
      if (visibleNode && visibleNode.children?.[0]) {
        visibleState = getTextContent(visibleNode.children[0]);
      }
      const noGridlinesNode = getChild(worksheetOptionsNode, "DoNotDisplayGridlines");
      if (noGridlinesNode) {
        displayGridlines = false;
      }
      const enableSelectionNode = getChild(worksheetOptionsNode, "EnableSelection");
      if (enableSelectionNode && enableSelectionNode.children?.[0]) {
        enableSelection = getTextContent(enableSelectionNode.children[0]);
      }
      const pageSetupNode = getChild(worksheetOptionsNode, "PageSetup");
      if (pageSetupNode) {
        pageSetup = {};
        const headerNode = getChild(pageSetupNode, "Header");
        if (headerNode) {
          const margin = getProp(headerNode, "Margin");
          if (margin) pageSetup.headerMargin = parseFloat(margin);
        }
        const footerNode = getChild(pageSetupNode, "Footer");
        if (footerNode) {
          const margin = getProp(footerNode, "Margin");
          if (margin) pageSetup.footerMargin = parseFloat(margin);
        }
        const marginsNode = getChild(pageSetupNode, "PageMargins");
        if (marginsNode) {
          pageSetup.margins = {};
          const bottom = getProp(marginsNode, "Bottom");
          const left = getProp(marginsNode, "Left");
          const right = getProp(marginsNode, "Right");
          const top = getProp(marginsNode, "Top");
          if (bottom) pageSetup.margins.bottom = parseFloat(bottom);
          if (left) pageSetup.margins.left = parseFloat(left);
          if (right) pageSetup.margins.right = parseFloat(right);
          if (top) pageSetup.margins.top = parseFloat(top);
        }
      }
      const panesNode = getChild(worksheetOptionsNode, "Panes");
      if (panesNode) {
        const paneNodes = getChildren(panesNode, "Pane");
        if (paneNodes.length > 1 && (freezeRows === null || freezeColumns === null)) {
          const activePane = paneNodes.find((p) => {
            const numNode = getChild(p, "ActivePane");
            return numNode !== null;
          }) || paneNodes[0];
          const numberNode = getChild(activePane, "Number");
          if (numberNode && numberNode.children?.[0]) {
            const paneNumber = parseInt(getTextContent(numberNode.children[0]));
            if (paneNumber === 3 || paneNumber === 1) {
              if (freezeColumns === null) {
              }
            }
            if (paneNumber === 3 || paneNumber === 2) {
              if (freezeRows === null) {
              }
            }
          }
        }
      }
    }
    const worksheet = {
      worksheetName,
      data,
      columns
    };
    if (rows.length > 0 && rows.some((r) => Object.keys(r).length > 0)) {
      worksheet.rows = rows;
    }
    if (Object.keys(cells).length > 0) {
      worksheet.cells = cells;
    }
    if (Object.keys(mergeCells).length > 0) {
      worksheet.mergeCells = mergeCells;
    }
    if (Object.keys(comments).length > 0) {
      worksheet.comments = comments;
    }
    if (Object.keys(cellStyles).length > 0) {
      worksheet.style = cellStyles;
    }
    if (worksheetVisible === "0" || visibleState === "SheetHidden" || visibleState === "SheetVeryHidden") {
      worksheet.worksheetState = visibleState === "SheetVeryHidden" ? "veryHidden" : "hidden";
    }
    if (defaultColumnWidth) {
      worksheet.defaultColWidth = parseFloat(defaultColumnWidth);
    }
    if (defaultRowHeight) {
      worksheet.defaultRowHeight = parseFloat(defaultRowHeight);
    }
    if (freezeColumns !== null && freezeColumns > 0) {
      worksheet.freezeColumns = freezeColumns;
    }
    if (freezeRows !== null && freezeRows > 0) {
      worksheet.freezeRows = freezeRows;
    }
    if (protectObjects !== null || protectScenarios !== null || enableSelection !== null) {
      worksheet.protection = {};
      if (protectObjects !== null) {
        worksheet.protection.protectObjects = protectObjects;
      }
      if (protectScenarios !== null) {
        worksheet.protection.protectScenarios = protectScenarios;
      }
      if (enableSelection !== null) {
        worksheet.protection.enableSelection = enableSelection;
      }
    }
    if (!displayGridlines) {
      worksheet.displayGridlines = false;
    }
    return worksheet;
  });
  const definedNames = {};
  const namesNodes = findAllNodes(tree, "Names");
  namesNodes.forEach((namesNode) => {
    const namedRangeNodes = getChildren(namesNode, "NamedRange");
    namedRangeNodes.forEach((namedRange) => {
      let name = getProp(namedRange, "Name");
      const refersTo = getProp(namedRange, "RefersTo");
      if (name && refersTo) {
        name = name.replace(/^_+\d*_*/g, "");
        const prefixPatterns = [
          /^_*xlnm[._]/i,
          // _XLNM., XLNM., _xlnm_, xlnm_, etc.
          /^_*xleta[._]/i,
          // _XLETA., XLETA., etc.
          /^_*xlfn[._]/i,
          // _xlfn., xlfn., etc.
          /^_*xll[._]/i,
          // _xll., xll., etc.
          /^_*xlws[._]/i,
          // _xlws., xlws., etc.
          /^_*xlpm[._]/i
          // _xlpm., xlpm., etc.
        ];
        prefixPatterns.forEach((pattern) => {
          name = name.replace(pattern, "");
        });
        let cleanedRef = refersTo;
        if (cleanedRef.startsWith("=")) {
          cleanedRef = cleanedRef.substring(1);
        }
        prefixPatterns.forEach((pattern) => {
          cleanedRef = cleanedRef.replace(new RegExp(pattern.source, "gi"), "");
        });
        definedNames[name] = cleanedRef;
      }
    });
  });
  const result = {
    worksheets
  };
  if (Object.keys(definedNames).length > 0) {
    result.definedNames = definedNames;
  }
  return result;
}
async function parseXMLSpreadsheet(input, options = {}) {
  return parse(async (inp) => {
    const content = await loadAsString(inp);
    return parseXMLSpreadsheetString(content);
  }, input, options);
}

// node_modules/tabularjs/src/parser/dif.js
function parseDIFString(fileContent) {
  const lines = fileContent.split(/\r?\n/);
  let i = 0;
  let inDataSection = false;
  let inLabelSection = false;
  const data = [];
  const columnLabels = [];
  const rowLabels = [];
  const comments = [];
  let currentRow = null;
  let currentLabelRow = null;
  let numVectors = 0;
  let numTuples = 0;
  let tableVersion = "";
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }
    if (line === "TABLE") {
      i++;
      if (i < lines.length) {
        const typeLine = lines[i].trim();
        i++;
        if (i < lines.length) {
          tableVersion = lines[i].trim();
          i++;
        }
      }
      while (i < lines.length && !["VECTORS", "TUPLES", "DATA", "LABEL", "COMMENT"].includes(lines[i].trim())) {
        i++;
      }
      continue;
    }
    if (line === "VECTORS") {
      i++;
      if (i < lines.length) {
        const vectorLine = lines[i].trim();
        const match = vectorLine.match(/^0,(\d+)/);
        if (match) {
          numVectors = parseInt(match[1]);
        }
        i += 2;
      }
      continue;
    }
    if (line === "TUPLES") {
      i++;
      if (i < lines.length) {
        const tupleLine = lines[i].trim();
        const match = tupleLine.match(/^0,(\d+)/);
        if (match) {
          numTuples = parseInt(match[1]);
        }
        i += 2;
      }
      continue;
    }
    if (line === "LABEL") {
      inLabelSection = true;
      inDataSection = false;
      currentLabelRow = null;
      i++;
      continue;
    }
    if (line === "COMMENT") {
      i++;
      while (i < lines.length) {
        const commentLine = lines[i].trim();
        if (["TABLE", "VECTORS", "TUPLES", "DATA", "LABEL"].includes(commentLine)) {
          break;
        }
        if (commentLine && !commentLine.match(/^[0-2],-?\d+$/)) {
          comments.push(commentLine);
        }
        i++;
      }
      continue;
    }
    if (line === "DATA") {
      inDataSection = true;
      inLabelSection = false;
      i++;
      continue;
    }
    if (inLabelSection) {
      const parts = line.split(",");
      if (parts.length < 2) {
        i++;
        continue;
      }
      const type = parseInt(parts[0]);
      const value = parts.slice(1).join(",");
      if (type === -1) {
        if (currentLabelRow !== null) {
          rowLabels.push(currentLabelRow);
        }
        currentLabelRow = [];
        i += 2;
        continue;
      }
      if (type === 1) {
        i++;
        let labelValue = "";
        if (i < lines.length) {
          labelValue = lines[i];
          if (labelValue.startsWith('"') && labelValue.endsWith('"')) {
            labelValue = labelValue.slice(1, -1);
          }
        }
        if (currentLabelRow !== null) {
          currentLabelRow.push(labelValue);
        } else {
          columnLabels.push(labelValue);
        }
        i++;
        continue;
      }
      i += 2;
      continue;
    }
    if (inDataSection) {
      const parts = line.split(",");
      if (parts.length < 2) {
        i++;
        continue;
      }
      const type = parseInt(parts[0]);
      const value = parts.slice(1).join(",");
      if (type === -1) {
        if (value === "0") {
          if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (nextLine === "EOD" || nextLine === "") {
              break;
            }
          }
          if (currentRow !== null) {
            data.push(currentRow);
          }
          currentRow = [];
        }
        i += 2;
        continue;
      }
      if (type === 0) {
        const indicator = i + 1 < lines.length ? lines[i + 1].trim().toUpperCase() : "V";
        let cellValue;
        if (indicator === "TRUE") {
          cellValue = true;
        } else if (indicator === "FALSE") {
          cellValue = false;
        } else if (indicator === "NA") {
          cellValue = "#N/A";
        } else if (indicator === "ERROR") {
          cellValue = "#VALUE!";
        } else {
          const numValue = parseFloat(value);
          cellValue = isNaN(numValue) ? "" : numValue;
        }
        if (currentRow !== null) {
          currentRow.push(cellValue);
        }
        i += 2;
        continue;
      }
      if (type === 1) {
        i++;
        let stringValue = "";
        if (i < lines.length) {
          stringValue = lines[i];
          if (stringValue.startsWith('"') && stringValue.endsWith('"')) {
            stringValue = stringValue.slice(1, -1);
          }
        }
        if (currentRow !== null) {
          currentRow.push(stringValue);
        }
        i++;
        continue;
      }
      if (type === 2) {
        const specialValue = parseInt(value);
        let cellValue;
        switch (specialValue) {
          case 1:
            cellValue = true;
            break;
          case 0:
            cellValue = false;
            break;
          case -1:
            cellValue = "#ERROR";
            break;
          case -2:
            cellValue = "#N/A";
            break;
          default:
            cellValue = "";
        }
        if (currentRow !== null) {
          currentRow.push(cellValue);
        }
        i += 2;
        continue;
      }
      i += 2;
    } else {
      i++;
    }
  }
  if (currentRow !== null && currentRow.length > 0) {
    data.push(currentRow);
  }
  let maxColumns = 0;
  data.forEach((row) => {
    if (row.length > maxColumns) {
      maxColumns = row.length;
    }
  });
  data.forEach((row) => {
    while (row.length < maxColumns) {
      row.push("");
    }
  });
  const columns = [];
  for (let i2 = 0; i2 < maxColumns; i2++) {
    const columnLabel = columnLabels[i2] || getColumnName(i2);
    columns.push({
      title: columnLabel,
      width: 100
    });
  }
  const result = {
    worksheets: [
      {
        data,
        columns
      }
    ]
  };
  if (comments.length > 0 || tableVersion) {
    result.worksheets[0].meta = {};
    if (tableVersion) {
      result.worksheets[0].meta.version = tableVersion;
    }
    if (comments.length > 0) {
      result.worksheets[0].meta.comments = comments;
    }
  }
  return result;
}
async function parseDIF(input, options = {}) {
  return parse(async (inp) => {
    let encoding = options.encoding;
    let content;
    if (!encoding) {
      const encodingsToTry = [
        "cp850",
        // DOS/OEM encoding (common for older Excel exports)
        "cp437",
        // DOS encoding (alternative)
        "latin1",
        // Windows-1252/ISO-8859-1 (most common for older files)
        "utf-8",
        // Modern files
        "utf-16le"
        // Windows UTF-16
      ];
      try {
        const detected = await detectEncoding(inp);
        const idx = encodingsToTry.indexOf(detected);
        if (idx > 0) {
          encodingsToTry.splice(idx, 1);
          encodingsToTry.unshift(detected);
        }
      } catch (e) {
      }
      let bestEncoding = null;
      let bestContent = null;
      let bestScore = -1;
      for (const enc of encodingsToTry) {
        try {
          const testContent = await loadAsString(inp, enc);
          let score = 0;
          const replacementCount = (testContent.match(/\uFFFD/g) || []).length;
          score -= replacementCount * 1e3;
          if (testContent.includes("\xB0")) score += 100;
          if (testContent.includes("\xB5")) score += 50;
          if (testContent.includes("\xB1")) score += 50;
          const controlCharCount = (testContent.match(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g) || []).length;
          score -= controlCharCount * 10;
          if (score > bestScore) {
            bestScore = score;
            bestEncoding = enc;
            bestContent = testContent;
          }
          if (replacementCount === 0 && score > 50) {
            encoding = enc;
            content = testContent;
            break;
          }
        } catch (e) {
          continue;
        }
      }
      if (!content && bestContent) {
        encoding = bestEncoding;
        content = bestContent;
      }
      if (!content) {
        encoding = "latin1";
        content = await loadAsString(inp, encoding);
      }
    } else {
      content = await loadAsString(inp, encoding);
    }
    return parseDIFString(content);
  }, input, options);
}

// node_modules/tabularjs/src/parser/slk.js
var EXCEL_COLOR_PALETTE = {
  1: "#000000",
  2: "#FFFFFF",
  3: "#FF0000",
  4: "#00FF00",
  5: "#0000FF",
  6: "#FFFF00",
  7: "#FF00FF",
  8: "#00FFFF",
  9: "#800000",
  10: "#008000",
  11: "#000080",
  12: "#808000",
  13: "#800080",
  14: "#008080",
  15: "#C0C0C0",
  16: "#808080",
  17: "#9999FF",
  18: "#993366",
  19: "#FFFFCC",
  20: "#CCFFFF",
  21: "#660066",
  22: "#FF8080",
  23: "#0066CC",
  24: "#CCCCFF",
  25: "#000080",
  26: "#FF00FF",
  27: "#FFFF00",
  28: "#00FFFF",
  29: "#800080",
  30: "#800000",
  31: "#008080",
  32: "#0000FF",
  33: "#00CCFF",
  34: "#CCFFFF",
  35: "#CCFFCC",
  36: "#FFFF99",
  37: "#99CCFF",
  38: "#FF99CC",
  39: "#CC99FF",
  40: "#FFCC99",
  41: "#3366FF",
  42: "#33CCCC",
  43: "#99CC00",
  44: "#FFCC00",
  45: "#FF9900",
  46: "#FF6600",
  47: "#666699",
  48: "#969696",
  49: "#003366",
  50: "#339966",
  51: "#003300",
  52: "#333300",
  53: "#993300",
  54: "#993366",
  55: "#333399",
  56: "#333333"
};
function formatPropsToCSS(formatProps) {
  const cssProps = [];
  if (formatProps.fontFamily) cssProps.push(`font-family: ${formatProps.fontFamily}`);
  if (formatProps.fontSize) cssProps.push(`font-size: ${formatProps.fontSize}`);
  if (formatProps.fontWeight) cssProps.push(`font-weight: ${formatProps.fontWeight}`);
  if (formatProps.fontStyle) cssProps.push(`font-style: ${formatProps.fontStyle}`);
  if (formatProps.textDecoration) cssProps.push(`text-decoration: ${formatProps.textDecoration}`);
  if (formatProps.textAlign) cssProps.push(`text-align: ${formatProps.textAlign}`);
  if (formatProps.colorIndex) {
    const color = EXCEL_COLOR_PALETTE[parseInt(formatProps.colorIndex)];
    if (color) cssProps.push(`color: ${color}`);
  }
  if (formatProps.gValue && formatProps.colorIndex) {
    const bgColor = EXCEL_COLOR_PALETTE[parseInt(formatProps.colorIndex)];
    if (bgColor) cssProps.push(`background-color: ${bgColor}`);
  }
  if (formatProps.borderLeft) cssProps.push(`border-left: ${formatProps.borderLeft}`);
  if (formatProps.borderRight) cssProps.push(`border-right: ${formatProps.borderRight}`);
  if (formatProps.borderTop) cssProps.push(`border-top: ${formatProps.borderTop}`);
  if (formatProps.borderBottom) cssProps.push(`border-bottom: ${formatProps.borderBottom}`);
  return cssProps.length > 0 ? cssProps.join("; ") : null;
}
function parseBorderStyle(sValue) {
  const borders = {};
  if (!sValue || sValue.length < 2) return borders;
  const hasLeft = sValue.includes("L");
  const hasRight = sValue.includes("R");
  const hasTop = sValue.includes("T");
  const hasBottom = sValue.includes("B");
  const sizeMatch = sValue.match(/M(\d+)/);
  const borderSize = sizeMatch ? parseInt(sizeMatch[1]) : 1;
  const borderWidth = "1px";
  const borderStyle = `${borderWidth} solid #000000`;
  if (hasLeft) borders.borderLeft = borderStyle;
  if (hasRight) borders.borderRight = borderStyle;
  if (hasTop) borders.borderTop = borderStyle;
  if (hasBottom) borders.borderBottom = borderStyle;
  return borders;
}
function decodeSLKString(str) {
  if (!str) return str;
  return str.replace(/\x1BN([0-9A-F]{2})/g, (match, code) => {
    const charCode = parseInt(code, 16);
    const charMap = {
      12: "\xB0",
      // Degree symbol
      5: "\xB5"
      // Micro symbol
    };
    return charMap[charCode] || String.fromCharCode(charCode);
  });
}
function splitRecord(str) {
  const parts = [];
  let current = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str.charAt(i);
    if (ch === ";") {
      if (str.charAt(i + 1) === ";") {
        current += ";";
        i++;
      } else {
        parts.push(current);
        current = "";
      }
    } else {
      current += ch;
    }
  }
  parts.push(current);
  return parts;
}
function parseParam(param) {
  const code = param.charAt(0);
  const value = param.substring(1);
  return { code, value };
}
function deduplicateBorders(cellStyles, maxRow, maxCol) {
  for (let row = 0; row < maxRow; row++) {
    for (let col = 0; col < maxCol; col++) {
      const cellAddr = getCellNameFromCoords(col, row);
      const cellStyle = cellStyles[cellAddr];
      if (!cellStyle) continue;
      if (col < maxCol - 1) {
        const rightAddr = getCellNameFromCoords(col + 1, row);
        const rightStyle = cellStyles[rightAddr];
        if (cellStyle.includes("border-right:") && rightStyle && rightStyle.includes("border-left:")) {
          cellStyles[rightAddr] = rightStyle.replace(/border-left:\s*[^;]+;\s*/g, "").trim();
          if (cellStyles[rightAddr].endsWith(";")) {
            cellStyles[rightAddr] = cellStyles[rightAddr].slice(0, -1).trim();
          }
          if (!cellStyles[rightAddr]) delete cellStyles[rightAddr];
        }
      }
      if (row < maxRow - 1) {
        const bottomAddr = getCellNameFromCoords(col, row + 1);
        const bottomStyle = cellStyles[bottomAddr];
        if (cellStyle.includes("border-bottom:") && bottomStyle && bottomStyle.includes("border-top:")) {
          cellStyles[bottomAddr] = bottomStyle.replace(/border-top:\s*[^;]+;\s*/g, "").trim();
          if (cellStyles[bottomAddr].endsWith(";")) {
            cellStyles[bottomAddr] = cellStyles[bottomAddr].slice(0, -1).trim();
          }
          if (!cellStyles[bottomAddr]) delete cellStyles[bottomAddr];
        }
      }
    }
  }
}
function parseSLKString(fileContent) {
  const lines = fileContent.split(/\r\n|\r|\n/);
  const cells = {};
  const cellStyles = {};
  const cellMeta = {};
  const formats = {};
  const colWidths = {};
  const comments = {};
  let maxRow = 0;
  let maxCol = 0;
  let currentRow = 1;
  let currentCol = 1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.startsWith(";")) {
      continue;
    }
    const recordType = line.charAt(0);
    if (!/^[IDBCFPOEWR]/.test(recordType)) continue;
    if (recordType === "E") break;
    if (recordType === "F") {
      const parts = splitRecord(line).slice(1);
      let formatId = null;
      const formatProps = {};
      for (const part of parts) {
        if (!part) continue;
        const param = parseParam(part);
        switch (param.code) {
          case "Y":
            currentRow = parseInt(param.value);
            break;
          case "X":
            currentCol = parseInt(param.value);
            break;
          case "P":
            formatId = param.value;
            break;
          case "F":
            const lastChar = param.value.charAt(param.value.length - 1);
            if (lastChar === "L") formatProps.textAlign = "left";
            else if (lastChar === "R") formatProps.textAlign = "right";
            else if (lastChar === "C") formatProps.textAlign = "center";
            break;
          case "S":
            if (param.value.match(/[DLRTB]/) && param.value.match(/M\d+/)) {
              const borders = parseBorderStyle(param.value);
              Object.assign(formatProps, borders);
            } else {
              if (param.value.includes("B")) formatProps.fontWeight = "bold";
              if (param.value.includes("I")) formatProps.fontStyle = "italic";
              if (param.value.includes("U")) formatProps.textDecoration = "underline";
            }
            break;
          case "G":
            formatProps.gValue = param.value;
            break;
          case "H":
            formatProps.fontSize = param.value + "pt";
            break;
          case "M":
            formatProps.mask = param.value;
            break;
          case "A":
            switch (param.value.toUpperCase()) {
              case "L":
                formatProps.textAlign = "left";
                break;
              case "R":
                formatProps.textAlign = "right";
                break;
              case "C":
                formatProps.textAlign = "center";
                break;
              case "J":
                formatProps.textAlign = "justify";
                break;
              case "G":
                formatProps.textAlign = "left";
                break;
            }
            break;
          case "C":
            formatProps.colorIndex = param.value;
            break;
          case "W":
            const widthParts = param.value.split(" ");
            if (widthParts.length >= 3) {
              const startCol = parseInt(widthParts[0]) - 1;
              const endCol = parseInt(widthParts[1]) - 1;
              const width = parseInt(widthParts[2]);
              const widthPx = convertWidthToPixels(width, "pt");
              for (let c = startCol; c <= endCol; c++) {
                colWidths[c] = widthPx;
              }
            }
            break;
        }
      }
      if (formatId) {
        formats[formatId] = formatProps;
      }
      if (currentRow > 0 && currentCol > 0) {
        const rowIdx = currentRow - 1;
        const colIdx = currentCol - 1;
        const cellAddress = getCellNameFromCoords(colIdx, rowIdx);
        const css = formatPropsToCSS(formatProps);
        if (css) {
          cellStyles[cellAddress] = css;
        }
      }
    }
    if (recordType === "W") {
      const parts = splitRecord(line).slice(1);
      let col = currentCol;
      let width = null;
      for (const part of parts) {
        if (!part) continue;
        const param = parseParam(part);
        if (param.code === "X") {
          col = parseInt(param.value);
        } else if (param.code === "W") {
          width = parseInt(param.value);
        }
      }
      if (width) {
        colWidths[col - 1] = convertWidthToPixels(width, "pt");
      }
    }
    if (recordType === "C") {
      const parts = splitRecord(line).slice(1);
      let row = currentRow;
      let col = currentCol;
      let value = null;
      let formula = null;
      let formatId = null;
      const inlineFormat = {};
      for (const part of parts) {
        if (!part) continue;
        const param = parseParam(part);
        switch (param.code) {
          case "Y":
            row = parseInt(param.value);
            currentRow = row;
            break;
          case "X":
            col = parseInt(param.value);
            currentCol = col;
            break;
          case "K":
            value = param.value;
            if (value.startsWith('"') && value.endsWith('"')) {
              value = value.slice(1, -1);
              value = decodeSLKString(value);
            } else {
              const numValue = parseFloat(value);
              if (!isNaN(numValue)) {
                value = numValue;
              }
            }
            break;
          case "E":
            formula = param.value;
            break;
          case "P":
            formatId = param.value;
            break;
          // Inline formatting (same as F record parameters)
          case "S":
            if (param.value.match(/[DLRTB]/) && param.value.match(/M\d+/)) {
              const borders = parseBorderStyle(param.value);
              Object.assign(inlineFormat, borders);
            } else {
              if (param.value.includes("B")) inlineFormat.fontWeight = "bold";
              if (param.value.includes("I")) inlineFormat.fontStyle = "italic";
              if (param.value.includes("U")) inlineFormat.textDecoration = "underline";
            }
            break;
          case "G":
            inlineFormat.gValue = param.value;
            break;
          case "F":
            const lastCharInline = param.value.charAt(param.value.length - 1);
            if (lastCharInline === "L") inlineFormat.textAlign = "left";
            else if (lastCharInline === "R") inlineFormat.textAlign = "right";
            else if (lastCharInline === "C") inlineFormat.textAlign = "center";
            break;
          case "H":
            inlineFormat.fontSize = param.value + "pt";
            break;
          case "M":
            inlineFormat.mask = param.value;
            break;
          case "A":
            switch (param.value.toUpperCase()) {
              case "L":
                inlineFormat.textAlign = "left";
                break;
              case "R":
                inlineFormat.textAlign = "right";
                break;
              case "C":
                inlineFormat.textAlign = "center";
                break;
              case "J":
                inlineFormat.textAlign = "justify";
                break;
              case "G":
                inlineFormat.textAlign = "left";
                break;
            }
            break;
          case "C":
            inlineFormat.colorIndex = param.value;
            break;
        }
      }
      const rowIdx = row - 1;
      const colIdx = col - 1;
      const cellKey = `${rowIdx},${colIdx}`;
      const cellAddress = getCellNameFromCoords(colIdx, rowIdx);
      if (formula) {
        let formulaStr = formula.startsWith("=") ? formula : "=" + formula;
        formulaStr = convertR1C1toA1(formulaStr, rowIdx, colIdx);
        cells[cellKey] = formulaStr;
        if (!cellMeta[cellAddress]) cellMeta[cellAddress] = {};
        cellMeta[cellAddress].formula = formulaStr;
      } else if (value !== null) {
        cells[cellKey] = value;
      } else {
        cells[cellKey] = "";
      }
      const mergedFormat = {};
      if (formatId && formats[formatId]) {
        Object.assign(mergedFormat, formats[formatId]);
      }
      Object.assign(mergedFormat, inlineFormat);
      if (Object.keys(mergedFormat).length > 0) {
        const css = formatPropsToCSS(mergedFormat);
        if (css) {
          cellStyles[cellAddress] = css;
        }
        if (mergedFormat.mask) {
          if (!cellMeta[cellAddress]) cellMeta[cellAddress] = {};
          cellMeta[cellAddress].mask = mergedFormat.mask;
        }
      }
      if (row > maxRow) maxRow = row;
      if (col > maxCol) maxCol = col;
      currentCol++;
    }
    if (recordType === "B") {
      const parts = splitRecord(line).slice(1);
      for (const part of parts) {
        if (!part) continue;
        const param = parseParam(part);
        if (param.code === "Y") {
          const boundRow = parseInt(param.value);
          if (boundRow > maxRow) maxRow = boundRow;
        }
        if (param.code === "X") {
          const boundCol = parseInt(param.value);
          if (boundCol > maxCol) maxCol = boundCol;
        }
      }
    }
  }
  const data = [];
  for (let r = 0; r < maxRow; r++) {
    const row = [];
    for (let c = 0; c < maxCol; c++) {
      const cellKey = `${r},${c}`;
      row.push(cells[cellKey] !== void 0 ? cells[cellKey] : "");
    }
    data.push(row);
  }
  const columns = [];
  for (let i = 0; i < maxCol; i++) {
    columns.push({
      title: getColumnName(i),
      width: colWidths[i] || 100
      // Use parsed width or default to 100
    });
  }
  deduplicateBorders(cellStyles, maxRow, maxCol);
  return {
    worksheets: [
      {
        data,
        columns,
        rows: {},
        // SLK doesn't have explicit row properties
        cells: cellMeta,
        // Cell metadata
        style: cellStyles,
        // Cell styles (CSS)
        mergeCells: {},
        // SLK doesn't support merged cells
        comments
        // Comments
      }
    ]
  };
}
async function parseSLK(input, options = {}) {
  return parse(async (inp, opts) => {
    const content = await loadAsString(inp, opts.encoding);
    return parseSLKString(content);
  }, input, options);
}

// node_modules/tabularjs/src/parser/table.js
function isHTMLString(input) {
  return typeof input === "string" && input.trimStart().startsWith("<");
}
async function readHTML(input) {
  if (typeof HTMLElement !== "undefined" && input instanceof HTMLElement) {
    return input.outerHTML;
  }
  if (isHTMLString(input)) {
    return input;
  }
  return loadAsString(input);
}
function findAllTables(node) {
  const tables = [];
  if (node.type === "table") {
    tables.push(node);
  }
  if (node.children) {
    for (const child of node.children) {
      tables.push(...findAllTables(child));
    }
  }
  return tables;
}
var htmlEntities = (() => {
  const map = { quot: '"', amp: "&", lt: "<", gt: ">", apos: "'", nbsp: " " };
  const latin1 = "iexcl cent pound curren yen brvbar sect uml copy ordf laquo not shy reg macr deg plusmn sup2 sup3 acute micro para middot cedil sup1 ordm raquo frac14 frac12 frac34 iquest Agrave Aacute Acirc Atilde Auml Aring AElig Ccedil Egrave Eacute Ecirc Euml Igrave Iacute Icirc Iuml ETH Ntilde Ograve Oacute Ocirc Otilde Ouml times Oslash Ugrave Uacute Ucirc Uuml Yacute THORN szlig agrave aacute acirc atilde auml aring aelig ccedil egrave eacute ecirc euml igrave iacute icirc iuml eth ntilde ograve oacute ocirc otilde ouml divide oslash ugrave uacute ucirc uuml yacute thorn yuml".split(" ");
  latin1.forEach((name, i) => {
    map[name] = String.fromCharCode(161 + i);
  });
  const greek = "Alpha Beta Gamma Delta Epsilon Zeta Eta Theta Iota Kappa Lambda Mu Nu Xi Omicron Pi Rho - Sigma Tau Upsilon Phi Chi Psi Omega".split(" ");
  greek.forEach((name, i) => {
    if (name === "-") return;
    map[name] = String.fromCharCode(913 + i);
    map[name.toLowerCase()] = String.fromCharCode(945 + i);
  });
  map.sigmaf = "\u03C2";
  Object.assign(map, {
    OElig: "\u0152",
    oelig: "\u0153",
    Scaron: "\u0160",
    scaron: "\u0161",
    Yuml: "\u0178",
    fnof: "\u0192",
    circ: "\u02C6",
    tilde: "\u02DC",
    ensp: "\u2002",
    emsp: "\u2003",
    thinsp: "\u2009",
    zwnj: "\u200C",
    zwj: "\u200D",
    lrm: "\u200E",
    rlm: "\u200F",
    ndash: "\u2013",
    mdash: "\u2014",
    lsquo: "\u2018",
    rsquo: "\u2019",
    sbquo: "\u201A",
    ldquo: "\u201C",
    rdquo: "\u201D",
    bdquo: "\u201E",
    dagger: "\u2020",
    Dagger: "\u2021",
    bull: "\u2022",
    hellip: "\u2026",
    permil: "\u2030",
    prime: "\u2032",
    Prime: "\u2033",
    lsaquo: "\u2039",
    rsaquo: "\u203A",
    oline: "\u203E",
    frasl: "\u2044",
    euro: "\u20AC",
    trade: "\u2122",
    larr: "\u2190",
    uarr: "\u2191",
    rarr: "\u2192",
    darr: "\u2193",
    harr: "\u2194",
    minus: "\u2212",
    lowast: "\u2217",
    radic: "\u221A",
    prop: "\u221D",
    infin: "\u221E",
    asymp: "\u2248",
    ne: "\u2260",
    equiv: "\u2261",
    le: "\u2264",
    ge: "\u2265",
    sum: "\u2211",
    prod: "\u220F",
    part: "\u2202",
    forall: "\u2200",
    exist: "\u2203",
    isin: "\u2208",
    notin: "\u2209",
    cap: "\u2229",
    cup: "\u222A",
    int: "\u222B",
    loz: "\u25CA",
    spades: "\u2660",
    clubs: "\u2663",
    hearts: "\u2665",
    diams: "\u2666"
  });
  return map;
})();
var cp1252 = {
  128: 8364,
  130: 8218,
  131: 402,
  132: 8222,
  133: 8230,
  134: 8224,
  135: 8225,
  136: 710,
  137: 8240,
  138: 352,
  139: 8249,
  140: 338,
  142: 381,
  145: 8216,
  146: 8217,
  147: 8220,
  148: 8221,
  149: 8226,
  150: 8211,
  151: 8212,
  152: 732,
  153: 8482,
  154: 353,
  155: 8250,
  156: 339,
  158: 382,
  159: 376
};
function decodeEntities(text) {
  if (!text || text.indexOf("&") === -1) return text;
  return text.replace(/&(?:#(\d+)|#[xX]([0-9a-fA-F]+)|([A-Za-z][A-Za-z0-9]*));/g, (match, dec, hex, name) => {
    if (name !== void 0) {
      return Object.prototype.hasOwnProperty.call(htmlEntities, name) ? htmlEntities[name] : match;
    }
    let code = dec !== void 0 ? parseInt(dec, 10) : parseInt(hex, 16);
    if (cp1252[code]) {
      code = cp1252[code];
    }
    if (code === 0 || code > 1114111 || code >= 55296 && code <= 57343 || isNaN(code)) {
      return "\uFFFD";
    }
    return String.fromCodePoint(code);
  });
}
function parseTableNode(tableNode, options) {
  const { firstRowAsHeader = true } = options;
  const headRows = [];
  const bodyRows = [];
  const footRows = [];
  if (tableNode.children) {
    for (const child of tableNode.children) {
      if (child.type === "thead") {
        headRows.push(...getChildren(child, "tr"));
      } else if (child.type === "tbody") {
        bodyRows.push(...getChildren(child, "tr"));
      } else if (child.type === "tfoot") {
        footRows.push(...getChildren(child, "tr"));
      } else if (child.type === "tr") {
        bodyRows.push(child);
      }
    }
  }
  const allRows = [...headRows, ...bodyRows, ...footRows];
  if (allRows.length === 0) {
    return {
      data: [],
      columns: []
    };
  }
  const grid = [];
  const mergeCells = {};
  const styles = {};
  const comments = {};
  const nestedHeaders = [];
  let maxCols = 0;
  const occupied = /* @__PURE__ */ new Map();
  allRows.forEach((rowNode, rowIndex) => {
    const cells = (rowNode.children || []).filter((child) => child.type === "th" || child.type === "td");
    let colIndex = 0;
    cells.forEach((cellNode) => {
      while (occupied.has(`${rowIndex},${colIndex}`)) {
        colIndex++;
      }
      let cellValue = "";
      const formula = getProp(cellNode, "data-formula");
      if (formula) {
        cellValue = decodeEntities(formula);
        cellValue = cellValue.startsWith("=") ? cellValue : "=" + cellValue;
      } else {
        cellValue = decodeEntities(getTextContent(cellNode)).trim();
      }
      const rowspan = parseInt(getProp(cellNode, "rowspan")) || 1;
      const colspan = parseInt(getProp(cellNode, "colspan")) || 1;
      if (!grid[rowIndex]) {
        grid[rowIndex] = [];
      }
      grid[rowIndex][colIndex] = cellValue;
      if (rowspan > 1 || colspan > 1) {
        const cellAddress = getCellNameFromCoords(colIndex, rowIndex);
        mergeCells[cellAddress] = [colspan, rowspan];
      }
      for (let r = 0; r < rowspan; r++) {
        for (let c = 0; c < colspan; c++) {
          if (r === 0 && c === 0) continue;
          occupied.set(`${rowIndex + r},${colIndex + c}`, true);
          if (!grid[rowIndex + r]) {
            grid[rowIndex + r] = [];
          }
          grid[rowIndex + r][colIndex + c] = "";
        }
      }
      const style = getProp(cellNode, "style");
      if (style) {
        const cellAddress = getCellNameFromCoords(colIndex, rowIndex);
        styles[cellAddress] = style;
      }
      const title = getProp(cellNode, "title");
      if (title) {
        const cellAddress = getCellNameFromCoords(colIndex, rowIndex);
        comments[cellAddress] = decodeEntities(title);
      }
      if (colIndex + colspan > maxCols) {
        maxCols = colIndex + colspan;
      }
      colIndex += colspan;
    });
  });
  const data = [];
  for (let r = 0; r < grid.length; r++) {
    const row = [];
    for (let c = 0; c < maxCols; c++) {
      row.push(grid[r] && grid[r][c] !== void 0 ? grid[r][c] : "");
    }
    data.push(row);
  }
  const columns = [];
  if (firstRowAsHeader && data.length > 0) {
    for (let i = 0; i < maxCols; i++) {
      columns.push({
        title: data[0][i] || getColumnName(i),
        width: 100
      });
    }
    data.shift();
    const adjustedMergeCells = {};
    const adjustedStyles = {};
    const adjustedComments = {};
    for (const [addr, value] of Object.entries(mergeCells)) {
      const match = addr.match(/^([A-Z]+)(\d+)$/);
      if (match) {
        const col = match[1];
        const row = parseInt(match[2]);
        if (row > 1) {
          adjustedMergeCells[`${col}${row - 1}`] = value;
        }
      }
    }
    for (const [addr, value] of Object.entries(styles)) {
      const match = addr.match(/^([A-Z]+)(\d+)$/);
      if (match) {
        const col = match[1];
        const row = parseInt(match[2]);
        if (row > 1) {
          adjustedStyles[`${col}${row - 1}`] = value;
        }
      }
    }
    for (const [addr, value] of Object.entries(comments)) {
      const match = addr.match(/^([A-Z]+)(\d+)$/);
      if (match) {
        const col = match[1];
        const row = parseInt(match[2]);
        if (row > 1) {
          adjustedComments[`${col}${row - 1}`] = value;
        }
      }
    }
    Object.keys(mergeCells).forEach((key) => delete mergeCells[key]);
    Object.keys(styles).forEach((key) => delete styles[key]);
    Object.keys(comments).forEach((key) => delete comments[key]);
    Object.assign(mergeCells, adjustedMergeCells);
    Object.assign(styles, adjustedStyles);
    Object.assign(comments, adjustedComments);
  } else {
    for (let i = 0; i < maxCols; i++) {
      columns.push({
        title: getColumnName(i),
        width: 100
      });
    }
  }
  const worksheet = {
    data,
    columns
  };
  if (Object.keys(mergeCells).length > 0) {
    worksheet.mergeCells = mergeCells;
  }
  if (Object.keys(styles).length > 0) {
    worksheet.style = styles;
  }
  if (Object.keys(comments).length > 0) {
    worksheet.comments = comments;
  }
  return worksheet;
}
async function parseHTMLTable(input, options = {}) {
  const {
    tableIndex = 0,
    firstRowAsHeader = true
  } = options;
  return parse(async (inp) => {
    const fileContent = await readHTML(inp);
    const tree = parser(fileContent, { ignore: ["script", "style"] });
    if (!tree) {
      throw new Error("Failed to parse HTML");
    }
    const tables = findAllTables(tree);
    if (tables.length === 0) {
      throw new Error("No table elements found in HTML");
    }
    if (tableIndex >= tables.length) {
      throw new Error(`Table index ${tableIndex} out of range. Found ${tables.length} tables.`);
    }
    const table = tables[tableIndex];
    const worksheet = parseTableNode(table, { firstRowAsHeader });
    return {
      worksheets: [{
        worksheetName: `Table${tableIndex + 1}`,
        ...worksheet
      }]
    };
  }, input, options);
}
async function parseAllHTMLTables(input, options = {}) {
  return parse(async (inp) => {
    const fileContent = await readHTML(inp);
    const tree = parser(fileContent, { ignore: ["script", "style"] });
    if (!tree) {
      throw new Error("Failed to parse HTML");
    }
    const tables = findAllTables(tree);
    if (tables.length === 0) {
      throw new Error("No table elements found in HTML");
    }
    const worksheets = tables.map((table, index) => {
      const worksheet = parseTableNode(table, options);
      return {
        worksheetName: `Table${index + 1}`,
        ...worksheet
      };
    });
    return { worksheets };
  }, input, options);
}

// node_modules/tabularjs/src/parser/dbf.js
var LANGUAGE_DRIVERS = {
  1: "cp437",
  2: "cp850",
  3: "cp1252",
  4: "macintosh",
  8: "cp865",
  9: "cp437",
  10: "cp850",
  11: "cp437",
  13: "cp437",
  14: "cp850",
  15: "cp437",
  16: "cp850",
  17: "cp437",
  18: "cp850",
  19: "cp932",
  20: "cp850",
  21: "cp437",
  22: "cp850",
  23: "cp865",
  24: "cp437",
  25: "cp437",
  26: "cp850",
  27: "cp437",
  28: "cp863",
  29: "cp850",
  31: "cp852",
  34: "cp852",
  35: "cp852",
  36: "cp860",
  37: "cp850",
  38: "cp866",
  55: "cp850",
  64: "cp852",
  77: "cp936",
  78: "cp949",
  79: "cp950",
  80: "cp874",
  87: "cp1252",
  88: "cp1252",
  89: "cp1252",
  100: "cp852",
  101: "cp866",
  102: "cp865",
  103: "cp861",
  106: "cp737",
  107: "cp857",
  120: "cp950",
  121: "cp949",
  122: "cp936",
  123: "cp932",
  124: "cp874",
  134: "cp737",
  135: "cp852",
  136: "cp857",
  200: "cp1250",
  201: "cp1251",
  202: "cp1254",
  203: "cp1253",
  204: "cp1257"
};
var WHATWG_LABELS = {
  cp1250: "windows-1250",
  cp1251: "windows-1251",
  cp1252: "windows-1252",
  cp1253: "windows-1253",
  cp1254: "windows-1254",
  cp1257: "windows-1257",
  cp866: "ibm866",
  cp874: "windows-874",
  cp932: "shift_jis",
  cp936: "gbk",
  cp949: "euc-kr",
  cp950: "big5"
};
async function getDecoder(encoding) {
  try {
    const decoder = new TextDecoder(WHATWG_LABELS[encoding] || encoding);
    return (bytes) => decoder.decode(bytes);
  } catch (e) {
  }
  try {
    const module = await import("iconv-lite");
    const iconv2 = module.default || module;
    if (iconv2.encodingExists(encoding)) {
      return (bytes) => iconv2.decode(Buffer.from(bytes), encoding);
    }
  } catch (e) {
  }
  return null;
}
var DBF_VERSION = {
  2: "FoxBASE",
  3: "dBASE III",
  4: "dBASE IV",
  5: "dBASE V",
  48: "Visual FoxPro",
  49: "Visual FoxPro with AutoIncrement",
  67: "dBASE IV SQL table",
  99: "dBASE IV SQL system",
  131: "dBASE III+ with memo",
  139: "dBASE IV with memo",
  142: "dBASE IV SQL table with memo",
  245: "FoxPro 2.x with memo",
  251: "FoxPro without memo"
};
var FIELD_TYPES = {
  "C": "Character",
  "N": "Numeric",
  "F": "Float",
  "L": "Logical",
  "D": "Date",
  "M": "Memo",
  "I": "Integer",
  "B": "Double",
  "G": "General",
  "P": "Picture",
  "T": "DateTime",
  "Y": "Currency",
  "@": "Timestamp",
  "O": "Double",
  "+": "Autoincrement"
};
var DBF_TO_JS_TYPE = {
  "C": "text",
  // Character -> text
  "N": "numeric",
  // Numeric -> numeric
  "F": "numeric",
  // Float -> numeric
  "L": "checkbox",
  // Logical -> checkbox
  "D": "calendar",
  // Date -> calendar
  "M": "text",
  // Memo -> text
  "I": "numeric",
  // Integer -> numeric
  "B": "numeric",
  // Double -> numeric
  "T": "calendar",
  // DateTime -> calendar
  "Y": "numeric",
  // Currency -> numeric
  "@": "calendar",
  // Timestamp -> calendar
  "O": "numeric",
  // Double -> numeric
  "+": "numeric"
  // Autoincrement -> numeric
};
function parseHeader2(buffer) {
  const version = readUInt8(buffer, 0);
  const year = 1900 + readUInt8(buffer, 1);
  const month = readUInt8(buffer, 2);
  const day = readUInt8(buffer, 3);
  const lastUpdate = new Date(year, month - 1, day);
  const recordCount = readUInt32LE(buffer, 4);
  const headerLength = readUInt16LE(buffer, 8);
  const recordLength = readUInt16LE(buffer, 10);
  const reserved = buffer.slice(12, 14);
  const incompleteTransaction = readUInt8(buffer, 14);
  const encryptionFlag = readUInt8(buffer, 15);
  const multiUser = buffer.slice(16, 28);
  const mdxFlag = readUInt8(buffer, 28);
  const languageDriver = readUInt8(buffer, 29);
  const reserved2 = buffer.slice(30, 32);
  return {
    version,
    versionName: DBF_VERSION[version] || `Unknown (0x${version.toString(16)})`,
    lastUpdate,
    recordCount,
    headerLength,
    recordLength,
    incompleteTransaction: incompleteTransaction !== 0,
    encrypted: encryptionFlag !== 0,
    hasMDX: mdxFlag !== 0,
    languageDriver
  };
}
function parseFieldDescriptor(buffer, offset) {
  let nameBytes = [];
  for (let i = 0; i < 11; i++) {
    const byte = buffer[offset + i];
    if (byte === 0) break;
    nameBytes.push(byte);
  }
  const name = String.fromCharCode(...nameBytes);
  const type = String.fromCharCode(buffer[offset + 11]);
  const dataAddress = readUInt32LE(buffer, offset + 12);
  const length = readUInt8(buffer, offset + 16);
  const decimalCount = readUInt8(buffer, offset + 17);
  const reserved1 = buffer.slice(offset + 18, offset + 20);
  const workAreaId = readUInt8(buffer, offset + 20);
  const reserved2 = buffer.slice(offset + 21, offset + 31);
  const mdxFlag = readUInt8(buffer, offset + 31);
  return {
    name,
    type,
    typeName: FIELD_TYPES[type] || "Unknown",
    length,
    decimalCount,
    workAreaId,
    hasMDX: mdxFlag !== 0
  };
}
function parseFieldValue(buffer, offset, field, decode) {
  const bytes = buffer.slice(offset, offset + field.length);
  const rawValue = (field.type === "C" && decode ? decode(bytes) : String.fromCharCode(...bytes)).trim();
  if (!rawValue || rawValue === "") {
    return null;
  }
  switch (field.type) {
    case "C":
    // Character
    case "M":
      return rawValue;
    case "N":
    // Numeric
    case "F":
      const num = parseFloat(rawValue);
      return isNaN(num) ? null : num;
    case "I":
      if (field.length === 4) {
        return readUInt32LE(bytes, 0);
      }
      const intNum = parseInt(rawValue, 10);
      return isNaN(intNum) ? null : intNum;
    case "L":
      const logical = rawValue.toUpperCase();
      if (logical === "T" || logical === "Y") return true;
      if (logical === "F" || logical === "N") return false;
      return null;
    case "D":
      if (rawValue.length === 8) {
        const year = parseInt(rawValue.substring(0, 4), 10);
        const month = parseInt(rawValue.substring(4, 6), 10);
        const day = parseInt(rawValue.substring(6, 8), 10);
        if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
          return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        }
      }
      return null;
    case "T":
      if (field.length === 8) {
        const julianDate = readUInt32LE(bytes, 0);
        const milliseconds = readUInt32LE(bytes, 4);
        if (julianDate > 0) {
          const unixEpoch = 2440588;
          const days = julianDate - unixEpoch;
          const date = new Date(days * 864e5 + milliseconds);
          return date.toISOString();
        }
      }
      return null;
    case "Y":
      if (field.length === 8) {
        const low = readUInt32LE(bytes, 0);
        const high = readUInt32LE(bytes, 4);
        const value = high * 4294967296 + low;
        return value / 1e4;
      }
      return parseFloat(rawValue) || null;
    case "B":
    // Double (8 bytes)
    case "O":
      if (field.length === 8) {
        return readFloat64LE(bytes, 0);
      }
      return parseFloat(rawValue) || null;
    case "@":
      return rawValue;
    // Return as string for now
    case "+":
      if (field.length === 4) {
        return readUInt32LE(bytes, 0);
      }
      return parseInt(rawValue, 10) || null;
    case "G":
    // General (OLE)
    case "P":
      return `<binary:${rawValue.length}bytes>`;
    default:
      return rawValue;
  }
}
function parseDBFBuffer(buffer, decode = null) {
  if (!(buffer instanceof Uint8Array)) {
    buffer = new Uint8Array(buffer);
  }
  const header = parseHeader2(buffer);
  const fields = [];
  let offset = 32;
  while (offset < header.headerLength - 1) {
    const byte = buffer[offset];
    if (byte === 13) {
      break;
    }
    const field = parseFieldDescriptor(buffer, offset);
    fields.push(field);
    offset += 32;
  }
  offset = header.headerLength;
  const data = [];
  const deletedRecords = [];
  const available = header.recordLength > 0 ? Math.max(0, Math.floor((buffer.length - header.headerLength) / header.recordLength)) : 0;
  const recordCount = Math.min(header.recordCount, available);
  for (let i = 0; i < recordCount; i++) {
    const deletionFlag = buffer[offset];
    offset++;
    const record = [];
    for (const field of fields) {
      const value = parseFieldValue(buffer, offset, field, decode);
      record.push(value);
      offset += field.length;
    }
    if (deletionFlag === 42) {
      deletedRecords.push(i);
    } else {
      data.push(record);
    }
  }
  const columns = fields.map((field, index) => {
    const column = {
      title: field.name,
      name: field.name,
      width: Math.max(field.length * 10, 100)
      // Convert to pixels (approximate)
    };
    const jsType = DBF_TO_JS_TYPE[field.type];
    if (jsType) {
      column.type = jsType;
    }
    if ((field.type === "N" || field.type === "F") && field.decimalCount > 0) {
      column.decimal = ".".repeat(field.decimalCount);
      column.mask = "#,##0." + "0".repeat(field.decimalCount);
    }
    if (field.type === "Y") {
      column.mask = "$#,##0.00";
    }
    if (field.type === "D") {
      column.options = { format: "YYYY-MM-DD" };
    } else if (field.type === "T" || field.type === "@") {
      column.options = { format: "YYYY-MM-DD HH:mm:ss" };
    }
    return column;
  });
  const meta = {
    // DBF header information
    dbfVersion: header.versionName,
    dbfVersionCode: `0x${header.version.toString(16)}`,
    lastModified: header.lastUpdate.toISOString(),
    totalRecords: header.recordCount,
    activeRecords: data.length,
    deletedRecords: deletedRecords.length,
    recordLength: header.recordLength,
    headerLength: header.headerLength,
    // Flags
    encrypted: header.encrypted,
    hasMDX: header.hasMDX,
    incompleteTransaction: header.incompleteTransaction,
    languageDriver: header.languageDriver,
    // Field information
    fields: fields.map((field) => ({
      name: field.name,
      type: field.type,
      typeName: field.typeName,
      length: field.length,
      decimals: field.decimalCount,
      jsType: DBF_TO_JS_TYPE[field.type] || "text"
    })),
    // Deleted record indices (if any)
    deletedRecordIndices: deletedRecords.length > 0 ? deletedRecords : void 0
  };
  return {
    worksheets: [{
      worksheetName: "DBF Data",
      data,
      columns,
      meta
    }]
  };
}
async function parseDBF(input, options = {}) {
  return parse(async (inp) => {
    const buffer = await loadAsBuffer(inp);
    const encoding = options.encoding || (buffer.length > 29 ? LANGUAGE_DRIVERS[buffer[29]] : void 0);
    const decode = encoding ? await getDecoder(encoding) : null;
    if (options.encoding && !decode) {
      throw new Error(`Unknown encoding '${options.encoding}'`);
    }
    return parseDBFBuffer(buffer, decode);
  }, input, options);
}

// node_modules/tabularjs/src/parser/numbers.js
var import_jszip3 = __toESM(require_jszip(), 1);
function readVarint(buffer, offset) {
  let result = 0;
  let shift = 0;
  let byte;
  let pos = offset;
  do {
    if (pos >= buffer.length) {
      throw new Error("Unexpected end of buffer while reading varint");
    }
    byte = buffer[pos++];
    result |= (byte & 127) << shift;
    shift += 7;
  } while (byte & 128);
  return { value: result, length: pos - offset };
}
function parseIWA(buffer) {
  const messages = [];
  let offset = 0;
  try {
    while (offset < buffer.length) {
      const lengthData = readVarint(buffer, offset);
      offset += lengthData.length;
      const messageLength = lengthData.value;
      if (messageLength === 0 || offset + messageLength > buffer.length) {
        break;
      }
      const messageData = buffer.slice(offset, offset + messageLength);
      offset += messageLength;
      const message = parseProtobufMessage(messageData);
      if (message) {
        messages.push(message);
      }
    }
  } catch (e) {
    console.warn("IWA parsing stopped:", e.message);
  }
  return messages;
}
function parseProtobufMessage(buffer) {
  const fields = {};
  let offset = 0;
  try {
    while (offset < buffer.length) {
      const tagData = readVarint(buffer, offset);
      offset += tagData.length;
      const tag = tagData.value;
      const fieldNumber = tag >>> 3;
      const wireType = tag & 7;
      switch (wireType) {
        case 0:
          const varintData = readVarint(buffer, offset);
          offset += varintData.length;
          fields[fieldNumber] = varintData.value;
          break;
        case 1:
          if (offset + 8 <= buffer.length) {
            const value = buffer.readDoubleLE(offset);
            fields[fieldNumber] = value;
            offset += 8;
          } else {
            return fields;
          }
          break;
        case 2:
          const lengthData = readVarint(buffer, offset);
          offset += lengthData.length;
          const length = lengthData.value;
          if (offset + length <= buffer.length) {
            const data = buffer.slice(offset, offset + length);
            offset += length;
            try {
              const str = data.toString("utf-8");
              if (/^[\x20-\x7E\s\u0080-\uFFFF]*$/.test(str)) {
                fields[fieldNumber] = str;
              } else {
                fields[fieldNumber] = data;
              }
            } catch (e) {
              fields[fieldNumber] = data;
            }
          } else {
            return fields;
          }
          break;
        case 5:
          if (offset + 4 <= buffer.length) {
            const value = buffer.readFloatLE(offset);
            fields[fieldNumber] = value;
            offset += 4;
          } else {
            return fields;
          }
          break;
        default:
          return fields;
      }
    }
  } catch (e) {
  }
  return fields;
}
function extractCellData(messages) {
  const cells = [];
  const strings = [];
  const numbers = [];
  for (const msg of messages) {
    if (typeof msg[3] === "string") {
      strings.push(msg[3]);
    }
    if (typeof msg[2] === "number" || typeof msg[4] === "number") {
      numbers.push(msg[2] || msg[4]);
    }
  }
  return { strings, numbers };
}
function buildWorksheetData(cellData, rowCount = 50, colCount = 26) {
  const data = [];
  for (let r = 0; r < rowCount; r++) {
    const row = [];
    for (let c = 0; c < colCount; c++) {
      row.push("");
    }
    data.push(row);
  }
  const { strings, numbers } = cellData;
  let stringIdx = 0;
  let numberIdx = 0;
  for (let r = 0; r < Math.min(rowCount, Math.max(strings.length, numbers.length)); r++) {
    if (stringIdx < strings.length) {
      data[r][0] = strings[stringIdx++];
    }
    if (numberIdx < numbers.length) {
      data[r][1] = numbers[numberIdx++];
    }
  }
  return data;
}
async function parseNumbersFromZip(zip) {
  const result = {
    worksheets: []
  };
  const indexZipFile = zip.file("Index.zip");
  if (!indexZipFile) {
    throw new Error("Invalid .numbers file: Index.zip not found");
  }
  const indexZipBuffer = await readZipEntry(indexZipFile, "nodebuffer");
  const indexZip = await import_jszip3.default.loadAsync(indexZipBuffer);
  const iwaFiles = [];
  indexZip.forEach((relativePath, file) => {
    if (relativePath.endsWith(".iwa")) {
      iwaFiles.push({ path: relativePath, file });
    }
  });
  const allMessages = [];
  for (const { path, file } of iwaFiles) {
    try {
      const buffer = await readZipEntry(file, "nodebuffer");
      const messages = parseIWA(buffer);
      allMessages.push(...messages);
    } catch (e) {
      console.warn(`Numbers: Failed to parse ${path}:`, e.message);
    }
  }
  const cellData = extractCellData(allMessages);
  const data = buildWorksheetData(cellData);
  const columns = [];
  for (let i = 0; i < 26; i++) {
    columns.push({
      title: String.fromCharCode(65 + i),
      width: 100
    });
  }
  result.worksheets.push({
    worksheetName: "Sheet1",
    data,
    columns
  });
  result.warnings = [
    "Numbers format support is limited. This is a basic extraction.",
    "Complex features like formulas, formatting, and charts may not be preserved.",
    "For best results, export to XLSX or CSV from Numbers app."
  ];
  return result;
}
async function parseNumbers(input, options = {}) {
  return parse(async (inp) => {
    const buffer = await loadAsBuffer(inp);
    const zip = await import_jszip3.default.loadAsync(buffer);
    return await parseNumbersFromZip(zip);
  }, input, options);
}

// node_modules/tabularjs/src/parser.js
var import_jszip4 = __toESM(require_jszip(), 1);
async function parser2(file, options = {}) {
  if (!file) {
    throw new Error("Invalid file");
  }
  if (isHTMLString(file) || typeof HTMLElement !== "undefined" && file instanceof HTMLElement) {
    return dispatch("html", file, options);
  }
  if (typeof ArrayBuffer !== "undefined" && file instanceof ArrayBuffer) {
    file = new Uint8Array(file);
  }
  const isBlob = typeof Blob !== "undefined" && file instanceof Blob;
  const isBinaryInput = file instanceof Uint8Array || typeof Buffer !== "undefined" && Buffer.isBuffer(file) || isBlob;
  let fileName = "";
  if (typeof file === "string") {
    fileName = file;
  } else if (file.name && typeof file.name === "string") {
    fileName = file.name;
  } else if (!isBinaryInput) {
    throw new Error("Invalid file: must be a file path, File, Blob, Uint8Array, ArrayBuffer, or Buffer");
  }
  const { onload, onerror, ...opts } = options;
  try {
    const result = await resolve(file, fileName, isBlob, opts);
    if (onload) onload(result);
    return result;
  } catch (error) {
    if (onerror) onerror(error);
    throw error;
  }
}
var FORMATS = {
  xls: "xls",
  xlsx: "xlsx",
  ods: "ods",
  numbers: "numbers",
  wks: "wk1",
  wk1: "wk1",
  wk3: "wk1",
  wk4: "wk1",
  "123": "wk1",
  csv: "csv",
  tsv: "tsv",
  tab: "tsv",
  txt: "txt",
  xml: "xml",
  dif: "dif",
  slk: "slk",
  sylk: "slk",
  html: "html",
  htm: "html",
  dbf: "dbf"
};
async function resolve(file, fileName, isBlob, options) {
  let ext = null;
  if (options.extension) {
    ext = String(options.extension).toLowerCase().replace(/^\./, "");
    const result = dispatch(ext, isBlob ? await loadAsBuffer(file) : file, options);
    if (result) {
      return await result;
    }
  } else {
    const dot = fileName.lastIndexOf(".");
    if (dot > -1) {
      ext = fileName.toLowerCase().slice(dot + 1);
    }
  }
  if (Object.hasOwn(FORMATS, ext)) {
    const buffer2 = await loadAsBuffer(file);
    const { format, certain } = await sniffFormat(buffer2);
    if (certain && format !== FORMATS[ext]) {
      return await run(format, buffer2, options);
    }
    try {
      return await run(ext, buffer2, options);
    } catch (error) {
      if (format && format !== FORMATS[ext]) {
        try {
          return await dispatch(format, buffer2, options);
        } catch (e) {
        }
      }
      throw error;
    }
  }
  let buffer = null;
  let detected = null;
  try {
    buffer = await loadAsBuffer(file);
    detected = (await sniffFormat(buffer)).format;
  } catch (e) {
  }
  if (detected) {
    return await run(detected, buffer, options);
  }
  throw new Error(`Unsupported file type: ${ext || fileName || "(buffer)"}`);
}
async function run(ext, buffer, options) {
  try {
    return await dispatch(ext, buffer, options);
  } catch (error) {
    if (FORMATS[ext] === "xls" && isEncryptedPackage(buffer)) {
      throw new Error("Workbook is encrypted with a password");
    }
    throw error;
  }
}
function isEncryptedPackage(buffer) {
  try {
    return !!cfb_default.find(cfb_default.read(buffer), "EncryptedPackage");
  } catch (e) {
    return false;
  }
}
function dispatch(ext, file, options) {
  switch (ext) {
    case "xls":
      return parseXLS(file, options);
    case "xlsx":
      return parseXLSX(file, options);
    case "ods":
      return parseODS(file, options);
    case "numbers":
      return parseNumbers(file, options);
    case "wks":
    case "wk1":
    case "wk3":
    case "wk4":
    case "123":
      return parseLotus(file, options);
    case "csv":
      return parseCSVFile(file, options);
    case "tsv":
    case "tab":
      return parseCSVFile(file, { ...options, delimiter: "	" });
    case "txt":
      return parseCSVFile(file, { delimiter: "	", ...options });
    // tab unless the caller picks one
    case "xml":
      return parseXMLSpreadsheet(file, options);
    case "dif":
      return parseDIF(file, options);
    case "slk":
    case "sylk":
      return parseSLK(file, options);
    case "html":
    case "htm":
      return options.tableIndex === void 0 ? parseAllHTMLTables(file, options) : parseHTMLTable(file, options);
    case "dbf":
      return parseDBF(file, options);
    default:
      return null;
  }
}
async function sniffFormat(buffer) {
  if (!buffer || buffer.length < 4) {
    return { format: null, certain: false };
  }
  if (buffer[0] === 80 && buffer[1] === 75 && (buffer[2] === 3 || buffer[2] === 5 || buffer[2] === 7)) {
    let format = null;
    try {
      format = await detectZipFormat(await import_jszip4.default.loadAsync(buffer));
    } catch (e) {
    }
    return { format: format || "xlsx", certain: !!format };
  }
  if (buffer[0] === 208 && buffer[1] === 207 && buffer[2] === 17 && buffer[3] === 224) {
    return { format: "xls", certain: true };
  }
  return { format: detectContentFormat(buffer), certain: false };
}
async function detectZipFormat(zip) {
  const names = Object.keys(zip.files);
  if (names.some((n) => n === "[Content_Types].xml" || n.startsWith("xl/"))) {
    return "xlsx";
  }
  if (names.some((n) => n === "Index.zip" || n.startsWith("Index/") || n.endsWith(".iwa"))) {
    return "numbers";
  }
  if (names.includes("mimetype")) {
    const mimetype = await readZipEntry(zip.file("mimetype"), "string", 4096);
    if (mimetype.includes("opendocument.spreadsheet")) {
      return "ods";
    }
  }
  if (names.includes("content.xml")) {
    return "ods";
  }
  return null;
}
function detectContentFormat(buffer) {
  if (buffer[0] === 0 && buffer[1] === 0 && (buffer[2] === 2 || buffer[2] === 26) && buffer[3] === 0) {
    return "wk1";
  }
  if ([2, 3, 48, 49, 131, 139, 245].includes(buffer[0]) && buffer.length > 32) {
    const month = buffer[2];
    const day = buffer[3];
    const headerLength = buffer[8] | buffer[9] << 8;
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31 && headerLength > 32) {
      return "dbf";
    }
  }
  const sample = new TextDecoder("utf-8").decode(buffer.slice(0, 4096));
  if (sample.includes("\0")) {
    return null;
  }
  const text = sample.replace(/^\uFEFF/, "").trimStart();
  const lower = text.toLowerCase();
  if (text.startsWith("ID;")) {
    return "slk";
  }
  if (text.startsWith("TABLE") && text.includes("VECTORS")) {
    return "dif";
  }
  if (lower.startsWith("<?xml")) {
    if (lower.includes("urn:schemas-microsoft-com:office:spreadsheet") || lower.includes("<workbook")) {
      return "xml";
    }
    if (lower.includes("<html") || lower.includes("<table")) {
      return "html";
    }
    return "xml";
  }
  if (lower.startsWith("<!doctype html") || lower.includes("<html") || lower.includes("<table")) {
    return "html";
  }
  if (text.length) {
    const firstLine = text.split(/\r?\n/, 1)[0];
    if (firstLine.includes("	") && !firstLine.includes(",")) {
      return "tsv";
    }
    return "csv";
  }
  return null;
}

// node_modules/tabularjs/src/index.js
var index_default = parser2;
export {
  index_default as default
};
