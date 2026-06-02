// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"1aVOA":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = 1234;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "9440bf780f77c784";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"2R06K":[function(require,module,exports,__globalThis) {
var _calendar = require("@schedule-x/calendar");
var _global = require("temporal-polyfill/global");
const container = document.querySelector('.calendar-container');
if (container) {
    const calendar = (0, _calendar.createCalendar)({
        views: [
            (0, _calendar.createViewMonthGrid)()
        ],
        events: [
            {
                id: 1,
                title: 'Coffee with John',
                start: Temporal.ZonedDateTime.from('2023-12-04T10:05:00+01:00[Europe/Berlin]'),
                end: Temporal.ZonedDateTime.from('2023-12-04T10:35:00+01:00[Europe/Berlin]')
            }
        ]
    });
    calendar.render(container);
}

},{"@schedule-x/calendar":"11EsH","temporal-polyfill/global":"2uLzW"}],"11EsH":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "AppContext", ()=>AppContext);
parcelHelpers.export(exports, "CalendarApp", ()=>CalendarApp);
parcelHelpers.export(exports, "DateGridDay", ()=>DateGridDay);
parcelHelpers.export(exports, "TimeAxis", ()=>TimeAxis);
parcelHelpers.export(exports, "TimeGridDay", ()=>TimeGridDay);
parcelHelpers.export(exports, "createCalendar", ()=>createCalendar);
parcelHelpers.export(exports, "createPreactView", ()=>createPreactView);
parcelHelpers.export(exports, "createViewDay", ()=>createViewDay);
parcelHelpers.export(exports, "createViewList", ()=>createViewList);
parcelHelpers.export(exports, "createViewMonthAgenda", ()=>createViewMonthAgenda);
parcelHelpers.export(exports, "createViewMonthGrid", ()=>createViewMonthGrid);
parcelHelpers.export(exports, "createViewWeek", ()=>createViewWeek);
parcelHelpers.export(exports, "createViewWeekAgenda", ()=>createViewWeekAgenda);
parcelHelpers.export(exports, "externalEventToInternal", ()=>externalEventToInternal);
parcelHelpers.export(exports, "setRangeForDay", ()=>setRangeForDay);
parcelHelpers.export(exports, "setRangeForMonth", ()=>setRangeForMonth);
parcelHelpers.export(exports, "setRangeForWeek", ()=>setRangeForWeek);
parcelHelpers.export(exports, "sortEventsForWeekView", ()=>sortEventsForWeekView);
parcelHelpers.export(exports, "toDateString", ()=>toDateString$1);
parcelHelpers.export(exports, "toDateTimeString", ()=>toDateTimeString);
parcelHelpers.export(exports, "toJSDate", ()=>toJSDate);
parcelHelpers.export(exports, "toTimeString", ()=>toTimeString);
parcelHelpers.export(exports, "viewDay", ()=>viewDay);
parcelHelpers.export(exports, "viewList", ()=>viewList);
parcelHelpers.export(exports, "viewMonthAgenda", ()=>viewMonthAgenda);
parcelHelpers.export(exports, "viewMonthGrid", ()=>viewMonthGrid);
parcelHelpers.export(exports, "viewWeek", ()=>viewWeek);
parcelHelpers.export(exports, "viewWeekAgenda", ()=>viewWeekAgenda);
var _preact = require("preact");
var _jsxRuntime = require("preact/jsx-runtime");
var _hooks = require("preact/hooks");
var _compat = require("preact/compat");
var _signals = require("@preact/signals");
const AppContext$1 = (0, _preact.createContext)({});
var img = "data:image/svg+xml,%3c%3fxml version='1.0' encoding='utf-8'%3f%3e%3c!-- Uploaded to: SVG Repo%2c www.svgrepo.com%2c Generator: SVG Repo Mixer Tools --%3e%3csvg width='800px' height='800px' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M6 9L12 15L18 9' stroke='%23B8B5B8' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'/%3e%3c/svg%3e";
/**
 * Can be used for generating a random id for an entity
 * Should, however, never be used in potentially resource intense loops,
 * since the performance cost of this compared to new Date().getTime() is ca x4 in v8
 * */ const randomStringId = ()=>'s' + Math.random().toString(36).substring(2, 11);
const isKeyEnterOrSpace = (keyboardEvent)=>keyboardEvent.key === 'Enter' || keyboardEvent.key === ' ';
function AppInput() {
    const datePickerInputId = randomStringId();
    const datePickerLabelId = randomStringId();
    const inputWrapperId = randomStringId();
    const $app = (0, _hooks.useContext)(AppContext$1);
    const [wrapperClasses, setWrapperClasses] = (0, _hooks.useState)([]);
    const setInputElement = ()=>{
        const inputWrapperEl = document.getElementById(inputWrapperId);
        $app.datePickerState.inputWrapperElement.value = inputWrapperEl instanceof HTMLDivElement ? inputWrapperEl : undefined;
    };
    (0, _hooks.useEffect)(()=>{
        if ($app.config.teleportTo) setInputElement();
        const newClasses = [
            'sx__date-input-wrapper'
        ];
        if ($app.datePickerState.isOpen.value) newClasses.push('sx__date-input--active');
        setWrapperClasses(newClasses);
    }, [
        $app.datePickerState.isOpen.value
    ]);
    const handleKeyUp = (event)=>{
        if (event.key === 'Enter') handleInputValue(event);
    };
    const handleInputValue = (event)=>{
        event.stopPropagation(); // prevent date picker from closing
        try {
            $app.datePickerState.handleInput(event.target.value);
            $app.datePickerState.close();
        } catch (e) {
            console.log('Error setting input value:' + e);
        }
    };
    (0, _hooks.useEffect)(()=>{
        const inputElement = typeof document !== 'undefined' && document.getElementById(datePickerInputId);
        if (typeof HTMLElement === 'undefined' || !(inputElement instanceof HTMLElement)) return;
        inputElement.addEventListener('change', handleInputValue); // Preact onChange triggers on every input
        return ()=>inputElement.removeEventListener('change', handleInputValue);
    });
    (0, _hooks.useEffect)(()=>{
        if ($app.config.hasPlaceholder) $app.datePickerState.inputDisplayedValue.value = $app.translate('MM/DD/YYYY');
    }, []);
    const handleClick = ()=>{
        $app.datePickerState.open();
    };
    const handleButtonKeyDown = (keyboardEvent)=>{
        if (isKeyEnterOrSpace(keyboardEvent)) {
            keyboardEvent.preventDefault();
            $app.datePickerState.open();
            setTimeout(()=>{
                const element = document.querySelector('[data-focus="true"]');
                if (element instanceof HTMLElement) element.focus();
            }, 50);
        }
    };
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("div", {
            className: wrapperClasses.join(' '),
            id: inputWrapperId,
            children: [
                (0, _jsxRuntime.jsx)("label", {
                    for: datePickerInputId,
                    id: datePickerLabelId,
                    className: "sx__date-input-label",
                    children: $app.config.label || $app.translate('Date')
                }),
                (0, _jsxRuntime.jsx)("input", {
                    id: datePickerInputId,
                    tabIndex: $app.datePickerState.isDisabled.value ? -1 : 0,
                    name: $app.config.name || 'date',
                    "aria-describedby": datePickerLabelId,
                    value: $app.datePickerState.inputDisplayedValue.value,
                    "data-testid": "date-picker-input",
                    className: "sx__date-input",
                    onClick: handleClick,
                    onKeyUp: handleKeyUp,
                    type: "text"
                }),
                (0, _jsxRuntime.jsx)("button", {
                    type: "button",
                    tabIndex: $app.datePickerState.isDisabled.value ? -1 : 0,
                    "aria-label": $app.translate('Choose Date'),
                    onKeyDown: handleButtonKeyDown,
                    onClick: ()=>$app.datePickerState.open(),
                    className: "sx__button sx__date-input-chevron-wrapper",
                    children: (0, _jsxRuntime.jsx)("img", {
                        className: "sx__date-input-chevron",
                        src: img,
                        alt: ""
                    })
                })
            ]
        })
    });
}
var DatePickerView;
(function(DatePickerView) {
    DatePickerView["MONTH_DAYS"] = "month-days";
    DatePickerView["YEARS"] = "years";
})(DatePickerView || (DatePickerView = {}));
const YEARS_VIEW = 'years-view';
const MONTH_VIEW = 'months-view';
const DATE_PICKER_WEEK = 'date-picker-week';
const toLocalizedMonth = (date, locale)=>{
    return date.toLocaleString(locale, {
        month: 'long'
    });
};
const toLocalizedDateString = (date, locale)=>{
    return date.toLocaleString(locale, {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
    });
};
const getOneLetterDayNames = (week, locale)=>{
    return week.map((date)=>{
        return date.toLocaleString(locale, {
            weekday: 'short'
        }).charAt(0);
    });
};
const getDayNameShort = (date, locale)=>{
    if (locale === 'he-IL') return date.toLocaleString(locale, {
        weekday: 'narrow'
    });
    return date.toLocaleString(locale, {
        weekday: 'short'
    });
};
const getDayNamesShort = (week, locale)=>{
    return week.map((date)=>getDayNameShort(date, locale));
};
const getOneLetterOrShortDayNames = (week, locale)=>{
    if ([
        'zh-cn',
        'zh-tw',
        'ca-es',
        'he-il'
    ].includes(locale.toLowerCase())) return getDayNamesShort(week, locale);
    return getOneLetterDayNames(week, locale);
};
const DateFormats = {
    DATE_STRING: /^\d{4}-\d{2}-\d{2}$/,
    DATE_TIME_STRING: /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/
};
class InvalidDateTimeError extends Error {
    constructor(dateTimeSpecification){
        super(`Invalid date time specification: ${dateTimeSpecification}`);
    }
}
const toJSDate = (dateTimeSpecification)=>{
    if (!DateFormats.DATE_TIME_STRING.test(dateTimeSpecification) && !DateFormats.DATE_STRING.test(dateTimeSpecification)) throw new InvalidDateTimeError(dateTimeSpecification);
    return new Date(Number(dateTimeSpecification.slice(0, 4)), Number(dateTimeSpecification.slice(5, 7)) - 1, Number(dateTimeSpecification.slice(8, 10)), Number(dateTimeSpecification.slice(11, 13)), Number(dateTimeSpecification.slice(14, 16)) // for date strings this will be 0
    );
};
const toIntegers = (dateTimeSpecification)=>{
    const hours = dateTimeSpecification.slice(11, 13), minutes = dateTimeSpecification.slice(14, 16);
    return {
        year: Number(dateTimeSpecification.slice(0, 4)),
        month: Number(dateTimeSpecification.slice(5, 7)) - 1,
        date: Number(dateTimeSpecification.slice(8, 10)),
        hours: hours !== '' ? Number(hours) : undefined,
        minutes: minutes !== '' ? Number(minutes) : undefined
    };
};
class NumberRangeError extends Error {
    constructor(min, max){
        super(`Number must be between ${min} and ${max}.`);
        Object.defineProperty(this, "min", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: min
        });
        Object.defineProperty(this, "max", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: max
        });
    }
}
const doubleDigit = (number)=>{
    if (number < 0 || number > 99) throw new NumberRangeError(0, 99);
    return String(number).padStart(2, '0');
};
const toDateString$1 = (date)=>{
    return `${date.year}-${doubleDigit(date.month)}-${doubleDigit(date.day)}`;
};
const toTimeString = (date)=>{
    return `${doubleDigit(date.hour)}:${doubleDigit(date.minute)}`;
};
const toDateTimeString = (date)=>{
    return `${toDateString$1(date)} ${toTimeString(date)}`;
};
const addMonths = (to, nMonths)=>{
    if (nMonths < 0) return to.subtract({
        months: -nMonths
    });
    return to.add({
        months: nMonths
    });
};
const addDays = (to, nDays)=>{
    if (nDays < 0) return to.subtract({
        days: -nDays
    });
    return to.add({
        days: nDays
    });
};
const getFirstDayOPreviousMonth = (date)=>{
    return addMonths(date, -1).with({
        day: 1
    });
};
const getFirstDayOfNextMonth = (date)=>{
    const nextMonth = addMonths(date, 1);
    return nextMonth.with({
        day: 1
    });
};
function Chevron({ direction, onClick, buttonText, disabled = false }) {
    const handleKeyDown = (keyboardEvent)=>{
        if (isKeyEnterOrSpace(keyboardEvent)) onClick();
    };
    return (0, _jsxRuntime.jsx)("button", {
        type: "button",
        disabled: disabled,
        className: "sx__button sx__chevron-wrapper sx__ripple",
        onMouseUp: onClick,
        onKeyDown: handleKeyDown,
        tabIndex: 0,
        children: (0, _jsxRuntime.jsx)("i", {
            className: `sx__chevron sx__chevron--${direction}`,
            children: buttonText
        })
    });
}
function MonthViewHeader({ setYearsView }) {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const dateStringToLocalizedMonthName = (selectedDate)=>{
        return toLocalizedMonth(selectedDate, $app.config.locale.value);
    };
    const getYearFrom = (datePickerDate)=>{
        return datePickerDate.year;
    };
    const [selectedDateMonthName, setSelectedDateMonthName] = (0, _hooks.useState)(dateStringToLocalizedMonthName($app.datePickerState.datePickerDate.value));
    const [datePickerYear, setDatePickerYear] = (0, _hooks.useState)(getYearFrom($app.datePickerState.datePickerDate.value));
    const setPreviousMonth = ()=>{
        $app.datePickerState.datePickerDate.value = getFirstDayOPreviousMonth($app.datePickerState.datePickerDate.value);
    };
    const setNextMonth = ()=>{
        $app.datePickerState.datePickerDate.value = getFirstDayOfNextMonth($app.datePickerState.datePickerDate.value);
    };
    (0, _hooks.useEffect)(()=>{
        setSelectedDateMonthName(dateStringToLocalizedMonthName($app.datePickerState.datePickerDate.value));
        setDatePickerYear(getYearFrom($app.datePickerState.datePickerDate.value));
    }, [
        $app.datePickerState.datePickerDate.value
    ]);
    const handleOpenYearsView = (e)=>{
        e.stopPropagation();
        setYearsView();
    };
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("header", {
            className: "sx__date-picker__month-view-header",
            children: [
                (0, _jsxRuntime.jsx)(Chevron, {
                    direction: 'previous',
                    onClick: ()=>setPreviousMonth(),
                    buttonText: $app.translate('Previous month')
                }),
                (0, _jsxRuntime.jsx)("button", {
                    type: "button",
                    className: "sx__button sx__date-picker__month-view-header__month-year",
                    onClick: (event)=>handleOpenYearsView(event),
                    children: selectedDateMonthName + ' ' + datePickerYear
                }),
                (0, _jsxRuntime.jsx)(Chevron, {
                    direction: 'next',
                    onClick: ()=>setNextMonth(),
                    buttonText: $app.translate('Next month')
                })
            ]
        })
    });
}
function DayNames() {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const aWeek = $app.timeUnitsImpl.getWeekFor($app.datePickerState.datePickerDate.value);
    const dayNames = getOneLetterOrShortDayNames(aWeek, $app.config.locale.value);
    return (0, _jsxRuntime.jsx)("div", {
        className: "sx__date-picker__day-names",
        children: dayNames.map((dayName)=>(0, _jsxRuntime.jsx)("span", {
                "data-testid": "day-name",
                className: "sx__date-picker__day-name",
                children: dayName
            }))
    });
}
const isToday = (date, timezone)=>{
    const today = Temporal.Now.zonedDateTimeISO(timezone);
    return date.day === today.day && date.month === today.month && date.year === today.year;
};
const isSameMonth = (date1, date2)=>{
    return date1.month === date2.month && date1.year === date2.year;
};
const isSameDay = (date1, date2)=>{
    return date1.day === date2.day && date1.month === date2.month && date1.year === date2.year;
};
/**
 * Origin of SVG: https://www.svgrepo.com/svg/506771/time
 * License: PD License
 * Author Salah Elimam
 * Author website: https://www.figma.com/@salahelimam
 * */ function TimeIcon({ strokeColor }) {
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("svg", {
            className: "sx__event-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_bgCarrier",
                    "stroke-width": "0"
                }),
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_tracerCarrier",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round"
                }),
                (0, _jsxRuntime.jsxs)("g", {
                    id: "SVGRepo_iconCarrier",
                    children: [
                        (0, _jsxRuntime.jsx)("path", {
                            d: "M12 8V12L15 15",
                            stroke: strokeColor,
                            "stroke-width": "2",
                            "stroke-linecap": "round"
                        }),
                        (0, _jsxRuntime.jsx)("circle", {
                            cx: "12",
                            cy: "12",
                            r: "9",
                            stroke: strokeColor,
                            "stroke-width": "2"
                        })
                    ]
                })
            ]
        })
    });
}
/**
 * Origin of SVG: https://www.svgrepo.com/svg/506772/user
 * License: PD License
 * Author Salah Elimam
 * Author website: https://www.figma.com/@salahelimam
 * */ function UserIcon({ strokeColor }) {
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("svg", {
            className: "sx__event-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_bgCarrier",
                    "stroke-width": "0"
                }),
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_tracerCarrier",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round"
                }),
                (0, _jsxRuntime.jsxs)("g", {
                    id: "SVGRepo_iconCarrier",
                    children: [
                        (0, _jsxRuntime.jsx)("path", {
                            d: "M15 7C15 8.65685 13.6569 10 12 10C10.3431 10 9 8.65685 9 7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7Z",
                            stroke: strokeColor,
                            "stroke-width": "2"
                        }),
                        (0, _jsxRuntime.jsx)("path", {
                            d: "M5 19.5C5 15.9101 7.91015 13 11.5 13H12.5C16.0899 13 19 15.9101 19 19.5V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V19.5Z",
                            stroke: strokeColor,
                            "stroke-width": "2"
                        })
                    ]
                })
            ]
        })
    });
}
/**
 * Origin of SVG: https://www.svgrepo.com/svg/489502/location-pin
 * License: PD License
 * Author: Dariush Habibpour
 * Author website: https://redl.ink/dariush/links?ref=svgrepo.com
 * */ function LocationPinIcon({ strokeColor }) {
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("svg", {
            className: "sx__event-icon",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_bgCarrier",
                    "stroke-width": "0"
                }),
                (0, _jsxRuntime.jsx)("g", {
                    id: "SVGRepo_tracerCarrier",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round"
                }),
                (0, _jsxRuntime.jsxs)("g", {
                    id: "SVGRepo_iconCarrier",
                    children: [
                        (0, _jsxRuntime.jsxs)("g", {
                            "clip-path": "url(#clip0_429_11046)",
                            children: [
                                (0, _jsxRuntime.jsx)("rect", {
                                    x: "12",
                                    y: "11",
                                    width: "0.01",
                                    height: "0.01",
                                    stroke: strokeColor,
                                    "stroke-width": "2",
                                    "stroke-linejoin": "round"
                                }),
                                (0, _jsxRuntime.jsx)("path", {
                                    d: "M12 22L17.5 16.5C20.5376 13.4624 20.5376 8.53757 17.5 5.5C14.4624 2.46244 9.53757 2.46244 6.5 5.5C3.46244 8.53757 3.46244 13.4624 6.5 16.5L12 22Z",
                                    stroke: strokeColor,
                                    "stroke-width": "2",
                                    "stroke-linejoin": "round"
                                })
                            ]
                        }),
                        (0, _jsxRuntime.jsx)("defs", {
                            children: (0, _jsxRuntime.jsx)("clipPath", {
                                id: "clip0_429_11046",
                                children: (0, _jsxRuntime.jsx)("rect", {
                                    width: "24",
                                    height: "24",
                                    fill: "white"
                                })
                            })
                        })
                    ]
                })
            ]
        })
    });
}
class InvalidTimeStringError extends Error {
    constructor(timeString){
        super(`Invalid time string: ${timeString}`);
    }
}
// regex for strings between 00:00 and 23:59
const timeStringRegex = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]/;
const minuteTimePointMultiplier = 1.6666666666666667; // 100 / 60
const timePointsFromString = (timeString)=>{
    if (!timeStringRegex.test(timeString) && timeString !== '24:00') throw new InvalidTimeStringError(timeString);
    const [hoursInt, minutesInt] = timeString.split(':').map((time)=>parseInt(time, 10));
    let minutePoints = (minutesInt * minuteTimePointMultiplier).toString();
    if (minutePoints.split('.')[0].length < 2) minutePoints = `0${minutePoints}`;
    return Number(hoursInt + minutePoints);
};
const timeStringFromTimePoints = (timePoints)=>{
    const hours = Math.floor(timePoints / 100);
    const minutes = Math.round(timePoints % 100 / minuteTimePointMultiplier);
    return `${doubleDigit(hours)}:${doubleDigit(minutes)}`;
};
const addTimePointsToDateTime = (dateTime, pointsToAdd)=>{
    const minutesToAdd = Math.round(pointsToAdd / minuteTimePointMultiplier);
    const newDateTime = dateTime.add({
        minutes: minutesToAdd
    });
    return newDateTime;
};
const dateFromDateTime = (dateTime)=>{
    return dateTime.slice(0, 10);
};
const timeFromDateTime = (dateTime)=>{
    return dateTime.slice(11);
};
var WeekDay;
(function(WeekDay) {
    WeekDay[WeekDay["MONDAY"] = 1] = "MONDAY";
    WeekDay[WeekDay["TUESDAY"] = 2] = "TUESDAY";
    WeekDay[WeekDay["WEDNESDAY"] = 3] = "WEDNESDAY";
    WeekDay[WeekDay["THURSDAY"] = 4] = "THURSDAY";
    WeekDay[WeekDay["FRIDAY"] = 5] = "FRIDAY";
    WeekDay[WeekDay["SATURDAY"] = 6] = "SATURDAY";
    WeekDay[WeekDay["SUNDAY"] = 7] = "SUNDAY";
})(WeekDay || (WeekDay = {}));
const DEFAULT_LOCALE = 'en-US';
const DEFAULT_FIRST_DAY_OF_WEEK = WeekDay.MONDAY;
const DEFAULT_EVENT_COLOR_NAME = 'primary';
class CalendarEventImpl {
    constructor(_config, id, _start, _end, title, people, location, description, calendarId, _options, _customContent = {}, _foreignProperties = {}, resourceId){
        Object.defineProperty(this, "_config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _config
        });
        Object.defineProperty(this, "id", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: id
        });
        Object.defineProperty(this, "_start", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _start
        });
        Object.defineProperty(this, "_end", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _end
        });
        Object.defineProperty(this, "title", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: title
        });
        Object.defineProperty(this, "people", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: people
        });
        Object.defineProperty(this, "location", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: location
        });
        Object.defineProperty(this, "description", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: description
        });
        Object.defineProperty(this, "calendarId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: calendarId
        });
        Object.defineProperty(this, "_options", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _options
        });
        Object.defineProperty(this, "_customContent", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _customContent
        });
        Object.defineProperty(this, "_foreignProperties", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _foreignProperties
        });
        Object.defineProperty(this, "resourceId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: resourceId
        });
        Object.defineProperty(this, "_previousConcurrentEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_totalConcurrentEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_maxConcurrentEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_nDaysInGrid", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_createdAt", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_originalTimezone", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_eventFragments", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        this._originalTimezone = this._start instanceof Temporal.ZonedDateTime ? this._start.timeZoneId : undefined;
    }
    get start() {
        if (this._start instanceof Temporal.PlainDate) return this._start;
        return this._start.withTimeZone(this._config.timezone.value);
    }
    set start(value) {
        this._start = value instanceof Temporal.ZonedDateTime ? value.withTimeZone(this._originalTimezone) : value;
    }
    get end() {
        if (this._end instanceof Temporal.PlainDate) return this._end;
        return this._end.withTimeZone(this._config.timezone.value);
    }
    set end(value) {
        this._end = value instanceof Temporal.ZonedDateTime ? value.withTimeZone(this._originalTimezone) : value;
    }
    get _isSingleDayTimed() {
        if (this.start instanceof Temporal.PlainDate || this.end instanceof Temporal.PlainDate) return false;
        const localStartDate = dateFromDateTime(this.start.toString());
        const localEndDate = dateFromDateTime(this.end.toString());
        return localStartDate === localEndDate;
    }
    get _isSingleDayFullDay() {
        const startDate = dateFromDateTime(this.start.toString());
        const endDate = dateFromDateTime(this.end.toString());
        return startDate === endDate && this.start instanceof Temporal.PlainDate && this.end instanceof Temporal.PlainDate;
    }
    get _isMultiDayTimed() {
        if (this.start instanceof Temporal.PlainDate || this.end instanceof Temporal.PlainDate) return false;
        const startDate = dateFromDateTime(this.start.toString());
        const endDate = dateFromDateTime(this.end.toString());
        return startDate !== endDate;
    }
    get _isMultiDayFullDay() {
        const startDate = dateFromDateTime(this.start.toString());
        const endDate = dateFromDateTime(this.end.toString());
        return this.start instanceof Temporal.PlainDate && this.end instanceof Temporal.PlainDate && startDate !== endDate;
    }
    get _isSingleHybridDayTimed() {
        if (!this._config.isHybridDay) return false;
        if (this.start instanceof Temporal.PlainDate || this.end instanceof Temporal.PlainDate) return false;
        const startDate = dateFromDateTime(this.start.toString());
        const endDate = dateFromDateTime(this.end.toString());
        const endDateMinusOneDay = toDateString$1(Temporal.PlainDate.from(endDate).subtract({
            days: 1
        }));
        if (startDate !== endDate && startDate !== endDateMinusOneDay) return false;
        const dayBoundaries = this._config.dayBoundaries.value;
        const eventStartTimePoints = timePointsFromString(timeFromDateTime(this.start.toString()));
        const eventEndTimePoints = timePointsFromString(timeFromDateTime(this.end.toString()));
        const eventIsFullyInFirstDayOfBoundary = eventEndTimePoints > eventStartTimePoints && startDate === endDate;
        return eventStartTimePoints >= dayBoundaries.start && (eventEndTimePoints <= dayBoundaries.end || eventIsFullyInFirstDayOfBoundary) || eventStartTimePoints < dayBoundaries.end && eventEndTimePoints <= dayBoundaries.end;
    }
    get _color() {
        if (this.calendarId && this._config.calendars.value && this.calendarId in this._config.calendars.value) return this._config.calendars.value[this.calendarId].colorName;
        return DEFAULT_EVENT_COLOR_NAME;
    }
    _getForeignProperties() {
        return this._foreignProperties;
    }
    _getExternalEvent() {
        return {
            id: this.id,
            start: this._start,
            end: this._end,
            title: this.title,
            people: this.people,
            location: this.location,
            description: this.description,
            calendarId: this.calendarId,
            resourceId: this.resourceId,
            _options: this._options,
            ...this._getForeignProperties()
        };
    }
}
class CalendarEventBuilder {
    constructor(_config, id, start, end){
        Object.defineProperty(this, "_config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _config
        });
        Object.defineProperty(this, "id", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: id
        });
        Object.defineProperty(this, "start", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: start
        });
        Object.defineProperty(this, "end", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: end
        });
        Object.defineProperty(this, "people", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "location", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "description", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "title", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendarId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "resourceId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_foreignProperties", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "_options", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: undefined
        });
        Object.defineProperty(this, "_customContent", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
    }
    build() {
        return new CalendarEventImpl(this._config, this.id, this.start, this.end, this.title, this.people, this.location, this.description, this.calendarId, this._options, this._customContent, this._foreignProperties, this.resourceId);
    }
    withTitle(title) {
        this.title = title;
        return this;
    }
    withPeople(people) {
        this.people = people;
        return this;
    }
    withLocation(location) {
        this.location = location;
        return this;
    }
    withDescription(description) {
        this.description = description;
        return this;
    }
    withForeignProperties(foreignProperties) {
        this._foreignProperties = foreignProperties;
        return this;
    }
    withCalendarId(calendarId) {
        this.calendarId = calendarId;
        return this;
    }
    withOptions(options) {
        this._options = options;
        return this;
    }
    withCustomContent(customContent) {
        this._customContent = customContent;
        return this;
    }
    withResourceId(resourceId) {
        this.resourceId = resourceId;
        return this;
    }
}
const deepCloneEvent = (calendarEvent, $app)=>{
    const calendarEventInternal = new CalendarEventBuilder($app.config, calendarEvent.id, calendarEvent._start, calendarEvent._end).withTitle(calendarEvent.title).withPeople(calendarEvent.people).withCalendarId(calendarEvent.calendarId).withForeignProperties(JSON.parse(JSON.stringify(calendarEvent._getForeignProperties()))).withLocation(calendarEvent.location).withDescription(calendarEvent.description).withOptions(calendarEvent._options).withCustomContent(calendarEvent._customContent).build();
    calendarEventInternal._nDaysInGrid = calendarEvent._nDaysInGrid;
    return calendarEventInternal;
};
const getTimeGridEventCopyElementId = (id)=>{
    return 'time-grid-event-copy-' + id;
};
const isUIEventTouchEvent = (event)=>{
    return 'touches' in event && typeof event.touches === 'object';
};
const getEventCoordinates = (uiEvent)=>{
    const actualEvent = isUIEventTouchEvent(uiEvent) ? uiEvent.touches[0] : uiEvent;
    return {
        clientX: actualEvent.clientX,
        clientY: actualEvent.clientY
    };
};
const concatenatePeople = (people)=>{
    return people.reduce((acc, person, index)=>{
        if (index === 0) return person;
        if (index === people.length - 1) return `${acc} & ${person}`;
        return `${acc}, ${person}`;
    }, '');
};
const dateFn = (dateTime, locale)=>{
    return dateTime.toLocaleString(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
};
const getLocalizedDate$1 = dateFn;
const timeFn = (dateTime, locale)=>{
    const dateTimeString = dateTime.toString();
    const { year, month, date, hours, minutes } = toIntegers(dateTimeString);
    return new Date(year, month, date, hours, minutes).toLocaleTimeString(locale, {
        hour: 'numeric',
        minute: 'numeric'
    });
};
const getTimeStamp = (calendarEvent, locale, delimiter = '\u2013')=>{
    var _a, _b, _c, _d;
    const eventTime = {
        start: calendarEvent.start,
        end: calendarEvent.end
    };
    if (calendarEvent._isSingleDayFullDay) return dateFn(eventTime.start, locale);
    if (calendarEvent._isMultiDayFullDay) return `${dateFn(eventTime.start, locale)} ${delimiter} ${dateFn(eventTime.end, locale)}`;
    if (calendarEvent._isSingleDayTimed && ((_a = eventTime.start) === null || _a === void 0 ? void 0 : _a.toString()) !== ((_b = eventTime.end) === null || _b === void 0 ? void 0 : _b.toString())) return `${dateFn(eventTime.start, locale)} <span aria-hidden="true">\u{22C5}</span> ${timeFn(eventTime.start, locale)} ${delimiter} ${timeFn(eventTime.end, locale)}`;
    if (calendarEvent._isSingleDayTimed && ((_c = calendarEvent.start) === null || _c === void 0 ? void 0 : _c.toString()) === ((_d = calendarEvent.end) === null || _d === void 0 ? void 0 : _d.toString())) return `${dateFn(eventTime.start, locale)}, ${timeFn(eventTime.start, locale)}`;
    return `${dateFn(eventTime.start, locale)}, ${timeFn(eventTime.start, locale)} ${delimiter} ${dateFn(eventTime.end, locale)}, ${timeFn(eventTime.end, locale)}`;
};
/**
 * Push a task to the end of the current call stack
 * */ const nextTick = (cb)=>{
    setTimeout(()=>{
        cb();
    });
};
const focusModal = ($app)=>{
    const calendarWrapper = $app.elements.calendarWrapper;
    if (!(calendarWrapper instanceof HTMLElement)) return;
    const eventModal = calendarWrapper.querySelector('.sx__event-modal');
    if (!(eventModal instanceof HTMLElement)) return;
    setTimeout(()=>{
        eventModal.focus();
    }, 100);
};
const invokeOnEventClickCallback = ($app, calendarEvent, e)=>{
    if ($app.config.callbacks.onEventClick) $app.config.callbacks.onEventClick(calendarEvent._getExternalEvent(), e);
};
const invokeOnEventDoubleClickCallback = ($app, calendarEvent, e)=>{
    if ($app.config.callbacks.onDoubleClickEvent) $app.config.callbacks.onDoubleClickEvent(calendarEvent._getExternalEvent(), e);
};
const timePointToPercentage = (timePointsInDay, dayBoundaries, timePoint)=>{
    if (timePoint < dayBoundaries.start) {
        const firstDayTimePoints = 2400 - dayBoundaries.start;
        return (timePoint + firstDayTimePoints) / timePointsInDay * 100;
    }
    return (timePoint - dayBoundaries.start) / timePointsInDay * 100;
};
const getYCoordinateInTimeGrid = (dateTime, dayBoundaries, pointsPerDay)=>{
    return timePointToPercentage(pointsPerDay, dayBoundaries, timePointsFromString(timeFromDateTime(dateTime.toString())));
};
var PluginName;
(function(PluginName) {
    PluginName["DragAndDrop"] = "dragAndDrop";
    PluginName["EventModal"] = "eventModal";
    PluginName["ScrollController"] = "scrollController";
    PluginName["EventRecurrence"] = "eventRecurrence";
    PluginName["Resize"] = "resize";
    PluginName["CalendarControls"] = "calendarControls";
    PluginName["CurrentTime"] = "currentTime";
})(PluginName || (PluginName = {}));
const AppContext = (0, _preact.createContext)({});
class PreactView {
    constructor(config){
        Object.defineProperty(this, "randomId", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: randomStringId()
        });
        Object.defineProperty(this, "name", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "label", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "Component", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "setDateRange", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "hasSmallScreenCompat", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "hasWideScreenCompat", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "backwardForwardFn", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "backwardForwardUnits", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.name = config.name;
        this.label = config.label;
        this.Component = config.Component;
        this.setDateRange = config.setDateRange;
        this.hasSmallScreenCompat = config.hasSmallScreenCompat;
        this.hasWideScreenCompat = config.hasWideScreenCompat;
        this.backwardForwardFn = config.backwardForwardFn;
        this.backwardForwardUnits = config.backwardForwardUnits;
    }
    render(onElement, $app) {
        (0, _preact.render)((0, _preact.createElement)(this.Component, {
            $app,
            id: this.randomId
        }), onElement);
    }
    destroy() {
        const el = document.getElementById(this.randomId);
        if (el) el.remove();
    }
}
const createPreactView = (config)=>{
    return new PreactView(config);
};
function MonthViewWeek({ week }) {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const weekDays = week.map((day)=>{
        const classes = [
            'sx__date-picker__day'
        ];
        if (isToday(day, $app.config.timezone.value)) classes.push('sx__date-picker__day--today');
        if (isSameDay(day, $app.datePickerState.selectedDate.value)) classes.push('sx__date-picker__day--selected');
        if (!isSameMonth(day, $app.datePickerState.datePickerDate.value)) classes.push('is-leading-or-trailing');
        return {
            day: day.toPlainDate(),
            classes
        };
    });
    const isDateSelectable = (date)=>{
        return date.toString() >= $app.config.min.toString() && date.toString() <= $app.config.max.toString();
    };
    const selectDate = (date)=>{
        $app.datePickerState.selectedDate.value = date;
        $app.datePickerState.close();
    };
    const hasFocus = (weekDay)=>isSameDay(weekDay.day, $app.datePickerState.datePickerDate.value);
    const handleKeyDown = (event)=>{
        if (event.key === 'Enter') {
            $app.datePickerState.selectedDate.value = $app.datePickerState.datePickerDate.value;
            $app.datePickerState.close();
            return;
        }
        const keyMapDaysToAdd = new Map([
            [
                'ArrowDown',
                7
            ],
            [
                'ArrowUp',
                -7
            ],
            [
                'ArrowLeft',
                -1
            ],
            [
                'ArrowRight',
                1
            ]
        ]);
        $app.datePickerState.datePickerDate.value = addDays($app.datePickerState.datePickerDate.value, keyMapDaysToAdd.get(event.key) || 0);
    };
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            "data-testid": DATE_PICKER_WEEK,
            className: "sx__date-picker__week",
            children: weekDays.map((weekDay)=>(0, _jsxRuntime.jsx)("button", {
                    type: "button",
                    tabIndex: hasFocus(weekDay) ? 0 : -1,
                    disabled: !isDateSelectable(weekDay.day),
                    "aria-label": getLocalizedDate$1($app.datePickerState.datePickerDate.value, $app.config.locale.value),
                    className: `sx__button ${weekDay.classes.join(' ')}`,
                    "data-focus": hasFocus(weekDay) ? 'true' : undefined,
                    onClick: ()=>selectDate(weekDay.day),
                    onKeyDown: handleKeyDown,
                    children: weekDay.day.day
                }))
        })
    });
}
function MonthView({ seatYearsView }) {
    const elementId = randomStringId();
    const $app = (0, _hooks.useContext)(AppContext$1);
    const [month, setMonth] = (0, _hooks.useState)([]);
    const renderMonth = ()=>{
        const newDatePickerDate = $app.datePickerState.datePickerDate.value;
        setMonth($app.timeUnitsImpl.getMonthWithTrailingAndLeadingDays(newDatePickerDate.year, newDatePickerDate.month));
    };
    (0, _hooks.useEffect)(()=>{
        renderMonth();
    }, [
        $app.datePickerState.datePickerDate.value
    ]);
    (0, _hooks.useEffect)(()=>{
        const observer = new MutationObserver((mutations)=>{
            mutations.forEach((mutation)=>{
                const mutatedElement = mutation.target;
                if (mutatedElement.dataset.focus === 'true') mutatedElement.focus();
            });
        });
        const monthViewElement = document.getElementById(elementId);
        observer.observe(monthViewElement, {
            childList: true,
            subtree: true,
            attributes: true
        });
        return ()=>observer.disconnect();
    }, []);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("div", {
            id: elementId,
            "data-testid": MONTH_VIEW,
            className: "sx__date-picker__month-view",
            children: [
                (0, _jsxRuntime.jsx)(MonthViewHeader, {
                    setYearsView: seatYearsView
                }),
                (0, _jsxRuntime.jsx)(DayNames, {}),
                month.map((week)=>(0, _jsxRuntime.jsx)(MonthViewWeek, {
                        week: week
                    }))
            ]
        })
    });
}
function YearsViewAccordion({ year, setYearAndMonth, isExpanded, expand }) {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const yearWithDates = $app.timeUnitsImpl.getMonthsFor(year);
    const handleClickOnMonth = (event, month)=>{
        event.stopPropagation();
        setYearAndMonth(year, month.month);
    };
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("li", {
            className: isExpanded ? 'sx__is-expanded' : '',
            children: [
                (0, _jsxRuntime.jsx)("button", {
                    type: "button",
                    className: "sx__button sx__date-picker__years-accordion__expand-button sx__ripple--wide",
                    onClick: ()=>expand(year),
                    children: year
                }),
                isExpanded && (0, _jsxRuntime.jsx)("div", {
                    className: "sx__date-picker__years-view-accordion__panel",
                    children: yearWithDates.map((month)=>(0, _jsxRuntime.jsx)("button", {
                            type: "button",
                            className: "sx__button sx__date-picker__years-view-accordion__month",
                            onClick: (event)=>handleClickOnMonth(event, month),
                            children: toLocalizedMonth(month, $app.config.locale.value)
                        }))
                })
            ]
        })
    });
}
function YearsView({ setMonthView }) {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const minYear = $app.config.min.year;
    const maxYear = $app.config.max.year;
    const years = Array.from({
        length: maxYear - minYear + 1
    }, (_, i)=>minYear + i);
    const selectedYear = $app.datePickerState.selectedDate.value.year;
    const [expandedYear, setExpandedYear] = (0, _hooks.useState)(selectedYear);
    const setNewDatePickerDate = (year, month)=>{
        $app.datePickerState.datePickerDate.value = Temporal.PlainDate.from({
            year,
            month,
            day: 1
        });
        setMonthView();
    };
    (0, _hooks.useEffect)(()=>{
        var _a;
        const initiallyExpandedYear = (_a = document.querySelector('.sx__date-picker__years-view')) === null || _a === void 0 ? void 0 : _a.querySelector('.sx__is-expanded');
        if (!initiallyExpandedYear) return;
        initiallyExpandedYear.scrollIntoView({
            block: 'center'
        });
    }, []);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("ul", {
            className: "sx__date-picker__years-view",
            "data-testid": YEARS_VIEW,
            children: years.map((year)=>(0, _jsxRuntime.jsx)(YearsViewAccordion, {
                    year: year,
                    setYearAndMonth: (year, month)=>setNewDatePickerDate(year, month),
                    isExpanded: expandedYear === year,
                    expand: (year)=>setExpandedYear(year)
                }))
        })
    });
}
const isScrollable = (el)=>{
    if (el) {
        const hasScrollableContent = el.scrollHeight > el.clientHeight;
        const overflowYStyle = window.getComputedStyle(el).overflowY;
        const isOverflowHidden = overflowYStyle.indexOf('hidden') !== -1;
        return hasScrollableContent && !isOverflowHidden;
    }
    return true;
};
const getScrollableParents = (el, acc = [])=>{
    if (!el || el === document.body || el.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
        acc.push(window);
        return acc;
    }
    if (isScrollable(el)) acc.push(el);
    return getScrollableParents(el.assignedSlot ? el.assignedSlot.parentNode : el.parentNode, acc);
};
const POPUP_CLASS_NAME = 'sx__date-picker-popup';
function AppPopup({ wrapperEl }) {
    const $app = (0, _hooks.useContext)(AppContext$1);
    const [datePickerView, setDatePickerView] = (0, _hooks.useState)(DatePickerView.MONTH_DAYS);
    const classList = (0, _hooks.useMemo)(()=>{
        const returnValue = [
            POPUP_CLASS_NAME,
            $app.datePickerState.isDark.value ? 'is-dark' : '',
            $app.config.teleportTo ? 'is-teleported' : ''
        ];
        if ($app.config.placement && !$app.config.teleportTo && wrapperEl) {
            const placement = $app.config.placement instanceof Function ? $app.config.placement(wrapperEl) : $app.config.placement;
            returnValue.push(placement);
        }
        return returnValue;
    }, [
        $app.datePickerState.isDark.value,
        $app.config.placement,
        $app.config.teleportTo
    ]);
    const clickOutsideListener = (event)=>{
        const target = event.target;
        if (!target.closest(`.${POPUP_CLASS_NAME}`)) $app.datePickerState.close();
    };
    const escapeKeyListener = (e)=>{
        if (e.key === 'Escape') {
            if ($app.config.listeners.onEscapeKeyDown) $app.config.listeners.onEscapeKeyDown($app);
            else $app.datePickerState.close();
        }
    };
    (0, _hooks.useEffect)(()=>{
        document.addEventListener('click', clickOutsideListener);
        document.addEventListener('keydown', escapeKeyListener);
        return ()=>{
            document.removeEventListener('click', clickOutsideListener);
            document.removeEventListener('keydown', escapeKeyListener);
        };
    }, []);
    const remSize = Number(getComputedStyle(document.documentElement).fontSize.split('px')[0]);
    const popupHeight = 362;
    const popupWidth = 332;
    const getFixedPositionStyles = ()=>{
        const inputWrapperEl = $app.datePickerState.inputWrapperElement.value;
        const inputRect = inputWrapperEl === null || inputWrapperEl === void 0 ? void 0 : inputWrapperEl.getBoundingClientRect();
        if (inputWrapperEl === undefined || !(inputRect instanceof DOMRect)) return undefined;
        const resolvedPlacement = typeof $app.config.placement === 'function' ? wrapperEl ? $app.config.placement(wrapperEl) : 'bottom-end' : $app.config.placement;
        if (!resolvedPlacement) return undefined;
        return {
            top: resolvedPlacement.includes('bottom') ? inputRect.height + inputRect.y + 1 // 1px border
             : inputRect.y - remSize - popupHeight,
            left: resolvedPlacement.includes('start') ? inputRect.x : inputRect.x + inputRect.width - popupWidth,
            width: popupWidth,
            position: 'fixed'
        };
    };
    const [fixedPositionStyle, setFixedPositionStyle] = (0, _hooks.useState)(getFixedPositionStyles());
    (0, _hooks.useEffect)(()=>{
        const inputWrapper = $app.datePickerState.inputWrapperElement.value;
        if (inputWrapper === undefined) return;
        const scrollableParents = getScrollableParents(inputWrapper);
        const scrollListener = ()=>setFixedPositionStyle(getFixedPositionStyles());
        scrollableParents.forEach((parent)=>parent.addEventListener('scroll', scrollListener));
        return ()=>scrollableParents.forEach((parent)=>parent.removeEventListener('scroll', scrollListener));
    }, []);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            style: $app.config.teleportTo ? fixedPositionStyle : undefined,
            "data-testid": "date-picker-popup",
            className: classList.join(' '),
            children: datePickerView === DatePickerView.MONTH_DAYS ? (0, _jsxRuntime.jsx)(MonthView, {
                seatYearsView: ()=>setDatePickerView(DatePickerView.YEARS)
            }) : (0, _jsxRuntime.jsx)(YearsView, {
                setMonthView: ()=>setDatePickerView(DatePickerView.MONTH_DAYS)
            })
        })
    });
}
function AppWrapper({ $app }) {
    const initialClassList = [
        'sx__date-picker-wrapper'
    ];
    const [classList, setClassList] = (0, _hooks.useState)(initialClassList);
    const elementRef = (0, _compat.useRef)(null);
    (0, _hooks.useEffect)(()=>{
        if (elementRef && elementRef.current instanceof HTMLDivElement) $app.elements = {
            DatePickerWrapper: elementRef.current
        };
    }, []);
    (0, _hooks.useEffect)(()=>{
        var _a;
        const list = [
            ...initialClassList
        ];
        if ($app.datePickerState.isDark.value) list.push('is-dark');
        if ((_a = $app.config.style) === null || _a === void 0 ? void 0 : _a.fullWidth) list.push('has-full-width');
        if ($app.datePickerState.isDisabled.value) list.push('is-disabled');
        setClassList(list);
    }, [
        $app.datePickerState.isDark.value,
        $app.datePickerState.isDisabled.value
    ]);
    let appPopupJSX = (0, _jsxRuntime.jsx)(AppPopup, {
        wrapperEl: elementRef.current
    });
    if ($app.config.teleportTo) appPopupJSX = (0, _compat.createPortal)(appPopupJSX, $app.config.teleportTo);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            ref: elementRef,
            className: classList.join(' '),
            children: (0, _jsxRuntime.jsxs)(AppContext$1.Provider, {
                value: $app,
                children: [
                    (0, _jsxRuntime.jsx)(AppInput, {}),
                    $app.datePickerState.isOpen.value && appPopupJSX
                ]
            })
        })
    });
}
class DatePickerAppSingletonImpl {
    constructor(datePickerState, config, timeUnitsImpl, translate, elements = {}){
        Object.defineProperty(this, "datePickerState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: datePickerState
        });
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: config
        });
        Object.defineProperty(this, "timeUnitsImpl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: timeUnitsImpl
        });
        Object.defineProperty(this, "translate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: translate
        });
        Object.defineProperty(this, "elements", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: elements
        });
    }
}
class DatePickerAppSingletonBuilder {
    constructor(){
        Object.defineProperty(this, "datePickerState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timeUnitsImpl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "translate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
    }
    build() {
        return new DatePickerAppSingletonImpl(this.datePickerState, this.config, this.timeUnitsImpl, this.translate);
    }
    withDatePickerState(datePickerState) {
        this.datePickerState = datePickerState;
        return this;
    }
    withConfig(config) {
        this.config = config;
        return this;
    }
    withTimeUnitsImpl(timeUnitsImpl) {
        this.timeUnitsImpl = timeUnitsImpl;
        return this;
    }
    withTranslate(translate) {
        this.translate = translate;
        return this;
    }
}
// This enum is used to represent names of all internally built views of the calendar
var InternalViewName;
(function(InternalViewName) {
    InternalViewName["Day"] = "day";
    InternalViewName["Week"] = "week";
    InternalViewName["MonthGrid"] = "month-grid";
    InternalViewName["MonthAgenda"] = "month-agenda";
    InternalViewName["WeekAgenda"] = "week-agenda";
    InternalViewName["List"] = "list";
})(InternalViewName || (InternalViewName = {}));
const getLocaleStringMonthArgs = ($app)=>{
    return [
        $app.config.locale.value,
        {
            month: 'long'
        }
    ];
};
const getLocaleStringYearArgs = ($app)=>{
    return [
        $app.config.locale.value,
        {
            year: 'numeric'
        }
    ];
};
const getMonthAndYearForDateRange = ($app, rangeStart, rangeEnd)=>{
    const startDateMonth = rangeStart.toLocaleString(...getLocaleStringMonthArgs($app));
    const startDateYear = rangeStart.toLocaleString(...getLocaleStringYearArgs($app));
    const endDateMonth = rangeEnd.toLocaleString(...getLocaleStringMonthArgs($app));
    const endDateYear = rangeEnd.toLocaleString(...getLocaleStringYearArgs($app));
    if (startDateMonth === endDateMonth && startDateYear === endDateYear) return `${startDateMonth} ${startDateYear}`;
    else if (startDateMonth !== endDateMonth && startDateYear === endDateYear) return `${startDateMonth} \u{2013} ${endDateMonth} ${startDateYear}`;
    return `${startDateMonth} ${startDateYear} \u{2013} ${endDateMonth} ${endDateYear}`;
};
const getMonthAndYearForSelectedDate = ($app)=>{
    const dateMonth = $app.datePickerState.selectedDate.value.toLocaleString(...getLocaleStringMonthArgs($app));
    const dateYear = $app.datePickerState.selectedDate.value.toLocaleString(...getLocaleStringYearArgs($app));
    return `${dateMonth} ${dateYear}`;
};
function RangeHeading() {
    const $app = (0, _hooks.useContext)(AppContext);
    const [currentHeading, setCurrentHeading] = (0, _hooks.useState)('');
    (0, _signals.useSignalEffect)(()=>{
        if ($app.calendarState.view.value === InternalViewName.Week || $app.calendarState.view.value === InternalViewName.WeekAgenda) setCurrentHeading(getMonthAndYearForDateRange($app, $app.calendarState.range.value.start, $app.calendarState.range.value.end));
        if ($app.calendarState.view.value === InternalViewName.MonthGrid || $app.calendarState.view.value === InternalViewName.Day || $app.calendarState.view.value === InternalViewName.MonthAgenda) setCurrentHeading(getMonthAndYearForSelectedDate($app));
    });
    return (0, _jsxRuntime.jsx)("span", {
        className: 'sx__range-heading',
        children: currentHeading
    });
}
function TodayButton() {
    const $app = (0, _hooks.useContext)(AppContext);
    const setToday = ()=>{
        $app.datePickerState.selectedDate.value = Temporal.PlainDate.from(Temporal.Now.plainDateISO($app.config.timezone.value));
    };
    return (0, _jsxRuntime.jsx)("button", {
        type: "button",
        className: 'sx__button sx__today-button sx__ripple',
        onClick: setToday,
        children: $app.translate('Today')
    });
}
function ViewSelection() {
    const $app = (0, _hooks.useContext)(AppContext);
    const viewSelectId = randomStringId();
    const viewLabelId = randomStringId();
    const [availableViews, setAvailableViews] = (0, _hooks.useState)([]);
    (0, _signals.useSignalEffect)(()=>{
        if ($app.calendarState.isCalendarSmall.value) setAvailableViews($app.config.views.value.filter((view)=>view.hasSmallScreenCompat));
        else setAvailableViews($app.config.views.value.filter((view)=>view.hasWideScreenCompat));
    });
    // Get initial selected view label to prevent layout shift
    const getInitialSelectedViewLabel = ()=>{
        const selectedView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
        return selectedView ? $app.translate(selectedView.label) : '';
    };
    const [selectedViewLabel, setSelectedViewLabel] = (0, _hooks.useState)(getInitialSelectedViewLabel());
    (0, _signals.useSignalEffect)(()=>{
        const selectedView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
        if (!selectedView) return;
        setSelectedViewLabel($app.translate(selectedView.label));
    });
    const [isOpen, setIsOpen] = (0, _hooks.useState)(false);
    const clickOutsideListener = (event)=>{
        const target = event.target;
        if (target instanceof HTMLElement && !target.closest('.sx__view-selection')) setIsOpen(false);
    };
    (0, _hooks.useEffect)(()=>{
        document.addEventListener('click', clickOutsideListener);
        return ()=>document.removeEventListener('click', clickOutsideListener);
    }, []);
    const handleClickOnSelectionItem = (viewName)=>{
        setIsOpen(false);
        $app.calendarState.setView(viewName, $app.datePickerState.selectedDate.value);
    };
    const [viewSelectionItems, setViewSelectionItems] = (0, _hooks.useState)();
    const [focusedViewIndex, setFocusedViewIndex] = (0, _hooks.useState)(0);
    const handleSelectedViewKeyDown = (keyboardEvent)=>{
        if (isKeyEnterOrSpace(keyboardEvent)) {
            keyboardEvent.preventDefault();
            setIsOpen(!isOpen);
        }
        setTimeout(()=>{
            var _a;
            const allOptions = (_a = $app.elements.calendarWrapper) === null || _a === void 0 ? void 0 : _a.querySelectorAll('.sx__view-selection-item');
            if (!allOptions) return;
            setViewSelectionItems(allOptions);
            const firstOption = allOptions[0];
            if (firstOption instanceof HTMLElement) {
                setFocusedViewIndex(0);
                firstOption.focus();
            }
        }, 50);
    };
    const navigateUpOrDown = (keyboardEvent, viewName)=>{
        if (!viewSelectionItems) return;
        if (keyboardEvent.key === 'ArrowDown') {
            const nextOption = viewSelectionItems[focusedViewIndex + 1];
            if (nextOption instanceof HTMLElement) {
                setFocusedViewIndex(focusedViewIndex + 1);
                nextOption.focus();
            }
        } else if (keyboardEvent.key === 'ArrowUp') {
            const prevOption = viewSelectionItems[focusedViewIndex - 1];
            if (prevOption instanceof HTMLElement) {
                setFocusedViewIndex(focusedViewIndex - 1);
                prevOption.focus();
            }
        } else if (isKeyEnterOrSpace(keyboardEvent)) handleClickOnSelectionItem(viewName);
    };
    return (0, _jsxRuntime.jsxs)("div", {
        className: `sx__view-selection ${isOpen ? 'is-open' : ''}`,
        children: [
            (0, _jsxRuntime.jsx)("label", {
                for: viewSelectId,
                id: viewLabelId,
                className: "sx__view-selection-label",
                children: $app.translate('View')
            }),
            (0, _jsxRuntime.jsxs)("button", {
                id: viewSelectId,
                type: "button",
                "aria-describedby": viewLabelId,
                "aria-label": $app.translate('Select View'),
                className: "sx__view-selection-selected-item sx__ripple",
                onClick: ()=>setIsOpen(!isOpen),
                onKeyDown: handleSelectedViewKeyDown,
                children: [
                    selectedViewLabel,
                    (0, _jsxRuntime.jsx)("img", {
                        className: "sx__view-selection-chevron",
                        src: img,
                        alt: ""
                    })
                ]
            }),
            isOpen && (0, _jsxRuntime.jsx)("ul", {
                "data-testid": "view-selection-items",
                className: "sx__view-selection-items",
                children: availableViews.map((view)=>(0, _jsxRuntime.jsx)("li", {
                        children: (0, _jsxRuntime.jsx)("button", {
                            type: "button",
                            "aria-label": $app.translate('Select View') + ' ' + $app.translate(view.label),
                            tabIndex: -1,
                            onKeyDown: (keyboardEvent)=>navigateUpOrDown(keyboardEvent, view.name),
                            onClick: ()=>handleClickOnSelectionItem(view.name),
                            className: 'sx__view-selection-item' + (view.name === $app.calendarState.view.value ? ' is-selected' : ''),
                            children: $app.translate(view.label)
                        })
                    }, view.name))
            })
        ]
    });
}
function ForwardBackwardNavigation() {
    var _a;
    const $app = (0, _hooks.useContext)(AppContext);
    const navigate = (direction)=>{
        const currentView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
        if (!currentView) return;
        $app.datePickerState.selectedDate.value = currentView.backwardForwardFn($app.datePickerState.selectedDate.value, direction === 'forwards' ? currentView.backwardForwardUnits : -currentView.backwardForwardUnits);
    };
    const [localizedRange, setLocalizedRange] = (0, _hooks.useState)('');
    (0, _signals.useSignalEffect)(()=>{
        setLocalizedRange(`${getLocalizedDate$1($app.calendarState.range.value.start, $app.config.locale.value)} ${$app.translate('to')} ${getLocalizedDate$1($app.calendarState.range.value.end, $app.config.locale.value)}`);
    });
    const [rangeEndMinusOneRange, setRangeEndMinusOneRange] = (0, _hooks.useState)(null);
    const [rangeStartPlusOneRange, setRangeStartPlusOneRange] = (0, _hooks.useState)(null);
    (0, _signals.useSignalEffect)(()=>{
        const selectedView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
        if (!selectedView) return;
        setRangeEndMinusOneRange(selectedView.setDateRange({
            range: $app.calendarState.range,
            calendarConfig: $app.config,
            timeUnitsImpl: $app.timeUnitsImpl,
            date: (()=>{
                const result = selectedView.backwardForwardFn($app.datePickerState.selectedDate.value, -selectedView.backwardForwardUnits);
                return result instanceof Temporal.ZonedDateTime ? result.toPlainDate() : result;
            })()
        }).end);
        setRangeStartPlusOneRange(selectedView.setDateRange({
            range: $app.calendarState.range,
            calendarConfig: $app.config,
            timeUnitsImpl: $app.timeUnitsImpl,
            date: (()=>{
                const result = selectedView.backwardForwardFn($app.datePickerState.selectedDate.value, selectedView.backwardForwardUnits);
                return result instanceof Temporal.ZonedDateTime ? result.toPlainDate() : result;
            })()
        }).start);
    });
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsxs)("div", {
            className: "sx__forward-backward-navigation",
            "aria-label": localizedRange,
            "aria-live": "polite",
            children: [
                (0, _jsxRuntime.jsx)(Chevron, {
                    disabled: !!($app.config.minDate.value && dateFromDateTime((_a = rangeEndMinusOneRange === null || rangeEndMinusOneRange === void 0 ? void 0 : rangeEndMinusOneRange.toString()) !== null && _a !== void 0 ? _a : '') < $app.config.minDate.value.toString()),
                    onClick: ()=>navigate('backwards'),
                    direction: 'previous',
                    buttonText: $app.translate('Previous period')
                }),
                (0, _jsxRuntime.jsx)(Chevron, {
                    disabled: !!($app.config.maxDate.value && rangeStartPlusOneRange && dateFromDateTime(rangeStartPlusOneRange.toString()) > $app.config.maxDate.value.toString()),
                    onClick: ()=>navigate('forwards'),
                    direction: 'next',
                    buttonText: $app.translate('Next period')
                })
            ]
        })
    });
}
/**
 * Get an element in the DOM by their custom component id
 * */ const getElementByCCID = (customComponentId)=>document.querySelector(`[data-ccid="${customComponentId}"]`);
const getEventHeight = (start, end, dayBoundaries, pointsPerDay)=>{
    if (start === end) return timePointToPercentage(pointsPerDay, dayBoundaries, timePointsFromString(timeFromDateTime(addTimePointsToDateTime(end, 50).toString()))) - timePointToPercentage(pointsPerDay, dayBoundaries, timePointsFromString(timeFromDateTime(start.toString())));
    return timePointToPercentage(pointsPerDay, dayBoundaries, timePointsFromString(timeFromDateTime(end.toString()))) - timePointToPercentage(pointsPerDay, dayBoundaries, timePointsFromString(timeFromDateTime(start.toString())));
};
const getInlineStartRule = (calendarEvent, eventWidth)=>{
    if (!calendarEvent._maxConcurrentEvents || calendarEvent._previousConcurrentEvents === undefined) return 0;
    return calendarEvent._previousConcurrentEvents / calendarEvent._maxConcurrentEvents * eventWidth;
};
const getWidthRule = (leftRule, eventWidth, maxConcurrentEvents, eventOverlap)=>{
    if (eventOverlap || !maxConcurrentEvents) return eventWidth - leftRule;
    return eventWidth / maxConcurrentEvents;
};
const getBorderRule = (calendarEvent)=>{
    if (!calendarEvent._previousConcurrentEvents) return 0;
    return '1px solid #fff';
};
function useEventInteractions($app) {
    const [eventCopy, setEventCopy] = (0, _hooks.useState)();
    const updateCopy = (newCopy)=>{
        if (!newCopy) return setEventCopy(undefined);
        setEventCopy(deepCloneEvent(newCopy, $app));
    };
    const [dragStartTimeout, setDragStartTimeout] = (0, _hooks.useState)();
    const createDragStartTimeout = (callback, uiEvent)=>{
        setDragStartTimeout(setTimeout(()=>callback(uiEvent), 150));
    };
    const setClickedEvent = (uiEvent, calendarEvent)=>{
        // For some reason, an event without touches is being triggered on touchend
        if (isUIEventTouchEvent(uiEvent) && uiEvent.touches.length === 0) return;
        if (!$app.config.plugins.eventModal) return;
        const eventTarget = uiEvent.target;
        if (!(eventTarget instanceof HTMLElement)) return;
        const calendarEventElement = eventTarget.classList.contains('sx__event') ? eventTarget : eventTarget.closest('.sx__event');
        if (calendarEventElement instanceof HTMLElement) {
            $app.config.plugins.eventModal.calendarEventElement.value = calendarEventElement;
            $app.config.plugins.eventModal.setCalendarEvent(calendarEvent, calendarEventElement.getBoundingClientRect());
        }
    };
    const setClickedEventIfNotDragging = (calendarEvent, uiEvent)=>{
        if (dragStartTimeout) {
            clearTimeout(dragStartTimeout);
            setClickedEvent(uiEvent, calendarEvent);
        }
        setDragStartTimeout(undefined);
    };
    return {
        eventCopy,
        updateCopy,
        createDragStartTimeout,
        setClickedEventIfNotDragging,
        setClickedEvent
    };
}
const getCCID = (customComponent, isCopy)=>{
    let customComponentId = customComponent ? 'custom-time-grid-event-' + randomStringId() // needs a unique string to support event recurrence
     : undefined;
    if (customComponentId && isCopy) customComponentId += "-copy";
    return customComponentId;
};
const wasEventAddedInLastSecond = (calendarEvent)=>{
    return calendarEvent._createdAt && Date.now() - calendarEvent._createdAt.getTime() < 1000;
};
function TimeGridEvent({ calendarEvent, dayBoundariesDateTime, isCopy, setMouseDown }) {
    var _a, _b, _c, _d, _e;
    const $app = (0, _hooks.useContext)(AppContext);
    const eventRef = (0, _hooks.useRef)(null);
    const [isCompact, setIsCompact] = (0, _hooks.useState)(false);
    const { eventCopy, updateCopy, createDragStartTimeout, setClickedEventIfNotDragging, setClickedEvent } = useEventInteractions($app);
    const localizeArgs = [
        $app.config.locale.value,
        {
            hour: 'numeric',
            minute: 'numeric'
        }
    ];
    const getEventTime = (start, end)=>{
        const localizedStartTime = start.toLocaleString(...localizeArgs);
        if (start === end) return localizedStartTime;
        const localizedEndTime = end.toLocaleString(...localizeArgs);
        return `${localizedStartTime} \u{2013} ${localizedEndTime}`;
    };
    const eventCSSVariables = {
        borderInlineStart: `4px solid var(--sx-color-${calendarEvent._color})`,
        textColor: `var(--sx-color-on-${calendarEvent._color}-container)`,
        backgroundColor: `var(--sx-color-${calendarEvent._color}-container)`,
        iconStroke: `var(--sx-color-on-${calendarEvent._color}-container)`
    };
    const insetInlineStart = getInlineStartRule(calendarEvent, $app.config.weekOptions.value.eventWidth);
    const handleStartDrag = (uiEvent)=>{
        var _a;
        if (isUIEventTouchEvent(uiEvent)) uiEvent.preventDefault();
        if (isCopy) return;
        if (!uiEvent.target) return;
        if (!$app.config.plugins.dragAndDrop) return;
        if ((_a = calendarEvent._options) === null || _a === void 0 ? void 0 : _a.disableDND) return;
        if (realStartIsBeforeDayBoundaryStart) return; // Don't allow dragging events that start before the day boundary; it would require a bunch of adjustments in drag & drop plugin in order to look nice
        const newEventCopy = deepCloneEvent(calendarEvent, $app);
        updateCopy(newEventCopy);
        $app.config.plugins.dragAndDrop.startTimeGridDrag({
            $app,
            eventCoordinates: getEventCoordinates(uiEvent),
            updateCopy,
            eventCopy: newEventCopy
        }, dayBoundariesDateTime);
    };
    const customComponent = $app.config._customComponentFns.timeGridEvent;
    const customComponentId = (0, _hooks.useRef)(getCCID(customComponent, isCopy));
    (0, _hooks.useEffect)(()=>{
        if (!customComponent) return;
        customComponent(getElementByCCID(customComponentId.current), {
            calendarEvent: calendarEvent._getExternalEvent()
        });
        return ()=>{
            var _a, _b;
            (_b = (_a = $app.config)._destroyCustomComponentInstance) === null || _b === void 0 || _b.call(_a, customComponentId.current);
        };
    }, [
        calendarEvent,
        eventCopy
    ]);
    // ResizeObserver to detect when event height changes
    (0, _hooks.useEffect)(()=>{
        if (!eventRef.current) return;
        const checkHeight = ()=>{
            const element = eventRef.current;
            if (!element) return;
            const height = element.offsetHeight;
            const shouldBeCompact = height < 36;
            setIsCompact(shouldBeCompact);
        };
        checkHeight();
        const resizeObserver = new ResizeObserver(checkHeight);
        resizeObserver.observe(eventRef.current);
        return ()=>{
            resizeObserver.disconnect();
        };
    }, [
        calendarEvent,
        eventCopy
    ]);
    const handleOnClick = (e)=>{
        e.stopPropagation();
        invokeOnEventClickCallback($app, calendarEvent, e);
    };
    const handleOnDoubleClick = (e)=>{
        e.stopPropagation();
        invokeOnEventDoubleClickCallback($app, calendarEvent, e);
    };
    const handleKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            setClickedEvent(e, calendarEvent);
            invokeOnEventClickCallback($app, calendarEvent, e);
            nextTick(()=>{
                focusModal($app);
            });
        }
    };
    const startResize = (e)=>{
        setMouseDown(true);
        e.stopPropagation();
        if (isCopy) return;
        if ($app.config.plugins.resize) {
            const eventCopy = deepCloneEvent(calendarEvent, $app);
            updateCopy(eventCopy);
            $app.config.plugins.resize.createTimeGridEventResizer(eventCopy, updateCopy, e, dayBoundariesDateTime);
        }
    };
    const borderRule = getBorderRule(calendarEvent);
    const classNames = [
        'sx__time-grid-event',
        'sx__event'
    ];
    if (wasEventAddedInLastSecond(calendarEvent)) classNames.push('is-event-new');
    if (isCopy) classNames.push('is-event-copy');
    if (!$app.config.weekOptions.value.eventOverlap && calendarEvent._maxConcurrentEvents && calendarEvent._maxConcurrentEvents > 1) classNames.push('is-event-overlap');
    if ((_a = calendarEvent._options) === null || _a === void 0 ? void 0 : _a.additionalClasses) classNames.push(...calendarEvent._options.additionalClasses);
    const handlePointerDown = (e)=>{
        setMouseDown(true);
        createDragStartTimeout(handleStartDrag, e);
    };
    const handlePointerUp = (e)=>{
        nextTick(()=>setMouseDown(false));
        setClickedEventIfNotDragging(calendarEvent, e);
    };
    const hasCustomContent = (_b = calendarEvent._customContent) === null || _b === void 0 ? void 0 : _b.timeGrid;
    const realStartIsBeforeDayBoundaryStart = dayBoundariesDateTime && calendarEvent.start.toString() < dayBoundariesDateTime.start.toString() && calendarEvent.end.toString() >= dayBoundariesDateTime.start.toString();
    const relativeStartWithinDayBoundary = realStartIsBeforeDayBoundaryStart ? dayBoundariesDateTime === null || dayBoundariesDateTime === void 0 ? void 0 : dayBoundariesDateTime.start : calendarEvent.start;
    return (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
        children: [
            (0, _jsxRuntime.jsx)("div", {
                ref: eventRef,
                id: isCopy ? getTimeGridEventCopyElementId(calendarEvent.id) : undefined,
                "data-event-id": calendarEvent.id,
                onClick: handleOnClick,
                onDblClick: handleOnDoubleClick,
                onKeyDown: handleKeyDown,
                onMouseDown: handlePointerDown,
                onMouseUp: handlePointerUp,
                onTouchStart: handlePointerDown,
                onTouchEnd: handlePointerUp,
                className: classNames.join(' '),
                tabIndex: 0,
                role: "button",
                style: {
                    top: `${getYCoordinateInTimeGrid(relativeStartWithinDayBoundary, $app.config.dayBoundaries.value, $app.config.timePointsPerDay)}%`,
                    height: `${getEventHeight(relativeStartWithinDayBoundary, calendarEvent.end, $app.config.dayBoundaries.value, $app.config.timePointsPerDay)}%`,
                    zIndex: (_c = calendarEvent._previousConcurrentEvents) !== null && _c !== void 0 ? _c : 0,
                    insetInlineStart: `${insetInlineStart}%`,
                    width: `${getWidthRule(insetInlineStart, isCopy ? 100 : $app.config.weekOptions.value.eventWidth, calendarEvent._maxConcurrentEvents, $app.config.weekOptions.value.eventOverlap)}%`,
                    backgroundColor: customComponent ? undefined : eventCSSVariables.backgroundColor,
                    color: customComponent ? undefined : eventCSSVariables.textColor,
                    borderTop: borderRule,
                    borderInlineEnd: borderRule,
                    borderBottom: borderRule,
                    borderInlineStart: customComponent ? undefined : eventCSSVariables.borderInlineStart,
                    padding: customComponent ? '0' : undefined
                },
                children: (0, _jsxRuntime.jsxs)("div", {
                    "data-ccid": customComponentId.current,
                    className: "sx__time-grid-event-inner",
                    children: [
                        !customComponent && !hasCustomContent && (0, _jsxRuntime.jsxs)((0, _preact.Fragment), {
                            children: [
                                isCompact && calendarEvent.title && (0, _jsxRuntime.jsxs)("div", {
                                    className: "sx__title-and-time-compact",
                                    children: [
                                        (0, _jsxRuntime.jsx)("div", {
                                            className: "sx__time-grid-event-title",
                                            children: calendarEvent.title
                                        }),
                                        (0, _jsxRuntime.jsx)("div", {
                                            className: "sx__time-grid-event-time",
                                            children: timeFn(calendarEvent.start, $app.config.locale.value)
                                        })
                                    ]
                                }),
                                !isCompact && calendarEvent.title && (0, _jsxRuntime.jsx)("div", {
                                    className: "sx__time-grid-event-title",
                                    children: calendarEvent.title
                                }),
                                (!isCompact || isCompact && !calendarEvent.title) && (0, _jsxRuntime.jsxs)("div", {
                                    className: "sx__time-grid-event-time",
                                    children: [
                                        (0, _jsxRuntime.jsx)(TimeIcon, {
                                            strokeColor: eventCSSVariables.iconStroke
                                        }),
                                        getEventTime(calendarEvent.start, calendarEvent.end)
                                    ]
                                }),
                                calendarEvent.people && calendarEvent.people.length > 0 && (0, _jsxRuntime.jsxs)("div", {
                                    className: "sx__time-grid-event-people",
                                    children: [
                                        (0, _jsxRuntime.jsx)(UserIcon, {
                                            strokeColor: eventCSSVariables.iconStroke
                                        }),
                                        concatenatePeople(calendarEvent.people)
                                    ]
                                }),
                                calendarEvent.location && (0, _jsxRuntime.jsxs)("div", {
                                    className: "sx__time-grid-event-location",
                                    children: [
                                        (0, _jsxRuntime.jsx)(LocationPinIcon, {
                                            strokeColor: eventCSSVariables.iconStroke
                                        }),
                                        calendarEvent.location
                                    ]
                                })
                            ]
                        }),
                        hasCustomContent && (0, _jsxRuntime.jsx)("div", {
                            dangerouslySetInnerHTML: {
                                __html: ((_d = calendarEvent._customContent) === null || _d === void 0 ? void 0 : _d.timeGrid) || ''
                            }
                        }),
                        $app.config.plugins.resize && !((_e = calendarEvent._options) === null || _e === void 0 ? void 0 : _e.disableResize) && (0, _jsxRuntime.jsx)("div", {
                            className: 'sx__time-grid-event-resize-handle',
                            onMouseDown: startResize,
                            onTouchStart: startResize
                        })
                    ]
                })
            }),
            eventCopy && (0, _jsxRuntime.jsx)(TimeGridEvent, {
                calendarEvent: eventCopy,
                isCopy: true,
                setMouseDown: setMouseDown,
                dayBoundariesDateTime: dayBoundariesDateTime
            })
        ]
    });
}
const sortEventsByStartAndEnd = (a, b)=>{
    if (a.start.toString() === b.start.toString()) {
        if (a.end.toString() < b.end.toString()) return 1;
        if (a.end.toString() > b.end.toString()) return -1;
        return 0;
    }
    if (a.start.toString() < b.start.toString()) return -1;
    if (a.start.toString() > b.start.toString()) return 1;
    return 0;
};
const sortEventsForMonthGrid = (a, b)=>{
    const aStartDate = dateFromDateTime(a.start.toString());
    const bStartDate = dateFromDateTime(b.start.toString());
    const aEndDate = dateFromDateTime(a.end.toString());
    const bEndDate = dateFromDateTime(b.end.toString());
    /**
     * For events that start and end at the same day, sort them by their start time.
     * If they only start on the same day but end on different days, the function needs to move on;
     * an event that starts on 5am today, but ends in 5 days, needs to be placed before an event that starts
     * today at 1am and ends later today. That way we avoid empty gaps in the grid.
     * */ if (aStartDate === bStartDate && aEndDate === bEndDate) {
        if (a.start.toString() < b.start.toString()) return -1;
    }
    if (aStartDate === bStartDate) {
        if (aEndDate < bEndDate) return 1;
        if (aEndDate > bEndDate) return -1;
        return 0;
    }
    if (aStartDate < bStartDate) return -1;
    if (aStartDate > bStartDate) return 1;
    return 0;
};
const areSameMinute = (start, end)=>{
    return start.year === end.year && start.month === end.month && start.day === end.day && start.hour === end.hour && start.minute === end.minute;
};
const isEvent0Minutes = (e)=>{
    return (e === null || e === void 0 ? void 0 : e.start) instanceof Temporal.ZonedDateTime && (e === null || e === void 0 ? void 0 : e.end) instanceof Temporal.ZonedDateTime && areSameMinute(e.start, e.end);
};
const areEvents0MinutesAndConcurrent = (e1, e2)=>{
    return isEvent0Minutes(e1) && isEvent0Minutes(e2) && (e1 === null || e1 === void 0 ? void 0 : e1.start) instanceof Temporal.ZonedDateTime && (e2 === null || e2 === void 0 ? void 0 : e2.start) instanceof Temporal.ZonedDateTime && areSameMinute(e1.start, e2.start);
};
const handleEventConcurrency = (sortedEvents, concurrentEventsCache = [], currentIndex = 0)=>{
    for(let i = currentIndex; i < sortedEvents.length; i++){
        const event = sortedEvents[i];
        const nextEvent = sortedEvents[i + 1];
        const areBothEventsZeroMinutes = areEvents0MinutesAndConcurrent(event, nextEvent);
        const everyConcurrentEventEndsBeforeNextEvent = nextEvent && concurrentEventsCache.every((e)=>e.end.epochNanoseconds <= nextEvent.start.epochNanoseconds);
        const currentEventOverlapsWithNextEvent = nextEvent && event.end.epochNanoseconds > nextEvent.start.epochNanoseconds;
        if (concurrentEventsCache.length && (!nextEvent || everyConcurrentEventEndsBeforeNextEvent && !currentEventOverlapsWithNextEvent && !areBothEventsZeroMinutes)) {
            concurrentEventsCache.push(event);
            let maxColumnInBatch = 0;
            for(let ii = 0; ii < concurrentEventsCache.length; ii++){
                const currentEvent = concurrentEventsCache[ii];
                // Greedy interval coloring: assign smallest column not taken by overlapping previous events
                const takenColumns = new Set();
                for(let j = 0; j < ii; j++){
                    const cachedEvent = concurrentEventsCache[j];
                    const overlaps = areEvents0MinutesAndConcurrent(cachedEvent, currentEvent) || cachedEvent.start.epochNanoseconds <= currentEvent.start.epochNanoseconds && cachedEvent.end.epochNanoseconds > currentEvent.start.epochNanoseconds;
                    if (overlaps && cachedEvent._previousConcurrentEvents !== undefined) takenColumns.add(cachedEvent._previousConcurrentEvents);
                }
                let column = 0;
                while(takenColumns.has(column))column++;
                maxColumnInBatch = Math.max(maxColumnInBatch, column);
                const NpreviousConcurrentEvents = column;
                const NupcomingConcurrentEvents = concurrentEventsCache.filter((cachedEvent, index)=>{
                    if (cachedEvent === currentEvent || index < ii) return false;
                    if (areEvents0MinutesAndConcurrent(cachedEvent, currentEvent)) return true;
                    return cachedEvent.start.epochNanoseconds < currentEvent.end.epochNanoseconds && cachedEvent.end.epochNanoseconds >= currentEvent.start.epochNanoseconds;
                }).length;
                currentEvent._totalConcurrentEvents = NpreviousConcurrentEvents + NupcomingConcurrentEvents + 1;
                currentEvent._previousConcurrentEvents = NpreviousConcurrentEvents;
            }
            for (const evt of concurrentEventsCache)evt._maxConcurrentEvents = maxColumnInBatch + 1;
            concurrentEventsCache = [];
            return handleEventConcurrency(sortedEvents, concurrentEventsCache, i + 1);
        }
        if (nextEvent && event.end.epochNanoseconds > nextEvent.start.epochNanoseconds || concurrentEventsCache.some((e)=>e.end.epochNanoseconds > event.start.epochNanoseconds) || areBothEventsZeroMinutes) {
            concurrentEventsCache.push(event);
            return handleEventConcurrency(sortedEvents, concurrentEventsCache, i + 1);
        }
        event._totalConcurrentEvents = 1;
        event._previousConcurrentEvents = 0;
        event._maxConcurrentEvents = 1;
    }
    return sortedEvents;
};
const getClickDateTime = (e, $app, dayStartDateTime)=>{
    if (!(e.target instanceof HTMLElement)) return;
    const DAY_GRID_CLASS_NAME = 'sx__time-grid-day';
    const dayGridElement = e.target.classList.contains(DAY_GRID_CLASS_NAME) ? e.target : e.target.closest('.' + DAY_GRID_CLASS_NAME);
    const clientY = e.clientY - dayGridElement.getBoundingClientRect().top;
    const clickPercentageOfDay = clientY / dayGridElement.getBoundingClientRect().height * 100;
    const clickTimePointsIntoDay = Math.round($app.config.timePointsPerDay / 100 * clickPercentageOfDay);
    return addTimePointsToDateTime(dayStartDateTime, clickTimePointsIntoDay);
};
const getClassNameForWeekday = (weekday)=>{
    switch(weekday){
        case 1:
            return 'sx__monday';
        case 2:
            return 'sx__tuesday';
        case 3:
            return 'sx__wednesday';
        case 4:
            return 'sx__thursday';
        case 5:
            return 'sx__friday';
        case 6:
            return 'sx__saturday';
        case 7:
            return 'sx__sunday';
        default:
            throw new Error(`Invalid weekday ${weekday}`);
    }
};
function TimeGridBackgroundEvent({ backgroundEvent, date }) {
    const $app = (0, _hooks.useContext)(AppContext);
    let start = backgroundEvent.start;
    let end = backgroundEvent.end;
    const startIsAnotherDate = !isSameDay(start, Temporal.PlainDate.from(date));
    const endIsAnotherDate = !isSameDay(end, Temporal.PlainDate.from(date));
    // get YYYY-MM-DD from start and end and add 00:00 or 23:59, if the date is not the same as the date of the background event
    // or if it's a full-day event
    if (startIsAnotherDate || start instanceof Temporal.PlainDate) start = Temporal.ZonedDateTime.from({
        year: Temporal.PlainDate.from(date).year,
        month: Temporal.PlainDate.from(date).month,
        day: Temporal.PlainDate.from(date).day,
        hour: 0,
        minute: 0,
        second: 0,
        timeZone: $app.config.timezone.value
    });
    if (endIsAnotherDate || end instanceof Temporal.PlainDate) end = Temporal.ZonedDateTime.from({
        year: Temporal.PlainDate.from(date).year,
        month: Temporal.PlainDate.from(date).month,
        day: Temporal.PlainDate.from(date).day,
        hour: 23,
        minute: 59,
        second: 59,
        timeZone: $app.config.timezone.value
    });
    // adjust the start time according to the day boundaries
    // otherwise the background event `top` is calculated incorrectly
    const startHour = start.hour;
    const startMinute = start.minute;
    const formattedStart = `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`;
    const startTimePoints = timePointsFromString(formattedStart);
    if (startTimePoints < $app.config.dayBoundaries.value.start) {
        const updatedStart = timeStringFromTimePoints($app.config.dayBoundaries.value.start);
        const updatedStartHour = updatedStart.split(':')[0];
        const updatedStartMinute = updatedStart.split(':')[1];
        start = Temporal.ZonedDateTime.from({
            year: Temporal.PlainDate.from(date).year,
            month: Temporal.PlainDate.from(date).month,
            day: Temporal.PlainDate.from(date).day,
            hour: +updatedStartHour,
            minute: +updatedStartMinute,
            second: 0,
            timeZone: $app.config.timezone.value
        });
    }
    // when start and end datetimes are equal, the rendering of the background event can be skipped completely.
    // otherwise, `height` is calculated as 5% (by `getEventHeight`) and this is misleading for a background event like "out-of-office" hours.
    // This comparison is safe also for full-day background events, because earlier in code we add time (00:00 - 23:59) to full-day events, making start and end no longer equal in full-day event case.
    if (start.toString() === end.toString()) return null;
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            class: "sx__time-grid-background-event",
            title: backgroundEvent.title,
            style: {
                ...backgroundEvent.style,
                position: 'absolute',
                zIndex: 0,
                top: `${getYCoordinateInTimeGrid(start, $app.config.dayBoundaries.value, $app.config.timePointsPerDay)}%`,
                height: `${getEventHeight(start, end, $app.config.dayBoundaries.value, $app.config.timePointsPerDay)}%`,
                width: '100%'
            }
        })
    });
}
function TimeGridDay({ calendarEvents, date, backgroundEvents }) {
    /**
     * The time grid day needs to keep track of whether the mousedown event happened on a calendar event, in order to prevent
     * click events from firing when dragging an event.
     * */ const [mouseDownOnChild, setMouseDownOnChild] = (0, _hooks.useState)(false);
    const $app = (0, _hooks.useContext)(AppContext);
    const timeStringFromDayBoundary = timeStringFromTimePoints($app.config.dayBoundaries.value.start);
    const timeStringFromDayBoundaryEnd = timeStringFromTimePoints($app.config.dayBoundaries.value.end);
    const dayStartDateTime = date.with({
        hour: +timeStringFromDayBoundary.split(':')[0],
        minute: +timeStringFromDayBoundary.split(':')[1]
    });
    const endHour = +timeStringFromDayBoundaryEnd.split(':')[0];
    const endWithAdjustedTime = date.with({
        hour: endHour === 24 ? 23 : endHour,
        minute: endHour === 24 ? 59 : +timeStringFromDayBoundaryEnd.split(':')[1],
        second: endHour === 24 ? 59 : 0
    });
    const dayEndDateTime = $app.config.isHybridDay ? addDays(endWithAdjustedTime, 1) : endWithAdjustedTime;
    const dayBoundariesDateTime = {
        start: dayStartDateTime,
        end: dayEndDateTime
    };
    const eventsWithConcurrency = (0, _hooks.useMemo)(()=>{
        const sortedEvents = calendarEvents.sort(sortEventsByStartAndEnd);
        return handleEventConcurrency(sortedEvents);
    }, [
        calendarEvents
    ]);
    const handleOnClick = (e, callback)=>{
        if (!callback || mouseDownOnChild) return;
        const clickDateTime = getClickDateTime(e, $app, dayStartDateTime);
        if (clickDateTime) callback(clickDateTime, e);
    };
    const handleMouseDown = (e)=>{
        const callback = $app.config.callbacks.onMouseDownDateTime;
        if (!callback || mouseDownOnChild) return;
        const clickDateTime = getClickDateTime(e, $app, dayStartDateTime);
        if (clickDateTime) callback(clickDateTime, e);
    };
    const handlePointerUp = ()=>{
        const msWaitToEnsureThatClickEventWasDispatched = 10;
        setTimeout(()=>{
            setMouseDownOnChild(false);
        }, msWaitToEnsureThatClickEventWasDispatched);
    };
    const baseClasses = [
        'sx__time-grid-day',
        getClassNameForWeekday(date.dayOfWeek)
    ];
    const classNames = (0, _signals.useComputed)(()=>{
        const newClassNames = [
            ...baseClasses
        ];
        if (isSameDay($app.datePickerState.selectedDate.value, date)) newClassNames.push('is-selected');
        return newClassNames;
    });
    return (0, _jsxRuntime.jsxs)("div", {
        className: classNames.value.join(' '),
        "data-time-grid-date": toDateString$1(date),
        onClick: (e)=>handleOnClick(e, $app.config.callbacks.onClickDateTime),
        onDblClick: (e)=>handleOnClick(e, $app.config.callbacks.onDoubleClickDateTime),
        "aria-label": getLocalizedDate$1(date, $app.config.locale.value),
        onMouseLeave: ()=>setMouseDownOnChild(false),
        onMouseUp: handlePointerUp,
        onTouchEnd: handlePointerUp,
        onMouseDown: handleMouseDown,
        children: [
            backgroundEvents.map((event)=>(0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
                    children: (0, _jsxRuntime.jsx)(TimeGridBackgroundEvent, {
                        backgroundEvent: event,
                        date: date.toString()
                    })
                })),
            eventsWithConcurrency.map((event)=>(0, _jsxRuntime.jsx)(TimeGridEvent, {
                    calendarEvent: event,
                    dayBoundariesDateTime: dayBoundariesDateTime,
                    setMouseDown: setMouseDownOnChild
                }, event.id))
        ]
    });
}
const getTimeAxisHours = ({ start, end }, isHybridDay)=>{
    const hours = [];
    let hour = Math.floor(start / 100);
    if (isHybridDay) {
        while(hour < 24){
            hours.push(hour);
            hour += 1;
        }
        hour = 0;
    }
    const lastHour = end === 0 ? 24 : Math.ceil(end / 100);
    while(hour < lastHour){
        hours.push(hour);
        hour += 1;
    }
    return hours;
};
function TimeAxis() {
    const $app = (0, _hooks.useContext)(AppContext);
    const [gridSteps, setGridSteps] = (0, _hooks.useState)([]);
    (0, _signals.useSignalEffect)(()=>{
        const hourSteps = getTimeAxisHours($app.config.dayBoundaries.value, $app.config.isHybridDay);
        const result = [];
        hourSteps.forEach((hour)=>{
            if ($app.config.weekOptions.value.gridStep === 180) {
                if (hour % 3 === 0) result.push({
                    hour: hour,
                    minute: 0
                });
            } else if ($app.config.weekOptions.value.gridStep === 120) {
                if (hour % 2 === 0) result.push({
                    hour: hour,
                    minute: 0
                });
            } else if ($app.config.weekOptions.value.gridStep === 60) result.push({
                hour: hour,
                minute: 0
            });
            else if ($app.config.weekOptions.value.gridStep === 30) result.push({
                hour: hour,
                minute: 0
            }, {
                hour: hour,
                minute: 30
            });
            else if ($app.config.weekOptions.value.gridStep === 15) result.push({
                hour: hour,
                minute: 0
            }, {
                hour: hour,
                minute: 15
            }, {
                hour: hour,
                minute: 30
            }, {
                hour: hour,
                minute: 45
            });
        });
        setGridSteps(result);
        const pixelsPerGridStep = $app.config.weekOptions.value.gridHeight / result.length;
        // TODO v4: rename --sx-week-grid-hour-height to --sx-week-grid-grid-step-height
        document.documentElement.style.setProperty('--sx-week-grid-hour-height', `${pixelsPerGridStep}px`);
    });
    const formatter = new Intl.DateTimeFormat($app.config.locale.value, $app.config.weekOptions.value.timeAxisFormatOptions);
    const hourCustomComponentFn = $app.config._customComponentFns.weekGridHour;
    const hourCCIDs = (0, _hooks.useMemo)(()=>{
        if (!hourCustomComponentFn) return [];
        return gridSteps.map(()=>`custom-week-grid-hour-${randomStringId()}`);
    }, [
        gridSteps
    ]);
    (0, _hooks.useEffect)(()=>{
        if (hourCustomComponentFn && hourCCIDs.length) gridSteps.forEach((gridStep, idx)=>{
            const el = document.querySelector(`[data-ccid="${hourCCIDs[idx]}"]`);
            if (!(el instanceof HTMLElement)) return console.warn('Could not find element for custom component weekGridHour');
            hourCustomComponentFn(el, {
                hour: gridStep.hour,
                gridStep
            });
        });
    }, [
        gridSteps,
        hourCCIDs
    ]);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            className: "sx__week-grid__time-axis",
            children: gridSteps.map((gridStep, index)=>(0, _jsxRuntime.jsxs)("div", {
                    className: "sx__week-grid__hour",
                    children: [
                        hourCustomComponentFn && hourCCIDs.length && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": hourCCIDs[index]
                        }),
                        !hourCustomComponentFn && (0, _jsxRuntime.jsx)("span", {
                            className: "sx__week-grid__hour-text",
                            children: formatter.format(new Date(0, 0, 0, gridStep.hour, gridStep.minute))
                        })
                    ]
                }))
        })
    });
}
function DateAxis({ week }) {
    const $app = (0, _hooks.useContext)(AppContext);
    const getClassNames = (date)=>{
        const classNames = [
            'sx__week-grid__date',
            getClassNameForWeekday(date.dayOfWeek)
        ];
        if (isToday(date, $app.config.timezone.value)) classNames.push('sx__week-grid__date--is-today');
        return classNames.join(' ');
    };
    const weekGridDateCustomComponentFn = $app.config._customComponentFns.weekGridDate;
    const weekGridDateCCIDs = (0, _hooks.useState)(()=>Array.from({
            length: 7
        }, ()=>`custom-week-grid-date-${randomStringId()}`));
    (0, _hooks.useEffect)(()=>{
        if (weekGridDateCustomComponentFn) week.forEach((date, idx)=>{
            const el = document.querySelector(`[data-ccid="${weekGridDateCCIDs[0][idx]}"]`);
            if (!(el instanceof HTMLElement)) return console.warn('Could not find element for custom component weekGridDate');
            weekGridDateCustomComponentFn(el, {
                date: toDateString$1(date)
            });
        });
    }, [
        week
    ]);
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            className: "sx__week-grid__date-axis",
            children: week.map((date, idx)=>(0, _jsxRuntime.jsxs)("div", {
                    className: getClassNames(date),
                    "data-date": toDateString$1(date),
                    children: [
                        weekGridDateCustomComponentFn && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": weekGridDateCCIDs[0][idx]
                        }),
                        !weekGridDateCustomComponentFn && (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
                            children: [
                                (0, _jsxRuntime.jsx)("div", {
                                    className: "sx__week-grid__day-name",
                                    children: getDayNameShort(date, $app.config.locale.value)
                                }),
                                (0, _jsxRuntime.jsx)("div", {
                                    className: "sx__week-grid__date-number",
                                    children: date.day
                                })
                            ]
                        })
                    ]
                }))
        })
    });
}
const sortEventsForWeekView = (allCalendarEvents)=>{
    const dateGridEvents = [];
    const timeGridEvents = [];
    for (const event of allCalendarEvents){
        if (event._isSingleDayTimed || event._isSingleHybridDayTimed) {
            timeGridEvents.push(event);
            continue;
        }
        if (event._isSingleDayFullDay || event._isMultiDayFullDay || event._isMultiDayTimed) dateGridEvents.push(event);
    }
    return {
        timeGridEvents,
        dateGridEvents
    };
};
const createOneDay = (week, date)=>{
    const dateString = toDateString$1(date);
    week[dateString] = {
        date: dateString,
        timeGridEvents: [],
        dateGridEvents: {},
        backgroundEvents: []
    };
    return week;
};
const createWeek = ($app)=>{
    if ($app.calendarState.view.value === InternalViewName.Day) return createOneDay({}, $app.calendarState.range.value.start);
    // Week mode
    return $app.timeUnitsImpl.getWeekFor($app.datePickerState.selectedDate.value).slice(0, $app.config.weekOptions.value.nDays).reduce(createOneDay, {});
};
const positionInTimeGrid = (timeGridEvents, week, $app)=>{
    var _a;
    for (const event of timeGridEvents){
        const range = $app.calendarState.range.value;
        if (event.start.epochNanoseconds >= range.start.epochNanoseconds && event.end.epochNanoseconds <= range.end.epochNanoseconds) {
            let date = dateFromDateTime(event.start.toString());
            if ($app.config.isHybridDay) {
                const { year, month, date: day } = toIntegers(date);
                const previousDayStart = `${addDays(Temporal.PlainDate.from({
                    year,
                    month: month + 1,
                    day
                }), -1)} ${timeStringFromTimePoints($app.config.dayBoundaries.value.start)}`;
                const previousDayEnd = `${date} ${timeStringFromTimePoints($app.config.dayBoundaries.value.end)}`;
                const actualDayStart = `${date} ${timeStringFromTimePoints($app.config.dayBoundaries.value.start)}`;
                const eventStartZDT = event.start;
                const eventStartFloating = `${eventStartZDT.year}-${doubleDigit(eventStartZDT.month)}-${doubleDigit(eventStartZDT.day)} ${doubleDigit(eventStartZDT.hour)}:${doubleDigit(eventStartZDT.minute)}`;
                if (eventStartFloating > previousDayStart && eventStartFloating < previousDayEnd && eventStartFloating < actualDayStart) {
                    const { year, month, date: day } = toIntegers(date);
                    date = dateFromDateTime(addDays(Temporal.PlainDate.from({
                        year,
                        month: month + 1,
                        day
                    }), -1).toString());
                }
            }
            (_a = week[date]) === null || _a === void 0 || _a.timeGridEvents.push(event);
        }
    }
    return week;
};
InternalViewName.Week;
const DEFAULT_DAY_BOUNDARIES = {
    start: 0,
    end: 2400
};
const DEFAULT_WEEK_GRID_HEIGHT = 1600;
const DATE_GRID_BLOCKER = 'blocker';
/**
 * Create a table-like representation of the week, where each cell can hold a full-day event or multiple-day-timed event.
 * If an event lasts more than one day, it creates blockers in the grid for its subsequent days, so that events don't collide.
 * For example:
 *
 * |  Mo    | Tue    |   We   |  Thu   |  Fri   | Sat    | Sun    |
 * | e1     | blocker| blocker| blocker| blocker| blocker| blocker|
 * |        |  e2    | blocker|        |  e4    |        |        |
 * |        |        |  e3    |        |        |        |        |
 * */ const positionInDateGrid = (sortedDateGridEvents, week)=>{
    const weekDates = Object.keys(week).sort();
    const firstDateOfWeek = weekDates[0];
    const lastDateOfWeek = weekDates[weekDates.length - 1];
    const occupiedLevels = new Set();
    for (const event of sortedDateGridEvents){
        const eventOriginalStartDate = dateFromDateTime(event.start.toString());
        const eventOriginalEndDate = dateFromDateTime(event.end.toString());
        const isEventStartInWeek = !!week[eventOriginalStartDate];
        let isEventInWeek = isEventStartInWeek;
        if (!isEventStartInWeek && eventOriginalStartDate < firstDateOfWeek && eventOriginalEndDate >= firstDateOfWeek) isEventInWeek = true;
        if (!isEventInWeek) continue;
        const firstDateOfEvent = isEventStartInWeek ? eventOriginalStartDate : firstDateOfWeek;
        const lastDateOfEvent = eventOriginalEndDate <= lastDateOfWeek ? eventOriginalEndDate : lastDateOfWeek;
        const eventDays = Object.values(week).filter((day)=>{
            return day.date >= firstDateOfEvent && day.date <= lastDateOfEvent;
        });
        let levelInWeekForEvent;
        let testLevel = 0;
        while(levelInWeekForEvent === undefined){
            const isLevelFree = eventDays.every((day)=>{
                return !day.dateGridEvents[testLevel];
            });
            if (isLevelFree) {
                levelInWeekForEvent = testLevel;
                occupiedLevels.add(testLevel);
            } else testLevel++;
        }
        for (const [eventDayIndex, eventDay] of eventDays.entries())if (eventDayIndex === 0) {
            event._nDaysInGrid = eventDays.length;
            eventDay.dateGridEvents[levelInWeekForEvent] = event;
        } else eventDay.dateGridEvents[levelInWeekForEvent] = DATE_GRID_BLOCKER;
    }
    for (const level of Array.from(occupiedLevels)){
        for (const [, day] of Object.entries(week))if (!day.dateGridEvents[level]) day.dateGridEvents[level] = undefined;
    }
    return week;
};
const getWidthToSubtract = (hasOverflowLeft, hasOverflowRight, enableOverflowSubtraction)=>{
    let widthToSubtract = 2; // 2px for all events, to leave some space between them
    const eventOverflowMargin = 10; // CORRELATION ID: 1
    if (hasOverflowLeft && enableOverflowSubtraction) widthToSubtract += eventOverflowMargin;
    if (hasOverflowRight && enableOverflowSubtraction) widthToSubtract += eventOverflowMargin;
    return widthToSubtract;
};
const getBorderRadius = (hasOverflowLeft, hasOverflowRight, forceZeroRule)=>{
    return {
        borderBottomLeftRadius: hasOverflowLeft || forceZeroRule ? 0 : undefined,
        borderTopLeftRadius: hasOverflowLeft || forceZeroRule ? 0 : undefined,
        borderBottomRightRadius: hasOverflowRight || forceZeroRule ? 0 : undefined,
        borderTopRightRadius: hasOverflowRight || forceZeroRule ? 0 : undefined
    };
};
function DateGridEvent({ calendarEvent, gridRow, isCopy }) {
    var _a, _b, _c, _d;
    const $app = (0, _hooks.useContext)(AppContext);
    const { eventCopy, updateCopy, createDragStartTimeout, setClickedEventIfNotDragging, setClickedEvent } = useEventInteractions($app);
    const eventCSSVariables = {
        borderInlineStart: `4px solid var(--sx-color-${calendarEvent._color})`,
        color: `var(--sx-color-on-${calendarEvent._color}-container)`,
        backgroundColor: `var(--sx-color-${calendarEvent._color}-container)`
    };
    const handleStartDrag = (uiEvent)=>{
        var _a;
        if (!$app.config.plugins.dragAndDrop) return;
        if ((_a = calendarEvent._options) === null || _a === void 0 ? void 0 : _a.disableDND) return;
        if (isUIEventTouchEvent(uiEvent)) uiEvent.preventDefault();
        const newEventCopy = deepCloneEvent(calendarEvent, $app);
        updateCopy(newEventCopy);
        $app.config.plugins.dragAndDrop.startDateGridDrag({
            eventCoordinates: getEventCoordinates(uiEvent),
            eventCopy: newEventCopy,
            updateCopy,
            $app
        });
    };
    const rangeStartForComparison = calendarEvent.start instanceof Temporal.ZonedDateTime ? $app.calendarState.range.value.start.toString() : Temporal.PlainDate.from({
        year: $app.calendarState.range.value.start.year,
        month: $app.calendarState.range.value.start.month,
        day: $app.calendarState.range.value.start.day
    }).toString();
    const rangeEndForComparison = calendarEvent.end instanceof Temporal.ZonedDateTime ? $app.calendarState.range.value.end.toString() : Temporal.PlainDate.from({
        year: $app.calendarState.range.value.end.year,
        month: $app.calendarState.range.value.end.month,
        day: $app.calendarState.range.value.end.day
    }).toString();
    const startsBeforeWeek = calendarEvent.start.toString() < rangeStartForComparison;
    const endsAfterWeek = calendarEvent.end.toString() > rangeEndForComparison;
    const hasOverflowLeft = (0, _hooks.useMemo)(()=>{
        if ($app.config.direction === 'ltr') return startsBeforeWeek;
        return endsAfterWeek;
    }, [
        startsBeforeWeek,
        endsAfterWeek
    ]);
    const hasOverflowRight = (0, _hooks.useMemo)(()=>{
        if ($app.config.direction === 'ltr') return endsAfterWeek;
        return startsBeforeWeek;
    }, [
        startsBeforeWeek,
        endsAfterWeek
    ]);
    const overflowStyles = {
        backgroundColor: eventCSSVariables.backgroundColor
    };
    const customComponent = $app.config._customComponentFns.dateGridEvent;
    const customComponentId = (0, _hooks.useRef)(customComponent ? 'custom-date-grid-event-' + randomStringId() // needs a unique string to support event recurrence
     : undefined);
    if (isCopy && customComponentId.current) customComponentId.current += '-copy';
    (0, _hooks.useEffect)(()=>{
        if (!customComponent) return;
        customComponent(getElementByCCID(customComponentId.current), {
            calendarEvent: calendarEvent._getExternalEvent()
        });
        return ()=>{
            var _a, _b;
            (_b = (_a = $app.config)._destroyCustomComponentInstance) === null || _b === void 0 || _b.call(_a, customComponentId.current);
        };
    }, [
        calendarEvent,
        eventCopy
    ]);
    const startResize = (mouseEvent)=>{
        mouseEvent.stopPropagation();
        const eventCopy = deepCloneEvent(calendarEvent, $app);
        updateCopy(eventCopy);
        $app.config.plugins.resize.createDateGridEventResizer(eventCopy, updateCopy, mouseEvent);
    };
    const handleKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            setClickedEvent(e, calendarEvent);
            invokeOnEventClickCallback($app, calendarEvent, e);
            nextTick(()=>{
                focusModal($app);
            });
        }
    };
    const eventClasses = [
        'sx__event',
        'sx__date-grid-event',
        'sx__date-grid-cell'
    ];
    if (isCopy) eventClasses.push('sx__date-grid-event--copy');
    if (wasEventAddedInLastSecond(calendarEvent)) eventClasses.push('is-event-new');
    if (hasOverflowLeft) eventClasses.push('sx__date-grid-event--overflow-left');
    if (hasOverflowRight) eventClasses.push('sx__date-grid-event--overflow-right');
    if ((_a = calendarEvent._options) === null || _a === void 0 ? void 0 : _a.additionalClasses) eventClasses.push(...calendarEvent._options.additionalClasses);
    const borderInlineStartNonCustom = startsBeforeWeek ? 'none' : eventCSSVariables.borderInlineStart;
    const hasCustomContent = (_b = calendarEvent._customContent) === null || _b === void 0 ? void 0 : _b.dateGrid;
    return (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
        children: [
            (0, _jsxRuntime.jsxs)("div", {
                id: isCopy ? getTimeGridEventCopyElementId(calendarEvent.id) : undefined,
                tabIndex: 0,
                "aria-label": calendarEvent.title + ' ' + getTimeStamp(calendarEvent, $app.config.locale.value, $app.translate('to')),
                role: "button",
                "data-ccid": customComponentId.current,
                "data-event-id": calendarEvent.id,
                onMouseDown: (e)=>createDragStartTimeout(handleStartDrag, e),
                onMouseUp: (e)=>setClickedEventIfNotDragging(calendarEvent, e),
                onTouchStart: (e)=>createDragStartTimeout(handleStartDrag, e),
                onTouchEnd: (e)=>setClickedEventIfNotDragging(calendarEvent, e),
                onClick: (e)=>invokeOnEventClickCallback($app, calendarEvent, e),
                onDblClick: (e)=>invokeOnEventDoubleClickCallback($app, calendarEvent, e),
                onKeyDown: handleKeyDown,
                className: eventClasses.join(' '),
                style: {
                    width: `calc(${calendarEvent._nDaysInGrid * 100}% - ${getWidthToSubtract(hasOverflowLeft, hasOverflowRight, !customComponent)}px)`,
                    gridRow,
                    display: eventCopy ? 'none' : 'flex',
                    padding: customComponent ? '0px' : undefined,
                    borderInlineStart: customComponent ? undefined : borderInlineStartNonCustom,
                    color: customComponent ? undefined : eventCSSVariables.color,
                    backgroundColor: customComponent ? undefined : eventCSSVariables.backgroundColor,
                    ...getBorderRadius(hasOverflowLeft, hasOverflowRight, !!customComponent)
                },
                children: [
                    !customComponent && !hasCustomContent && (0, _jsxRuntime.jsxs)((0, _preact.Fragment), {
                        children: [
                            hasOverflowLeft && (0, _jsxRuntime.jsx)("div", {
                                className: 'sx__date-grid-event--left-overflow',
                                style: overflowStyles
                            }),
                            (0, _jsxRuntime.jsxs)("span", {
                                className: "sx__date-grid-event-text",
                                children: [
                                    calendarEvent.title,
                                    " \u00A0",
                                    calendarEvent.start instanceof Temporal.ZonedDateTime && (0, _jsxRuntime.jsx)("span", {
                                        className: "sx__date-grid-event-time",
                                        children: timeFn(calendarEvent.start, $app.config.locale.value)
                                    })
                                ]
                            }),
                            hasOverflowRight && (0, _jsxRuntime.jsx)("div", {
                                className: 'sx__date-grid-event--right-overflow',
                                style: overflowStyles
                            })
                        ]
                    }),
                    hasCustomContent && (0, _jsxRuntime.jsx)("div", {
                        dangerouslySetInnerHTML: {
                            __html: ((_c = calendarEvent._customContent) === null || _c === void 0 ? void 0 : _c.dateGrid) || ''
                        }
                    }),
                    $app.config.plugins.resize && !((_d = calendarEvent._options) === null || _d === void 0 ? void 0 : _d.disableResize) && !endsAfterWeek && (0, _jsxRuntime.jsx)("div", {
                        className: "sx__date-grid-event-resize-handle",
                        onMouseDown: startResize,
                        onTouchStart: startResize
                    })
                ]
            }),
            eventCopy && (0, _jsxRuntime.jsx)(DateGridEvent, {
                calendarEvent: eventCopy,
                gridRow: gridRow,
                isCopy: true
            })
        ]
    });
}
function DateGridDay({ calendarEvents, date, backgroundEvents }) {
    const $app = (0, _hooks.useContext)(AppContext);
    const dateStart = Temporal.ZonedDateTime.from({
        year: Temporal.PlainDate.from(date).year,
        month: Temporal.PlainDate.from(date).month,
        day: Temporal.PlainDate.from(date).day,
        hour: $app.config.dayBoundaries.value.start === 0 ? 0 : $app.config.dayBoundaries.value.start / 100,
        minute: 0,
        second: 0,
        timeZone: $app.config.timezone.value
    });
    let dateEnd = Temporal.ZonedDateTime.from({
        year: Temporal.PlainDate.from(date).year,
        month: Temporal.PlainDate.from(date).month,
        day: Temporal.PlainDate.from(date).day,
        hour: $app.config.dayBoundaries.value.end === 2400 ? 23 : $app.config.dayBoundaries.value.end / 100,
        minute: $app.config.dayBoundaries.value.end === 2400 ? 59 : 0,
        second: $app.config.dayBoundaries.value.end === 2400 ? 59 : 0,
        timeZone: $app.config.timezone.value
    });
    if ($app.config.isHybridDay) dateEnd = dateEnd.add({
        days: 1
    });
    const fullDayBackgroundEvent = backgroundEvents.find((event)=>{
        const eventStartWithTime = event.start instanceof Temporal.PlainDate ? event.start.toZonedDateTime($app.config.timezone.value) : event.start;
        const eventEndWithTime = event.end instanceof Temporal.PlainDate ? event.end.toZonedDateTime($app.config.timezone.value).with({
            hour: 23,
            minute: 59,
            second: 59
        }) : event.end;
        return eventStartWithTime.toString() <= dateStart.toString() && eventEndWithTime.toString() >= dateEnd.toString();
    });
    const handleMouseDown = (e)=>{
        const callback = $app.config.callbacks.onMouseDownDateGridDate;
        if (!callback) return;
        callback(Temporal.PlainDate.from(date), e);
    };
    return (0, _jsxRuntime.jsxs)("div", {
        className: "sx__date-grid-day",
        "data-date-grid-date": date,
        children: [
            fullDayBackgroundEvent && (0, _jsxRuntime.jsx)("div", {
                className: "sx__date-grid-background-event",
                title: fullDayBackgroundEvent.title,
                style: {
                    ...fullDayBackgroundEvent.style
                }
            }),
            Object.values(calendarEvents).map((event, index)=>{
                if (event === DATE_GRID_BLOCKER || !event) return (0, _jsxRuntime.jsx)("div", {
                    className: "sx__date-grid-cell",
                    style: {
                        gridRow: index + 1
                    },
                    onMouseDown: handleMouseDown
                });
                return (0, _jsxRuntime.jsx)(DateGridEvent, {
                    calendarEvent: event,
                    gridRow: index + 1
                }, event.start.toString() + event.end.toString() + index);
            }),
            (0, _jsxRuntime.jsx)("div", {
                className: 'sx__spacer',
                onMouseDown: handleMouseDown
            })
        ]
    });
}
const filterByRange = (events, range, timezone)=>{
    return events.filter((event)=>{
        const rangeStart = range.start;
        const rangeEnd = range.end;
        let eventStart = event.start;
        let eventEnd = event.end;
        // Convert PlainDate to ZonedDateTime with start time 00:00:00
        if (eventStart instanceof Temporal.PlainDate) eventStart = eventStart.toZonedDateTime(timezone);
        // Convert PlainDate to ZonedDateTime with end time 23:59:59
        if (eventEnd instanceof Temporal.PlainDate) eventEnd = eventEnd.toZonedDateTime(timezone).with({
            hour: 23,
            minute: 59,
            second: 59,
            millisecond: 999,
            microsecond: 999,
            nanosecond: 999
        });
        const eventStartsInRange = eventStart.epochNanoseconds >= rangeStart.epochNanoseconds && eventStart.epochNanoseconds <= rangeEnd.epochNanoseconds;
        const eventEndInRange = eventEnd.epochNanoseconds >= rangeStart.epochNanoseconds && eventEnd.epochNanoseconds <= rangeEnd.epochNanoseconds;
        const eventStartBeforeAndEventEndAfterRange = eventStart.epochNanoseconds < rangeStart.epochNanoseconds && eventEnd.epochNanoseconds > rangeEnd.epochNanoseconds;
        return eventStartsInRange || eventEndInRange || eventStartBeforeAndEventEndAfterRange;
    });
};
const WeekWrapper = ({ $app, id })=>{
    document.documentElement.style.setProperty('--sx-week-grid-height', `${$app.config.weekOptions.value.gridHeight}px`);
    const week = (0, _signals.useComputed)(()=>{
        var _a, _b;
        const rangeStart = (_a = $app.calendarState.range.value) === null || _a === void 0 ? void 0 : _a.start;
        const rangeEnd = (_b = $app.calendarState.range.value) === null || _b === void 0 ? void 0 : _b.end;
        if (!rangeStart || !rangeEnd) return {};
        let newWeek = createWeek($app);
        const filteredEvents = $app.calendarEvents.filterPredicate.value ? $app.calendarEvents.list.value.filter($app.calendarEvents.filterPredicate.value) : $app.calendarEvents.list.value;
        const { dateGridEvents, timeGridEvents } = sortEventsForWeekView(filteredEvents);
        newWeek = positionInDateGrid(dateGridEvents.sort(sortEventsByStartAndEnd), newWeek);
        Object.entries(newWeek).forEach(([date, day])=>{
            const plainDate = Temporal.PlainDate.from(date);
            const rangeStartDateTime = Temporal.ZonedDateTime.from({
                year: plainDate.year,
                month: plainDate.month,
                day: plainDate.day,
                hour: $app.config.dayBoundaries.value.start === 0 ? 0 : $app.config.dayBoundaries.value.start / 100,
                minute: 0,
                second: 0,
                timeZone: $app.config.timezone.value
            });
            let rangeEndDateTime = Temporal.ZonedDateTime.from({
                year: plainDate.year,
                month: plainDate.month,
                day: plainDate.day,
                hour: $app.config.dayBoundaries.value.end === 2400 ? 23 : $app.config.dayBoundaries.value.end / 100,
                minute: $app.config.dayBoundaries.value.end === 2400 ? 59 : 0,
                second: $app.config.dayBoundaries.value.end === 2400 ? 59 : 0,
                timeZone: $app.config.timezone.value
            });
            if ($app.config.isHybridDay) rangeEndDateTime = rangeEndDateTime.add({
                days: 1
            });
            day.backgroundEvents = filterByRange($app.calendarEvents.backgroundEvents.value, {
                start: rangeStartDateTime,
                end: rangeEndDateTime
            }, $app.config.timezone.value);
        });
        newWeek = positionInTimeGrid(timeGridEvents, newWeek, $app);
        return newWeek;
    });
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)(AppContext.Provider, {
            value: $app,
            children: (0, _jsxRuntime.jsxs)("div", {
                className: "sx__week-wrapper",
                id: id,
                children: [
                    (0, _jsxRuntime.jsx)("div", {
                        className: "sx__week-header",
                        children: (0, _jsxRuntime.jsxs)("div", {
                            className: "sx__week-header-content",
                            children: [
                                (0, _jsxRuntime.jsx)(DateAxis, {
                                    week: Object.values(week.value).map((day)=>{
                                        const plainDate = Temporal.PlainDate.from(day.date);
                                        return Temporal.ZonedDateTime.from({
                                            year: plainDate.year,
                                            month: plainDate.month,
                                            day: plainDate.day,
                                            timeZone: $app.config.timezone.value
                                        });
                                    })
                                }),
                                (0, _jsxRuntime.jsx)("div", {
                                    className: "sx__date-grid",
                                    "aria-label": $app.translate('Full day- and multiple day events'),
                                    children: Object.values(week.value).map((day)=>(0, _jsxRuntime.jsx)(DateGridDay, {
                                            date: day.date,
                                            calendarEvents: day.dateGridEvents,
                                            backgroundEvents: day.backgroundEvents
                                        }, day.date))
                                }),
                                (0, _jsxRuntime.jsx)("div", {
                                    className: "sx__week-header-border"
                                })
                            ]
                        })
                    }),
                    (0, _jsxRuntime.jsxs)("div", {
                        className: "sx__week-grid",
                        children: [
                            (0, _jsxRuntime.jsx)(TimeAxis, {}),
                            Object.values(week.value).map((day)=>{
                                const { year, month, date } = toIntegers(day.date);
                                const zonedDateTime = Temporal.ZonedDateTime.from({
                                    year,
                                    month: month + 1,
                                    day: date,
                                    timeZone: $app.config.timezone.value
                                });
                                return (0, _jsxRuntime.jsx)(TimeGridDay, {
                                    calendarEvents: day.timeGridEvents,
                                    backgroundEvents: day.backgroundEvents,
                                    date: zonedDateTime
                                }, day.date);
                            })
                        ]
                    })
                ]
            })
        })
    });
};
const getRangeStartGivenDayBoundaries = (calendarConfig, date)=>{
    const timeString = timeStringFromTimePoints(calendarConfig.dayBoundaries.value.start);
    return Temporal.ZonedDateTime.from({
        year: date.year,
        month: date.month,
        day: date.day,
        hour: +timeString.split(':')[0],
        minute: +timeString.split(':')[1],
        timeZone: calendarConfig.timezone.value
    });
};
const getRangeEndGivenDayBoundaries = (calendarConfig, date)=>{
    let dayEndTimeString = timeStringFromTimePoints(calendarConfig.dayBoundaries.value.end);
    let newRangeEndDate = date;
    if (calendarConfig.isHybridDay) newRangeEndDate = addDays(newRangeEndDate, 1);
    if (calendarConfig.dayBoundaries.value.end === 2400) dayEndTimeString = '23:59';
    return Temporal.ZonedDateTime.from({
        year: newRangeEndDate.year,
        month: newRangeEndDate.month,
        day: newRangeEndDate.day,
        hour: +dayEndTimeString.split(':')[0],
        minute: +dayEndTimeString.split(':')[1],
        timeZone: calendarConfig.timezone.value
    });
};
const setRangeForWeek = (config)=>{
    const weekForDate = config.timeUnitsImpl.getWeekFor(config.date).slice(0, config.calendarConfig.weekOptions.value.nDays);
    return {
        start: getRangeStartGivenDayBoundaries(config.calendarConfig, weekForDate[0]),
        end: getRangeEndGivenDayBoundaries(config.calendarConfig, weekForDate[weekForDate.length - 1])
    };
};
const setRangeForMonth = (config)=>{
    const monthForDate = config.timeUnitsImpl.getMonthWithTrailingAndLeadingDays(config.date.year, config.date.month);
    return {
        start: monthForDate[0][0],
        end: monthForDate[monthForDate.length - 1][monthForDate[monthForDate.length - 1].length - 1].with({
            hour: 23,
            minute: 59
        })
    };
};
const setRangeForDay = (config)=>{
    let date = config.date;
    if (date instanceof Temporal.PlainDate) date = date.toZonedDateTime({
        timeZone: config.calendarConfig.timezone.value
    });
    return {
        start: getRangeStartGivenDayBoundaries(config.calendarConfig, date),
        end: getRangeEndGivenDayBoundaries(config.calendarConfig, date)
    };
};
const config$5 = {
    name: InternalViewName.Week,
    label: 'Week',
    Component: WeekWrapper,
    setDateRange: setRangeForWeek,
    hasSmallScreenCompat: false,
    hasWideScreenCompat: true,
    backwardForwardFn: addDays,
    backwardForwardUnits: 7
};
const viewWeek = createPreactView(config$5);
const createViewWeek = ()=>createPreactView(config$5);
const DayWrapper = ({ $app, id })=>{
    return (0, _jsxRuntime.jsx)(WeekWrapper, {
        "$app": $app,
        id: id
    });
};
const config$4 = {
    name: InternalViewName.Day,
    label: 'Day',
    setDateRange: setRangeForDay,
    hasWideScreenCompat: true,
    hasSmallScreenCompat: true,
    Component: DayWrapper,
    backwardForwardFn: addDays,
    backwardForwardUnits: 1
};
const viewDay = createPreactView(config$4);
const createViewDay = ()=>createPreactView(config$4);
const getWeekNumber = (d, firstDayOfWeek)=>{
    // Convert to ZonedDateTime if it's a PlainDate
    const zonedDate = d instanceof Temporal.PlainDate ? d.toZonedDateTime('UTC') : d.toInstant().toZonedDateTimeISO('UTC');
    // Adjust the date to the nearest desired first day of the week
    const dayOffset = (zonedDate.dayOfWeek - firstDayOfWeek + 7) % 7;
    const adjustedDate = zonedDate.subtract({
        days: dayOffset - 3
    });
    // Get first day of year adjusted for firstDayOfWeek
    const yearStart = Temporal.ZonedDateTime.from({
        year: adjustedDate.year,
        month: 1,
        day: 1,
        timeZone: 'UTC'
    });
    const yearStartOffset = (yearStart.dayOfWeek - firstDayOfWeek + 7) % 7;
    const adjustedYearStart = yearStart.subtract({
        days: yearStartOffset
    });
    // Calculate full weeks from adjusted start of the year
    const daysDiff = adjustedDate.until(adjustedYearStart, {
        largestUnit: 'days'
    }).days;
    const weekNo = Math.ceil((Math.abs(daysDiff) + 1) / 7);
    // Handle edge case for the last days of the year falling into week 53
    const nextYearStart = Temporal.ZonedDateTime.from({
        year: adjustedDate.year + 1,
        month: 1,
        day: 1,
        timeZone: 'UTC'
    });
    const nextYearStartOffset = (nextYearStart.dayOfWeek - firstDayOfWeek + 7) % 7;
    const adjustedNextYearStart = nextYearStart.subtract({
        days: nextYearStartOffset
    });
    if (Temporal.ZonedDateTime.compare(adjustedDate, adjustedNextYearStart) >= 0) return 1;
    return weekNo;
};
function WeekNumber() {
    const $app = (0, _hooks.useContext)(AppContext);
    return (0, _jsxRuntime.jsx)("div", {
        className: "sx__calendar-header__week-number",
        children: $app.translate('CW', {
            week: getWeekNumber($app.datePickerState.selectedDate.value, $app.config.firstDayOfWeek.value)
        })
    });
}
function CalendarHeader() {
    const $app = (0, _hooks.useContext)(AppContext);
    const datePickerAppSingleton = new DatePickerAppSingletonBuilder().withDatePickerState($app.datePickerState).withConfig($app.datePickerConfig).withTranslate($app.translate).withTimeUnitsImpl($app.timeUnitsImpl).build();
    const headerContent = $app.config._customComponentFns.headerContent;
    const headerContentId = (0, _hooks.useState)(headerContent ? randomStringId() : undefined)[0];
    const headerContentLeftPrepend = $app.config._customComponentFns.headerContentLeftPrepend;
    const headerContentLeftPrependId = (0, _hooks.useState)(headerContentLeftPrepend ? randomStringId() : undefined)[0];
    const headerContentLeftAppend = $app.config._customComponentFns.headerContentLeftAppend;
    const headerContentLeftAppendId = (0, _hooks.useState)(headerContentLeftAppend ? randomStringId() : undefined)[0];
    const headerContentRightPrepend = $app.config._customComponentFns.headerContentRightPrepend;
    const headerContentRightPrependId = (0, _hooks.useState)(headerContentRightPrepend ? randomStringId() : undefined)[0];
    const headerContentRightAppend = $app.config._customComponentFns.headerContentRightAppend;
    const headerContentRightAppendId = (0, _hooks.useState)(headerContentRightAppend ? randomStringId() : undefined)[0];
    (0, _hooks.useEffect)(()=>{
        if (headerContent) headerContent(getElementByCCID(headerContentId), {
            $app
        });
        if (headerContentLeftPrepend && headerContentLeftPrependId) headerContentLeftPrepend(getElementByCCID(headerContentLeftPrependId), {
            $app
        });
        if (headerContentLeftAppend) headerContentLeftAppend(getElementByCCID(headerContentLeftAppendId), {
            $app
        });
        if (headerContentRightPrepend) headerContentRightPrepend(getElementByCCID(headerContentRightPrependId), {
            $app
        });
        if (headerContentRightAppend) headerContentRightAppend(getElementByCCID(headerContentRightAppendId), {
            $app
        });
    }, [
        $app.datePickerState.selectedDate.value,
        $app.calendarState.range.value,
        $app.calendarState.isDark.value,
        $app.calendarState.isCalendarSmall.value,
        $app.calendarState.range.value,
        $app.calendarState.view.value,
        $app.calendarState.isCalendarSmall.value
    ]);
    const keyForRerenderingOnLocaleChange = $app.config.locale.value;
    const isDayOrWeekView = (0, _hooks.useMemo)(()=>{
        return [
            viewWeek.name,
            viewDay.name
        ].includes($app.calendarState.view.value);
    }, [
        $app.calendarState.view.value
    ]);
    return (0, _jsxRuntime.jsx)("header", {
        className: 'sx__calendar-header',
        "data-ccid": headerContentId,
        children: !headerContent && (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
            children: [
                (0, _jsxRuntime.jsxs)("div", {
                    className: 'sx__calendar-header-content',
                    children: [
                        headerContentLeftPrependId && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": headerContentLeftPrependId
                        }),
                        (0, _jsxRuntime.jsx)(TodayButton, {}),
                        (0, _jsxRuntime.jsx)(ForwardBackwardNavigation, {}),
                        (0, _jsxRuntime.jsx)(RangeHeading, {}, $app.config.locale.value),
                        $app.config.showWeekNumbers.value && isDayOrWeekView && (0, _jsxRuntime.jsx)(WeekNumber, {}),
                        headerContentLeftAppendId && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": headerContentLeftAppendId
                        })
                    ]
                }),
                (0, _jsxRuntime.jsxs)("div", {
                    className: 'sx__calendar-header-content',
                    children: [
                        headerContentRightPrependId && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": headerContentRightPrependId
                        }),
                        $app.config.plugins.timezoneSelect && $app.config.plugins.timezoneSelect.isEnabled.value && (0, _jsxRuntime.jsx)($app.config.plugins.timezoneSelect.ComponentFn, {
                            "$app": $app
                        }),
                        $app.config.views.value.length > 1 && (0, _jsxRuntime.jsx)(ViewSelection, {}, keyForRerenderingOnLocaleChange + '-view-selection'),
                        (0, _jsxRuntime.jsx)(AppWrapper, {
                            "$app": datePickerAppSingleton
                        }),
                        headerContentRightAppendId && (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": headerContentRightAppendId
                        })
                    ]
                })
            ]
        })
    });
}
const setWrapperElement = ($app, calendarId)=>{
    $app.elements.calendarWrapper = document.getElementById(calendarId);
};
const setScreenSizeCompatibleView = ($app, isSmall)=>{
    const currentView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
    if (isSmall) {
        if (currentView.hasSmallScreenCompat) return;
        const smallScreenCompatibleView = $app.config.views.value.find((view)=>view.hasSmallScreenCompat);
        if (smallScreenCompatibleView) $app.calendarState.setView(smallScreenCompatibleView.name, $app.datePickerState.selectedDate.value);
    } else {
        if (currentView.hasWideScreenCompat) return;
        const wideScreenCompatibleView = $app.config.views.value.find((view)=>view.hasWideScreenCompat);
        if (wideScreenCompatibleView) $app.calendarState.setView(wideScreenCompatibleView.name, $app.datePickerState.selectedDate.value);
    }
};
const handleWindowResize = ($app)=>{
    const documentRoot = document.documentElement;
    const calendarRoot = $app.elements.calendarWrapper;
    const documentFontSize = +window.getComputedStyle(documentRoot).fontSize.split('p')[0];
    const breakPointFor1RemEquals16px = 700;
    const multiplier = 16 / documentFontSize;
    const smallCalendarBreakpoint = breakPointFor1RemEquals16px / multiplier; // For 16px root font-size, break point is at 43.75rem
    if (!calendarRoot) return;
    const isSmall = $app.config.callbacks.isCalendarSmall ? $app.config.callbacks.isCalendarSmall($app) : calendarRoot.clientWidth < smallCalendarBreakpoint;
    const didIsSmallScreenChange = isSmall !== $app.calendarState.isCalendarSmall.value;
    if (!didIsSmallScreenChange) return;
    $app.calendarState.isCalendarSmall.value = isSmall;
    setScreenSizeCompatibleView($app, isSmall);
};
const getClassForView = ($app)=>{
    return `is-${$app.calendarState.view.value}-view`;
};
function useWrapperClasses($app) {
    const calendarWrapperClass = 'sx__calendar-wrapper';
    const [wrapperClasses, setWrapperClasses] = (0, _hooks.useState)([
        calendarWrapperClass,
        getClassForView($app)
    ]);
    (0, _signals.useSignalEffect)(()=>{
        const classes = [
            calendarWrapperClass
        ];
        if ($app.calendarState.isCalendarSmall.value) classes.push('sx__is-calendar-small');
        if ($app.calendarState.isDark.value) classes.push('is-dark');
        if ($app.config.theme === 'shadcn') classes.push('is-shadcn');
        classes.push(getClassForView($app));
        setWrapperClasses(classes);
    });
    return wrapperClasses;
}
const externalEventToInternal = (event, config)=>{
    const { id, start, end, title, description, location, people, _options, ...foreignProperties } = event;
    return new CalendarEventBuilder(config, id, start, end).withTitle(title).withDescription(description).withLocation(location).withPeople(people).withCalendarId(event.calendarId).withOptions(_options).withForeignProperties(foreignProperties).withCustomContent(event._customContent).withResourceId(event.resourceId).build();
};
const rangeToString = (range)=>{
    if (!range) return null;
    return `${range.start.toString()}-${range.end.toString()}`;
};
function useFetchEvents($app) {
    const hasCalledFetchEventsOnRenderRef = (0, _hooks.useRef)(false);
    const lastFetchedRangeRef = (0, _hooks.useRef)(null);
    const fetchAndSetEvents = async ()=>{
        var _a;
        if (!((_a = $app.config.callbacks) === null || _a === void 0 ? void 0 : _a.fetchEvents) || !$app.calendarState.range.value) return;
        const currentRangeString = rangeToString($app.calendarState.range.value);
        // Skip if we're already fetching for this range
        if (currentRangeString === lastFetchedRangeRef.current) return;
        // Mark this range as being fetched (before async call)
        lastFetchedRangeRef.current = currentRangeString;
        const events = await $app.config.callbacks.fetchEvents($app.calendarState.range.value);
        $app.calendarEvents.list.value = events.map((event)=>externalEventToInternal(event, $app.config));
    };
    (0, _hooks.useEffect)(()=>{
        var _a;
        if (((_a = $app.config.callbacks) === null || _a === void 0 ? void 0 : _a.fetchEvents) && $app.calendarState.range.value && !hasCalledFetchEventsOnRenderRef.current) {
            hasCalledFetchEventsOnRenderRef.current = true;
            fetchAndSetEvents();
        }
    }, []);
    // Call fetchEvents every time the range changes (same as onRangeUpdate)
    // Skip on initial render since we already call it in useEffect
    (0, _signals.useSignalEffect)(()=>{
        var _a;
        if (!((_a = $app.config.callbacks) === null || _a === void 0 ? void 0 : _a.fetchEvents) || !$app.calendarState.range.value || !hasCalledFetchEventsOnRenderRef.current) return;
        fetchAndSetEvents();
    });
}
const initPlugins = ($app)=>{
    Object.values($app.config.plugins).forEach((plugin)=>{
        if (plugin === null || plugin === void 0 ? void 0 : plugin.onRender) plugin.onRender($app);
    });
};
const destroyPlugins = ($app)=>{
    Object.values($app.config.plugins).forEach((plugin)=>{
        if (plugin === null || plugin === void 0 ? void 0 : plugin.destroy) plugin.destroy();
    });
};
const invokePluginsBeforeRender = ($app)=>{
    Object.values($app.config.plugins).forEach((plugin)=>{
        if (plugin === null || plugin === void 0 ? void 0 : plugin.beforeRender) plugin.beforeRender($app);
    });
};
function CalendarWrapper({ $app }) {
    var _a;
    const calendarId = randomStringId();
    const viewContainerId = randomStringId();
    useFetchEvents($app);
    (0, _hooks.useEffect)(()=>{
        var _a;
        setWrapperElement($app, calendarId);
        initPlugins($app);
        if ((_a = $app.config.callbacks) === null || _a === void 0 ? void 0 : _a.onRender) $app.config.callbacks.onRender($app);
        return ()=>destroyPlugins($app);
    }, []);
    const onResize = ()=>{
        handleWindowResize($app);
    };
    (0, _hooks.useEffect)(()=>{
        if ($app.config.isResponsive) {
            onResize();
            window.addEventListener('resize', onResize);
            return ()=>window.removeEventListener('resize', onResize);
        }
    }, []);
    const wrapperClasses = useWrapperClasses($app);
    const [currentView, setCurrentView] = (0, _hooks.useState)();
    (0, _signals.useSignalEffect)(()=>{
        const newView = $app.config.views.value.find((view)=>view.name === $app.calendarState.view.value);
        const viewElement = document.getElementById(viewContainerId);
        if (!newView || !viewElement || newView.name === (currentView === null || currentView === void 0 ? void 0 : currentView.name)) return;
        if (currentView) currentView.destroy();
        setCurrentView(newView);
        newView.render(viewElement, $app);
    });
    const [previousRangeStart, setPreviousRangeStart] = (0, _hooks.useState)('');
    const [transitionClass, setTransitionClass] = (0, _hooks.useState)('');
    (0, _signals.useSignalEffect)(()=>{
        var _a, _b;
        // There is no reason to transition sideways, because the list view is expanded vertically, unlike the other views
        if ($app.calendarState.view.value === InternalViewName.List) return;
        if ($app.config.skipAnimations) return;
        const newRangeStartIsLaterThanPrevious = (((_a = $app.calendarState.range.value) === null || _a === void 0 ? void 0 : _a.start.toString()) || '') > previousRangeStart;
        // Use requestAnimationFrame to ensure smooth animation timing
        requestAnimationFrame(()=>{
            setTransitionClass(newRangeStartIsLaterThanPrevious ? 'sx__slide-left' : 'sx__slide-right');
            setTimeout(()=>{
                setTransitionClass('');
            }, 300); // CORRELATION ID: 3
        });
        setPreviousRangeStart(((_b = $app.calendarState.range.value) === null || _b === void 0 ? void 0 : _b.start.toString()) || '');
    });
    (0, _signals.useSignalEffect)(()=>{
        $app.datePickerConfig.locale.value = $app.config.locale.value;
    });
    return (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
        children: (0, _jsxRuntime.jsx)("div", {
            className: wrapperClasses.join(' '),
            id: calendarId,
            children: (0, _jsxRuntime.jsx)("div", {
                className: 'sx__calendar',
                children: (0, _jsxRuntime.jsxs)(AppContext.Provider, {
                    value: $app,
                    children: [
                        (0, _jsxRuntime.jsx)(CalendarHeader, {}),
                        (0, _jsxRuntime.jsx)("div", {
                            className: [
                                'sx__view-container',
                                transitionClass
                            ].join(' '),
                            id: viewContainerId
                        }),
                        $app.config.plugins.eventModal && $app.config.plugins.eventModal.calendarEvent.value && (0, _jsxRuntime.jsx)($app.config.plugins.eventModal.ComponentFn, {
                            "$app": $app
                        }, (_a = $app.config.plugins.eventModal.calendarEvent.value) === null || _a === void 0 ? void 0 : _a.id)
                    ]
                })
            })
        })
    });
}
class EventsFacadeImpl {
    constructor($app){
        Object.defineProperty(this, "$app", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: $app
        });
    }
    set(events) {
        this.$app.calendarEvents.list.value = events.map((event)=>externalEventToInternal(event, this.$app.config));
    }
    add(event) {
        const newEvent = externalEventToInternal(event, this.$app.config);
        newEvent._createdAt = new Date();
        const copiedEvents = [
            ...this.$app.calendarEvents.list.value
        ];
        copiedEvents.push(newEvent);
        this.$app.calendarEvents.list.value = copiedEvents;
    }
    get(id) {
        var _a;
        return (_a = this.$app.calendarEvents.list.value.find((event)=>event.id === id)) === null || _a === void 0 ? void 0 : _a._getExternalEvent();
    }
    getAll() {
        return this.$app.calendarEvents.list.value.map((event)=>event._getExternalEvent());
    }
    remove(id) {
        const index = this.$app.calendarEvents.list.value.findIndex((event)=>event.id === id);
        const copiedEvents = [
            ...this.$app.calendarEvents.list.value
        ];
        copiedEvents.splice(index, 1);
        this.$app.calendarEvents.list.value = copiedEvents;
    }
    update(event) {
        const index = this.$app.calendarEvents.list.value.findIndex((e)=>e.id === event.id);
        const copiedEvents = [
            ...this.$app.calendarEvents.list.value
        ];
        copiedEvents.splice(index, 1, externalEventToInternal(event, this.$app.config));
        this.$app.calendarEvents.list.value = copiedEvents;
    }
}
class CalendarApp {
    constructor($app){
        var _a;
        Object.defineProperty(this, "$app", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: $app
        });
        Object.defineProperty(this, "events", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendarContainerEl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.events = new EventsFacadeImpl(this.$app);
        invokePluginsBeforeRender(this.$app);
        Object.values(this.$app.config.plugins).forEach((plugin)=>{
            if (!(plugin === null || plugin === void 0 ? void 0 : plugin.name)) return;
            // "hack" for enabling accessing plugins via calendarApp[pluginName]
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            this[plugin.name] = plugin;
        });
        if ((_a = $app.config.callbacks) === null || _a === void 0 ? void 0 : _a.beforeRender) $app.config.callbacks.beforeRender($app);
    }
    render(el) {
        this.calendarContainerEl = el;
        (0, _preact.render)((0, _preact.createElement)(CalendarWrapper, {
            $app: this.$app
        }), el);
    }
    destroy() {
        Object.values(this.$app.config.plugins || {}).forEach((plugin)=>{
            if (!plugin || !plugin.destroy) return;
            plugin.destroy();
        });
        if (this.calendarContainerEl) (0, _preact.render)(null, this.calendarContainerEl);
    }
    setTheme(theme) {
        this.$app.calendarState.isDark.value = theme === 'dark';
    }
    getTheme() {
        return this.$app.calendarState.isDark.value ? 'dark' : 'light';
    }
    /**
     * @internal
     * Purpose: To be consumed by framework adapters for custom component rendering.
     * */ _setCustomComponentFn(fnId, fn) {
        this.$app.config._customComponentFns[fnId] = fn;
    }
    _setDestroyCustomComponentInstance(cb) {
        this.$app.config._destroyCustomComponentInstance = cb;
    }
}
class CalendarAppSingletonImpl {
    constructor(config, timeUnitsImpl, calendarState, datePickerState, translate, datePickerConfig, calendarEvents, elements = {
        calendarWrapper: undefined
    }){
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: config
        });
        Object.defineProperty(this, "timeUnitsImpl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: timeUnitsImpl
        });
        Object.defineProperty(this, "calendarState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: calendarState
        });
        Object.defineProperty(this, "datePickerState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: datePickerState
        });
        Object.defineProperty(this, "translate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: translate
        });
        Object.defineProperty(this, "datePickerConfig", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: datePickerConfig
        });
        Object.defineProperty(this, "calendarEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: calendarEvents
        });
        Object.defineProperty(this, "elements", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: elements
        });
    }
}
class CalendarAppSingletonBuilder {
    constructor(){
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timeUnitsImpl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "datePickerState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendarState", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "translate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "datePickerConfig", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendarEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
    }
    build() {
        return new CalendarAppSingletonImpl(this.config, this.timeUnitsImpl, this.calendarState, this.datePickerState, this.translate, this.datePickerConfig, this.calendarEvents);
    }
    withConfig(config) {
        this.config = config;
        return this;
    }
    withTimeUnitsImpl(timeUnitsImpl) {
        this.timeUnitsImpl = timeUnitsImpl;
        return this;
    }
    withDatePickerState(datePickerState) {
        this.datePickerState = datePickerState;
        return this;
    }
    withCalendarState(calendarState) {
        this.calendarState = calendarState;
        return this;
    }
    withTranslate(translate) {
        this.translate = translate;
        return this;
    }
    withDatePickerConfig(datePickerConfig) {
        this.datePickerConfig = datePickerConfig;
        return this;
    }
    withCalendarEvents(calendarEvents) {
        this.calendarEvents = calendarEvents;
        return this;
    }
}
var DateFormatDelimiter;
(function(DateFormatDelimiter) {
    DateFormatDelimiter["SLASH"] = "/";
    DateFormatDelimiter["DASH"] = "-";
    DateFormatDelimiter["PERIOD"] = ".";
})(DateFormatDelimiter || (DateFormatDelimiter = {}));
var DateFormatOrder;
(function(DateFormatOrder) {
    DateFormatOrder["DMY"] = "DMY";
    DateFormatOrder["MDY"] = "MDY";
    DateFormatOrder["YMD"] = "YMD";
})(DateFormatOrder || (DateFormatOrder = {}));
const formatRules = {
    slashMDY: {
        delimiter: DateFormatDelimiter.SLASH,
        order: DateFormatOrder.MDY
    },
    slashDMY: {
        delimiter: DateFormatDelimiter.SLASH,
        order: DateFormatOrder.DMY
    },
    slashYMD: {
        delimiter: DateFormatDelimiter.SLASH,
        order: DateFormatOrder.YMD
    },
    periodDMY: {
        delimiter: DateFormatDelimiter.PERIOD,
        order: DateFormatOrder.DMY
    },
    dashYMD: {
        delimiter: DateFormatDelimiter.DASH,
        order: DateFormatOrder.YMD
    },
    dashDMY: {
        delimiter: DateFormatDelimiter.DASH,
        order: DateFormatOrder.DMY
    }
};
const dateFormatLocalizedRules = new Map([
    [
        'ca-ES',
        formatRules.slashDMY
    ],
    [
        'cs-CZ',
        formatRules.periodDMY
    ],
    [
        'da-DK',
        formatRules.periodDMY
    ],
    [
        'de-DE',
        formatRules.periodDMY
    ],
    [
        'en-GB',
        formatRules.slashDMY
    ],
    [
        'en-US',
        formatRules.slashMDY
    ],
    [
        'es-ES',
        formatRules.slashDMY
    ],
    [
        'et-EE',
        formatRules.periodDMY
    ],
    [
        'fi-FI',
        formatRules.periodDMY
    ],
    [
        'fr-FR',
        formatRules.slashDMY
    ],
    [
        'fr-CH',
        formatRules.periodDMY
    ],
    [
        'hr-HR',
        formatRules.periodDMY
    ],
    [
        'id-ID',
        formatRules.slashDMY
    ],
    [
        'it-IT',
        formatRules.slashDMY
    ],
    [
        'ja-JP',
        formatRules.slashYMD
    ],
    [
        'ko-KR',
        formatRules.slashYMD
    ],
    [
        'ky-KG',
        formatRules.slashDMY
    ],
    [
        'lt-LT',
        formatRules.dashYMD
    ],
    [
        'mk-MK',
        formatRules.periodDMY
    ],
    [
        'nl-NL',
        formatRules.dashDMY
    ],
    [
        'pl-PL',
        formatRules.periodDMY
    ],
    [
        'pt-BR',
        formatRules.slashDMY
    ],
    [
        'ro-RO',
        formatRules.periodDMY
    ],
    [
        'ru-RU',
        formatRules.periodDMY
    ],
    [
        'sk-SK',
        formatRules.periodDMY
    ],
    [
        'sl-SI',
        formatRules.periodDMY
    ],
    [
        'sr-Latn-RS',
        formatRules.periodDMY
    ],
    [
        'sr-RS',
        formatRules.periodDMY
    ],
    [
        'sv-SE',
        formatRules.dashYMD
    ],
    [
        'tr-TR',
        formatRules.periodDMY
    ],
    [
        'uk-UA',
        formatRules.periodDMY
    ],
    [
        'zh-CN',
        formatRules.slashYMD
    ],
    [
        'zh-TW',
        formatRules.slashYMD
    ]
]);
class LocaleNotSupportedError extends Error {
    constructor(locale){
        super(`Locale not supported: ${locale}`);
    }
}
class InvalidDateFormatError extends Error {
    constructor(dateFormat, locale){
        super(`Invalid date format: ${dateFormat} for locale: ${locale}`);
    }
}
const _getMatchesOrThrow = (format, matcher, locale)=>{
    const matches = format.match(matcher);
    if (!matches) throw new InvalidDateFormatError(format, locale);
    return matches;
};
const toDateString = (format, locale)=>{
    const internationalFormat = /^\d{4}-\d{2}-\d{2}$/;
    if (internationalFormat.test(format)) return format; // allow international format regardless of locale
    const localeDateFormatRule = dateFormatLocalizedRules.get(locale);
    if (!localeDateFormatRule) throw new LocaleNotSupportedError(locale);
    const { order, delimiter } = localeDateFormatRule;
    const pattern224Slashed = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
    const pattern224Dotted = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/;
    const pattern442Slashed = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/;
    if (order === DateFormatOrder.DMY && delimiter === DateFormatDelimiter.SLASH) {
        const matches = _getMatchesOrThrow(format, pattern224Slashed, locale);
        const [, day, month, year] = matches;
        return `${year}-${doubleDigit(+month)}-${doubleDigit(+day)}`;
    }
    if (order === DateFormatOrder.MDY && delimiter === DateFormatDelimiter.SLASH) {
        const matches = _getMatchesOrThrow(format, pattern224Slashed, locale);
        const [, month, day, year] = matches;
        return `${year}-${doubleDigit(+month)}-${doubleDigit(+day)}`;
    }
    if (order === DateFormatOrder.YMD && delimiter === DateFormatDelimiter.SLASH) {
        const matches = _getMatchesOrThrow(format, pattern442Slashed, locale);
        const [, year, month, day] = matches;
        return `${year}-${doubleDigit(+month)}-${doubleDigit(+day)}`;
    }
    if (order === DateFormatOrder.DMY && delimiter === DateFormatDelimiter.PERIOD) {
        const matches = _getMatchesOrThrow(format, pattern224Dotted, locale);
        const [, day, month, year] = matches;
        return `${year}-${doubleDigit(+month)}-${doubleDigit(+day)}`;
    }
    throw new InvalidDateFormatError(format, locale);
};
const getLocalizedDate = (date, locale)=>{
    return toLocalizedDateString(date, locale);
};
const createDatePickerState = (config, selectedDateParam)=>{
    var _a;
    const initialSelectedDate = selectedDateParam instanceof Temporal.PlainDate ? selectedDateParam : Temporal.Now.plainDateISO();
    const isOpen = (0, _signals.signal)(false);
    const isDisabled = (0, _signals.signal)(config.disabled || false);
    const datePickerView = (0, _signals.signal)(DatePickerView.MONTH_DAYS);
    const selectedDate = (0, _signals.signal)(initialSelectedDate);
    const datePickerDate = (0, _signals.signal)(initialSelectedDate);
    const isDark = (0, _signals.signal)(((_a = config.style) === null || _a === void 0 ? void 0 : _a.dark) || false);
    const inputDisplayedValue = (0, _signals.signal)(toLocalizedDateString(initialSelectedDate, config.locale.value));
    const lastValidDisplayedValue = (0, _signals.signal)(inputDisplayedValue.value);
    const handleInput = (newInputValue)=>{
        try {
            const newValue = toDateString(newInputValue, config.locale.value);
            if (newValue < config.min.toString() || newValue > config.max.toString()) {
                inputDisplayedValue.value = lastValidDisplayedValue.value;
                return;
            }
            const { year, month, date: day } = toIntegers(newValue);
            const newPlainDate = Temporal.PlainDate.from({
                year,
                month: month + 1,
                day
            });
            selectedDate.value = newPlainDate;
            datePickerDate.value = newPlainDate;
            lastValidDisplayedValue.value = inputDisplayedValue.value;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (_e) {
        // Nothing to do here. We don't want to log errors when users are typing invalid formats
        }
    };
    (0, _signals.effect)(()=>{
        inputDisplayedValue.value = getLocalizedDate(selectedDate.value, config.locale.value);
    });
    let wasInitialized = false;
    const handleOnChange = (selectedDate)=>{
        if (!wasInitialized) return wasInitialized = true;
        config.listeners.onChange(selectedDate);
    };
    (0, _signals.effect)(()=>{
        var _a;
        if ((_a = config.listeners) === null || _a === void 0 ? void 0 : _a.onChange) handleOnChange(selectedDate.value);
    });
    return {
        inputWrapperElement: (0, _signals.signal)(undefined),
        isOpen,
        isDisabled,
        datePickerView,
        selectedDate,
        datePickerDate,
        inputDisplayedValue,
        handleInput,
        isDark,
        open: ()=>isOpen.value = true,
        close: ()=>isOpen.value = false,
        toggle: ()=>isOpen.value = !isOpen.value,
        setView: (view)=>datePickerView.value = view
    };
};
const datePickerArEG = {
    Date: "\u0627\u0644\u062A\u0627\u0631\u064A\u062E",
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0642\u0627\u062F\u0645",
    'Previous month': "\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0633\u0627\u0628\u0642",
    'Choose Date': "\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u0627\u0631\u064A\u062E"
};
const timePickerArEG = {
    Time: "\u0627\u0644\u0648\u0642\u062A",
    AM: "\u0635",
    PM: "\u0645",
    Cancel: "\u0625\u0644\u063A\u0627\u0621",
    OK: "\u0645\u0648\u0627\u0641\u0642",
    'Select time': "\u0627\u062E\u062A\u0631 \u0627\u0644\u0648\u0642\u062A"
};
const calendarArEG = {
    Today: "\u0627\u0644\u064A\u0648\u0645",
    Month: "\u0627\u0644\u0634\u0647\u0631",
    Week: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639",
    Day: "\u0627\u0644\u064A\u0648\u0645",
    List: "\u0627\u0644\u0642\u0627\u0626\u0645\u0629",
    'Select View': "\u0627\u062E\u062A\u0631 \u0627\u0644\u0639\u0631\u0636",
    '+ {{n}} events': "+ {{n}} \u0627\u0644\u0623\u062D\u062F\u0627\u062B",
    '+ 1 event': "+ 1 \u062D\u062F\u062B",
    'No events': "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u062F\u0627\u062B",
    'Next period': "\u0627\u0644\u0641\u062A\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",
    'Previous period': "\u0627\u0644\u0641\u062A\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",
    to: "\u0625\u0644\u0649",
    'Full day- and multiple day events': "\u0623\u062D\u062F\u0627\u062B \u0644\u064A\u0648\u0645 \u0643\u0627\u0645\u0644 \u0623\u0648 \u0644\u0639\u062F\u0629 \u0623\u064A\u0627\u0645",
    'Link to {{n}} more events on {{date}}': "\u0631\u0627\u0628\u0637 \u0625\u0644\u0649 {{n}} \u0623\u062D\u062F\u0627\u062B \u0623\u062E\u0631\u0649 \u0641\u064A {{date}}",
    'Link to 1 more event on {{date}}': "\u0631\u0627\u0628\u0637 \u0625\u0644\u0649 \u062D\u062F\u062B \u0622\u062E\u0631 \u0641\u064A {{date}}",
    CW: "\u0627\u0644\u0623\u0633\u0628\u0648\u0639 {{week}}",
    View: "\u0639\u0631\u0636"
};
const arEG = {
    ...calendarArEG,
    ...datePickerArEG,
    ...timePickerArEG
};
const datePickerDeDE = {
    Date: 'Datum',
    'MM/DD/YYYY': 'TT.MM.JJJJ',
    'Next month': "N\xe4chster Monat",
    'Previous month': 'Vorheriger Monat',
    'Choose Date': "Datum ausw\xe4hlen"
};
const calendarDeDE = {
    Today: 'Heute',
    Month: 'Monat',
    Week: 'Woche',
    Day: 'Tag',
    List: 'Liste',
    'Select View': "Ansicht ausw\xe4hlen",
    View: 'Ansicht',
    '+ {{n}} events': '+ {{n}} Ereignisse',
    '+ 1 event': '+ 1 Ereignis',
    'No events': 'Keine Ereignisse',
    'Next period': "N\xe4chster Zeitraum",
    'Previous period': 'Vorheriger Zeitraum',
    to: 'bis',
    'Full day- and multiple day events': "Ganzt\xe4gige und mehrt\xe4gige Termine",
    'Link to {{n}} more events on {{date}}': 'Link zu {{n}} weiteren Terminen am {{date}}',
    'Link to 1 more event on {{date}}': 'Link zu 1 weiterem Termin am {{date}}',
    CW: 'KW {{week}}'
};
const timePickerDeDE = {
    Time: 'Uhrzeit',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Abbrechen',
    OK: 'OK',
    'Select time': "Uhrzeit ausw\xe4hlen"
};
const deDE = {
    ...datePickerDeDE,
    ...calendarDeDE,
    ...timePickerDeDE
};
const datePickerEnUS = {
    Date: 'Date',
    'MM/DD/YYYY': 'MM/DD/YYYY',
    'Next month': 'Next month',
    'Previous month': 'Previous month',
    'Choose Date': 'Choose Date'
};
const calendarEnUS = {
    Today: 'Today',
    Month: 'Month',
    Week: 'Week',
    Day: 'Day',
    List: 'List',
    'Select View': 'Select View',
    View: 'View',
    '+ {{n}} events': '+ {{n}} events',
    '+ 1 event': '+ 1 event',
    'No events': 'No events',
    'Next period': 'Next period',
    'Previous period': 'Previous period',
    to: 'to',
    'Full day- and multiple day events': 'Full day- and multiple day events',
    'Link to {{n}} more events on {{date}}': 'Link to {{n}} more events on {{date}}',
    'Link to 1 more event on {{date}}': 'Link to 1 more event on {{date}}',
    CW: 'Week {{week}}'
};
const timePickerEnUS = {
    Time: 'Time',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Cancel',
    OK: 'OK',
    'Select time': 'Select time'
};
const enUS = {
    ...datePickerEnUS,
    ...calendarEnUS,
    ...timePickerEnUS
};
const datePickerItIT = {
    Date: 'Data',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': 'Mese successivo',
    'Previous month': 'Mese precedente',
    'Choose Date': 'Scegli la data'
};
const calendarItIT = {
    Today: 'Oggi',
    Month: 'Mese',
    Week: 'Settimana',
    Day: 'Giorno',
    List: 'Lista',
    'Select View': 'Seleziona la vista',
    View: 'Vista',
    '+ {{n}} events': '+ {{n}} eventi',
    '+ 1 event': '+ 1 evento',
    'No events': 'Nessun evento',
    'Next period': 'Periodo successivo',
    'Previous period': 'Periodo precedente',
    to: 'a',
    'Full day- and multiple day events': 'Eventi della giornata e plurigiornalieri',
    'Link to {{n}} more events on {{date}}': "Link a {{n}} eventi in pi\xf9 il {{date}}",
    'Link to 1 more event on {{date}}': "Link a 1 evento in pi\xf9 il {{date}}",
    CW: 'Settimana {{week}}'
};
const timePickerItIT = {
    Time: 'Ora',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Annulla',
    OK: 'OK',
    'Select time': 'Seleziona ora'
};
const itIT = {
    ...datePickerItIT,
    ...calendarItIT,
    ...timePickerItIT
};
const datePickerEnGB = {
    Date: 'Date',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': 'Next month',
    'Previous month': 'Previous month',
    'Choose Date': 'Choose Date'
};
const calendarEnGB = {
    Today: 'Today',
    Month: 'Month',
    Week: 'Week',
    Day: 'Day',
    List: 'List',
    'Select View': 'Select View',
    '+ {{n}} events': '+ {{n}} events',
    '+ 1 event': '+ 1 event',
    'No events': 'No events',
    'Next period': 'Next period',
    'Previous period': 'Previous period',
    to: 'to',
    'Full day- and multiple day events': 'Full day- and multiple day events',
    'Link to {{n}} more events on {{date}}': 'Link to {{n}} more events on {{date}}',
    'Link to 1 more event on {{date}}': 'Link to 1 more event on {{date}}',
    CW: 'Week {{week}}',
    View: 'View'
};
const timePickerEnGB = {
    Time: 'Time',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Cancel',
    OK: 'OK',
    'Select time': 'Select time'
};
const enGB = {
    ...datePickerEnGB,
    ...calendarEnGB,
    ...timePickerEnGB
};
const datePickerSvSE = {
    Date: 'Datum',
    'MM/DD/YYYY': "\xc5\xc5\xc5\xc5-MM-DD",
    'Next month': "N\xe4sta m\xe5nad",
    'Previous month': "F\xf6reg\xe5ende m\xe5nad",
    'Choose Date': "V\xe4lj datum"
};
const calendarSvSE = {
    Today: 'Idag',
    Month: "M\xe5nad",
    Week: 'Vecka',
    Day: 'Dag',
    List: 'Lista',
    'Select View': "V\xe4lj vy",
    View: 'Vy',
    '+ {{n}} events': "+ {{n}} h\xe4ndelser",
    '+ 1 event': "+ 1 h\xe4ndelse",
    'No events': "Inga h\xe4ndelser",
    'Next period': "N\xe4sta period",
    'Previous period': "F\xf6reg\xe5ende period",
    to: 'till',
    'Full day- and multiple day events': "Heldags- och flerdagsh\xe4ndelser",
    'Link to {{n}} more events on {{date}}': "L\xe4nk till {{n}} fler h\xe4ndelser den {{date}}",
    'Link to 1 more event on {{date}}': "L\xe4nk till 1 h\xe4ndelse till den {{date}}",
    CW: 'Vecka {{week}}'
};
const timePickerSvSE = {
    Time: 'Tid',
    AM: 'FM',
    PM: 'EM',
    Cancel: 'Avbryt',
    OK: 'OK',
    'Select time': "V\xe4lj tid"
};
const svSE = {
    ...datePickerSvSE,
    ...calendarSvSE,
    ...timePickerSvSE
};
const datePickerZhCN = {
    Date: "\u65E5\u671F",
    'MM/DD/YYYY': "\u5E74/\u6708/\u65E5",
    'Next month': "\u4E0B\u4E2A\u6708",
    'Previous month': "\u4E0A\u4E2A\u6708",
    'Choose Date': "\u9009\u62E9\u65E5\u671F"
};
const calendarZhCN = {
    Today: "\u4ECA\u5929",
    Month: "\u6708",
    Week: "\u5468",
    Day: "\u65E5",
    List: "\u5217\u8868",
    'Select View': "\u9009\u62E9\u89C6\u56FE",
    View: "\u89C6\u56FE",
    '+ {{n}} events': "+ {{n}} \u573A\u6D3B\u52A8",
    '+ 1 event': "+ 1 \u6D3B\u52A8",
    'No events': "\u6CA1\u6709\u6D3B\u52A8",
    'Next period': "\u4E0B\u4E00\u6BB5\u65F6\u95F4",
    'Previous period': "\u4E0A\u4E00\u6BB5\u65F6\u95F4",
    to: "\u81F3",
    'Full day- and multiple day events': "\u5168\u5929\u548C\u591A\u5929\u6D3B\u52A8",
    'Link to {{n}} more events on {{date}}': "\u94FE\u63A5\u5230{{date}}\u4E0A\u7684{{n}}\u4E2A\u66F4\u591A\u6D3B\u52A8",
    'Link to 1 more event on {{date}}': "\u94FE\u63A5\u5230{{date}}\u4E0A\u76841\u4E2A\u66F4\u591A\u6D3B\u52A8",
    CW: "\u7B2C{{week}}\u5468"
};
const timePickerZhCN = {
    Time: "\u65F6\u95F4",
    AM: "\u4E0A\u5348",
    PM: "\u4E0B\u5348",
    Cancel: "\u53D6\u6D88",
    OK: "\u786E\u5B9A",
    'Select time': "\u9009\u62E9\u65F6\u95F4"
};
const zhCN = {
    ...datePickerZhCN,
    ...calendarZhCN,
    ...timePickerZhCN
};
const datePickerZhTW = {
    Date: "\u65E5\u671F",
    'MM/DD/YYYY': "\u5E74/\u6708/\u65E5",
    'Next month': "\u4E0B\u500B\u6708",
    'Previous month': "\u4E0A\u500B\u6708",
    'Choose Date': "\u9078\u64C7\u65E5\u671F"
};
const calendarZhTW = {
    Today: "\u4ECA\u5929",
    Month: "\u6708",
    Week: "\u5468",
    Day: "\u65E5",
    List: "\u5217\u8868",
    'Select View': "\u9078\u64C7\u6AA2\u8996\u6A21\u5F0F",
    View: "\u6AA2\u8996",
    '+ {{n}} events': "+ {{n}} \u5834\u6D3B\u52D5",
    '+ 1 event': "+ 1 \u6D3B\u52D5",
    'No events': "\u6C92\u6709\u6D3B\u52D5",
    'Next period': "\u4E0B\u4E00\u6BB5\u6642\u9593",
    'Previous period': "\u4E0A\u4E00\u6BB5\u6642\u9593",
    to: "\u5230",
    'Full day- and multiple day events': "\u5168\u5929\u548C\u591A\u5929\u6D3B\u52D5",
    'Link to {{n}} more events on {{date}}': "\u9023\u63A5\u5230{{date}}\u4E0A\u7684{{n}}\u500B\u66F4\u591A\u6D3B\u52D5",
    'Link to 1 more event on {{date}}': "\u9023\u63A5\u5230{{date}}\u4E0A\u76841\u500B\u66F4\u591A\u6D3B\u52D5",
    CW: "\u7B2C{{week}}\u5468"
};
const timePickerZhTW = {
    Time: "\u6642\u9593",
    AM: "\u4E0A\u5348",
    PM: "\u4E0B\u5348",
    Cancel: "\u53D6\u6D88",
    OK: "\u78BA\u5B9A",
    'Select time': "\u9078\u64C7\u6642\u9593"
};
const zhTW = {
    ...datePickerZhTW,
    ...calendarZhTW,
    ...timePickerZhTW
};
const datePickerJaJP = {
    Date: "\u65E5\u4ED8",
    'MM/DD/YYYY': "\u5E74/\u6708/\u65E5",
    'Next month': "\u6B21\u306E\u6708",
    'Previous month': "\u524D\u306E\u6708",
    'Choose Date': "\u65E5\u4ED8\u3092\u9078\u629E"
};
const calendarJaJP = {
    Today: "\u4ECA\u65E5",
    Month: "\u6708",
    Week: "\u9031",
    Day: "\u65E5",
    List: "\u30EA\u30B9\u30C8",
    'Select View': "\u30D3\u30E5\u30FC\u3092\u9078\u629E",
    View: "\u30D3\u30E5\u30FC",
    '+ {{n}} events': "+ {{n}} \u30A4\u30D9\u30F3\u30C8",
    '+ 1 event': "+ 1 \u30A4\u30D9\u30F3\u30C8",
    'No events': "\u30A4\u30D9\u30F3\u30C8\u306A\u3057",
    'Next period': "\u6B21\u306E\u671F\u9593",
    'Previous period': "\u524D\u306E\u671F\u9593",
    to: "\u304B\u3089",
    'Full day- and multiple day events': "\u7D42\u65E5\u304A\u3088\u3073\u8907\u6570\u65E5\u30A4\u30D9\u30F3\u30C8",
    'Link to {{n}} more events on {{date}}': "{{date}} \u306B{{n}}\u4EF6\u306E\u30A4\u30D9\u30F3\u30C8\u3078\u306E\u30EA\u30F3\u30AF",
    'Link to 1 more event on {{date}}': "{{date}} \u306B1\u4EF6\u306E\u30A4\u30D9\u30F3\u30C8\u3078\u306E\u30EA\u30F3\u30AF",
    CW: "\u9031 {{week}}"
};
const timePickerJaJP = {
    Time: "\u6642\u9593",
    AM: "\u5348\u524D",
    PM: "\u5348\u5F8C",
    Cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    OK: 'OK',
    'Select time': "\u6642\u9593\u3092\u9078\u629E"
};
const jaJP = {
    ...datePickerJaJP,
    ...calendarJaJP,
    ...timePickerJaJP
};
const datePickerRuRU = {
    Date: "\u0414\u0430\u0442\u0430",
    'MM/DD/YYYY': "\u041C\u041C/\u0414\u0414/\u0413\u0413\u0413\u0413",
    'Next month': "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u0435\u0441\u044F\u0446",
    'Previous month': "\u041F\u0440\u043E\u0448\u043B\u044B\u0439 \u043C\u0435\u0441\u044F\u0446",
    'Choose Date': "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0430\u0442\u0443"
};
const calendarRuRU = {
    Today: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
    Month: "\u041C\u0435\u0441\u044F\u0446",
    Week: "\u041D\u0435\u0434\u0435\u043B\u044F",
    Day: "\u0414\u0435\u043D\u044C",
    List: "\u0421\u043F\u0438\u0441\u043E\u043A",
    'Select View': "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0438\u0434",
    '+ {{n}} events': "+ {{n}} \u0441\u043E\u0431\u044B\u0442\u0438\u044F",
    '+ 1 event': "+ 1 \u0441\u043E\u0431\u044B\u0442\u0438\u0435",
    'No events': "\u041D\u0435\u0442 \u0441\u043E\u0431\u044B\u0442\u0438\u0439",
    'Next period': "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",
    'Previous period': "\u041F\u0440\u043E\u0448\u043B\u044B\u0439 \u043F\u0435\u0440\u0438\u043E\u0434",
    to: "\u043F\u043E",
    'Full day- and multiple day events': "\u0421\u043E\u0431\u044B\u0442\u0438\u044F \u043D\u0430 \u0446\u0435\u043B\u044B\u0439 \u0434\u0435\u043D\u044C \u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
    'Link to {{n}} more events on {{date}}': "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 {{n}} \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0441\u043E\u0431\u044B\u0442\u0438\u0439 \u043D\u0430 {{date}}",
    'Link to 1 more event on {{date}}': "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 1 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0441\u043E\u0431\u044B\u0442\u0438\u0435 \u043D\u0430 {{date}}",
    CW: "\u041D\u0435\u0434\u0435\u043B\u044F {{week}}",
    View: "\u0412\u0438\u0434"
};
const timePickerRuRU = {
    Time: "\u0412\u0440\u0435\u043C\u044F",
    AM: 'AM',
    PM: 'PM',
    Cancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
    OK: "\u041E\u041A",
    'Select time': "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0440\u0435\u043C\u044F"
};
const ruRU = {
    ...datePickerRuRU,
    ...calendarRuRU,
    ...timePickerRuRU
};
const datePickerKoKR = {
    Date: "\uC77C\uC790",
    'MM/DD/YYYY': "\uB144/\uC6D4/\uC77C",
    'Next month': "\uB2E4\uC74C \uB2EC",
    'Previous month': "\uC774\uC804 \uB2EC",
    'Choose Date': "\uB0A0\uC9DC \uC120\uD0DD"
};
const calendarKoKR = {
    Today: "\uC624\uB298",
    Month: "\uC6D4",
    Week: "\uC8FC",
    Day: "\uC77C",
    List: "\uBAA9\uB85D",
    'Select View': "\uBCF4\uAE30 \uC120\uD0DD",
    '+ {{n}} events': "+ {{n}} \uC77C\uC815\uB4E4",
    '+ 1 event': "+ 1 \uC77C\uC815",
    'No events': "\uC77C\uC815 \uC5C6\uC74C",
    'Next period': "\uB2E4\uC74C",
    'Previous period': "\uC774\uC804",
    to: "\uBD80\uD130",
    'Full day- and multiple day events': "\uC885\uC77C \uBC0F \uBCF5\uC218\uC77C \uC77C\uC815",
    'Link to {{n}} more events on {{date}}': "{{date}}\uC5D0 {{n}}\uAC1C \uC774\uC0C1\uC758 \uC774\uBCA4\uD2B8\uB85C \uC774\uB3D9",
    'Link to 1 more event on {{date}}': "{{date}}\uC5D0 1\uAC1C \uC774\uC0C1\uC758 \uC774\uBCA4\uD2B8\uB85C \uC774\uB3D9",
    CW: "{{week}}\uC8FC",
    View: "\uBCF4\uAE30"
};
const timePickerKoKR = {
    Time: "\uC2DC\uAC04",
    AM: "\uC624\uC804",
    PM: "\uC624\uD6C4",
    Cancel: "\uCDE8\uC18C",
    OK: "\uD655\uC778",
    'Select time': "\uC2DC\uAC04 \uC120\uD0DD"
};
const koKR = {
    ...datePickerKoKR,
    ...calendarKoKR,
    ...timePickerKoKR
};
const datePickerFrFR = {
    Date: 'Date',
    'MM/DD/YYYY': 'JJ/MM/AAAA',
    'Next month': 'Mois suivant',
    'Previous month': "Mois pr\xe9c\xe9dent",
    'Choose Date': 'Choisir une date'
};
const calendarFrFR = {
    Today: "Aujourd'hui",
    Month: 'Mois',
    Week: 'Semaine',
    Day: 'Jour',
    List: 'Liste',
    'Select View': "S\xe9lectionner la vue",
    View: 'Vue',
    '+ {{n}} events': "+ {{n}} \xe9v\xe9nements",
    '+ 1 event': "+ 1 \xe9v\xe9nement",
    'No events': "Aucun \xe9v\xe9nement",
    'Next period': "P\xe9riode suivante",
    'Previous period': "P\xe9riode pr\xe9c\xe9dente",
    to: 'au',
    'Full day- and multiple day events': "\xc9v\xe9nements sur une journ\xe9e ou plusieurs jours",
    'Link to {{n}} more events on {{date}}': "Lien vers {{n}} \xe9v\xe9nements suppl\xe9mentaires le {{date}}",
    'Link to 1 more event on {{date}}': "Lien vers 1 \xe9v\xe9nement suppl\xe9mentaire le {{date}}",
    CW: 'S{{week}}'
};
const timePickerFrFR = {
    Time: 'Heure',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Annuler',
    OK: 'OK',
    'Select time': "S\xe9lectionner l'heure"
};
const frFR = {
    ...datePickerFrFR,
    ...calendarFrFR,
    ...timePickerFrFR
};
const datePickerDaDK = {
    Date: 'Dato',
    'MM/DD/YYYY': "\xc5\xc5\xc5\xc5-MM-DD",
    'Next month': "N\xe6ste m\xe5ned",
    'Previous month': "Foreg\xe5ende m\xe5ned",
    'Choose Date': "V\xe6lg dato"
};
const calendarDaDK = {
    Today: 'I dag',
    Month: "M\xe5ned",
    Week: 'Uge',
    Day: 'Dag',
    List: 'Liste',
    'Select View': "V\xe6lg visning",
    '+ {{n}} events': '+ {{n}} begivenheder',
    '+ 1 event': '+ 1 begivenhed',
    'No events': 'Ingen begivenheder',
    'Next period': "N\xe6ste periode",
    'Previous period': "Forg\xe5ende periode",
    to: 'til',
    'Full day- and multiple day events': 'Heldagsbegivenheder og flerdagsbegivenheder',
    'Link to {{n}} more events on {{date}}': 'Link til {{n}} flere begivenheder den {{date}}',
    'Link to 1 more event on {{date}}': 'Link til 1 mere begivenhed den {{date}}',
    CW: 'Uge {{week}}',
    View: 'Visning'
};
const timePickerDaDK = {
    Time: 'Tid',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Annuller',
    OK: 'OK',
    'Select time': "V\xe6lg tid"
};
const daDK = {
    ...datePickerDaDK,
    ...calendarDaDK,
    ...timePickerDaDK
};
const datePickerPlPL = {
    Date: 'Data',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "Nast\u0119pny miesi\u0105c",
    'Previous month': "Poprzedni miesi\u0105c",
    'Choose Date': "Wybiewrz dat\u0119"
};
const calendarPlPL = {
    Today: 'Dzisiaj',
    Month: "Miesi\u0105c",
    Week: "Tydzie\u0144",
    Day: "Dzie\u0144",
    List: 'Lista',
    'Select View': 'Wybierz widok',
    '+ {{n}} events': '+ {{n}} wydarzenia',
    '+ 1 event': '+ 1 wydarzenie',
    'No events': "Brak wydarze\u0144",
    'Next period': "Nast\u0119pny okres",
    'Previous period': 'Poprzedni okres',
    to: 'do',
    'Full day- and multiple day events': "Wydarzenia ca\u0142odniowe i wielodniowe",
    'Link to {{n}} more events on {{date}}': "Link do {{n}} kolejnych wydarze\u0144 w dniu {{date}}",
    'Link to 1 more event on {{date}}': 'Link do 1 kolejnego wydarzenia w dniu {{date}}',
    CW: "Tydzie\u0144 {{week}}",
    View: 'Widok'
};
const timePickerPlPL = {
    Time: 'Godzina',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Anuluj',
    OK: 'OK',
    'Select time': "Wybierz godzin\u0119"
};
const plPL = {
    ...datePickerPlPL,
    ...calendarPlPL,
    ...timePickerPlPL
};
const datePickerEsES = {
    Date: 'Fecha',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': 'Siguiente mes',
    'Previous month': 'Mes anterior',
    'Choose Date': 'Seleccione una fecha'
};
const calendarEsES = {
    Today: 'Hoy',
    Month: 'Mes',
    Week: 'Semana',
    Day: "D\xeda",
    List: 'Lista',
    'Select View': 'Seleccionar vista',
    View: 'Vista',
    '+ {{n}} events': '+ {{n}} eventos',
    '+ 1 event': '+ 1 evento',
    'No events': 'No hay eventos',
    'Next period': "Siguiente per\xedodo",
    'Previous period': "Per\xedodo anterior",
    to: 'a',
    'Full day- and multiple day events': "D\xeda completo y eventos de m\xfaltiples d\xedas",
    'Link to {{n}} more events on {{date}}': "Enlace a {{n}} eventos m\xe1s el {{date}}",
    'Link to 1 more event on {{date}}': "Enlace a 1 evento m\xe1s el {{date}}",
    CW: 'Semana {{week}}'
};
const timePickerEsES = {
    Time: 'Hora',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Cancelar',
    OK: 'Aceptar',
    'Select time': 'Seleccionar hora'
};
const esES = {
    ...datePickerEsES,
    ...calendarEsES,
    ...timePickerEsES
};
const calendarNlNL = {
    Today: 'Vandaag',
    Month: 'Maand',
    Week: 'Week',
    Day: 'Dag',
    List: 'Lijst',
    'Select View': 'Kies weergave',
    '+ {{n}} events': '+ {{n}} gebeurtenissen',
    '+ 1 event': '+ 1 gebeurtenis',
    'No events': 'Geen gebeurtenissen',
    'Next period': 'Volgende periode',
    'Previous period': 'Vorige periode',
    to: 'tot',
    'Full day- and multiple day events': 'Evenementen van een hele dag en meerdere dagen',
    'Link to {{n}} more events on {{date}}': 'Link naar {{n}} meer evenementen op {{date}}',
    'Link to 1 more event on {{date}}': 'Link naar 1 meer evenement op {{date}}',
    CW: 'Week {{week}}',
    View: 'Weergave'
};
const datePickerNlNL = {
    Date: 'Datum',
    'MM/DD/YYYY': 'DD-MM-JJJJ',
    'Next month': 'Volgende maand',
    'Previous month': 'Vorige maand',
    'Choose Date': 'Kies datum'
};
const timePickerNlNL = {
    Time: 'Tijd',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Annuleren',
    OK: 'OK',
    'Select time': 'Selecteer tijd'
};
const nlNL = {
    ...datePickerNlNL,
    ...calendarNlNL,
    ...timePickerNlNL
};
const datePickerPtBR = {
    Date: 'Data',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "M\xeas seguinte",
    'Previous month': "M\xeas anterior",
    'Choose Date': 'Escolha uma data'
};
const calendarPtBR = {
    Today: 'Hoje',
    Month: "M\xeas",
    Week: 'Semana',
    Day: 'Dia',
    List: 'Lista',
    'Select View': "Selecione uma visualiza\xe7\xe3o",
    '+ {{n}} events': '+ {{n}} eventos',
    '+ 1 event': '+ 1 evento',
    'No events': 'Sem eventos',
    'Next period': "Per\xedodo seguinte",
    'Previous period': "Per\xedodo anterior",
    to: 'a',
    'Full day- and multiple day events': "Dia inteiro e eventos de v\xe1rios dias",
    'Link to {{n}} more events on {{date}}': 'Link para mais {{n}} eventos em {{date}}',
    'Link to 1 more event on {{date}}': 'Link para mais 1 evento em {{date}}',
    CW: 'Semana {{week}}',
    View: "Visualiza\xe7\xe3o"
};
const timePickerPtBR = {
    Time: 'Hora',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Cancelar',
    OK: 'OK',
    'Select time': 'Selecionar hora'
};
const ptBR = {
    ...datePickerPtBR,
    ...calendarPtBR,
    ...timePickerPtBR
};
const datePickerSkSK = {
    Date: "D\xe1tum",
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "\u010Eal\u0161\xed mesiac",
    'Previous month': "Predch\xe1dzaj\xfaci mesiac",
    'Choose Date': "Vyberte d\xe1tum"
};
const calendarSkSK = {
    Today: 'Dnes',
    Month: 'Mesiac',
    Week: "T\xfd\u017Ede\u0148",
    Day: "De\u0148",
    List: 'Zoznam',
    'Select View': 'Vyberte zobrazenie',
    '+ {{n}} events': '+ {{n}} udalosti',
    '+ 1 event': "+ 1 udalos\u0165",
    'No events': "\u017Diadne udalosti",
    'Next period': "\u010Eal\u0161ie obdobie",
    'Previous period': "Predch\xe1dzaj\xface obdobie",
    to: 'do',
    'Full day- and multiple day events': "Celodenn\xe9 a viacd\u0148ov\xe9 udalosti",
    'Link to {{n}} more events on {{date}}': "Odkaz na {{n}} \u010Fal\u0161\xedch udalost\xed d\u0148a {{date}}",
    'Link to 1 more event on {{date}}': "Odkaz na 1 \u010Fal\u0161iu udalos\u0165 d\u0148a {{date}}",
    CW: "{{week}}. t\xfd\u017Ede\u0148",
    View: 'Zobrazenie'
};
const timePickerSkSK = {
    Time: "\u010Cas",
    AM: 'AM',
    PM: 'PM',
    Cancel: "Zru\u0161i\u0165",
    OK: 'OK',
    'Select time': "Vybra\u0165 \u010Das"
};
const skSK = {
    ...datePickerSkSK,
    ...calendarSkSK,
    ...timePickerSkSK
};
const datePickerMkMK = {
    Date: "\u0414\u0430\u0442\u0443\u043C",
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "\u0421\u043B\u0435\u0434\u0435\u043D \u043C\u0435\u0441\u0435\u0446",
    'Previous month': "\u041F\u0440\u0435\u0442\u0445\u043E\u0434\u0435\u043D \u043C\u0435\u0441\u0435\u0446",
    'Choose Date': "\u0418\u0437\u0431\u0435\u0440\u0438 \u0414\u0430\u0442\u0443\u043C"
};
const calendarMkMK = {
    Today: "\u0414\u0435\u043D\u0435\u0441",
    Month: "\u041C\u0435\u0441\u0435\u0446",
    Week: "\u041D\u0435\u0434\u0435\u043B\u0430",
    Day: "\u0414\u0435\u043D",
    List: "\u041B\u0438\u0441\u0442\u0430",
    'Select View': "\u0418\u0437\u0431\u0435\u0440\u0438 \u041F\u0440\u0435\u0433\u043B\u0435\u0434",
    '+ {{n}} events': "+ {{n}} \u043D\u0430\u0441\u0442\u0430\u043D\u0438",
    '+ 1 event': "+ 1 \u043D\u0430\u0441\u0442\u0430\u043D",
    'No events': "\u041D\u0435\u043C\u0430 \u043D\u0430\u0441\u0442\u0430\u043D\u0438",
    'Next period': "\u0421\u043B\u0435\u0434\u0435\u043D \u043F\u0435\u0440\u0438\u043E\u0434",
    'Previous period': "\u041F\u0440\u0435\u0442\u0445\u043E\u0434\u0435\u043D \u043F\u0435\u0440\u0438\u043E\u0434",
    to: "\u0434\u043E",
    'Full day- and multiple day events': "\u0426\u0435\u043B\u043E\u0434\u043D\u0435\u0432\u043D\u0438 \u0438 \u043F\u043E\u0432\u0435\u045C\u0435\u0434\u043D\u0435\u0432\u043D\u0438 \u043D\u0430\u0441\u0442\u0430\u043D\u0438",
    'Link to {{n}} more events on {{date}}': "\u041B\u0438\u043D\u043A \u0434\u043E {{n}} \u043F\u043E\u0432\u0435\u045C\u0435 \u043D\u0430\u0441\u0442\u0430\u043D\u0438 \u043D\u0430 {{date}}",
    'Link to 1 more event on {{date}}': "\u041B\u0438\u043D\u043A \u0434\u043E 1 \u043F\u043E\u0432\u0435\u045C\u0435 \u043D\u0430\u0441\u0442\u0430\u043D \u043D\u0430 {{date}}",
    CW: "\u041D\u0435\u0434\u0435\u043B\u0430 {{week}}",
    View: "\u041F\u0440\u0435\u0433\u043B\u0435\u0434"
};
const timePickerMkMK = {
    Time: "\u0412\u0440\u0435\u043C\u0435",
    AM: 'AM',
    PM: 'PM',
    Cancel: "\u041E\u0442\u043A\u0430\u0436\u0438",
    OK: "\u0423 \u0440\u0435\u0434\u0443",
    'Select time': "\u0418\u0437\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u0435"
};
const mkMK = {
    ...datePickerMkMK,
    ...calendarMkMK,
    ...timePickerMkMK
};
const datePickerNbNO = {
    Date: 'Dato',
    'MM/DD/YYYY': 'DD.MM.YYYY',
    'Next month': "Neste m\xe5ned",
    'Previous month': "Forrige m\xe5ned",
    'Choose Date': 'Velg dato'
};
const calendarNbNO = {
    Today: 'I dag',
    Month: "M\xe5ned",
    Week: 'Uke',
    Day: 'Dag',
    List: 'Liste',
    'Select View': 'Velg visning',
    View: 'Visning',
    '+ {{n}} events': '+ {{n}} hendelser',
    '+ 1 event': '+ 1 hendelse',
    'No events': 'Ingen hendelser',
    'Next period': 'Neste periode',
    'Previous period': 'Forrige periode',
    to: 'til',
    'Full day- and multiple day events': 'Heldags- og flerdagshendelser',
    'Link to {{n}} more events on {{date}}': "Lenke til {{n}} flere hendelser p\xe5 {{date}}",
    'Link to 1 more event on {{date}}': "Lenke til 1 hendelse til p\xe5 {{date}}",
    CW: 'Uke {{week}}'
};
const timePickerNbNO = {
    Time: 'Tid',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Avbryt',
    OK: 'OK',
    'Select time': 'Velg tid'
};
const nbNO = {
    ...datePickerNbNO,
    ...calendarNbNO,
    ...timePickerNbNO
};
const datePickerTrTR = {
    Date: 'Tarih',
    'MM/DD/YYYY': 'GG/AA/YYYY',
    'Next month': 'Sonraki ay',
    'Previous month': "\xd6nceki ay",
    'Choose Date': "Tarih Se\xe7"
};
const calendarTrTR = {
    Today: "Bug\xfcn",
    Month: "Ayl\u0131k",
    Week: "Haftal\u0131k",
    Day: "G\xfcnl\xfck",
    List: 'Liste',
    'Select View': "G\xf6r\xfcn\xfcm Se\xe7",
    '+ {{n}} events': '+ {{n}} etkinlikler',
    '+ 1 event': '+ 1 etkinlik',
    'No events': 'Etkinlik yok',
    'Next period': "Sonraki d\xf6nem",
    'Previous period': "\xd6nceki d\xf6nem",
    to: 'dan',
    'Full day- and multiple day events': "T\xfcm g\xfcn ve \xe7oklu g\xfcn etkinlikleri",
    'Link to {{n}} more events on {{date}}': "{{date}} tarihinde {{n}} etkinli\u011Fe ba\u011Flant\u0131",
    'Link to 1 more event on {{date}}': "{{date}} tarihinde 1 etkinli\u011Fe ba\u011Flant\u0131",
    CW: '{{week}}. Hafta',
    View: "G\xf6r\xfcn\xfcm"
};
const timePickerTrTR = {
    Time: 'Zaman',
    AM: "\xd6\xd6",
    PM: "\xd6S",
    Cancel: "\u0130ptal",
    OK: 'Tamam',
    'Select time': "Zaman\u0131 se\xe7"
};
const trTR = {
    ...datePickerTrTR,
    ...calendarTrTR,
    ...timePickerTrTR
};
const datePickerKyKG = {
    Date: "\u0414\u0430\u0442\u0430\u0441\u044B",
    'MM/DD/YYYY': "\u0410\u0410/\u041A\u041A/\u0416\u0416\u0416\u0416",
    'Next month': "\u041A\u0438\u0439\u0438\u043D\u043A\u0438 \u0430\u0439",
    'Previous month': "\u04E8\u0442\u043A\u04E9\u043D \u0430\u0439",
    'Choose Date': "\u041A\u04AF\u043D\u0434\u04AF \u0442\u0430\u043D\u0434\u0430\u04A3\u044B\u0437"
};
const calendarKyKG = {
    Today: "\u0411\u04AF\u0433\u04AF\u043D",
    Month: "\u0410\u0439",
    Week: "\u0410\u043F\u0442\u0430",
    Day: "\u041A\u04AF\u043D",
    List: "\u0422\u0438\u0437\u043C\u0435",
    'Select View': "\u041A\u04E9\u0440\u04AF\u043D\u04AF\u0448\u0442\u04AF \u0442\u0430\u043D\u0434\u0430\u04A3\u044B\u0437",
    '+ {{n}} events': "+ {{n}} \u041E\u043A\u0443\u044F\u043B\u0430\u0440",
    '+ 1 event': "+ 1 \u041E\u043A\u0443\u044F",
    'No events': "\u041E\u043A\u0443\u044F \u0436\u043E\u043A",
    'Next period': "\u041A\u0438\u0439\u0438\u043D\u043A\u0438 \u043C\u0435\u0437\u0433\u0438\u043B",
    'Previous period': "\u04E8\u0442\u043A\u04E9\u043D \u043C\u0435\u0437\u0433\u0438\u043B",
    to: "\u0447\u0435\u0439\u0438\u043D",
    'Full day- and multiple day events': "\u041A\u04AF\u043D \u0431\u043E\u044E \u0436\u0430\u043D\u0430 \u0431\u0438\u0440 \u043D\u0435\u0447\u0435 \u043A\u04AF\u043D \u043A\u0430\u0442\u0430\u0440\u044B \u043C\u0435\u043D\u0435\u043D \u0431\u043E\u043B\u0433\u043E\u043D \u043E\u043A\u0443\u044F\u043B\u0430\u0440",
    'Link to {{n}} more events on {{date}}': "{{date}} \u043A\u04AF\u043D\u04AF\u043D\u0434\u04E9 {{n}} \u043E\u043A\u0443\u044F\u0433\u0430 \u0431\u0430\u0439\u043B\u0430\u043D\u044B\u0448",
    'Link to 1 more event on {{date}}': "{{date}} \u043A\u04AF\u043D\u04AF\u043D\u0434\u04E9 1 \u043E\u043A\u0443\u044F\u0433\u0430 \u0431\u0430\u0439\u043B\u0430\u043D\u044B\u0448",
    CW: "\u0410\u043F\u0442\u0430 {{week}}",
    View: "\u041A\u04E9\u0440\u04AF\u043D\u04AF\u0448"
};
const timePickerKyKG = {
    Time: "\u0423\u0431\u0430\u043A\u0442\u044B",
    AM: 'AM',
    PM: 'PM',
    Cancel: "\u0411\u043E\u043B\u0431\u043E\u0439",
    OK: "\u041E\u043E\u0431\u0430",
    'Select time': "\u0423\u0431\u0430\u043A\u0442\u044B \u0442\u0430\u043D\u0434\u0430\u04A3\u044B\u0437"
};
const kyKG = {
    ...datePickerKyKG,
    ...calendarKyKG,
    ...timePickerKyKG
};
const datePickerIdID = {
    Date: 'Tanggal',
    'MM/DD/YYYY': 'DD.MM.YYYY',
    'Next month': 'Bulan depan',
    'Previous month': 'Bulan sebelumnya',
    'Choose Date': 'Pilih tanggal'
};
const calendarIdID = {
    Today: 'Hari Ini',
    Month: 'Bulan',
    Week: 'Minggu',
    Day: 'Hari',
    List: 'Daftar',
    'Select View': 'Pilih tampilan',
    '+ {{n}} events': '+ {{n}} Acara',
    '+ 1 event': '+ 1 Acara',
    'No events': 'Tidak ada acara',
    'Next period': 'Periode selanjutnya',
    'Previous period': 'Periode sebelumnya',
    to: 'sampai',
    'Full day- and multiple day events': 'Sepanjang hari dan acara beberapa hari ',
    'Link to {{n}} more events on {{date}}': 'Tautan ke {{n}} acara lainnya pada {{date}}',
    'Link to 1 more event on {{date}}': 'Tautan ke 1 acara lainnya pada {{date}}',
    CW: 'Minggu {{week}}',
    View: 'Tampilan'
};
const timePickerIdID = {
    Time: 'Waktu',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Batalkan',
    OK: 'OK',
    'Select time': 'Pilih waktu'
};
const idID = {
    ...datePickerIdID,
    ...calendarIdID,
    ...timePickerIdID
};
const datePickerCsCZ = {
    Date: 'Datum',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "Dal\u0161\xed m\u011Bs\xedc",
    'Previous month': "P\u0159edchoz\xed m\u011Bs\xedc",
    'Choose Date': 'Vyberte datum'
};
const calendarCsCZ = {
    Today: 'Dnes',
    Month: "M\u011Bs\xedc",
    Week: "T\xfdden",
    Day: 'Den',
    List: 'Seznam',
    'Select View': "Vyberte zobrazen\xed",
    '+ {{n}} events': "+ {{n}} ud\xe1losti",
    '+ 1 event': "+ 1 ud\xe1lost",
    'No events': "\u017D\xe1dn\xe9 ud\xe1losti",
    'Next period': "P\u0159\xed\u0161t\xed obdob\xed",
    'Previous period': "P\u0159edchoz\xed obdob\xed",
    to: 'do',
    'Full day- and multiple day events': "Celodenn\xed a v\xedcedenn\xed ud\xe1losti",
    'Link to {{n}} more events on {{date}}': "Odkaz na {{n}} dal\u0161\xedch ud\xe1lost\xed dne {{date}}",
    'Link to 1 more event on {{date}}': "Odkaz na 1 dal\u0161\xed ud\xe1lost dne {{date}}",
    CW: "T\xfdden {{week}}",
    View: "Zobrazen\xed"
};
const timePickerCsCZ = {
    Time: "\u010Cas",
    AM: 'Dopoledne',
    PM: 'Odpoledne',
    Cancel: "Zru\u0161it",
    OK: 'OK',
    'Select time': "Vyberte \u010Das"
};
const csCZ = {
    ...datePickerCsCZ,
    ...calendarCsCZ,
    ...timePickerCsCZ
};
const datePickerEtEE = {
    Date: "Kuup\xe4ev",
    'MM/DD/YYYY': 'PP.KK.AAAA',
    'Next month': "J\xe4rgmine kuu",
    'Previous month': 'Eelmine kuu',
    'Choose Date': "Vali kuup\xe4ev"
};
const calendarEtEE = {
    Today: "T\xe4na",
    Month: 'Kuu',
    Week: "N\xe4dal",
    Day: "P\xe4ev",
    List: 'Nimekiri',
    'Select View': 'Vali vaade',
    '+ {{n}} events': "+ {{n}} s\xfcndmused",
    '+ 1 event': "+ 1 s\xfcndmus",
    'No events': "Pole s\xfcndmusi",
    'Next period': "J\xe4rgmine periood",
    'Previous period': 'Eelmine periood',
    to: 'kuni',
    'Full day- and multiple day events': "T\xe4isp\xe4eva- ja mitmep\xe4evas\xfcndmused",
    'Link to {{n}} more events on {{date}}': "Link {{n}} rohkematele s\xfcndmustele kuup\xe4eval {{date}}",
    'Link to 1 more event on {{date}}': "Link \xfchele lisas\xfcndmusele kuup\xe4eval {{date}}",
    CW: "N\xe4dala number {{week}}",
    View: 'Vaade'
};
const timePickerEtEE = {
    Time: 'Aeg',
    AM: 'AM',
    PM: 'PM',
    Cancel: 'Loobu',
    OK: 'OK',
    'Select time': 'Vali aeg'
};
const etEE = {
    ...datePickerEtEE,
    ...calendarEtEE,
    ...timePickerEtEE
};
const datePickerUkUA = {
    Date: "\u0414\u0430\u0442\u0430",
    'MM/DD/YYYY': "\u041C\u041C/\u0414\u0414/\u0420\u0420\u0420\u0420",
    'Next month': "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043C\u0456\u0441\u044F\u0446\u044C",
    'Previous month': "\u041C\u0438\u043D\u0443\u043B\u0438\u0439 \u043C\u0456\u0441\u044F\u0446\u044C",
    'Choose Date': "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0434\u0430\u0442\u0443"
};
const calendarUkUA = {
    Today: "\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456",
    Month: "\u041C\u0456\u0441\u044F\u0446\u044C",
    Week: "\u0422\u0438\u0436\u0434\u0435\u043D\u044C",
    Day: "\u0414\u0435\u043D\u044C",
    List: "\u0421\u043F\u0438\u0441\u043E\u043A",
    'Select View': "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0432\u0438\u0433\u043B\u044F\u0434",
    '+ {{n}} events': "+ {{n}} \u043F\u043E\u0434\u0456\u0457",
    '+ 1 event': "+ 1 \u043F\u043E\u0434\u0456\u044F",
    'No events': "\u041D\u0435\u043C\u0430\u0454 \u043F\u043E\u0434\u0456\u0439",
    'Next period': "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u043F\u0435\u0440\u0456\u043E\u0434",
    'Previous period': "\u041C\u0438\u043D\u0443\u043B\u0438\u0439 \u043F\u0435\u0440\u0456\u043E\u0434",
    to: "\u043F\u043E",
    'Full day- and multiple day events': "\u041F\u043E\u0434\u0456\u0457 \u043D\u0430 \u0446\u0456\u043B\u0438\u0439 \u0434\u0435\u043D\u044C \u0456 \u043A\u0456\u043B\u044C\u043A\u0430 \u0434\u043D\u0456\u0432 \u043F\u043E\u0441\u043F\u0456\u043B\u044C",
    'Link to {{n}} more events on {{date}}': "\u041F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 {{n}} \u0434\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0456 \u043F\u043E\u0434\u0456\u0457 \u043D\u0430 {{date}}",
    'Link to 1 more event on {{date}}': "\u041F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 1 \u0434\u043E\u0434\u0430\u0442\u043A\u043E\u0432\u0443 \u043F\u043E\u0434\u0456\u044E \u043D\u0430 {{date}}",
    CW: "\u0422\u0438\u0436\u0434\u0435\u043D\u044C {{week}}",
    View: "\u0412\u0438\u0433\u043B\u044F\u0434"
};
const timePickerUkUA = {
    Time: "\u0427\u0430\u0441",
    AM: 'AM',
    PM: 'PM',
    Cancel: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438",
    OK: "\u0413\u0430\u0440\u0430\u0437\u0434",
    'Select time': "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0447\u0430\u0441"
};
const ukUA = {
    ...datePickerUkUA,
    ...calendarUkUA,
    ...timePickerUkUA
};
const datePickerSrLatnRS = {
    Date: 'Datum',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "Slede\u0107i mesec",
    'Previous month': 'Prethodni mesec',
    'Choose Date': 'Izaberite datum'
};
const calendarSrLatnRS = {
    Today: 'Danas',
    Month: 'Mesec',
    Week: 'Nedelja',
    Day: 'Dan',
    List: 'Lista',
    'Select View': 'Odaberite pregled',
    '+ {{n}} events': "+ {{n}} Doga\u0111aji",
    '+ 1 event': "+ 1 Doga\u0111aj",
    'No events': "Nema doga\u0111aja",
    'Next period': 'Naredni period',
    'Previous period': 'Prethodni period',
    to: 'do',
    'Full day- and multiple day events': "Celodnevni i vi\u0161ednevni doga\u0111aji",
    'Link to {{n}} more events on {{date}}': "Link do jo\u0161 {{n}} doga\u0111aja na {{date}}",
    'Link to 1 more event on {{date}}': "Link do jednog doga\u0111aja na {{date}}",
    CW: 'Nedelja {{week}}',
    View: 'Pregled'
};
const timePickerSrLatnRS = {
    Time: 'Vrijeme',
    AM: 'AM',
    PM: 'PM',
    Cancel: "Otka\u017Ei",
    OK: 'U redu',
    'Select time': 'Odaberi vrijeme'
};
const srLatnRS = {
    ...datePickerSrLatnRS,
    ...calendarSrLatnRS,
    ...timePickerSrLatnRS
};
const datePickerCaES = {
    Date: 'Data',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "Seg\xfcent mes",
    'Previous month': 'Mes anterior',
    'Choose Date': 'Selecciona una data'
};
const calendarCaES = {
    Today: 'Avui',
    Month: 'Mes',
    Week: 'Setmana',
    Day: 'Dia',
    List: 'Llista',
    'Select View': 'Selecciona una vista',
    '+ {{n}} events': '+ {{n}} Esdeveniments',
    '+ 1 event': '+ 1 Esdeveniment',
    'No events': 'Sense esdeveniments',
    'Next period': "Seg\xfcent per\xedode",
    'Previous period': "Per\xedode anterior",
    to: 'a',
    'Full day- and multiple day events': "Esdeveniments de dia complet i de m\xfaltiples dies",
    'Link to {{n}} more events on {{date}}': "Enlla\xe7 a {{n}} esdeveniments m\xe9s el {{date}}",
    'Link to 1 more event on {{date}}': "Enlla\xe7 a 1 esdeveniment m\xe9s el {{date}}",
    CW: 'Setmana {{week}}',
    View: 'Vista'
};
const timePickerCaES = {
    Time: 'Hora',
    AM: 'AM',
    PM: 'PM',
    Cancel: "Cancel\xb7lar",
    OK: 'Acceptar',
    'Select time': 'Selecciona una hora'
};
const caES = {
    ...datePickerCaES,
    ...calendarCaES,
    ...timePickerCaES
};
const datePickerSrRS = {
    Date: "\u0414\u0430\u0442\u0443\u043C",
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "\u0421\u043B\u0435\u0434\u0435\u045B\u0438 \u043C\u0435\u0441\u0435\u0446",
    'Previous month': "\u041F\u0440\u0435\u0442\u0445\u043E\u0434\u043D\u0438 \u043C\u0435\u0441\u0435\u0446",
    'Choose Date': "\u0418\u0437\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \u0414\u0430\u0442\u0443\u043C"
};
const calendarSrRS = {
    Today: "\u0414\u0430\u043D\u0430\u0441",
    Month: "\u041C\u0435\u0441\u0435\u0446",
    Week: "\u041D\u0435\u0434\u0435\u0459\u0430",
    Day: "\u0414\u0430\u043D",
    List: "\u041B\u0438\u0441\u0442\u0430",
    'Select View': "\u0418\u0437\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0435\u0433\u043B\u0435\u0434",
    '+ {{n}} events': "+ {{n}} \u0414\u043E\u0433\u0430\u0452\u0430\u0458\u0438",
    '+ 1 event': "+ 1 \u0414\u043E\u0433\u0430\u0452\u0430\u0458",
    'No events': "\u041D\u0435\u043C\u0430 \u0434\u043E\u0433\u0430\u0452\u0430\u0458\u0430",
    'Next period': "\u0421\u043B\u0435\u0434\u0435\u045B\u0438 \u043F\u0435\u0440\u0438\u043E\u0434",
    'Previous period': "\u041F\u0440\u0435\u0442\u0445\u043E\u0434\u043D\u0438 \u043F\u0435\u0440\u0438\u043E\u0434",
    to: "\u0434\u0430",
    'Full day- and multiple day events': "\u0426\u0435\u043B\u043E\u0434\u043D\u0435\u0432\u043D\u0438 \u0438 \u0432\u0438\u0448\u0435\u0434\u043D\u0435\u0432\u043D\u0438 \u0434\u043E\u0433\u0430\u0452\u0430\u0458\u0438",
    'Link to {{n}} more events on {{date}}': "\u041B\u0438\u043D\u043A \u0434\u043E \u0458\u043E\u0448 {{n}} \u0434\u043E\u0433\u0430\u0452\u0430\u0458\u0430 \u043D\u0430 {{date}}",
    'Link to 1 more event on {{date}}': "\u041B\u0438\u043D\u043A \u0434\u043E \u0458\u043E\u0448 1 \u0434\u043E\u0433\u0430\u0452\u0430\u0458\u0430 {{date}}",
    CW: "\u041D\u0435\u0434\u0435\u0459\u0430 {{week}}",
    View: "\u041F\u0440\u0435\u0433\u043B\u0435\u0434"
};
const timePickerSrRS = {
    Time: "\u0412\u0440\u0435\u043C\u0435",
    AM: 'AM',
    PM: 'PM',
    Cancel: "\u041E\u0442\u043A\u0430\u0436\u0438",
    OK: "\u0423 \u0440\u0435\u0434\u0443",
    'Select time': "\u0418\u0437\u0430\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u0435"
};
const srRS = {
    ...datePickerSrRS,
    ...calendarSrRS,
    ...timePickerSrRS
};
const datePickerLtLT = {
    Date: 'Data',
    'MM/DD/YYYY': 'MMMM-MM-DD',
    'Next month': "Kitas m\u0117nuo",
    'Previous month': "Ankstesnis m\u0117nuo",
    'Choose Date': "Pasirinkite dat\u0105"
};
const calendarLtLT = {
    Today: "\u0160iandien",
    Month: "M\u0117nuo",
    Week: "Savait\u0117",
    Day: 'Diena',
    List: "S\u0105ra\u0161as",
    'Select View': "Pasirinkite vaizd\u0105",
    '+ {{n}} events': "+ {{n}} \u012Fvykiai",
    '+ 1 event': "+ 1 \u012Fvykis",
    'No events': "\u012Evyki\u0173 n\u0117ra",
    'Next period': 'Kitas laikotarpis',
    'Previous period': 'Ankstesnis laikotarpis',
    to: 'iki',
    'Full day- and multiple day events': "Visos dienos ir keli\u0173 dien\u0173 \u012Fvykiai",
    'Link to {{n}} more events on {{date}}': "Nuoroda \u012F dar {{n}} \u012Fvykius {{date}}",
    'Link to 1 more event on {{date}}': "Nuoroda \u012F dar 1 vien\u0105 \u012Fvyk\u012F {{date}}",
    CW: "{{week}} savait\u0117",
    View: 'Vaizdas'
};
const timePickerLtLT = {
    Time: 'Laikas',
    AM: 'AM',
    PM: 'PM',
    Cancel: "At\u0161aukti",
    OK: 'Gerai',
    'Select time': "Pasirinkite laik\u0105"
};
const ltLT = {
    ...datePickerLtLT,
    ...calendarLtLT,
    ...timePickerLtLT
};
const datePickerHrHR = {
    Date: 'Datum',
    'MM/DD/YYYY': 'DD/MM/YYYY',
    'Next month': "Sljede\u0107i mjesec",
    'Previous month': 'Prethodni mjesec',
    'Choose Date': 'Izaberite datum'
};
const calendarHrHR = {
    Today: 'Danas',
    Month: 'Mjesec',
    Week: 'Nedjelja',
    Day: 'Dan',
    List: 'Lista',
    'Select View': 'Odaberite pregled',
    '+ {{n}} events': "+ {{n}} Doga\u0111aji",
    '+ 1 event': "+ 1 Doga\u0111aj",
    'No events': "Nema doga\u0111aja",
    'Next period': "Sljede\u0107i period",
    'Previous period': 'Prethodni period',
    to: 'do',
    'Full day- and multiple day events': "Cjelodnevni i vi\u0161ednevni doga\u0111aji",
    'Link to {{n}} more events on {{date}}': "Link do jo\u0161 {{n}} doga\u0111aja na {{date}}",
    'Link to 1 more event on {{date}}': "Link do jo\u0161 jednog doga\u0111aja na {{date}}",
    CW: '{{week}}. tjedan',
    View: 'Pregled'
};
const timePickerHrHR = {
    Time: 'Vrijeme',
    AM: 'AM',
    PM: 'PM',
    Cancel: "Otka\u017Ei",
    OK: 'U redu',
    'Select time': 'Odaberi vrijeme'
};
const hrHR = {
    ...datePickerHrHR,
    ...calendarHrHR,
    ...timePickerHrHR
};
const datePickerSlSI = {
    Date: 'Datum',
    'MM/DD/YYYY': 'MM.DD.YYYY',
    'Next month': 'Naslednji mesec',
    'Previous month': "Prej\u0161nji mesec",
    'Choose Date': 'Izberi datum'
};
const calendarSlSI = {
    Today: 'Danes',
    Month: 'Mesec',
    Week: 'Teden',
    Day: 'Dan',
    List: 'Seznam',
    'Select View': 'Izberi pogled',
    '+ {{n}} events': '+ {{n}} dogodki',
    '+ 1 event': '+ 1 dogodek',
    'No events': 'Ni dogodkov',
    'Next period': 'Naslednji dogodek',
    'Previous period': "Prej\u0161nji dogodek",
    to: 'do',
    'Full day- and multiple day events': "Celodnevni in ve\u010Ddnevni dogodki",
    'Link to {{n}} more events on {{date}}': 'Povezava do {{n}} drugih dogodkov dne {{date}}',
    'Link to 1 more event on {{date}}': "Povezava do \u0161e enega dogodka dne {{date}}",
    CW: 'Teden {{week}}',
    View: 'Pogled'
};
const timePickerSlSI = {
    Time: "\u010Cas",
    AM: 'AM',
    PM: 'PM',
    Cancel: "Prekli\u010Di",
    OK: 'V redu',
    'Select time': "Izberite \u010Das"
};
const slSI = {
    ...datePickerSlSI,
    ...calendarSlSI,
    ...timePickerSlSI
};
const datePickerFiFI = {
    Date: "P\xe4iv\xe4m\xe4\xe4r\xe4",
    'MM/DD/YYYY': 'VVVV-KK-PP',
    'Next month': 'Seuraava kuukausi',
    'Previous month': 'Edellinen kuukausi',
    'Choose Date': "Valitse p\xe4iv\xe4m\xe4\xe4r\xe4"
};
const calendarFiFI = {
    Today: "T\xe4n\xe4\xe4n",
    Month: 'Kuukausi',
    Week: 'Viikko',
    Day: "P\xe4iv\xe4",
    List: 'Lista',
    'Select View': "Valitse n\xe4kym\xe4",
    '+ {{n}} events': '+ {{n}} tapahtumaa',
    '+ 1 event': '+ 1 tapahtuma',
    'No events': 'Ei tapahtumia',
    'Next period': 'Seuraava ajanjakso',
    'Previous period': 'Edellinen ajanjakso',
    to: '-',
    'Full day- and multiple day events': "Koko ja usean p\xe4iv\xe4n tapahtumat",
    'Link to {{n}} more events on {{date}}': "Linkki {{n}} lis\xe4tapahtumaan p\xe4iv\xe4m\xe4\xe4r\xe4ll\xe4 {{date}}",
    'Link to 1 more event on {{date}}': "Linkki 1 lis\xe4tapahtumaan p\xe4iv\xe4m\xe4\xe4r\xe4ll\xe4 {{date}}",
    CW: 'Viikko {{week}}',
    View: "N\xe4kym\xe4"
};
const timePickerFiFI = {
    Time: 'Aika',
    AM: 'ap.',
    PM: 'ip.',
    Cancel: 'Peruuta',
    OK: 'OK',
    'Select time': 'Valitse aika'
};
const fiFI = {
    ...datePickerFiFI,
    ...calendarFiFI,
    ...timePickerFiFI
};
const datePickerRoRO = {
    Date: 'Data',
    'MM/DD/YYYY': 'LL/ZZ/AAAA',
    'Next month': "Luna urm\u0103toare",
    'Previous month': "Luna anterioar\u0103",
    'Choose Date': 'Alege data'
};
const calendarRoRO = {
    Today: "Ast\u0103zi",
    Month: "Lun\u0103",
    Week: "S\u0103pt\u0103m\xe2n\u0103",
    Day: 'Zi',
    List: "List\u0103",
    'Select View': "Selecteaz\u0103 vizualizarea",
    '+ {{n}} events': '+ {{n}} evenimente',
    '+ 1 event': '+ 1 eveniment',
    'No events': "F\u0103r\u0103 evenimente",
    'Next period': "Perioada urm\u0103toare",
    'Previous period': "Perioada anterioar\u0103",
    to: "p\xe2n\u0103 la",
    'Full day- and multiple day events': "Evenimente pe durata \xeentregii zile \u0219i pe durata mai multor zile",
    'Link to {{n}} more events on {{date}}': "Link c\u0103tre {{n}} evenimente suplimentare pe {{date}}",
    'Link to 1 more event on {{date}}': "Link c\u0103tre 1 eveniment suplimentar pe {{date}}",
    CW: "S\u0103pt\u0103m\xe2na {{week}}",
    View: 'Vizualizare'
};
const timePickerRoRO = {
    Time: 'Timp',
    AM: 'AM',
    PM: 'PM',
    Cancel: "Anuleaz\u0103",
    OK: 'OK',
    'Select time': "Selecta\u021Bi ora"
};
const roRO = {
    ...datePickerRoRO,
    ...calendarRoRO,
    ...timePickerRoRO
};
const datePickerFaIR = {
    Date: "\u062A\u0627\u0631\u06CC\u062E",
    'MM/DD/YYYY': 'MM/DD/YYYY',
    'Next month': "\u0645\u0627\u0647 \u0628\u0639\u062F",
    'Previous month': "\u0645\u0627\u0647 \u0642\u0628\u0644",
    'Choose Date': "\u0627\u0646\u062A\u062E\u0627\u0628 \u062A\u0627\u0631\u06CC\u062E"
};
const calendarFaIR = {
    Today: "\u0627\u0645\u0631\u0648\u0632",
    Month: "\u0645\u0627\u0647",
    Week: "\u0647\u0641\u062A\u0647",
    Day: "\u0631\u0648\u0632",
    List: "\u0644\u06CC\u0633\u062A",
    'Select View': "\u0627\u0646\u062A\u062E\u0627\u0628 \u0646\u0645\u0627",
    '+ {{n}} events': "+ {{n}} \u0631\u0648\u06CC\u062F\u0627\u062F\u0647\u0627",
    '+ 1 event': "+ 1 \u0631\u0648\u06CC\u062F\u0627\u062F",
    'No events': "\u0631\u0648\u06CC\u062F\u0627\u062F\u06CC \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F",
    'Next period': "\u062F\u0648\u0631\u0647 \u0628\u0639\u062F\u06CC",
    'Previous period': "\u062F\u0648\u0631\u0647 \u0642\u0628\u0644\u06CC",
    to: "\u062A\u0627",
    'Full day- and multiple day events': "\u0631\u0648\u06CC\u062F\u0627\u062F\u0647\u0627\u06CC \u062A\u0645\u0627\u0645 \u0631\u0648\u0632 \u0648 \u0686\u0646\u062F \u0631\u0648\u0632\u0647",
    'Link to {{n}} more events on {{date}}': "\u0644\u06CC\u0646\u06A9 \u0628\u0647 {{n}} \u0631\u0648\u06CC\u062F\u0627\u062F \u0628\u06CC\u0634\u062A\u0631 \u062F\u0631 \u062A\u0627\u0631\u06CC\u062E {{date}}",
    'Link to 1 more event on {{date}}': "\u0644\u06CC\u0646\u06A9 \u0628\u0647 1 \u0631\u0648\u06CC\u062F\u0627\u062F \u0628\u06CC\u0634\u062A\u0631 \u062F\u0631 \u062A\u0627\u0631\u06CC\u062E {{date}}",
    CW: "\u0647\u0641\u062A\u0647 {{week}}",
    View: "\u0646\u0645\u0627\u06CC\u0634"
};
const timePickerFaIR = {
    Time: "\u0632\u0645\u0627\u0646",
    AM: "\u0642.\u0638",
    PM: "\u0628.\u0638",
    Cancel: "\u0644\u063A\u0648",
    OK: "\u062A\u0627\u06CC\u06CC\u062F",
    'Select time': "\u0627\u0646\u062A\u062E\u0627\u0628 \u0632\u0645\u0627\u0646"
};
const faIR = {
    ...datePickerFaIR,
    ...calendarFaIR,
    ...timePickerFaIR
};
class InvalidLocaleError extends Error {
    constructor(locale){
        super(`Invalid locale: ${locale}`);
    }
}
const translate = (locale, languages)=>(key, translationVariables)=>{
        if (!/^[a-z]{2}-[A-Z]{2}$/.test(locale.value) && 'sr-Latn-RS' !== locale.value) throw new InvalidLocaleError(locale.value);
        const deHyphenatedLocale = locale.value.replaceAll('-', '');
        const language = languages.value[deHyphenatedLocale];
        if (!language) return key;
        let translation = language[key] || key;
        Object.keys(translationVariables || {}).forEach((variable)=>{
            const value = String(translationVariables === null || translationVariables === void 0 ? void 0 : translationVariables[variable]);
            if (!value) return;
            translation = translation.replace(`{{${variable}}}`, value);
        });
        return translation;
    };
const datePickerHeIL = {
    Date: "\u05EA\u05B7\u05D0\u05B2\u05E8\u05B4\u05D9\u05DA",
    'MM/DD/YYYY': 'MM/DD/YYYY',
    'Next month': "\u05D7\u05D5\u05D3\u05E9 \u05D4\u05D1\u05D0",
    'Previous month': "\u05D7\u05D5\u05D3\u05E9 \u05E7\u05D5\u05D3\u05DD",
    'Choose Date': "\u05D1\u05D7\u05E8 \u05EA\u05D0\u05E8\u05D9\u05DA"
};
const calendarHeIL = {
    Today: "\u05D4\u05B7\u05D9\u05D5\u05B9\u05DD",
    Month: "\u05D7\u05D5\u05B9\u05D3\u05B6\u05E9\u05C1",
    Week: "\u05E9\u05C1\u05B8\u05D1\u05D5\u05BC\u05E2\u05B7",
    Day: "\u05D9\u05D5\u05B9\u05DD",
    List: "\u05E8\u05E9\u05D9\u05DE\u05D4",
    'Select View': "\u05D1\u05D7\u05E8 \u05EA\u05E6\u05D5\u05D2\u05D4",
    '+ {{n}} events': "+ {{n}} \u05D0\u05D9\u05E8\u05D5\u05E2\u05D9\u05DD",
    '+ 1 event': "+ 1 \u05D0\u05D9\u05E8\u05D5\u05E2",
    'No events': "\u05D0\u05D9\u05DF \u05D0\u05D9\u05E8\u05D5\u05E2\u05D9\u05DD",
    'Next period': "\u05EA\u05E7\u05D5\u05E4\u05D4 \u05D4\u05D1\u05D0\u05D4",
    'Previous period': "\u05EA\u05E7\u05D5\u05E4\u05D4 \u05E7\u05D5\u05D3\u05DE\u05EA",
    to: "\u05E2\u05D3",
    'Full day- and multiple day events': "\u05D0\u05D9\u05E8\u05D5\u05E2\u05D9\u05DD \u05DC\u05DB\u05DC \u05D4\u05D9\u05D5\u05DD \u05D5\u05DC\u05DE\u05E1\u05E4\u05E8 \u05D9\u05DE\u05D9\u05DD",
    'Link to {{n}} more events on {{date}}': "\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05E2\u05D5\u05D3 {{n}} \u05D0\u05D9\u05E8\u05D5\u05E2\u05D9\u05DD \u05D1-{{date}}",
    'Link to 1 more event on {{date}}': "\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D0\u05D9\u05E8\u05D5\u05E2 \u05E0\u05D5\u05E1\u05E3 \u05D1-{{date}}",
    CW: "{{week}} \u05E9\u05C1\u05B8\u05D1\u05D5\u05BC\u05E2\u05B7",
    View: "\u05EA\u05E6\u05D5\u05D2\u05D4"
};
const timePickerHeIL = {
    Time: "\u05E9\u05E2\u05D4",
    AM: '\u05DC\u05E4\u05E0\u05D4"\u05E6',
    PM: '\u05D0\u05D7\u05D4"\u05E6',
    Cancel: "\u05D1\u05D9\u05D8\u05D5\u05DC",
    OK: "\u05D0\u05D9\u05E9\u05D5\u05E8",
    'Select time': "\u05D1\u05D7\u05E8 \u05E9\u05E2\u05D4"
};
const heIL = {
    ...datePickerHeIL,
    ...calendarHeIL,
    ...timePickerHeIL
};
const translations = {
    deDE,
    enUS,
    itIT,
    enGB,
    svSE,
    zhCN,
    zhTW,
    jaJP,
    ruRU,
    koKR,
    frFR,
    daDK,
    mkMK,
    nbNO,
    plPL,
    heIL,
    esES,
    nlNL,
    ptBR,
    skSK,
    trTR,
    kyKG,
    idID,
    csCZ,
    etEE,
    ukUA,
    caES,
    srLatnRS,
    srRS,
    ltLT,
    hrHR,
    slSI,
    fiFI,
    roRO,
    faIR,
    arEG
};
class EventColors {
    constructor(config){
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: config
        });
    }
    setLight() {
        Object.entries(this.config.calendars.value || {}).forEach(([calendarName, calendar])=>{
            if (!calendar.lightColors) {
                console.warn(`No light colors defined for calendar ${calendarName}`);
                return;
            }
            this.setColors(calendar.colorName, calendar.lightColors);
        });
    }
    setDark() {
        Object.entries(this.config.calendars.value || {}).forEach(([calendarName, calendar])=>{
            if (!calendar.darkColors) {
                console.warn(`No dark colors defined for calendar ${calendarName}`);
                return;
            }
            this.setColors(calendar.colorName, calendar.darkColors);
        });
    }
    setColors(colorName, colorDefinition) {
        document.documentElement.style.setProperty(`--sx-color-${colorName}`, colorDefinition.main);
        document.documentElement.style.setProperty(`--sx-color-${colorName}-container`, colorDefinition.container);
        document.documentElement.style.setProperty(`--sx-color-on-${colorName}-container`, colorDefinition.onContainer);
    }
}
const createCalendarState = (calendarConfig, timeUnitsImpl, selectedDate)=>{
    var _a;
    const _view = (0, _signals.signal)(((_a = calendarConfig.views.value.find((view)=>view.name === calendarConfig.defaultView)) === null || _a === void 0 ? void 0 : _a.name) || calendarConfig.views.value[0].name);
    const view = (0, _signals.computed)(()=>{
        return _view.value;
    });
    const range = (0, _signals.signal)(null);
    let wasInitialized = false;
    let lastRangeEmitted__NEEDED_TO_PREVENT_RECURSION_IN_EVENT_RECURRENCE_PACKAGE_WHICH_CAUSES_RANGE_TO_UPDATE_AND_THUS_CAUSES_A_CYCLE = null;
    const callOnRangeUpdate = (_range)=>{
        const lastRange = lastRangeEmitted__NEEDED_TO_PREVENT_RECURSION_IN_EVENT_RECURRENCE_PACKAGE_WHICH_CAUSES_RANGE_TO_UPDATE_AND_THUS_CAUSES_A_CYCLE;
        if (!_range.value) return;
        if ((lastRange === null || lastRange === void 0 ? void 0 : lastRange.start.toString()) === _range.value.start.toString() && (lastRange === null || lastRange === void 0 ? void 0 : lastRange.end.toString()) === _range.value.end.toString()) return;
        if (!wasInitialized) return wasInitialized = true;
        if (calendarConfig.callbacks.onRangeUpdate && _range.value) calendarConfig.callbacks.onRangeUpdate(_range.value);
        Object.values(calendarConfig.plugins || {}).forEach((plugin)=>{
            var _a;
            (_a = plugin === null || plugin === void 0 ? void 0 : plugin.onRangeUpdate) === null || _a === void 0 || _a.call(plugin, _range.value);
            lastRangeEmitted__NEEDED_TO_PREVENT_RECURSION_IN_EVENT_RECURRENCE_PACKAGE_WHICH_CAUSES_RANGE_TO_UPDATE_AND_THUS_CAUSES_A_CYCLE = _range.value;
        });
    };
    (0, _signals.effect)(()=>{
        if (range.value) callOnRangeUpdate(range);
    });
    const setRange = (date)=>{
        var _a, _b;
        const selectedView = calendarConfig.views.value.find((availableView)=>availableView.name === _view.value);
        const newRange = selectedView.setDateRange({
            calendarConfig,
            date,
            range,
            timeUnitsImpl
        });
        if (newRange.start.toString() === ((_a = range.value) === null || _a === void 0 ? void 0 : _a.start.toString()) && newRange.end.toString() === ((_b = range.value) === null || _b === void 0 ? void 0 : _b.end.toString())) return;
        range.value = newRange;
    };
    // one initial call for setting the range
    setRange(selectedDate || Temporal.PlainDate.from(Temporal.Now.plainDateISO(calendarConfig.timezone.value)));
    const isCalendarSmall = (0, _signals.signal)(undefined);
    const isDark = (0, _signals.signal)(calendarConfig.isDark.value || false);
    (0, _signals.effect)(()=>{
        const eventColors = new EventColors(calendarConfig);
        if (isDark.value) eventColors.setDark();
        else eventColors.setLight();
    });
    return {
        view,
        isDark,
        setRange,
        range,
        isCalendarSmall,
        setView: (newView, selectedDate)=>{
            (0, _signals.batch)(()=>{
                _view.value = newView;
                setRange(selectedDate);
            });
        }
    };
};
const createCalendarEventsImpl = (events, backgroundEvents, config)=>{
    const list = (0, _signals.signal)(events.map((event)=>{
        return externalEventToInternal(event, config);
    }));
    const filterPredicate = (0, _signals.signal)(undefined);
    return {
        list,
        filterPredicate,
        backgroundEvents: (0, _signals.signal)(backgroundEvents)
    };
};
const timePointsPerDay = (dayStart, dayEnd, isHybridDay)=>{
    if (dayStart === dayEnd) return 2400;
    if (isHybridDay) return 2400 - dayStart + dayEnd;
    return dayEnd - dayStart;
};
const getDirection = ()=>{
    const html = document.querySelector('html');
    if (!html) return 'ltr';
    const direction = html.getAttribute('dir');
    if (direction === 'rtl') return 'rtl';
    return 'ltr';
};
class CalendarConfigImpl {
    constructor(locale = DEFAULT_LOCALE, firstDayOfWeek = DEFAULT_FIRST_DAY_OF_WEEK, defaultView = InternalViewName.Week, views = [], dayBoundaries = DEFAULT_DAY_BOUNDARIES, weekOptions, calendars = {}, plugins = {}, isDark = false, isResponsive = true, callbacks = {}, _customComponentFns = {}, minDate, maxDate, monthGridOptions = {
        nEventsPerDay: 4
    }, monthAgendaOptions = {
        nEventIndicatorsPerDay: 3
    }, theme, translations = {}, showWeekNumbers = false, timezone = 'UTC', resources = [], resourceGridOptions = {
        nDays: 7
    }, skipAnimations = false){
        Object.defineProperty(this, "defaultView", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: defaultView
        });
        Object.defineProperty(this, "plugins", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: plugins
        });
        Object.defineProperty(this, "isResponsive", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: isResponsive
        });
        Object.defineProperty(this, "callbacks", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: callbacks
        });
        Object.defineProperty(this, "_customComponentFns", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: _customComponentFns
        });
        Object.defineProperty(this, "firstDayOfWeek", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "views", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "dayBoundaries", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "weekOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendars", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "isDark", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "minDate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "maxDate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "monthGridOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "monthAgendaOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "locale", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (0, _signals.signal)(DEFAULT_LOCALE)
        });
        Object.defineProperty(this, "theme", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "translations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "showWeekNumbers", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: (0, _signals.signal)(false)
        });
        Object.defineProperty(this, "direction", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: 'ltr'
        });
        Object.defineProperty(this, "timezone", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "skipAnimations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "resources", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "resourceGridOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "_destroyCustomComponentInstance", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.locale = (0, _signals.signal)(locale);
        this.firstDayOfWeek = (0, _signals.signal)(firstDayOfWeek);
        this.views = (0, _signals.signal)(views);
        this.dayBoundaries = (0, _signals.signal)(dayBoundaries);
        this.weekOptions = (0, _signals.signal)(weekOptions);
        this.calendars = (0, _signals.signal)(calendars);
        this.isDark = (0, _signals.signal)(isDark);
        this.minDate = (0, _signals.signal)(minDate);
        this.maxDate = (0, _signals.signal)(maxDate);
        this.monthGridOptions = (0, _signals.signal)(monthGridOptions);
        this.monthAgendaOptions = (0, _signals.signal)(monthAgendaOptions);
        this.theme = theme;
        this.translations = (0, _signals.signal)(translations);
        this.showWeekNumbers = (0, _signals.signal)(showWeekNumbers);
        this.direction = getDirection();
        this.timezone = (0, _signals.signal)(timezone);
        this.resources = (0, _signals.signal)(resources);
        this.resourceGridOptions = (0, _signals.signal)(resourceGridOptions);
        this.skipAnimations = skipAnimations;
    }
    get isHybridDay() {
        return this.dayBoundaries.value.start > this.dayBoundaries.value.end || this.dayBoundaries.value.start !== 0 && this.dayBoundaries.value.start === this.dayBoundaries.value.end;
    }
    get timePointsPerDay() {
        return timePointsPerDay(this.dayBoundaries.value.start, this.dayBoundaries.value.end, this.isHybridDay);
    }
}
class CalendarConfigBuilder {
    constructor(){
        Object.defineProperty(this, "locale", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "firstDayOfWeek", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "defaultView", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "views", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "dayBoundaries", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "weekOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {
                gridHeight: DEFAULT_WEEK_GRID_HEIGHT,
                nDays: 7,
                eventWidth: 100,
                timeAxisFormatOptions: {
                    hour: 'numeric'
                },
                eventOverlap: true,
                gridStep: 60
            }
        });
        Object.defineProperty(this, "monthGridOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "monthAgendaOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "calendars", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "plugins", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {}
        });
        Object.defineProperty(this, "isDark", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
        Object.defineProperty(this, "isResponsive", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: true
        });
        Object.defineProperty(this, "callbacks", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "minDate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "maxDate", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "backgroundEvents", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timezone", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "theme", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        // TODO: Change for V3. Should only be configured from outside
        Object.defineProperty(this, "translations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "showWeekNumbers", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "resources", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: []
        });
        Object.defineProperty(this, "resourceGridOptions", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: {
                nDays: 7
            }
        });
        Object.defineProperty(this, "skipAnimations", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: false
        });
    }
    build() {
        const minDate = this.minDate ? Temporal.PlainDate.from(this.minDate) : undefined;
        const maxDate = this.maxDate ? Temporal.PlainDate.from(this.maxDate) : undefined;
        return new CalendarConfigImpl(this.locale || DEFAULT_LOCALE, typeof this.firstDayOfWeek === 'number' ? this.firstDayOfWeek : DEFAULT_FIRST_DAY_OF_WEEK, this.defaultView || InternalViewName.Week, this.views || [], this.dayBoundaries || DEFAULT_DAY_BOUNDARIES, this.weekOptions, this.calendars, this.plugins, this.isDark, this.isResponsive, this.callbacks, {}, minDate, maxDate, this.monthGridOptions, this.monthAgendaOptions, this.theme, this.translations, this.showWeekNumbers, this.timezone, this.resources, this.resourceGridOptions, this.skipAnimations);
    }
    withLocale(locale) {
        this.locale = locale;
        return this;
    }
    withTranslations(translation) {
        this.translations = translation;
        return this;
    }
    withFirstDayOfWeek(firstDayOfWeek) {
        this.firstDayOfWeek = firstDayOfWeek;
        return this;
    }
    withDefaultView(defaultView) {
        this.defaultView = defaultView;
        return this;
    }
    withViews(views) {
        this.views = views;
        return this;
    }
    withDayBoundaries(dayBoundaries) {
        if (!dayBoundaries) return this;
        this.dayBoundaries = {
            start: timePointsFromString(dayBoundaries.start),
            end: timePointsFromString(dayBoundaries.end)
        };
        return this;
    }
    withWeekOptions(userDefinedWeekOptions) {
        this.weekOptions = {
            ...this.weekOptions,
            ...userDefinedWeekOptions
        };
        if (this.weekOptions.gridStep !== 60 && (userDefinedWeekOptions === null || userDefinedWeekOptions === void 0 ? void 0 : userDefinedWeekOptions.timeAxisFormatOptions) === undefined) this.weekOptions.timeAxisFormatOptions = {
            hour: 'numeric',
            minute: 'numeric'
        };
        return this;
    }
    withCalendars(calendars) {
        this.calendars = calendars;
        return this;
    }
    withPlugins(plugins) {
        if (!plugins) return this;
        plugins.forEach((plugin)=>{
            this.plugins[plugin.name] = plugin;
        });
        return this;
    }
    withIsDark(isDark) {
        this.isDark = isDark;
        return this;
    }
    withIsResponsive(isResponsive) {
        this.isResponsive = isResponsive;
        return this;
    }
    withCallbacks(listeners) {
        this.callbacks = listeners;
        return this;
    }
    withMinDate(minDate) {
        this.minDate = minDate;
        return this;
    }
    withMaxDate(maxDate) {
        this.maxDate = maxDate;
        return this;
    }
    withMonthGridOptions(monthOptions) {
        this.monthGridOptions = monthOptions;
        return this;
    }
    withMonthAgendaOptions(monthAgendaOptions) {
        this.monthAgendaOptions = monthAgendaOptions;
        return this;
    }
    withBackgroundEvents(backgroundEvents) {
        this.backgroundEvents = backgroundEvents;
        return this;
    }
    withTheme(theme) {
        this.theme = theme;
        return this;
    }
    withWeekNumbers(showWeekNumbers) {
        this.showWeekNumbers = showWeekNumbers;
        return this;
    }
    withTimezone(timezone) {
        this.timezone = timezone;
        return this;
    }
    withResources(resources) {
        if (resources) this.resources = resources;
        return this;
    }
    withResourceGridOptions(resourceGridOptions) {
        this.resourceGridOptions = {
            ...this.resourceGridOptions,
            ...resourceGridOptions
        };
        return this;
    }
    withSkipAnimations(skipAnimations) {
        this.skipAnimations = skipAnimations !== null && skipAnimations !== void 0 ? skipAnimations : false;
        return this;
    }
}
const createInternalConfig = (config, plugins)=>{
    return new CalendarConfigBuilder().withLocale(config.locale).withFirstDayOfWeek(config.firstDayOfWeek).withDefaultView(config.defaultView).withViews(config.views).withDayBoundaries(config.dayBoundaries).withWeekOptions(config.weekOptions).withCalendars(config.calendars).withPlugins(plugins).withIsDark(config.isDark).withIsResponsive(config.isResponsive).withCallbacks(config.callbacks).withMinDate(config.minDate ? config.minDate.toString() : undefined).withMaxDate(config.maxDate ? config.maxDate.toString() : undefined).withMonthGridOptions(config.monthGridOptions).withMonthAgendaOptions(config.monthAgendaOptions).withBackgroundEvents(config.backgroundEvents).withTheme(config.theme).withTranslations(config.translations || translations).withWeekNumbers(config.showWeekNumbers).withTimezone(config.timezone).withResources(config.resources).withResourceGridOptions(config.resourceGridOptions).withSkipAnimations(config.skipAnimations).build();
};
var Month;
(function(Month) {
    Month[Month["JANUARY"] = 1] = "JANUARY";
    Month[Month["FEBRUARY"] = 2] = "FEBRUARY";
    Month[Month["MARCH"] = 3] = "MARCH";
    Month[Month["APRIL"] = 4] = "APRIL";
    Month[Month["MAY"] = 5] = "MAY";
    Month[Month["JUNE"] = 6] = "JUNE";
    Month[Month["JULY"] = 7] = "JULY";
    Month[Month["AUGUST"] = 8] = "AUGUST";
    Month[Month["SEPTEMBER"] = 9] = "SEPTEMBER";
    Month[Month["OCTOBER"] = 10] = "OCTOBER";
    Month[Month["NOVEMBER"] = 11] = "NOVEMBER";
    Month[Month["DECEMBER"] = 12] = "DECEMBER";
})(Month || (Month = {}));
class NoYearZeroError extends Error {
    constructor(){
        super('Year zero does not exist in the Gregorian calendar.');
    }
}
class TimeUnitsImpl {
    constructor(config){
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: config
        });
    }
    get firstDayOfWeek() {
        return this.config.firstDayOfWeek.value;
    }
    set firstDayOfWeek(firstDayOfWeek) {
        this.config.firstDayOfWeek.value = firstDayOfWeek;
    }
    getMonth(year, month) {
        if (year === 0) throw new NoYearZeroError();
        const firstDateOfMonth = Temporal.PlainDate.from({
            year,
            month: month,
            day: 1
        });
        const lastDateOfMonth = firstDateOfMonth.toPlainYearMonth().toPlainDate({
            day: firstDateOfMonth.toPlainYearMonth().daysInMonth
        });
        const dates = [];
        let currentDate = firstDateOfMonth;
        while(Temporal.PlainDate.compare(currentDate, lastDateOfMonth) <= 0){
            dates.push(currentDate.toZonedDateTime(this.config.timezone.value));
            currentDate = currentDate.add({
                days: 1
            });
        }
        return dates;
    }
    getMonthWithTrailingAndLeadingDays(year, month) {
        if (year === 0) throw new NoYearZeroError();
        const firstDateOfMonth = Temporal.PlainDate.from({
            year,
            month: month,
            day: 1
        });
        const monthWithDates = [
            this.getWeekForTemporal(firstDateOfMonth)
        ];
        let isInMonth = true;
        let currentWeekStart = monthWithDates[0][0]; // first day of first week of month
        while(isInMonth){
            const nextWeekStart = currentWeekStart.add({
                days: 7
            });
            // Check if the next week contains any dates from the target month
            const nextWeekDates = this.getWeekForTemporal(nextWeekStart);
            const hasDatesInTargetMonth = nextWeekDates.some((date)=>date.month === month);
            if (hasDatesInTargetMonth) {
                monthWithDates.push(nextWeekDates);
                currentWeekStart = nextWeekStart;
            } else isInMonth = false;
        }
        // Convert Temporal.PlainDate arrays to Temporal.ZonedDateTime arrays
        return monthWithDates.map((week)=>week.map((plainDate)=>plainDate.toZonedDateTime(this.config.timezone.value)));
    }
    getWeekFor(date) {
        const plainDate = date instanceof Temporal.PlainDate ? date : date.toPlainDate();
        const week = [
            this.getFirstDateOfWeekTemporal(plainDate).toZonedDateTime(this.config.timezone.value)
        ];
        while(week.length < 7){
            const lastDateOfWeek = week[week.length - 1];
            const nextDateOfWeek = lastDateOfWeek.add({
                days: 1
            });
            week.push(nextDateOfWeek);
        }
        return week;
    }
    getMonthsFor(year) {
        if (year === 0) throw new NoYearZeroError();
        return Object.values(Month).filter((month)=>!isNaN(Number(month))).map((month)=>Temporal.PlainDate.from({
                year,
                month: Number(month),
                day: 1
            }));
    }
    getWeekForTemporal(date) {
        const week = [
            this.getFirstDateOfWeekTemporal(date)
        ];
        while(week.length < 7){
            const lastDateOfWeek = week[week.length - 1];
            const nextDateOfWeek = lastDateOfWeek.add({
                days: 1
            });
            week.push(nextDateOfWeek);
        }
        return week;
    }
    getFirstDateOfWeekTemporal(date) {
        const dateIsNthDayOfWeek = date.dayOfWeek - this.firstDayOfWeek;
        if (dateIsNthDayOfWeek === 0) return date;
        else if (dateIsNthDayOfWeek > 0) return date.subtract({
            days: dateIsNthDayOfWeek
        });
        else return date.subtract({
            days: 7 + dateIsNthDayOfWeek
        });
    }
}
class TimeUnitsBuilder {
    constructor(){
        Object.defineProperty(this, "config", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
    }
    build() {
        return new TimeUnitsImpl(this.config);
    }
    withConfig(config) {
        this.config = config;
        return this;
    }
}
const createTimeUnitsImpl = (internalConfig)=>{
    return new TimeUnitsBuilder().withConfig(internalConfig).build();
};
var Placement;
(function(Placement) {
    Placement["TOP_START"] = "top-start";
    Placement["TOP_END"] = "top-end";
    Placement["BOTTOM_START"] = "bottom-start";
    Placement["BOTTOM_END"] = "bottom-end";
})(Placement || (Placement = {}));
class ConfigImpl {
    constructor(locale = DEFAULT_LOCALE, firstDayOfWeek = DEFAULT_FIRST_DAY_OF_WEEK, timezone = 'UTC', min = Temporal.PlainDate.from({
        year: 1970,
        month: 1,
        day: 1
    }), max = Temporal.PlainDate.from({
        year: new Date().getFullYear() + 50,
        month: 11,
        day: 31
    }), placement = Placement.BOTTOM_START, listeners = {}, style = {}, teleportTo, label, name, disabled, hasPlaceholder){
        Object.defineProperty(this, "min", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: min
        });
        Object.defineProperty(this, "max", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: max
        });
        Object.defineProperty(this, "placement", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: placement
        });
        Object.defineProperty(this, "listeners", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: listeners
        });
        Object.defineProperty(this, "style", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: style
        });
        Object.defineProperty(this, "teleportTo", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: teleportTo
        });
        Object.defineProperty(this, "label", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: label
        });
        Object.defineProperty(this, "name", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: name
        });
        Object.defineProperty(this, "disabled", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: disabled
        });
        Object.defineProperty(this, "hasPlaceholder", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: hasPlaceholder
        });
        Object.defineProperty(this, "locale", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "firstDayOfWeek", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timezone", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.locale = (0, _signals.signal)(locale);
        this.firstDayOfWeek = (0, _signals.signal)(firstDayOfWeek);
        this.timezone = (0, _signals.signal)(timezone);
    }
}
class ConfigBuilder {
    constructor(){
        Object.defineProperty(this, "locale", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "firstDayOfWeek", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timezone", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "min", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "max", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "placement", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "listeners", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "style", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "teleportTo", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "label", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "name", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "disabled", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "hasPlaceholder", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
    }
    build() {
        return new ConfigImpl(this.locale, this.firstDayOfWeek, this.timezone, this.min, this.max, this.placement, this.listeners, this.style, this.teleportTo, this.label, this.name, this.disabled, this.hasPlaceholder);
    }
    withLocale(locale) {
        this.locale = locale;
        return this;
    }
    withFirstDayOfWeek(firstDayOfWeek) {
        this.firstDayOfWeek = firstDayOfWeek;
        return this;
    }
    withTimezone(timezone) {
        this.timezone = timezone;
        return this;
    }
    withMin(min) {
        this.min = min;
        return this;
    }
    withMax(max) {
        this.max = max;
        return this;
    }
    withPlacement(placement) {
        this.placement = placement;
        return this;
    }
    withListeners(listeners) {
        this.listeners = listeners;
        return this;
    }
    withStyle(style) {
        this.style = style;
        return this;
    }
    withTeleportTo(teleportTo) {
        this.teleportTo = teleportTo;
        return this;
    }
    withLabel(label) {
        this.label = label;
        return this;
    }
    withName(name) {
        this.name = name;
        return this;
    }
    withDisabled(disabled) {
        this.disabled = disabled;
        return this;
    }
    withHasPlaceholder(hasPlaceholder) {
        this.hasPlaceholder = hasPlaceholder;
        return this;
    }
}
const createDatePickerConfig = (config, dateSelectionCallback)=>{
    var _a, _b;
    let teleportTo;
    if ((_a = config.datePicker) === null || _a === void 0 ? void 0 : _a.teleportTo) teleportTo = config.datePicker.teleportTo;
    const dynamicPlacement = (datePickerWrapper)=>{
        if (datePickerWrapper) {
            const rect = datePickerWrapper.getBoundingClientRect();
            const viewportCenterX = window.innerWidth / 2;
            const isMoreOnLeftSide = rect.x + rect.width / 2 <= viewportCenterX;
            return isMoreOnLeftSide ? Placement.BOTTOM_START : Placement.BOTTOM_END;
        }
        return Placement.BOTTOM_END;
    };
    return new ConfigBuilder().withLocale(config.locale).withFirstDayOfWeek(config.firstDayOfWeek).withTimezone(config.timezone).withMin(config.minDate).withMax(config.maxDate).withTeleportTo(teleportTo).withStyle((_b = config.datePicker) === null || _b === void 0 ? void 0 : _b.style).withPlacement(dynamicPlacement).withListeners({
        onChange: dateSelectionCallback
    }).build();
};
const createDateSelectionCallback = (calendarState, config)=>{
    let lastEmittedDate = null;
    return (date)=>{
        var _a;
        calendarState.setRange(date);
        if (((_a = config.callbacks) === null || _a === void 0 ? void 0 : _a.onSelectedDateUpdate) && date.toString() !== (lastEmittedDate === null || lastEmittedDate === void 0 ? void 0 : lastEmittedDate.toString())) {
            lastEmittedDate = date;
            config.callbacks.onSelectedDateUpdate(date);
        }
    };
};
/**
 * TODO v3: remove this when removing plugin over the config object
 * */ const validatePlugins = (configPlugins, pluginArg)=>{
    if (configPlugins && pluginArg) throw new Error('You cannot provide plugins over the config object and as an argument to createCalendar.');
};
const validateConfig = (config)=>{
    var _a, _b, _c, _d;
    if (config.selectedDate && !(config.selectedDate instanceof Temporal.PlainDate)) throw new Error('[Schedule-X error]: selectedDate must be a temporal plain date');
    if (config.minDate && !(config.minDate instanceof Temporal.PlainDate)) throw new Error('[Schedule-X error]: minDate must be a temporal plain date');
    if (config.maxDate && !(config.maxDate instanceof Temporal.PlainDate)) throw new Error('[Schedule-X error]: maxDate must be a temporal plain date');
    if (typeof config.firstDayOfWeek !== 'undefined' && (config.firstDayOfWeek < 1 || config.firstDayOfWeek > 7)) throw new Error('[Schedule-X error]: firstDayOfWeek must be a number between 1 and 7');
    if (typeof ((_a = config.weekOptions) === null || _a === void 0 ? void 0 : _a.gridHeight) !== 'undefined' && config.weekOptions.gridHeight < 0) throw new Error('[Schedule-X error]: weekOptions.gridHeight must be a positive number');
    if (typeof ((_b = config.weekOptions) === null || _b === void 0 ? void 0 : _b.nDays) !== 'undefined' && (config.weekOptions.nDays < 1 || config.weekOptions.nDays > 7)) throw new Error('[Schedule-X error]: weekOptions.nDays must be a number between 1 and 7');
    if (typeof ((_c = config.weekOptions) === null || _c === void 0 ? void 0 : _c.eventWidth) !== 'undefined' && (config.weekOptions.eventWidth < 1 || config.weekOptions.eventWidth > 100)) throw new Error('[Schedule-X error]: weekOptions.eventWidth must be an integer between 1 and 100');
    if (typeof ((_d = config.monthGridOptions) === null || _d === void 0 ? void 0 : _d.nEventsPerDay) !== 'undefined' && config.monthGridOptions.nEventsPerDay < 0) throw new Error('[Schedule-X error]: monthGridOptions.nEventsPerDay must be a positive number');
    const dayBoundaryPattern = /^\d{2}:00$/;
    if (typeof config.dayBoundaries !== 'undefined') {
        const startFormatIsInvalid = !dayBoundaryPattern.test(config.dayBoundaries.start);
        const endFormatIsInvalid = !dayBoundaryPattern.test(config.dayBoundaries.end);
        if (startFormatIsInvalid || endFormatIsInvalid) throw new Error('[Schedule-X error]: dayBoundaries must be an object with "start"- and "end" properties, each as a whole hour in the format HH:00 (e.g. 08:00, 19:00)');
    }
};
const validateEvents = (events = [])=>{
    events === null || events === void 0 || events.forEach((event)=>{
        if (!(event.start instanceof Temporal.ZonedDateTime) && !(event.start instanceof Temporal.PlainDate)) throw new Error(`[Schedule-X error]: Event start time needs to be a Temporal.ZonedDateTime or Temporal.PlainDate.`);
        if (!(event.end instanceof Temporal.ZonedDateTime) && !(event.end instanceof Temporal.PlainDate)) throw new Error(`[Schedule-X error]: Event end time needs to be a Temporal.ZonedDateTime or Temporal.PlainDate.`);
        const isIdDecimalNumber = typeof event.id === 'number' && event.id % 1 !== 0;
        if (isIdDecimalNumber) throw new Error(`[Schedule-X error]: Event id ${event.id} is not a valid id. Only non-unicode characters that can be used by document.querySelector is allowed, see: https://developer.mozilla.org/en-US/docs/Web/CSS/ident. We recommend using uuids or integers.`);
        // only allow non-unicode characters that can be used by document.querySelector: https://developer.mozilla.org/en-US/docs/Web/CSS/ident
        if (typeof event.id === 'string' && !/^[a-zA-Z0-9_-]*$/.test(event.id)) throw new Error(`[Schedule-X error]: Event id ${event.id} is not a valid id. Only non-unicode characters that can be used by document.querySelector is allowed, see: https://developer.mozilla.org/en-US/docs/Web/CSS/ident. We recommend using uuids or integers.`);
        if (typeof event.id !== 'string' && typeof event.id !== 'number') throw new Error(`[Schedule-X error]: Event id ${event.id} is not a valid id. Only non-unicode characters that can be used by document.querySelector is allowed, see: https://developer.mozilla.org/en-US/docs/Web/CSS/ident. We recommend using uuids or integers.`);
    });
};
const createCalendarAppSingleton = (config, plugins)=>{
    var _a;
    const internalConfig = createInternalConfig(config, plugins);
    const timeUnitsImpl = createTimeUnitsImpl(internalConfig);
    const calendarState = createCalendarState(internalConfig, timeUnitsImpl, config.selectedDate);
    const dateSelectionCallback = createDateSelectionCallback(calendarState, config);
    const datePickerConfig = createDatePickerConfig(config, (date)=>dateSelectionCallback(date));
    const datePickerState = createDatePickerState(datePickerConfig, config.selectedDate || ((_a = config.datePicker) === null || _a === void 0 ? void 0 : _a.selectedDate));
    const calendarEvents = createCalendarEventsImpl(config.events || [], config.backgroundEvents || [], internalConfig);
    return new CalendarAppSingletonBuilder().withConfig(internalConfig).withTimeUnitsImpl(timeUnitsImpl).withDatePickerState(datePickerState).withCalendarEvents(calendarEvents).withDatePickerConfig(datePickerConfig).withCalendarState(calendarState).withTranslate(translate(internalConfig.locale, internalConfig.translations)).build();
};
const createCalendar = (config, plugins)=>{
    validatePlugins(config.plugins, plugins);
    if (config.skipValidation !== true) {
        validateEvents(config.events);
        validateConfig(config);
    }
    return new CalendarApp(createCalendarAppSingleton(config, plugins || config.plugins || []));
};
const createWeekForMonth = (week, day)=>{
    week.push({
        date: Temporal.ZonedDateTime.from(day.toString()).toPlainDate(),
        events: {},
        backgroundEvents: []
    });
    return week;
};
const createMonth = (date, timeUnitsImpl)=>{
    const monthWithDates = timeUnitsImpl.getMonthWithTrailingAndLeadingDays(date.year, date.month);
    const month = [];
    for (const week of monthWithDates)month.push(week.reduce(createWeekForMonth, []));
    return month;
};
function MonthGridEvent({ gridRow, calendarEvent, date, isFirstWeek, isLastWeek }) {
    var _a, _b, _c, _d, _e;
    const $app = (0, _hooks.useContext)(AppContext);
    const hasOverflowLeft = isFirstWeek && ((_a = $app.calendarState.range.value) === null || _a === void 0 ? void 0 : _a.start) && calendarEvent.start.toString() < $app.calendarState.range.value.start.toString();
    const hasOverflowRight = isLastWeek && ((_b = $app.calendarState.range.value) === null || _b === void 0 ? void 0 : _b.end) && calendarEvent.end.toString() > $app.calendarState.range.value.end.toString();
    const { createDragStartTimeout, setClickedEventIfNotDragging, setClickedEvent } = useEventInteractions($app);
    const plainDate = Temporal.PlainDate.from(date).toString();
    const hasStartDate = dateFromDateTime(calendarEvent.start.toString()) === plainDate;
    const nDays = calendarEvent._eventFragments[date];
    const eventCSSVariables = {
        borderInlineStart: hasStartDate ? `4px solid var(--sx-color-${calendarEvent._color})` : undefined,
        color: `var(--sx-color-on-${calendarEvent._color}-container)`,
        backgroundColor: `var(--sx-color-${calendarEvent._color}-container)`,
        // CORRELATION ID: 2 (10px subtracted from width)
        // nDays * 100% for the width of each day + 1px for border - 10 px for horizontal gap between events
        width: `calc(${nDays * 100 + '%'} + ${nDays}px - 10px)`
    };
    const handleStartDrag = (uiEvent)=>{
        var _a;
        if (isUIEventTouchEvent(uiEvent)) uiEvent.preventDefault();
        if (!uiEvent.target) return;
        if (!$app.config.plugins.dragAndDrop || ((_a = calendarEvent._options) === null || _a === void 0 ? void 0 : _a.disableDND)) return;
        $app.config.plugins.dragAndDrop.startMonthGridDrag(calendarEvent, $app);
    };
    const customComponent = $app.config._customComponentFns.monthGridEvent;
    const customComponentId = (0, _hooks.useRef)(customComponent ? 'custom-month-grid-event-' + randomStringId() // needs a unique string to support event recurrence
     : undefined);
    (0, _hooks.useEffect)(()=>{
        if (!customComponent) return;
        customComponent(getElementByCCID(customComponentId.current), {
            calendarEvent: calendarEvent._getExternalEvent(),
            hasStartDate
        });
        return ()=>{
            var _a, _b;
            (_b = (_a = $app.config)._destroyCustomComponentInstance) === null || _b === void 0 || _b.call(_a, customComponentId.current);
        };
    }, [
        calendarEvent
    ]);
    const handleOnClick = (e)=>{
        e.stopPropagation(); // prevent the click from bubbling up to the day element
        invokeOnEventClickCallback($app, calendarEvent, e);
    };
    const handleOnDoubleClick = (e)=>{
        e.stopPropagation(); // prevent the click from bubbling up to the day element
        invokeOnEventDoubleClickCallback($app, calendarEvent, e);
    };
    const handleKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            setClickedEvent(e, calendarEvent);
            invokeOnEventClickCallback($app, calendarEvent, e);
            nextTick(()=>{
                focusModal($app);
            });
        }
    };
    const classNames = [
        'sx__event',
        'sx__month-grid-event',
        'sx__month-grid-cell'
    ];
    if ((_c = calendarEvent._options) === null || _c === void 0 ? void 0 : _c.additionalClasses) classNames.push(...calendarEvent._options.additionalClasses);
    if (wasEventAddedInLastSecond(calendarEvent)) classNames.push('is-event-new');
    if (hasOverflowLeft) classNames.push('sx__month-grid-event--overflow-left');
    if (hasOverflowRight) classNames.push('sx__month-grid-event--overflow-right');
    const hasCustomContent = (_d = calendarEvent._customContent) === null || _d === void 0 ? void 0 : _d.monthGrid;
    return (0, _jsxRuntime.jsxs)("div", {
        draggable: !!$app.config.plugins.dragAndDrop,
        "data-event-id": calendarEvent.id,
        "data-ccid": customComponentId.current,
        onMouseDown: (e)=>createDragStartTimeout(handleStartDrag, e),
        onMouseUp: (e)=>setClickedEventIfNotDragging(calendarEvent, e),
        onTouchStart: (e)=>createDragStartTimeout(handleStartDrag, e),
        onTouchEnd: (e)=>setClickedEventIfNotDragging(calendarEvent, e),
        onClick: handleOnClick,
        onDblClick: handleOnDoubleClick,
        onKeyDown: handleKeyDown,
        className: classNames.join(' '),
        style: {
            gridRow,
            width: eventCSSVariables.width,
            padding: customComponent ? '0px' : undefined,
            borderInlineStart: customComponent ? undefined : eventCSSVariables.borderInlineStart,
            color: customComponent ? undefined : eventCSSVariables.color,
            backgroundColor: customComponent ? undefined : eventCSSVariables.backgroundColor
        },
        tabIndex: 0,
        role: "button",
        children: [
            !customComponent && !hasCustomContent && (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
                children: [
                    calendarEvent.start instanceof Temporal.ZonedDateTime && (0, _jsxRuntime.jsx)("div", {
                        className: "sx__month-grid-event-time",
                        children: timeFn(calendarEvent.start, $app.config.locale.value)
                    }),
                    (0, _jsxRuntime.jsx)("div", {
                        className: "sx__month-grid-event-title",
                        children: calendarEvent.title
                    })
                ]
            }),
            hasCustomContent && (0, _jsxRuntime.jsx)("div", {
                dangerouslySetInnerHTML: {
                    __html: ((_e = calendarEvent._customContent) === null || _e === void 0 ? void 0 : _e.monthGrid) || ''
                }
            })
        ]
    });
}
function MonthGridDay({ day, isFirstWeek, isLastWeek }) {
    const $app = (0, _hooks.useContext)(AppContext);
    const nEventsInDay = Object.values(day.events).filter((event)=>typeof event === 'object' || event === DATE_GRID_BLOCKER).length;
    const getEventTranslationSingularOrPlural = (nOfAdditionalEvents)=>{
        if (nOfAdditionalEvents === 1) return $app.translate('+ 1 event');
        return $app.translate('+ {{n}} events', {
            n: nOfAdditionalEvents
        });
    };
    const getAriaLabelSingularOrPlural = (nOfAdditionalEvents)=>{
        if (nOfAdditionalEvents === 1) return $app.translate('Link to 1 more event on {{date}}', {
            date: getLocalizedDate$1(day.date, $app.config.locale.value)
        });
        return $app.translate('Link to {{n}} more events on {{date}}', {
            date: getLocalizedDate$1(day.date, $app.config.locale.value),
            n: nEventsInDay - $app.config.monthGridOptions.value.nEventsPerDay
        });
    };
    const handleClickAdditionalEvents = (e)=>{
        e.stopPropagation();
        if ($app.config.callbacks.onClickPlusEvents) {
            $app.config.callbacks.onClickPlusEvents(day.date, e);
            return;
        }
        if (!$app.config.views.value.find((view)=>view.name === InternalViewName.Day)) return;
        // Timeout to display the ripple effect
        setTimeout(()=>{
            $app.datePickerState.selectedDate.value = day.date;
            $app.calendarState.setView(InternalViewName.Day, day.date);
        }, 250);
    };
    const dateClassNames = [
        'sx__month-grid-day__header-date'
    ];
    const dayDate = day.date;
    if (isToday(dayDate.toZonedDateTime($app.config.timezone.value), $app.config.timezone.value)) dateClassNames.push('sx__is-today');
    const selectedDateMonth = $app.datePickerState.selectedDate.value.month;
    const dayMonth = day.date.month;
    const baseClasses = [
        'sx__month-grid-day',
        getClassNameForWeekday(dayDate.dayOfWeek)
    ];
    const [wrapperClasses, setWrapperClasses] = (0, _hooks.useState)(baseClasses);
    (0, _hooks.useEffect)(()=>{
        const classes = [
            ...baseClasses
        ];
        if (dayMonth !== selectedDateMonth) classes.push('is-leading-or-trailing');
        if (isSameDay($app.datePickerState.selectedDate.value, day.date)) classes.push('is-selected');
        setWrapperClasses(classes);
    }, [
        $app.datePickerState.selectedDate.value
    ]);
    const getNumberOfNonDisplayedEvents = ()=>{
        return Object.values(day.events).slice($app.config.monthGridOptions.value.nEventsPerDay).filter((event)=>event === DATE_GRID_BLOCKER || typeof event === 'object').length;
    };
    const numberOfNonDisplayedEvents = getNumberOfNonDisplayedEvents();
    const dayStartDateTime = Temporal.ZonedDateTime.from({
        year: day.date.year,
        month: day.date.month,
        day: day.date.day,
        hour: 0,
        minute: 0,
        second: 0,
        timeZone: $app.config.timezone.value
    });
    const dayEndDateTime = Temporal.ZonedDateTime.from({
        year: day.date.year,
        month: day.date.month,
        day: day.date.day,
        hour: 23,
        minute: 59,
        second: 59,
        timeZone: $app.config.timezone.value
    });
    const fullDayBackgroundEvent = day.backgroundEvents.find((event)=>{
        const eventStartWithTime = event.start instanceof Temporal.PlainDate ? event.start.toZonedDateTime($app.config.timezone.value) : event.start;
        const eventEndWithTime = event.end instanceof Temporal.PlainDate ? event.end.toZonedDateTime($app.config.timezone.value).with({
            hour: 23,
            minute: 59,
            second: 59
        }) : event.end;
        return eventStartWithTime.toString() <= dayStartDateTime.toString() && eventEndWithTime.toString() >= dayEndDateTime.toString();
    });
    const handleMouseDown = (e)=>{
        const target = e.target;
        if (!target.classList.contains('sx__month-grid-day')) return;
        const callback = $app.config.callbacks.onMouseDownMonthGridDate;
        if (callback) callback(day.date, e);
    };
    const monthGridDayNameCustomComponent = $app.config._customComponentFns.monthGridDayName;
    const monthGridDayNameCCID = (0, _hooks.useState)(monthGridDayNameCustomComponent ? randomStringId() : '')[0];
    (0, _hooks.useEffect)(()=>{
        if (!monthGridDayNameCustomComponent) return;
        const dayNameEl = document.querySelector(`[data-ccid="${monthGridDayNameCCID}"]`);
        if (!(dayNameEl instanceof HTMLElement)) return;
        monthGridDayNameCustomComponent(dayNameEl, {
            day: toJSDate(day.date.toString()).getDay()
        });
    }, [
        day
    ]);
    const monthGridDateCustomComponent = $app.config._customComponentFns.monthGridDate;
    const monthGridDateCCID = (0, _hooks.useState)(monthGridDateCustomComponent ? randomStringId() : '')[0];
    (0, _hooks.useEffect)(()=>{
        if (!monthGridDateCustomComponent) return;
        const dateEl = document.querySelector(`[data-ccid="${monthGridDateCCID}"]`);
        if (!(dateEl instanceof HTMLElement)) return;
        monthGridDateCustomComponent(dateEl, {
            date: toJSDate(day.date.toString()).getDate(),
            jsDate: toJSDate(day.date.toString())
        });
    }, [
        day
    ]);
    return (0, _jsxRuntime.jsxs)("div", {
        className: wrapperClasses.join(' '),
        "data-date": toDateString$1(day.date),
        onClick: (e)=>$app.config.callbacks.onClickDate && $app.config.callbacks.onClickDate(day.date, e),
        "aria-label": getLocalizedDate$1(day.date, $app.config.locale.value),
        onDblClick: (e)=>{
            var _a, _b;
            return (_b = (_a = $app.config.callbacks).onDoubleClickDate) === null || _b === void 0 ? void 0 : _b.call(_a, day.date, e);
        },
        onMouseDown: handleMouseDown,
        children: [
            fullDayBackgroundEvent && (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
                children: (0, _jsxRuntime.jsx)("div", {
                    className: "sx__month-grid-background-event",
                    title: fullDayBackgroundEvent.title,
                    style: {
                        ...fullDayBackgroundEvent.style
                    }
                })
            }),
            (0, _jsxRuntime.jsxs)("div", {
                className: "sx__month-grid-day__header",
                children: [
                    isFirstWeek ? (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
                        children: monthGridDayNameCustomComponent ? (0, _jsxRuntime.jsx)("div", {
                            "data-ccid": monthGridDayNameCCID
                        }) : (0, _jsxRuntime.jsx)("div", {
                            className: "sx__month-grid-day__header-day-name",
                            children: getDayNameShort(dayDate, $app.config.locale.value)
                        })
                    }) : null,
                    monthGridDateCCID ? (0, _jsxRuntime.jsx)("div", {
                        "data-ccid": monthGridDateCCID
                    }) : (0, _jsxRuntime.jsx)("div", {
                        className: dateClassNames.join(' '),
                        children: dayDate.day
                    })
                ]
            }),
            (0, _jsxRuntime.jsx)("div", {
                className: "sx__month-grid-day__events",
                children: Object.values(day.events).slice(0, $app.config.monthGridOptions.value.nEventsPerDay).map((event, index)=>{
                    if (typeof event !== 'object') return (0, _jsxRuntime.jsx)("div", {
                        className: "sx__month-grid-blocker sx__month-grid-cell",
                        style: {
                            gridRow: index + 1
                        }
                    });
                    return (0, _jsxRuntime.jsx)(MonthGridEvent, {
                        gridRow: index + 1,
                        calendarEvent: event,
                        date: day.date.toString(),
                        isFirstWeek: isFirstWeek,
                        isLastWeek: isLastWeek
                    });
                })
            }),
            numberOfNonDisplayedEvents > 0 ? (0, _jsxRuntime.jsx)("button", {
                type: "button",
                className: "sx__button sx__month-grid-day__events-more sx__ripple--wide",
                "aria-label": getAriaLabelSingularOrPlural(numberOfNonDisplayedEvents),
                onClick: handleClickAdditionalEvents,
                children: getEventTranslationSingularOrPlural(numberOfNonDisplayedEvents)
            }) : null
        ]
    });
}
function MonthGridWeek({ week, isFirstWeek, isLastWeek }) {
    const $app = (0, _hooks.useContext)(AppContext);
    return (0, _jsxRuntime.jsxs)("div", {
        className: "sx__month-grid-week",
        children: [
            $app.config.showWeekNumbers.value && (0, _jsxRuntime.jsx)("div", {
                className: "sx__month-grid-week__week-number",
                children: getWeekNumber(week[0].date, $app.config.firstDayOfWeek.value)
            }),
            week.map((day)=>{
                /**
                 * The day component keeps internal state, and needs to be thrown away once the day changes.
                 * */ return (0, _jsxRuntime.jsx)(MonthGridDay, {
                    day: day,
                    isFirstWeek: isFirstWeek,
                    isLastWeek: isLastWeek
                }, toDateString$1(day.date));
            })
        ]
    });
}
const positionInMonthWeek = (sortedEvents, week)=>{
    const weekDates = Object.keys(week).sort();
    const firstDateOfWeek = weekDates[0];
    const lastDateOfWeek = weekDates[weekDates.length - 1];
    const occupiedLevels = new Set();
    for (const event of sortedEvents){
        const eventOriginalStartDate = dateFromDateTime(event.start.toString());
        const eventOriginalEndDate = dateFromDateTime(event.end.toString());
        const isEventStartInWeek = !!week[eventOriginalStartDate];
        let isEventInWeek = isEventStartInWeek;
        if (!isEventStartInWeek && eventOriginalStartDate < firstDateOfWeek && eventOriginalEndDate >= firstDateOfWeek) isEventInWeek = true;
        if (!isEventInWeek) continue;
        const firstDateOfEvent = isEventStartInWeek ? eventOriginalStartDate : firstDateOfWeek;
        const lastDateOfEvent = eventOriginalEndDate <= lastDateOfWeek ? eventOriginalEndDate : lastDateOfWeek;
        const eventDays = Object.values(week).filter((day)=>{
            const plainDate = Temporal.PlainDate.from(day.date).toString();
            return plainDate >= firstDateOfEvent && plainDate <= lastDateOfEvent;
        });
        let levelInWeekForEvent;
        let testLevel = 0;
        while(levelInWeekForEvent === undefined){
            const isLevelFree = eventDays.every((day)=>{
                return !day.events[testLevel];
            });
            if (isLevelFree) {
                levelInWeekForEvent = testLevel;
                occupiedLevels.add(testLevel);
            } else testLevel++;
        }
        for (const [eventDayIndex, eventDay] of eventDays.entries())if (eventDayIndex === 0) {
            event._eventFragments[firstDateOfEvent] = eventDays.length;
            eventDay.events[levelInWeekForEvent] = event;
        } else eventDay.events[levelInWeekForEvent] = DATE_GRID_BLOCKER;
    }
    for (const level of Array.from(occupiedLevels)){
        for (const [, day] of Object.entries(week))if (!day.events[level]) day.events[level] = undefined;
    }
    return week;
};
const positionInMonth = (month, sortedEvents)=>{
    const weeks = [];
    month.forEach((week)=>{
        const weekMap = {};
        week.forEach((day)=>{
            const plainDate = Temporal.PlainDate.from(day.date);
            weekMap[plainDate.toString()] = day;
        });
        weeks.push(weekMap);
    });
    weeks.forEach((week)=>positionInMonthWeek(sortedEvents, week));
    return month;
};
const MonthGridWrapper = ({ $app, id })=>{
    const [month, setMonth] = (0, _hooks.useState)([]);
    (0, _signals.useSignalEffect)(()=>{
        $app.calendarEvents.list.value.forEach((event)=>{
            event._eventFragments = {};
        });
        const newMonth = createMonth(Temporal.PlainDate.from($app.datePickerState.selectedDate.value), $app.timeUnitsImpl);
        newMonth.forEach((week)=>{
            week.forEach((day)=>{
                const plainDate = Temporal.PlainDate.from(day.date);
                const rangeStartDateTime = Temporal.ZonedDateTime.from({
                    year: plainDate.year,
                    month: plainDate.month,
                    day: plainDate.day,
                    hour: 0,
                    minute: 0,
                    second: 0,
                    timeZone: $app.config.timezone.value
                });
                const rangeEndDateTime = Temporal.ZonedDateTime.from({
                    year: plainDate.year,
                    month: plainDate.month,
                    day: plainDate.day,
                    hour: 23,
                    minute: 59,
                    second: 59,
                    timeZone: $app.config.timezone.value
                });
                day.backgroundEvents = filterByRange($app.calendarEvents.backgroundEvents.value, {
                    start: rangeStartDateTime,
                    end: rangeEndDateTime
                }, $app.config.timezone.value);
            });
        });
        const filteredEvents = $app.calendarEvents.filterPredicate.value ? $app.calendarEvents.list.value.filter($app.calendarEvents.filterPredicate.value) : $app.calendarEvents.list.value;
        setMonth(positionInMonth(newMonth, filteredEvents.sort(sortEventsForMonthGrid)));
    });
    return (0, _jsxRuntime.jsx)(AppContext.Provider, {
        value: $app,
        children: (0, _jsxRuntime.jsx)("div", {
            id: id,
            className: "sx__month-grid-wrapper",
            children: month.map((week, index)=>(0, _jsxRuntime.jsx)(MonthGridWeek, {
                    week: week,
                    isFirstWeek: index === 0,
                    isLastWeek: index === month.length - 1
                }, index))
        })
    });
};
const config$3 = {
    name: InternalViewName.MonthGrid,
    label: 'Month',
    setDateRange: setRangeForMonth,
    Component: MonthGridWrapper,
    hasWideScreenCompat: true,
    hasSmallScreenCompat: false,
    backwardForwardFn: addMonths,
    backwardForwardUnits: 1
};
const viewMonthGrid = createPreactView(config$3);
const createViewMonthGrid = ()=>createPreactView(config$3);
const createAgendaMonth = (date, timeUnitsImpl)=>{
    const monthWithDates = timeUnitsImpl.getMonthWithTrailingAndLeadingDays(date.year, date.month);
    return {
        weeks: monthWithDates.map((week)=>{
            return week.map((date)=>{
                return {
                    date: Temporal.PlainDate.from(date),
                    events: []
                };
            });
        })
    };
};
function MonthAgendaDay({ day, isActive, setActiveDate, isLeadingOrTrailing }) {
    const $app = (0, _hooks.useContext)(AppContext);
    const monthAgendaDateDotsCustomComponent = $app.config._customComponentFns.monthAgendaDateDots;
    const monthAgendaDateDotsCCID = (0, _hooks.useState)(monthAgendaDateDotsCustomComponent ? randomStringId() : '')[0];
    (0, _hooks.useEffect)(()=>{
        if (!monthAgendaDateDotsCustomComponent) return;
        const dotsEl = document.querySelector(`[data-ccid="${monthAgendaDateDotsCCID}"]`);
        if (!(dotsEl instanceof HTMLElement)) return;
        monthAgendaDateDotsCustomComponent(dotsEl, {
            date: toJSDate(day.date.toString()).getDate(),
            jsDate: toJSDate(day.date.toString()),
            events: day.events.slice(0, $app.config.monthAgendaOptions.value.nEventIndicatorsPerDay).map((calendarEvent)=>calendarEvent._getExternalEvent())
        });
    }, [
        day
    ]);
    const dayClasses = [
        'sx__month-agenda-day',
        getClassNameForWeekday(day.date.dayOfWeek)
    ];
    if (isActive) dayClasses.push('sx__month-agenda-day--active');
    if (isLeadingOrTrailing) dayClasses.push('is-leading-or-trailing');
    const handleClick = (e, callback)=>{
        setActiveDate(day.date);
        if (!callback) return;
        callback(day.date, e);
    };
    const hasFocus = (weekDay)=>weekDay.date.toString() === $app.datePickerState.selectedDate.value.toString();
    const handleKeyDown = (event)=>{
        const keyMapDaysToAdd = new Map([
            [
                'ArrowDown',
                7
            ],
            [
                'ArrowUp',
                -7
            ],
            [
                'ArrowLeft',
                -1
            ],
            [
                'ArrowRight',
                1
            ]
        ]);
        $app.datePickerState.selectedDate.value = Temporal.PlainDate.from(addDays($app.datePickerState.selectedDate.value, keyMapDaysToAdd.get(event.key) || 0));
    };
    const isBeforeMinDate = !!($app.config.minDate.value && day.date.toString() < $app.config.minDate.value.toString());
    const isPastMaxDate = !!($app.config.maxDate.value && day.date.toString() > $app.config.maxDate.value.toString());
    return (0, _jsxRuntime.jsxs)("button", {
        type: "button",
        className: `sx__button ${dayClasses.join(' ')}`,
        onClick: (e)=>handleClick(e, $app.config.callbacks.onClickAgendaDate),
        onDblClick: (e)=>handleClick(e, $app.config.callbacks.onDoubleClickAgendaDate),
        disabled: isBeforeMinDate || isPastMaxDate,
        "aria-label": getLocalizedDate$1(day.date, $app.config.locale.value),
        tabIndex: hasFocus(day) ? 0 : -1,
        "data-agenda-focus": hasFocus(day) ? 'true' : undefined,
        onKeyDown: handleKeyDown,
        children: [
            (0, _jsxRuntime.jsx)("div", {
                children: day.date.day
            }),
            (0, _jsxRuntime.jsx)("div", {
                className: "sx__month-agenda-day__event-icons",
                children: monthAgendaDateDotsCustomComponent ? (0, _jsxRuntime.jsx)("div", {
                    "data-ccid": monthAgendaDateDotsCCID
                }) : (0, _jsxRuntime.jsx)((0, _jsxRuntime.Fragment), {
                    children: day.events.slice(0, $app.config.monthAgendaOptions.value.nEventIndicatorsPerDay).map((event)=>(0, _jsxRuntime.jsx)("div", {
                            style: {
                                backgroundColor: `var(--sx-color-${event._color})`
                            },
                            className: "sx__month-agenda-day__event-icon"
                        }, event.id))
                })
            })
        ]
    });
}
function MonthAgendaWeek({ week, setActiveDate, activeDate, isLeadingOrTrailing }) {
    const $app = (0, _hooks.useContext)(AppContext);
    return (0, _jsxRuntime.jsxs)("div", {
        className: "sx__month-agenda-week",
        children: [
            $app.config.showWeekNumbers.value && (0, _jsxRuntime.jsx)("div", {
                className: "sx__month-agenda-week__week-number",
                children: getWeekNumber(Temporal.PlainDate.from(week[0].date), $app.config.firstDayOfWeek.value)
            }),
            week.map((day, index)=>(0, _jsxRuntime.jsx)(MonthAgendaDay, {
                    setActiveDate: setActiveDate,
                    day: day,
                    isActive: isSameDay(activeDate, day.date),
                    isLeadingOrTrailing: isLeadingOrTrailing === null || isLeadingOrTrailing === void 0 ? void 0 : isLeadingOrTrailing(day.date)
                }, index + day.date.toString()))
        ]
    });
}
function MonthAgendaDayNames({ week }) {
    const $app = (0, _hooks.useContext)(AppContext);
    const localizedShortDayNames = getOneLetterOrShortDayNames(week.map((day)=>day.date), $app.config.locale.value);
    const classNames = (0, _hooks.useMemo)(()=>{
        const ret = [
            'sx__month-agenda-day-names'
        ];
        if ($app.config.showWeekNumbers.value) ret.push('sx__has-week-numbers');
        return ret.join(' ');
    }, [
        $app.config.showWeekNumbers.value
    ]);
    return (0, _jsxRuntime.jsx)("div", {
        className: classNames,
        children: localizedShortDayNames.map((oneLetterDayName)=>(0, _jsxRuntime.jsx)("div", {
                className: "sx__month-agenda-day-name",
                children: oneLetterDayName
            }))
    });
}
function MonthAgendaEvent({ calendarEvent, customComponentKey = 'monthAgendaEvent', customContentKey = 'monthAgenda' }) {
    var _a, _b, _c;
    const $app = (0, _hooks.useContext)(AppContext);
    const { setClickedEvent } = useEventInteractions($app);
    const eventCSSVariables = {
        backgroundColor: `var(--sx-color-${calendarEvent._color}-container)`,
        color: `var(--sx-color-on-${calendarEvent._color}-container)`,
        borderInlineStart: `4px solid var(--sx-color-${calendarEvent._color})`
    };
    const customComponent = $app.config._customComponentFns[customComponentKey];
    const customComponentId = (0, _hooks.useRef)(customComponent ? 'custom-month-agenda-event-' + randomStringId() : undefined);
    (0, _hooks.useEffect)(()=>{
        if (!customComponent) return;
        customComponent(getElementByCCID(customComponentId.current), {
            calendarEvent: calendarEvent._getExternalEvent()
        });
        return ()=>{
            var _a, _b;
            (_b = (_a = $app.config)._destroyCustomComponentInstance) === null || _b === void 0 || _b.call(_a, customComponentId.current);
        };
    }, [
        calendarEvent
    ]);
    const onClick = (e)=>{
        setClickedEvent(e, calendarEvent);
        invokeOnEventClickCallback($app, calendarEvent, e);
    };
    const onDoubleClick = (e)=>{
        setClickedEvent(e, calendarEvent);
        invokeOnEventDoubleClickCallback($app, calendarEvent, e);
    };
    const onKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            setClickedEvent(e, calendarEvent);
            invokeOnEventClickCallback($app, calendarEvent, e);
            nextTick(()=>{
                focusModal($app);
            });
        }
    };
    const hasCustomContent = (_a = calendarEvent._customContent) === null || _a === void 0 ? void 0 : _a[customContentKey];
    const classNames = [
        'sx__event',
        'sx__month-agenda-event'
    ];
    if ((_b = calendarEvent._options) === null || _b === void 0 ? void 0 : _b.additionalClasses) classNames.push(...calendarEvent._options.additionalClasses);
    if (wasEventAddedInLastSecond(calendarEvent)) classNames.push('is-event-new');
    return (0, _jsxRuntime.jsxs)("div", {
        className: classNames.join(' '),
        "data-ccid": customComponentId.current,
        "data-event-id": calendarEvent.id,
        style: {
            backgroundColor: customComponent ? undefined : eventCSSVariables.backgroundColor,
            color: customComponent ? undefined : eventCSSVariables.color,
            borderInlineStart: customComponent ? undefined : eventCSSVariables.borderInlineStart,
            padding: customComponent ? '0px' : undefined
        },
        onClick: (e)=>onClick(e),
        onDblClick: (e)=>onDoubleClick(e),
        onKeyDown: onKeyDown,
        tabIndex: 0,
        role: "button",
        children: [
            !customComponent && !hasCustomContent && (0, _jsxRuntime.jsxs)((0, _preact.Fragment), {
                children: [
                    (0, _jsxRuntime.jsx)("div", {
                        className: "sx__month-agenda-event__title",
                        children: calendarEvent.title
                    }),
                    (0, _jsxRuntime.jsxs)("div", {
                        className: "sx__month-agenda-event__time sx__month-agenda-event__has-icon",
                        children: [
                            (0, _jsxRuntime.jsx)(TimeIcon, {
                                strokeColor: `var(--sx-color-on-${calendarEvent._color}-container)`
                            }),
                            (0, _jsxRuntime.jsx)("div", {
                                dangerouslySetInnerHTML: {
                                    __html: getTimeStamp(calendarEvent, $app.config.locale.value)
                                }
                            })
                        ]
                    })
                ]
            }),
            hasCustomContent && (0, _jsxRuntime.jsx)("div", {
                dangerouslySetInnerHTML: {
                    __html: ((_c = calendarEvent._customContent) === null || _c === void 0 ? void 0 : _c[customContentKey]) || ''
                }
            })
        ]
    });
}
function MonthAgendaEvents({ events, customComponentKey, customContentKey }) {
    const $app = (0, _hooks.useContext)(AppContext);
    return (0, _jsxRuntime.jsx)("div", {
        className: "sx__month-agenda-events",
        children: events.length ? events.map((event)=>(0, _jsxRuntime.jsx)(MonthAgendaEvent, {
                calendarEvent: event,
                customComponentKey: customComponentKey,
                customContentKey: customContentKey
            }, event.id)) : (0, _jsxRuntime.jsx)("div", {
            className: "sx__month-agenda-events__empty",
            children: $app.translate('No events')
        })
    });
}
const getAllEventDates = (startDate, endDate)=>{
    let currentDate = startDate;
    const dates = [
        currentDate
    ];
    while(currentDate < endDate){
        currentDate = addDays(Temporal.PlainDate.from(currentDate), 1).toString();
        dates.push(currentDate);
    }
    return dates;
};
const placeEventInDay = (allDaysMap)=>(event)=>{
        getAllEventDates(dateFromDateTime(event.start.toString()), dateFromDateTime(event.end.toString())).forEach((date)=>{
            if (allDaysMap[date]) allDaysMap[date].events.push(event);
        });
    };
const positionEventsInAgenda = (agenda, eventsSortedByStart)=>{
    const allDaysMap = agenda.weeks.reduce((acc, week)=>{
        week.forEach((day)=>{
            acc[day.date.toString()] = day;
        });
        return acc;
    }, {});
    eventsSortedByStart.forEach(placeEventInDay(allDaysMap));
    return agenda;
};
function useAgenda($app, createGrid) {
    const getAgenda = ()=>{
        const filteredEvents = $app.calendarEvents.filterPredicate.value ? $app.calendarEvents.list.value.filter($app.calendarEvents.filterPredicate.value) : $app.calendarEvents.list.value;
        return positionEventsInAgenda(createGrid($app.datePickerState.selectedDate.value.toZonedDateTime($app.config.timezone.value), $app.timeUnitsImpl), filteredEvents.sort(sortEventsByStartAndEnd));
    };
    const [agenda, setAgenda] = (0, _hooks.useState)(getAgenda());
    (0, _hooks.useEffect)(()=>{
        setAgenda(getAgenda());
    }, [
        $app.datePickerState.selectedDate.value,
        $app.calendarEvents.list.value,
        $app.calendarEvents.filterPredicate.value
    ]);
    return agenda;
}
const MonthAgendaWrapper = ({ $app, id })=>{
    var _a;
    const agenda = useAgenda($app, createAgendaMonth);
    const selectedMonth = $app.datePickerState.selectedDate.value.month;
    (0, _hooks.useEffect)(()=>{
        const observer = new MutationObserver((mutations)=>{
            mutations.forEach((mutation)=>{
                const mutatedElement = mutation.target;
                if (mutatedElement.dataset.agendaFocus === 'true') mutatedElement.focus();
            });
        });
        const monthViewElement = document.getElementById(id);
        observer.observe(monthViewElement, {
            childList: true,
            subtree: true,
            attributes: true
        });
        return ()=>observer.disconnect();
    }, []);
    return (0, _jsxRuntime.jsx)(AppContext.Provider, {
        value: $app,
        children: (0, _jsxRuntime.jsxs)("div", {
            id: id,
            className: "sx__month-agenda-wrapper",
            children: [
                (0, _jsxRuntime.jsx)(MonthAgendaDayNames, {
                    week: agenda.weeks[0]
                }),
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__month-agenda-weeks",
                    children: agenda.weeks.map((week, index)=>(0, _jsxRuntime.jsx)(MonthAgendaWeek, {
                            week: week,
                            setActiveDate: (date)=>$app.datePickerState.selectedDate.value = date,
                            activeDate: $app.datePickerState.selectedDate.value,
                            isLeadingOrTrailing: (date)=>date.month !== selectedMonth
                        }, index))
                }),
                (0, _jsxRuntime.jsx)(MonthAgendaEvents, {
                    events: ((_a = agenda.weeks.flat().find((day)=>isSameDay(day.date, $app.datePickerState.selectedDate.value))) === null || _a === void 0 ? void 0 : _a.events) || []
                }, $app.datePickerState.selectedDate.value)
            ]
        })
    });
};
const config$2 = {
    name: InternalViewName.MonthAgenda,
    label: 'Month',
    setDateRange: setRangeForMonth,
    Component: MonthAgendaWrapper,
    hasSmallScreenCompat: true,
    hasWideScreenCompat: false,
    backwardForwardFn: addMonths,
    backwardForwardUnits: 1
};
const viewMonthAgenda = createPreactView(config$2);
const createViewMonthAgenda = ()=>createPreactView(config$2);
const createAgendaWeek = (date, timeUnitsImpl)=>{
    const weekDates = timeUnitsImpl.getWeekFor(date);
    return {
        weeks: [
            weekDates.map((date)=>{
                return {
                    date: date.toPlainDate(),
                    events: []
                };
            })
        ]
    };
};
const WeekAgendaWrapper = ({ $app, id })=>{
    var _a;
    const agenda = useAgenda($app, createAgendaWeek);
    (0, _hooks.useEffect)(()=>{
        const observer = new MutationObserver((mutations)=>{
            mutations.forEach((mutation)=>{
                const mutatedElement = mutation.target;
                if (mutatedElement.dataset.agendaFocus === 'true') mutatedElement.focus();
            });
        });
        const viewElement = document.getElementById(id);
        observer.observe(viewElement, {
            childList: true,
            subtree: true,
            attributes: true
        });
        return ()=>observer.disconnect();
    }, []);
    return (0, _jsxRuntime.jsx)(AppContext.Provider, {
        value: $app,
        children: (0, _jsxRuntime.jsxs)("div", {
            id: id,
            className: "sx__month-agenda-wrapper sx__week-agenda-wrapper",
            children: [
                (0, _jsxRuntime.jsxs)("div", {
                    className: "sx__week-agenda-header",
                    children: [
                        (0, _jsxRuntime.jsx)(MonthAgendaDayNames, {
                            week: agenda.weeks[0]
                        }),
                        (0, _jsxRuntime.jsx)("div", {
                            className: "sx__month-agenda-weeks",
                            children: agenda.weeks.map((week, index)=>(0, _jsxRuntime.jsx)(MonthAgendaWeek, {
                                    week: week,
                                    setActiveDate: (date)=>$app.datePickerState.selectedDate.value = date,
                                    activeDate: $app.datePickerState.selectedDate.value
                                }, index))
                        })
                    ]
                }),
                (0, _jsxRuntime.jsx)(MonthAgendaEvents, {
                    events: ((_a = agenda.weeks.flat().find((day)=>isSameDay(day.date, $app.datePickerState.selectedDate.value))) === null || _a === void 0 ? void 0 : _a.events) || [],
                    customComponentKey: "weekAgendaEvent",
                    customContentKey: "weekAgenda"
                }, $app.datePickerState.selectedDate.value)
            ]
        })
    });
};
const config$1 = {
    name: InternalViewName.WeekAgenda,
    label: 'Week Agenda',
    setDateRange: setRangeForWeek,
    Component: WeekAgendaWrapper,
    hasSmallScreenCompat: true,
    hasWideScreenCompat: false,
    backwardForwardFn: addDays,
    backwardForwardUnits: 7
};
const viewWeekAgenda = createPreactView(config$1);
const createViewWeekAgenda = ()=>createPreactView(config$1);
const scrollOnDateSelection = ($app, wrapperRef)=>{
    if (!wrapperRef.current) return;
    const selectedDate = $app.datePickerState.selectedDate.value;
    const selectedDayElement = wrapperRef.current.querySelector(`.sx__list-day[data-date="${selectedDate}"]`);
    if (selectedDayElement instanceof HTMLElement) requestAnimationFrame(()=>{
        selectedDayElement.scrollIntoView({
            behavior: 'instant',
            block: 'start'
        });
    });
};
/**
 * Checks if there are any infinite recurring events (events with RRULE that has no COUNT or UNTIL)
 */ const hasInfiniteRecurringEvents = (events)=>{
    // Only check original events, not copies (recurrences)
    return events.some((event)=>{
        var _a;
        // Skip recurrence copies
        if (event.isCopy) return false;
        const rrule = (_a = event._getForeignProperties()) === null || _a === void 0 ? void 0 : _a.rrule;
        if (!rrule || typeof rrule !== 'string') return false;
        return !rrule.includes('COUNT') && !rrule.includes('UNTIL');
    });
};
/**
 * Performs the actual range expansion for infinite recurring events.
 * This is the shared logic used by both visibility detection methods.
 */ const performRangeExpansion = ({ $app, wrapperRef, lastDateInList, lastRangeExpansionRef, isExpandingRangeRef, scrollPositionBeforeExpansionRef })=>{
    const currentRange = $app.calendarState.range.value;
    if (!currentRange) return;
    const lastDate = Temporal.PlainDate.from(lastDateInList);
    const lastDateZDT = lastDate.toZonedDateTime({
        timeZone: $app.config.timezone.value,
        plainTime: Temporal.PlainTime.from({
            hour: 23,
            minute: 59
        })
    });
    const oneYearFromLast = lastDateZDT.add({
        years: 1
    });
    const rangeEndString = oneYearFromLast.toString();
    // Only expand if we haven't expanded to this date recently
    if (oneYearFromLast.epochNanoseconds > currentRange.end.epochNanoseconds && lastRangeExpansionRef.current !== rangeEndString) {
        // Save scroll position before expanding
        if (wrapperRef.current) {
            scrollPositionBeforeExpansionRef.current = wrapperRef.current.scrollTop;
            isExpandingRangeRef.current = true;
        }
        const extendedRange = {
            start: currentRange.start,
            end: oneYearFromLast
        };
        lastRangeExpansionRef.current = rangeEndString;
        $app.calendarState.range.value = extendedRange;
    }
};
/**
 * Expands the calendar range if we're at the bottom of the list and have infinite recurring events.
 * This allows the recurrence plugin to generate more occurrences.
 * Uses DOM-based visibility checking (getBoundingClientRect).
 */ const expandInfiniteRecurringEventsIfNeeded = ({ $app, wrapperRef, filteredEvents, lastRangeExpansionRef, isExpandingRangeRef, scrollPositionBeforeExpansionRef })=>{
    if (!hasInfiniteRecurringEvents(filteredEvents) || filteredEvents.length === 0) return;
    if (!wrapperRef.current) return;
    const allDayElements = Array.from(wrapperRef.current.querySelectorAll('.sx__list-day'));
    if (allDayElements.length === 0) return;
    // Check if the last day element is visible
    const lastDayElement = allDayElements[allDayElements.length - 1];
    const rect = lastDayElement.getBoundingClientRect();
    const wrapperRect = wrapperRef.current.getBoundingClientRect();
    // If last element is visible (within viewport)
    if (rect.top >= wrapperRect.top && rect.bottom <= wrapperRect.bottom && rect.top < wrapperRect.bottom) {
        const lastDate = lastDayElement.getAttribute('data-date');
        if (lastDate) {
            const allDates = filteredEvents.map((e)=>dateFromDateTime(e.end.toString())).sort();
            const lastDateInList = allDates[allDates.length - 1];
            // Only expand if the visible last date matches the actual last date in the list
            if (lastDate === lastDateInList) performRangeExpansion({
                $app,
                wrapperRef,
                lastDateInList,
                lastRangeExpansionRef,
                isExpandingRangeRef,
                scrollPositionBeforeExpansionRef
            });
        }
    }
};
/**
 * Checks if we need to expand infinite recurring events based on visible days in the viewport.
 * Used by IntersectionObserver callback.
 * Uses IntersectionObserver's visibleDates Set for visibility checking.
 */ const checkAndExpandInfiniteRecurringEvents = ({ $app, wrapperRef, filteredEvents, visibleDates, lastRangeExpansionRef, isExpandingRangeRef, scrollPositionBeforeExpansionRef })=>{
    if (!hasInfiniteRecurringEvents(filteredEvents) || visibleDates.size === 0) return;
    // Get all dates in the list, sorted
    const allDates = filteredEvents.map((e)=>dateFromDateTime(e.end.toString())).sort();
    if (allDates.length === 0) return;
    // Find the last visible date from the sorted list
    const visibleDatesArray = Array.from(visibleDates).sort();
    const lastVisibleDate = visibleDatesArray[visibleDatesArray.length - 1];
    const lastDateInList = allDates[allDates.length - 1];
    // If the last visible date is one of the last two dates in the entire list, expand
    const lastTwoDates = allDates.slice(-2);
    if (lastTwoDates.includes(lastVisibleDate)) performRangeExpansion({
        $app,
        wrapperRef,
        lastDateInList,
        lastRangeExpansionRef,
        isExpandingRangeRef,
        scrollPositionBeforeExpansionRef
    });
};
const ListWrapper = ({ $app, id })=>{
    const [daysWithEvents, setDaysWithEvents] = (0, _hooks.useState)([]);
    const wrapperRef = (0, _hooks.useRef)(null);
    const { setClickedEvent } = useEventInteractions($app);
    /**
     * "hack" for preventing the onScrollDayIntoView callback from being called just after events have changed
     * any ideas for how to improve this are welcome
     * */ const blockOnScrollDayIntoViewCallback = (0, _hooks.useRef)(false);
    const blockTimeoutRef = (0, _hooks.useRef)(null);
    const lastRangeExpansionRef = (0, _hooks.useRef)(null);
    const isExpandingRangeRef = (0, _hooks.useRef)(false);
    const scrollPositionBeforeExpansionRef = (0, _hooks.useRef)(null);
    const minDate = $app.config.minDate.value ? dateFromDateTime($app.config.minDate.value.toString()) : null;
    const maxDate = $app.config.maxDate.value ? dateFromDateTime($app.config.maxDate.value.toString()) : null;
    const updateDaysWithEvents = (events)=>{
        const daysWithEventsMap = events.reduce((acc, event)=>{
            const startDate = dateFromDateTime(event.start.toString());
            const endDate = dateFromDateTime(event.end.toString());
            let currentDate = startDate;
            while(currentDate <= endDate){
                if (!acc[currentDate]) acc[currentDate] = [];
                acc[currentDate].push(event);
                currentDate = addDays(Temporal.PlainDate.from(currentDate), 1).toString();
            }
            return acc;
        }, {});
        const sortedDays = Object.entries(daysWithEventsMap).map(([date, events])=>({
                date,
                events: events.sort((a, b)=>a.start.toString().localeCompare(b.start.toString()))
            })).sort((a, b)=>a.date.localeCompare(b.date));
        setDaysWithEvents(sortedDays);
        if (blockTimeoutRef.current) clearTimeout(blockTimeoutRef.current);
        blockTimeoutRef.current = setTimeout(()=>{
            blockOnScrollDayIntoViewCallback.current = false;
            blockTimeoutRef.current = null;
        }, 100);
    };
    (0, _hooks.useEffect)(()=>{
        const filteredEvents = $app.calendarEvents.list.value.filter((event)=>{
            const startDate = dateFromDateTime(event.start.toString());
            const endDate = dateFromDateTime(event.end.toString());
            if (minDate && endDate < minDate) return false;
            if (maxDate && startDate > maxDate) return false;
            return true;
        });
        /**
         * onScrollDayIntoView can never be allowed to be called as a side effect of events changing.
         * Otherwise, implementers will have to write custom logic to prevent infinite recursion.
         *
         * Open to any ideas for how to improve this and make do without a timeout.
         * */ blockOnScrollDayIntoViewCallback.current = true;
        updateDaysWithEvents(filteredEvents);
        // After updating days, check if we need to expand infinite recurring events
        // This handles the case where the user is already at the bottom
        nextTick(()=>{
            expandInfiniteRecurringEventsIfNeeded({
                $app,
                wrapperRef,
                filteredEvents,
                lastRangeExpansionRef,
                isExpandingRangeRef,
                scrollPositionBeforeExpansionRef
            });
        });
    }, [
        $app.calendarEvents.list.value
    ]);
    (0, _hooks.useEffect)(()=>{
        const handleScroll = ()=>{
            if (blockTimeoutRef.current) {
                clearTimeout(blockTimeoutRef.current);
                blockTimeoutRef.current = null;
                blockOnScrollDayIntoViewCallback.current = false;
            }
        };
        const wrapper = wrapperRef.current;
        if (wrapper) {
            wrapper.addEventListener('scroll', handleScroll);
            return ()=>{
                wrapper.removeEventListener('scroll', handleScroll);
            };
        }
    }, []);
    const [interSectionObserver, setIntersectionObserver] = (0, _hooks.useState)(null);
    (0, _hooks.useEffect)(()=>{
        if (!wrapperRef.current) return;
        // Disconnect existing observer to set up a new one with updated elements
        if (interSectionObserver) interSectionObserver.disconnect();
        const _observer = new IntersectionObserver((entries)=>{
            // Track which days are currently visible
            const visibleDates = new Set();
            entries.forEach((entry)=>{
                if (entry.isIntersecting && entry.intersectionRatio > 0) {
                    const date = entry.target.getAttribute('data-date');
                    if (date) visibleDates.add(date);
                }
            });
            // Call onScrollDayIntoView callback if provided
            entries.forEach((entry)=>{
                if (entry.isIntersecting && entry.intersectionRatio > 0) {
                    const date = entry.target.getAttribute('data-date');
                    if (date && $app.config.callbacks.onScrollDayIntoView && !blockOnScrollDayIntoViewCallback.current) $app.config.callbacks.onScrollDayIntoView(Temporal.PlainDate.from(date));
                }
            });
            // If we have infinite recurring events, check if we need to expand
            if (visibleDates.size > 0 && daysWithEvents.length > 0) checkAndExpandInfiniteRecurringEvents({
                $app,
                wrapperRef,
                filteredEvents: $app.calendarEvents.list.value.filter((event)=>{
                    const startDate = dateFromDateTime(event.start.toString());
                    const endDate = dateFromDateTime(event.end.toString());
                    if (minDate && endDate < minDate) return false;
                    if (maxDate && startDate > maxDate) return false;
                    return true;
                }),
                visibleDates,
                lastRangeExpansionRef,
                isExpandingRangeRef,
                scrollPositionBeforeExpansionRef
            });
        }, {
            root: wrapperRef.current,
            rootMargin: '0px',
            threshold: [
                0,
                0.1,
                1.0
            ]
        });
        const dayElements = wrapperRef.current.querySelectorAll('.sx__list-day');
        dayElements.forEach((dayElement)=>{
            _observer.observe(dayElement);
        });
        setIntersectionObserver(_observer);
        return ()=>{
            _observer.disconnect();
        };
    }, [
        daysWithEvents
    ]);
    (0, _hooks.useEffect)(()=>{
        // If we're expanding the range for infinite recurring events, restore scroll position
        // instead of scrolling to selected date
        if (isExpandingRangeRef.current && scrollPositionBeforeExpansionRef.current !== null) nextTick(()=>{
            if (wrapperRef.current && scrollPositionBeforeExpansionRef.current !== null) {
                wrapperRef.current.scrollTop = scrollPositionBeforeExpansionRef.current;
                scrollPositionBeforeExpansionRef.current = null;
                isExpandingRangeRef.current = false;
            }
        });
        else scrollOnDateSelection($app, wrapperRef);
    }, [
        daysWithEvents,
        $app.datePickerState.selectedDate.value
    ]);
    const renderEventTimes = (event, dayDate)=>{
        const eventStartDate = dateFromDateTime(event.start.toString());
        const eventEndDate = dateFromDateTime(event.end.toString());
        const isFirstDay = eventStartDate === dayDate;
        const isLastDay = eventEndDate === dayDate;
        const isMultiDay = eventStartDate !== eventEndDate;
        const timeOptions = {
            hour: 'numeric',
            minute: 'numeric',
            hour12: $app.config.locale.value === 'en-US'
        };
        const startZDT = Temporal.ZonedDateTime.from({
            year: event.start.year,
            month: event.start.month,
            day: event.start.day,
            hour: event.start instanceof Temporal.ZonedDateTime ? event.start.hour : 0,
            minute: event.start instanceof Temporal.ZonedDateTime ? event.start.minute : 0,
            timeZone: $app.config.timezone.value
        });
        const endZDT = Temporal.ZonedDateTime.from({
            year: event.end.year,
            month: event.end.month,
            day: event.end.day,
            hour: event.end instanceof Temporal.ZonedDateTime ? event.end.hour : 0,
            minute: event.end instanceof Temporal.ZonedDateTime ? event.end.minute : 0,
            timeZone: $app.config.timezone.value
        });
        if (!isMultiDay) return (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
            children: [
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-start-time",
                    children: startZDT.toLocaleString($app.config.locale.value, timeOptions)
                }),
                event.end && (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-end-time",
                    children: endZDT.toLocaleString($app.config.locale.value, timeOptions)
                })
            ]
        });
        if (isFirstDay) return (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
            children: [
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-start-time",
                    children: startZDT.toLocaleString($app.config.locale.value, timeOptions)
                }),
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-arrow",
                    children: "\u2192"
                })
            ]
        });
        if (isLastDay) return (0, _jsxRuntime.jsxs)((0, _jsxRuntime.Fragment), {
            children: [
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-arrow",
                    children: "\u2190"
                }),
                (0, _jsxRuntime.jsx)("div", {
                    className: "sx__list-event-end-time",
                    children: endZDT.toLocaleString($app.config.locale.value, timeOptions)
                })
            ]
        });
        return (0, _jsxRuntime.jsx)("div", {
            className: "sx__list-event-arrow",
            children: "\u2194"
        });
    };
    const handleEventClick = (e, event)=>{
        setClickedEvent(e, event);
        invokeOnEventClickCallback($app, event, e);
    };
    const handleEventDoubleClick = (e, event)=>{
        setClickedEvent(e, event);
        invokeOnEventDoubleClickCallback($app, event, e);
    };
    const handleEventKeyDown = (e, event)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            setClickedEvent(e, event);
            invokeOnEventClickCallback($app, event, e);
            nextTick(()=>{
                focusModal($app);
            });
        }
    };
    return (0, _jsxRuntime.jsx)(AppContext.Provider, {
        value: $app,
        children: (0, _jsxRuntime.jsx)("div", {
            id: id,
            className: "sx__list-wrapper",
            ref: wrapperRef,
            children: daysWithEvents.length === 0 ? (0, _jsxRuntime.jsx)("div", {
                className: "sx__list-no-events",
                children: $app.translate('No events')
            }) : daysWithEvents.map((day)=>(0, _jsxRuntime.jsxs)("div", {
                    className: "sx__list-day",
                    "data-date": day.date,
                    children: [
                        (0, _jsxRuntime.jsx)("div", {
                            className: "sx__list-day-header",
                            children: (0, _jsxRuntime.jsx)("div", {
                                className: "sx__list-day-date",
                                children: toJSDate(day.date).toLocaleDateString($app.config.locale.value, {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })
                            })
                        }),
                        (0, _jsxRuntime.jsx)("div", {
                            className: "sx__list-day-events",
                            children: day.events.map((event)=>{
                                var _a;
                                const classNames = [
                                    'sx__event',
                                    'sx__list-event'
                                ];
                                if ((_a = event._options) === null || _a === void 0 ? void 0 : _a.additionalClasses) classNames.push(...event._options.additionalClasses);
                                return (0, _jsxRuntime.jsxs)("div", {
                                    className: classNames.join(' '),
                                    onClick: (e)=>handleEventClick(e, event),
                                    onDblClick: (e)=>handleEventDoubleClick(e, event),
                                    onKeyDown: (e)=>handleEventKeyDown(e, event),
                                    tabIndex: 0,
                                    role: "button",
                                    children: [
                                        (0, _jsxRuntime.jsx)("div", {
                                            className: `sx__list-event-color-line`,
                                            style: {
                                                backgroundColor: `var(--sx-color-${event._color})`
                                            }
                                        }),
                                        (0, _jsxRuntime.jsxs)("div", {
                                            className: "sx__list-event-content",
                                            children: [
                                                (0, _jsxRuntime.jsx)("div", {
                                                    className: "sx__list-event-title",
                                                    children: event.title
                                                }),
                                                (0, _jsxRuntime.jsx)("div", {
                                                    className: "sx__list-event-times",
                                                    children: renderEventTimes(event, day.date)
                                                })
                                            ]
                                        })
                                    ]
                                }, event.id);
                            })
                        }),
                        (0, _jsxRuntime.jsx)("div", {
                            className: "sx__list-day-margin"
                        })
                    ]
                }, day.date))
        })
    });
};
const config = {
    name: InternalViewName.List,
    label: 'List',
    setDateRange: setRangeForMonth,
    Component: ListWrapper,
    hasSmallScreenCompat: true,
    hasWideScreenCompat: true,
    backwardForwardFn: addMonths,
    backwardForwardUnits: 1
};
const viewList = createPreactView(config);
const createViewList = ()=>createPreactView(config);

},{"preact":"agj7k","preact/jsx-runtime":"jBtcg","preact/hooks":"83L4j","preact/compat":"cjkvk","@preact/signals":"9Kynq","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"agj7k":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Component", ()=>C);
parcelHelpers.export(exports, "Fragment", ()=>S);
parcelHelpers.export(exports, "cloneElement", ()=>W);
parcelHelpers.export(exports, "createContext", ()=>X);
parcelHelpers.export(exports, "createElement", ()=>k);
parcelHelpers.export(exports, "createRef", ()=>M);
parcelHelpers.export(exports, "h", ()=>k);
parcelHelpers.export(exports, "hydrate", ()=>U);
parcelHelpers.export(exports, "isValidElement", ()=>t);
parcelHelpers.export(exports, "options", ()=>l);
parcelHelpers.export(exports, "render", ()=>R);
parcelHelpers.export(exports, "toChildArray", ()=>F);
var n, l, u, t, i, r, o, e, f, c, a, s, h, p, v, y, d = {}, w = [], _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, g = Array.isArray;
function m(n, l) {
    for(var u in l)n[u] = l[u];
    return n;
}
function b(n) {
    n && n.parentNode && n.parentNode.removeChild(n);
}
function k(l, u, t) {
    var i, r, o, e = {};
    for(o in u)"key" == o ? i = u[o] : "ref" == o ? r = u[o] : e[o] = u[o];
    if (arguments.length > 2 && (e.children = arguments.length > 3 ? n.call(arguments, 2) : t), "function" == typeof l && null != l.defaultProps) for(o in l.defaultProps)void 0 === e[o] && (e[o] = l.defaultProps[o]);
    return x(l, e, i, r, null);
}
function x(n, t, i, r, o) {
    var e = {
        type: n,
        props: t,
        key: i,
        ref: r,
        __k: null,
        __: null,
        __b: 0,
        __e: null,
        __c: null,
        constructor: void 0,
        __v: null == o ? ++u : o,
        __i: -1,
        __u: 0
    };
    return null == o && null != l.vnode && l.vnode(e), e;
}
function M() {
    return {
        current: null
    };
}
function S(n) {
    return n.children;
}
function C(n, l) {
    this.props = n, this.context = l;
}
function $(n, l) {
    if (null == l) return n.__ ? $(n.__, n.__i + 1) : null;
    for(var u; l < n.__k.length; l++)if (null != (u = n.__k[l]) && null != u.__e) return u.__e;
    return "function" == typeof n.type ? $(n) : null;
}
function I(n) {
    if (n.__P && n.__d) {
        var u = n.__v, t = u.__e, i = [], r = [], o = m({}, u);
        o.__v = u.__v + 1, l.vnode && l.vnode(o), q(n.__P, o, u, n.__n, n.__P.namespaceURI, 32 & u.__u ? [
            t
        ] : null, i, null == t ? $(u) : t, !!(32 & u.__u), r), o.__v = u.__v, o.__.__k[o.__i] = o, D(i, o, r), u.__e = u.__ = null, o.__e != t && P(o);
    }
}
function P(n) {
    if (null != (n = n.__) && null != n.__c) return n.__e = n.__c.base = null, n.__k.some(function(l) {
        if (null != l && null != l.__e) return n.__e = n.__c.base = l.__e;
    }), P(n);
}
function A(n) {
    (!n.__d && (n.__d = !0) && i.push(n) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
}
function H() {
    try {
        for(var n, l = 1; i.length;)i.length > l && i.sort(e), n = i.shift(), l = i.length, I(n);
    } finally{
        i.length = H.__r = 0;
    }
}
function L(n, l, u, t, i, r, o, e, f, c, a) {
    var s, h, p, v, y, _, g, m = t && t.__k || w, b = l.length;
    for(f = T(u, l, m, f, b), s = 0; s < b; s++)null != (p = u.__k[s]) && (h = -1 != p.__i && m[p.__i] || d, p.__i = s, _ = q(n, p, h, i, r, o, e, f, c, a), v = p.__e, p.ref && h.ref != p.ref && (h.ref && J(h.ref, null, p), a.push(p.ref, p.__c || v, p)), null == y && null != v && (y = v), (g = !!(4 & p.__u)) || h.__k === p.__k ? (f = j(p, f, n, g), g && h.__e && (h.__e = null)) : "function" == typeof p.type && void 0 !== _ ? f = _ : v && (f = v.nextSibling), p.__u &= -7);
    return u.__e = y, f;
}
function T(n, l, u, t, i) {
    var r, o, e, f, c, a = u.length, s = a, h = 0;
    for(n.__k = new Array(i), r = 0; r < i; r++)null != (o = l[r]) && "boolean" != typeof o && "function" != typeof o ? ("string" == typeof o || "number" == typeof o || "bigint" == typeof o || o.constructor == String ? o = n.__k[r] = x(null, o, null, null, null) : g(o) ? o = n.__k[r] = x(S, {
        children: o
    }, null, null, null) : void 0 === o.constructor && o.__b > 0 ? o = n.__k[r] = x(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : n.__k[r] = o, f = r + h, o.__ = n, o.__b = n.__b + 1, e = null, -1 != (c = o.__i = O(o, u, f, s)) && (s--, (e = u[c]) && (e.__u |= 2)), null == e || null == e.__v ? (-1 == c && (i > a ? h-- : i < a && h++), "function" != typeof o.type && (o.__u |= 4)) : c != f && (c == f - 1 ? h-- : c == f + 1 ? h++ : (c > f ? h-- : h++, o.__u |= 4))) : n.__k[r] = null;
    if (s) for(r = 0; r < a; r++)null != (e = u[r]) && 0 == (2 & e.__u) && (e.__e == t && (t = $(e)), K(e, e));
    return t;
}
function j(n, l, u, t) {
    var i, r;
    if ("function" == typeof n.type) {
        for(i = n.__k, r = 0; i && r < i.length; r++)i[r] && (i[r].__ = n, l = j(i[r], l, u, t));
        return l;
    }
    n.__e != l && (t && (l && n.type && !l.parentNode && (l = $(n)), u.insertBefore(n.__e, l || null)), l = n.__e);
    do l = l && l.nextSibling;
    while (null != l && 8 == l.nodeType);
    return l;
}
function F(n, l) {
    return l = l || [], null == n || "boolean" == typeof n || (g(n) ? n.some(function(n) {
        F(n, l);
    }) : l.push(n)), l;
}
function O(n, l, u, t) {
    var i, r, o, e = n.key, f = n.type, c = l[u], a = null != c && 0 == (2 & c.__u);
    if (null === c && null == e || a && e == c.key && f == c.type) return u;
    if (t > (a ? 1 : 0)) {
        for(i = u - 1, r = u + 1; i >= 0 || r < l.length;)if (null != (c = l[o = i >= 0 ? i-- : r++]) && 0 == (2 & c.__u) && e == c.key && f == c.type) return o;
    }
    return -1;
}
function z(n, l, u) {
    "-" == l[0] ? n.setProperty(l, null == u ? "" : u) : n[l] = null == u ? "" : "number" != typeof u || _.test(l) ? u : u + "px";
}
function N(n, l, u, t, i) {
    var r, o;
    n: if ("style" == l) {
        if ("string" == typeof u) n.style.cssText = u;
        else {
            if ("string" == typeof t && (n.style.cssText = t = ""), t) for(l in t)u && l in u || z(n.style, l, "");
            if (u) for(l in u)t && u[l] == t[l] || z(n.style, l, u[l]);
        }
    } else if ("o" == l[0] && "n" == l[1]) r = l != (l = l.replace(s, "$1")), o = l.toLowerCase(), l = o in n || "onFocusOut" == l || "onFocusIn" == l ? o.slice(2) : l.slice(2), n.l || (n.l = {}), n.l[l + r] = u, u ? t ? u[a] = t[a] : (u[a] = h, n.addEventListener(l, r ? v : p, r)) : n.removeEventListener(l, r ? v : p, r);
    else {
        if ("http://www.w3.org/2000/svg" == i) l = l.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
        else if ("width" != l && "height" != l && "href" != l && "list" != l && "form" != l && "tabIndex" != l && "download" != l && "rowSpan" != l && "colSpan" != l && "role" != l && "popover" != l && l in n) try {
            n[l] = null == u ? "" : u;
            break n;
        } catch (n) {}
        "function" == typeof u || (null == u || !1 === u && "-" != l[4] ? n.removeAttribute(l) : n.setAttribute(l, "popover" == l && 1 == u ? "" : u));
    }
}
function V(n) {
    return function(u) {
        if (this.l) {
            var t = this.l[u.type + n];
            if (null == u[c]) u[c] = h++;
            else if (u[c] < t[a]) return;
            return t(l.event ? l.event(u) : u);
        }
    };
}
function q(n, u, t, i, r, o, e, f, c, a) {
    var s, h, p, v, y, d, _, k, x, M, $, I, P, A, H, T = u.type;
    if (void 0 !== u.constructor) return null;
    128 & t.__u && (c = !!(32 & t.__u), o = [
        f = u.__e = t.__e
    ]), (s = l.__b) && s(u);
    n: if ("function" == typeof T) try {
        if (k = u.props, x = T.prototype && T.prototype.render, M = (s = T.contextType) && i[s.__c], $ = s ? M ? M.props.value : s.__ : i, t.__c ? _ = (h = u.__c = t.__c).__ = h.__E : (x ? u.__c = h = new T(k, $) : (u.__c = h = new C(k, $), h.constructor = T, h.render = Q), M && M.sub(h), h.state || (h.state = {}), h.__n = i, p = h.__d = !0, h.__h = [], h._sb = []), x && null == h.__s && (h.__s = h.state), x && null != T.getDerivedStateFromProps && (h.__s == h.state && (h.__s = m({}, h.__s)), m(h.__s, T.getDerivedStateFromProps(k, h.__s))), v = h.props, y = h.state, h.__v = u, p) x && null == T.getDerivedStateFromProps && null != h.componentWillMount && h.componentWillMount(), x && null != h.componentDidMount && h.__h.push(h.componentDidMount);
        else {
            if (x && null == T.getDerivedStateFromProps && k !== v && null != h.componentWillReceiveProps && h.componentWillReceiveProps(k, $), u.__v == t.__v || !h.__e && null != h.shouldComponentUpdate && !1 === h.shouldComponentUpdate(k, h.__s, $)) {
                u.__v != t.__v && (h.props = k, h.state = h.__s, h.__d = !1), u.__e = t.__e, u.__k = t.__k, u.__k.some(function(n) {
                    n && (n.__ = u);
                }), w.push.apply(h.__h, h._sb), h._sb = [], h.__h.length && e.push(h);
                break n;
            }
            null != h.componentWillUpdate && h.componentWillUpdate(k, h.__s, $), x && null != h.componentDidUpdate && h.__h.push(function() {
                h.componentDidUpdate(v, y, d);
            });
        }
        if (h.context = $, h.props = k, h.__P = n, h.__e = !1, I = l.__r, P = 0, x) h.state = h.__s, h.__d = !1, I && I(u), s = h.render(h.props, h.state, h.context), w.push.apply(h.__h, h._sb), h._sb = [];
        else do h.__d = !1, I && I(u), s = h.render(h.props, h.state, h.context), h.state = h.__s;
        while (h.__d && ++P < 25);
        h.state = h.__s, null != h.getChildContext && (i = m(m({}, i), h.getChildContext())), x && !p && null != h.getSnapshotBeforeUpdate && (d = h.getSnapshotBeforeUpdate(v, y)), A = null != s && s.type === S && null == s.key ? E(s.props.children) : s, f = L(n, g(A) ? A : [
            A
        ], u, t, i, r, o, e, f, c, a), h.base = u.__e, u.__u &= -161, h.__h.length && e.push(h), _ && (h.__E = h.__ = null);
    } catch (n) {
        if (u.__v = null, c || null != o) {
            if (n.then) {
                for(u.__u |= c ? 160 : 128; f && 8 == f.nodeType && f.nextSibling;)f = f.nextSibling;
                o[o.indexOf(f)] = null, u.__e = f;
            } else {
                for(H = o.length; H--;)b(o[H]);
                B(u);
            }
        } else u.__e = t.__e, u.__k = t.__k, n.then || B(u);
        l.__e(n, u, t);
    }
    else null == o && u.__v == t.__v ? (u.__k = t.__k, u.__e = t.__e) : f = u.__e = G(t.__e, u, t, i, r, o, e, c, a);
    return (s = l.diffed) && s(u), 128 & u.__u ? void 0 : f;
}
function B(n) {
    n && (n.__c && (n.__c.__e = !0), n.__k && n.__k.some(B));
}
function D(n, u, t) {
    for(var i = 0; i < t.length; i++)J(t[i], t[++i], t[++i]);
    l.__c && l.__c(u, n), n.some(function(u) {
        try {
            n = u.__h, u.__h = [], n.some(function(n) {
                n.call(u);
            });
        } catch (n) {
            l.__e(n, u.__v);
        }
    });
}
function E(n) {
    return "object" != typeof n || null == n || n.__b > 0 ? n : g(n) ? n.map(E) : void 0 !== n.constructor ? null : m({}, n);
}
function G(u, t, i, r, o, e, f, c, a) {
    var s, h, p, v, y, w, _, m = i.props || d, k = t.props, x = t.type;
    if ("svg" == x ? o = "http://www.w3.org/2000/svg" : "math" == x ? o = "http://www.w3.org/1998/Math/MathML" : o || (o = "http://www.w3.org/1999/xhtml"), null != e) {
        for(s = 0; s < e.length; s++)if ((y = e[s]) && "setAttribute" in y == !!x && (x ? y.localName == x : 3 == y.nodeType)) {
            u = y, e[s] = null;
            break;
        }
    }
    if (null == u) {
        if (null == x) return document.createTextNode(k);
        u = document.createElementNS(o, x, k.is && k), c && (l.__m && l.__m(t, e), c = !1), e = null;
    }
    if (null == x) m === k || c && u.data == k || (u.data = k);
    else {
        if (e = "textarea" == x && null != k.defaultValue ? null : e && n.call(u.childNodes), !c && null != e) for(m = {}, s = 0; s < u.attributes.length; s++)m[(y = u.attributes[s]).name] = y.value;
        for(s in m)y = m[s], "dangerouslySetInnerHTML" == s ? p = y : "children" == s || s in k || "value" == s && "defaultValue" in k || "checked" == s && "defaultChecked" in k || N(u, s, null, y, o);
        for(s in k)y = k[s], "children" == s ? v = y : "dangerouslySetInnerHTML" == s ? h = y : "value" == s ? w = y : "checked" == s ? _ = y : c && "function" != typeof y || m[s] === y || N(u, s, y, m[s], o);
        if (h) c || p && (h.__html == p.__html || h.__html == u.innerHTML) || (u.innerHTML = h.__html), t.__k = [];
        else if (p && (u.innerHTML = ""), L("template" == t.type ? u.content : u, g(v) ? v : [
            v
        ], t, i, r, "foreignObject" == x ? "http://www.w3.org/1999/xhtml" : o, e, f, e ? e[0] : i.__k && $(i, 0), c, a), null != e) for(s = e.length; s--;)b(e[s]);
        c && "textarea" != x || (s = "value", "progress" == x && null == w ? u.removeAttribute("value") : null != w && (w !== u[s] || "progress" == x && !w || "option" == x && w != m[s]) && N(u, s, w, m[s], o), s = "checked", null != _ && _ != u[s] && N(u, s, _, m[s], o));
    }
    return u;
}
function J(n, u, t) {
    try {
        if ("function" == typeof n) {
            var i = "function" == typeof n.__u;
            i && n.__u(), i && null == u || (n.__u = n(u));
        } else n.current = u;
    } catch (n) {
        l.__e(n, t);
    }
}
function K(n, u, t) {
    var i, r;
    if (l.unmount && l.unmount(n), (i = n.ref) && (i.current && i.current != n.__e || J(i, null, u)), null != (i = n.__c)) {
        if (i.componentWillUnmount) try {
            i.componentWillUnmount();
        } catch (n) {
            l.__e(n, u);
        }
        i.base = i.__P = null;
    }
    if (i = n.__k) for(r = 0; r < i.length; r++)i[r] && K(i[r], u, t || "function" != typeof n.type);
    t || b(n.__e), n.__c = n.__ = n.__e = void 0;
}
function Q(n, l, u) {
    return this.constructor(n, u);
}
function R(u, t, i) {
    var r, o, e, f;
    t == document && (t = document.documentElement), l.__ && l.__(u, t), o = (r = "function" == typeof i) ? null : i && i.__k || t.__k, e = [], f = [], q(t, u = (!r && i || t).__k = k(S, null, [
        u
    ]), o || d, d, t.namespaceURI, !r && i ? [
        i
    ] : o ? null : t.firstChild ? n.call(t.childNodes) : null, e, !r && i ? i : o ? o.__e : t.firstChild, r, f), D(e, u, f);
}
function U(n, l) {
    R(n, l, U);
}
function W(l, u, t) {
    var i, r, o, e, f = m({}, l.props);
    for(o in l.type && l.type.defaultProps && (e = l.type.defaultProps), u)"key" == o ? i = u[o] : "ref" == o ? r = u[o] : f[o] = void 0 === u[o] && null != e ? e[o] : u[o];
    return arguments.length > 2 && (f.children = arguments.length > 3 ? n.call(arguments, 2) : t), x(l.type, f, i || l.key, r || l.ref, null);
}
function X(n) {
    function l(n) {
        var u, t;
        return this.getChildContext || (u = new Set, (t = {})[l.__c] = this, this.getChildContext = function() {
            return t;
        }, this.componentWillUnmount = function() {
            u = null;
        }, this.shouldComponentUpdate = function(n) {
            this.props.value != n.value && u.forEach(function(n) {
                n.__e = !0, A(n);
            });
        }, this.sub = function(n) {
            u.add(n);
            var l = n.componentWillUnmount;
            n.componentWillUnmount = function() {
                u && u.delete(n), l && l.call(n);
            };
        }), n.children;
    }
    return l.__c = "__cC" + y++, l.__ = n, l.Provider = l.__l = (l.Consumer = function(n, l) {
        return n.children(l);
    }).contextType = l, l;
}
n = w.slice, l = {
    __e: function(n, l, u, t) {
        for(var i, r, o; l = l.__;)if ((i = l.__c) && !i.__) try {
            if ((r = i.constructor) && null != r.getDerivedStateFromError && (i.setState(r.getDerivedStateFromError(n)), o = i.__d), null != i.componentDidCatch && (i.componentDidCatch(n, t || {}), o = i.__d), o) return i.__E = i;
        } catch (l) {
            n = l;
        }
        throw n;
    }
}, u = 0, t = function(n) {
    return null != n && void 0 === n.constructor;
}, C.prototype.setState = function(n, l) {
    var u;
    u = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n && (n = n(m({}, u), this.props)), n && m(u, n), null != n && this.__v && (l && this._sb.push(l), A(this));
}, C.prototype.forceUpdate = function(n) {
    this.__v && (this.__e = !0, n && this.__h.push(n), A(this));
}, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n, l) {
    return n.__v.__b - l.__v.__b;
}, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h = 0, p = V(!1), v = V(!0), y = 0;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"jBtcg":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Fragment", ()=>(0, _preact.Fragment));
parcelHelpers.export(exports, "jsx", ()=>u);
parcelHelpers.export(exports, "jsxAttr", ()=>l);
parcelHelpers.export(exports, "jsxDEV", ()=>u);
parcelHelpers.export(exports, "jsxEscape", ()=>s);
parcelHelpers.export(exports, "jsxTemplate", ()=>a);
parcelHelpers.export(exports, "jsxs", ()=>u);
var _preact = require("preact");
var t = /["&<]/;
function n(r) {
    if (0 === r.length || !1 === t.test(r)) return r;
    for(var e = 0, n = 0, o = "", f = ""; n < r.length; n++){
        switch(r.charCodeAt(n)){
            case 34:
                f = "&quot;";
                break;
            case 38:
                f = "&amp;";
                break;
            case 60:
                f = "&lt;";
                break;
            default:
                continue;
        }
        n !== e && (o += r.slice(e, n)), o += f, e = n + 1;
    }
    return n !== e && (o += r.slice(e, n)), o;
}
var o = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, f = 0, i = Array.isArray;
function u(e, t, n, o, i, u) {
    t || (t = {});
    var a, c, p = t;
    if ("ref" in p) for(c in p = {}, t)"ref" == c ? a = t[c] : p[c] = t[c];
    var l = {
        type: e,
        props: p,
        key: n,
        ref: a,
        __k: null,
        __: null,
        __b: 0,
        __e: null,
        __c: null,
        constructor: void 0,
        __v: --f,
        __i: -1,
        __u: 0,
        __source: i,
        __self: u
    };
    if ("function" == typeof e && (a = e.defaultProps)) for(c in a)void 0 === p[c] && (p[c] = a[c]);
    return (0, _preact.options).vnode && (0, _preact.options).vnode(l), l;
}
function a(r) {
    var t = u((0, _preact.Fragment), {
        tpl: r,
        exprs: [].slice.call(arguments, 1)
    });
    return t.key = t.__v, t;
}
var c = {}, p = /[A-Z]/g;
function l(e, t) {
    if ((0, _preact.options).attr) {
        var f = (0, _preact.options).attr(e, t);
        if ("string" == typeof f) return f;
    }
    if (t = function(r) {
        return null !== r && "object" == typeof r && "function" == typeof r.valueOf ? r.valueOf() : r;
    }(t), "ref" === e || "key" === e) return "";
    if ("style" === e && "object" == typeof t) {
        var i = "";
        for(var u in t){
            var a = t[u];
            if (null != a && "" !== a) {
                var l = "-" == u[0] ? u : c[u] || (c[u] = u.replace(p, "-$&").toLowerCase()), s = ";";
                "number" != typeof a || l.startsWith("--") || o.test(l) || (s = "px;"), i = i + l + ":" + a + s;
            }
        }
        return e + '="' + n(i) + '"';
    }
    return null == t || !1 === t || "function" == typeof t || "object" == typeof t ? "" : !0 === t ? e : e + '="' + n("" + t) + '"';
}
function s(r) {
    if (null == r || "boolean" == typeof r || "function" == typeof r) return null;
    if ("object" == typeof r) {
        if (void 0 === r.constructor) return r;
        if (i(r)) {
            for(var e = 0; e < r.length; e++)r[e] = s(r[e]);
            return r;
        }
    }
    return n("" + r);
}

},{"preact":"agj7k","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"83L4j":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "useCallback", ()=>q);
parcelHelpers.export(exports, "useContext", ()=>x);
parcelHelpers.export(exports, "useDebugValue", ()=>P);
parcelHelpers.export(exports, "useEffect", ()=>y);
parcelHelpers.export(exports, "useErrorBoundary", ()=>b);
parcelHelpers.export(exports, "useId", ()=>g);
parcelHelpers.export(exports, "useImperativeHandle", ()=>F);
parcelHelpers.export(exports, "useLayoutEffect", ()=>_);
parcelHelpers.export(exports, "useMemo", ()=>T);
parcelHelpers.export(exports, "useReducer", ()=>h);
parcelHelpers.export(exports, "useRef", ()=>A);
parcelHelpers.export(exports, "useState", ()=>d);
var _preact = require("preact");
var t, r, u, i, o = 0, f = [], c = (0, _preact.options), e = c.__b, a = c.__r, v = c.diffed, l = c.__c, m = c.unmount, s = c.__;
function p(n, t) {
    c.__h && c.__h(r, n, o || t), o = 0;
    var u = r.__H || (r.__H = {
        __: [],
        __h: []
    });
    return n >= u.__.length && u.__.push({}), u.__[n];
}
function d(n) {
    return o = 1, h(D, n);
}
function h(n, u, i) {
    var o = p(t++, 2);
    if (o.t = n, !o.__c && (o.__ = [
        i ? i(u) : D(void 0, u),
        function(n) {
            var t = o.__N ? o.__N[0] : o.__[0], r = o.t(t, n);
            t !== r && (o.__N = [
                r,
                o.__[1]
            ], o.__c.setState({}));
        }
    ], o.__c = r, !r.__f)) {
        var f = function(n, t, r) {
            if (!o.__c.__H) return !0;
            var u = o.__c.__H.__.filter(function(n) {
                return n.__c;
            });
            if (u.every(function(n) {
                return !n.__N;
            })) return !c || c.call(this, n, t, r);
            var i = o.__c.props !== n;
            return u.some(function(n) {
                if (n.__N) {
                    var t = n.__[0];
                    n.__ = n.__N, n.__N = void 0, t !== n.__[0] && (i = !0);
                }
            }), c && c.call(this, n, t, r) || i;
        };
        r.__f = !0;
        var c = r.shouldComponentUpdate, e = r.componentWillUpdate;
        r.componentWillUpdate = function(n, t, r) {
            if (this.__e) {
                var u = c;
                c = void 0, f(n, t, r), c = u;
            }
            e && e.call(this, n, t, r);
        }, r.shouldComponentUpdate = f;
    }
    return o.__N || o.__;
}
function y(n, u) {
    var i = p(t++, 3);
    !c.__s && C(i.__H, u) && (i.__ = n, i.u = u, r.__H.__h.push(i));
}
function _(n, u) {
    var i = p(t++, 4);
    !c.__s && C(i.__H, u) && (i.__ = n, i.u = u, r.__h.push(i));
}
function A(n) {
    return o = 5, T(function() {
        return {
            current: n
        };
    }, []);
}
function F(n, t, r) {
    o = 6, _(function() {
        if ("function" == typeof n) {
            var r = n(t());
            return function() {
                n(null), r && "function" == typeof r && r();
            };
        }
        if (n) return n.current = t(), function() {
            return n.current = null;
        };
    }, null == r ? r : r.concat(n));
}
function T(n, r) {
    var u = p(t++, 7);
    return C(u.__H, r) && (u.__ = n(), u.__H = r, u.__h = n), u.__;
}
function q(n, t) {
    return o = 8, T(function() {
        return n;
    }, t);
}
function x(n) {
    var u = r.context[n.__c], i = p(t++, 9);
    return i.c = n, u ? (null == i.__ && (i.__ = !0, u.sub(r)), u.props.value) : n.__;
}
function P(n, t) {
    c.useDebugValue && c.useDebugValue(t ? t(n) : n);
}
function b(n) {
    var u = p(t++, 10), i = d();
    return u.__ = n, r.componentDidCatch || (r.componentDidCatch = function(n, t) {
        u.__ && u.__(n, t), i[1](n);
    }), [
        i[0],
        function() {
            i[1](void 0);
        }
    ];
}
function g() {
    var n = p(t++, 11);
    if (!n.__) {
        for(var u = r.__v; null !== u && !u.__m && null !== u.__;)u = u.__;
        var i = u.__m || (u.__m = [
            0,
            0
        ]);
        n.__ = "P" + i[0] + "-" + i[1]++;
    }
    return n.__;
}
function j() {
    for(var n; n = f.shift();){
        var t = n.__H;
        if (n.__P && t) try {
            t.__h.some(z), t.__h.some(B), t.__h = [];
        } catch (r) {
            t.__h = [], c.__e(r, n.__v);
        }
    }
}
c.__b = function(n) {
    r = null, e && e(n);
}, c.__ = function(n, t) {
    n && t.__k && t.__k.__m && (n.__m = t.__k.__m), s && s(n, t);
}, c.__r = function(n) {
    a && a(n), t = 0;
    var i = (r = n.__c).__H;
    i && (u === r ? (i.__h = [], r.__h = [], i.__.some(function(n) {
        n.__N && (n.__ = n.__N), n.u = n.__N = void 0;
    })) : (i.__h.some(z), i.__h.some(B), i.__h = [], t = 0)), u = r;
}, c.diffed = function(n) {
    v && v(n);
    var t = n.__c;
    t && t.__H && (t.__H.__h.length && (1 !== f.push(t) && i === c.requestAnimationFrame || ((i = c.requestAnimationFrame) || w)(j)), t.__H.__.some(function(n) {
        n.u && (n.__H = n.u), n.u = void 0;
    })), u = r = null;
}, c.__c = function(n, t) {
    t.some(function(n) {
        try {
            n.__h.some(z), n.__h = n.__h.filter(function(n) {
                return !n.__ || B(n);
            });
        } catch (r) {
            t.some(function(n) {
                n.__h && (n.__h = []);
            }), t = [], c.__e(r, n.__v);
        }
    }), l && l(n, t);
}, c.unmount = function(n) {
    m && m(n);
    var t, r = n.__c;
    r && r.__H && (r.__H.__.some(function(n) {
        try {
            z(n);
        } catch (n) {
            t = n;
        }
    }), r.__H = void 0, t && c.__e(t, r.__v));
};
var k = "function" == typeof requestAnimationFrame;
function w(n) {
    var t, r = function() {
        clearTimeout(u), k && cancelAnimationFrame(t), setTimeout(n);
    }, u = setTimeout(r, 35);
    k && (t = requestAnimationFrame(r));
}
function z(n) {
    var t = r, u = n.__c;
    "function" == typeof u && (n.__c = void 0, u()), r = t;
}
function B(n) {
    var t = r;
    n.__c = n.__(), r = t;
}
function C(n, t) {
    return !n || n.length !== t.length || t.some(function(t, r) {
        return t !== n[r];
    });
}
function D(n, t) {
    return "function" == typeof t ? t(n) : t;
}

},{"preact":"agj7k","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"cjkvk":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Component", ()=>(0, _preact.Component));
parcelHelpers.export(exports, "Fragment", ()=>(0, _preact.Fragment));
parcelHelpers.export(exports, "StrictMode", ()=>(0, _preact.Fragment));
parcelHelpers.export(exports, "createContext", ()=>(0, _preact.createContext));
parcelHelpers.export(exports, "createElement", ()=>(0, _preact.createElement));
parcelHelpers.export(exports, "createRef", ()=>(0, _preact.createRef));
parcelHelpers.export(exports, "Children", ()=>L);
parcelHelpers.export(exports, "PureComponent", ()=>M);
parcelHelpers.export(exports, "Suspense", ()=>P);
parcelHelpers.export(exports, "SuspenseList", ()=>B);
parcelHelpers.export(exports, "__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED", ()=>fn);
parcelHelpers.export(exports, "cloneElement", ()=>mn);
parcelHelpers.export(exports, "createFactory", ()=>sn);
parcelHelpers.export(exports, "createPortal", ()=>$);
parcelHelpers.export(exports, "default", ()=>gn);
parcelHelpers.export(exports, "findDOMNode", ()=>yn);
parcelHelpers.export(exports, "flushSync", ()=>bn);
parcelHelpers.export(exports, "forwardRef", ()=>D);
parcelHelpers.export(exports, "hydrate", ()=>tn);
parcelHelpers.export(exports, "isElement", ()=>Sn);
parcelHelpers.export(exports, "isFragment", ()=>vn);
parcelHelpers.export(exports, "isMemo", ()=>dn);
parcelHelpers.export(exports, "isValidElement", ()=>hn);
parcelHelpers.export(exports, "lazy", ()=>z);
parcelHelpers.export(exports, "memo", ()=>N);
parcelHelpers.export(exports, "render", ()=>nn);
parcelHelpers.export(exports, "startTransition", ()=>x);
parcelHelpers.export(exports, "unmountComponentAtNode", ()=>pn);
parcelHelpers.export(exports, "unstable_batchedUpdates", ()=>_n);
parcelHelpers.export(exports, "useDeferredValue", ()=>w);
parcelHelpers.export(exports, "useInsertionEffect", ()=>I);
parcelHelpers.export(exports, "useSyncExternalStore", ()=>C);
parcelHelpers.export(exports, "useTransition", ()=>k);
parcelHelpers.export(exports, "version", ()=>an);
var _preact = require("preact");
var _hooks = require("preact/hooks");
parcelHelpers.exportAll(_hooks, exports);
function g(n, t) {
    for(var e in t)n[e] = t[e];
    return n;
}
function E(n, t) {
    for(var e in n)if ("__source" !== e && !(e in t)) return !0;
    for(var r in t)if ("__source" !== r && n[r] !== t[r]) return !0;
    return !1;
}
function C(n, t) {
    var e = t(), r = (0, _hooks.useState)({
        t: {
            __: e,
            u: t
        }
    }), u = r[0].t, o = r[1];
    return (0, _hooks.useLayoutEffect)(function() {
        u.__ = e, u.u = t, R(u) && o({
            t: u
        });
    }, [
        n,
        e,
        t
    ]), (0, _hooks.useEffect)(function() {
        return R(u) && o({
            t: u
        }), n(function() {
            R(u) && o({
                t: u
            });
        });
    }, [
        n
    ]), e;
}
function R(n) {
    try {
        return !((t = n.__) === (e = n.u()) && (0 !== t || 1 / t == 1 / e) || t != t && e != e);
    } catch (n) {
        return !0;
    }
    var t, e;
}
function x(n) {
    n();
}
function w(n) {
    return n;
}
function k() {
    return [
        !1,
        x
    ];
}
var I = (0, _hooks.useLayoutEffect);
function M(n, t) {
    this.props = n, this.context = t;
}
function N(n, e) {
    function r(n) {
        var t = this.props.ref;
        return t != n.ref && t && ("function" == typeof t ? t(null) : t.current = null), e ? !e(this.props, n) || t != n.ref : E(this.props, n);
    }
    function u(e) {
        return this.shouldComponentUpdate = r, (0, _preact.createElement)(n, e);
    }
    return u.displayName = "Memo(" + (n.displayName || n.name) + ")", u.__f = u.prototype.isReactComponent = !0, u.type = n, u;
}
(M.prototype = new (0, _preact.Component)).isPureReactComponent = !0, M.prototype.shouldComponentUpdate = function(n, t) {
    return E(this.props, n) || E(this.state, t);
};
var T = (0, _preact.options).__b;
(0, _preact.options).__b = function(n) {
    n.type && n.type.__f && n.ref && (n.props.ref = n.ref, n.ref = null), T && T(n);
};
var A = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.forward_ref") || 3911;
function D(n) {
    function t(t) {
        var e = g({}, t);
        return delete e.ref, n(e, t.ref || null);
    }
    return t.$$typeof = A, t.render = n, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (n.displayName || n.name) + ")", t;
}
var F = function(n, t) {
    return null == n ? null : (0, _preact.toChildArray)((0, _preact.toChildArray)(n).map(t));
}, L = {
    map: F,
    forEach: F,
    count: function(n) {
        return n ? (0, _preact.toChildArray)(n).length : 0;
    },
    only: function(n) {
        var t = (0, _preact.toChildArray)(n);
        if (1 !== t.length) throw "Children.only";
        return t[0];
    },
    toArray: (0, _preact.toChildArray)
}, O = (0, _preact.options).__e;
(0, _preact.options).__e = function(n, t, e, r) {
    if (n.then) {
        for(var u, o = t; o = o.__;)if ((u = o.__c) && u.__c) return null == t.__e && (t.__e = e.__e, t.__k = e.__k), u.__c(n, t);
    }
    O(n, t, e, r);
};
var U = (0, _preact.options).unmount;
function V(n, t, e) {
    return n && (n.__c && n.__c.__H && (n.__c.__H.__.forEach(function(n) {
        "function" == typeof n.__c && n.__c();
    }), n.__c.__H = null), null != (n = g({}, n)).__c && (n.__c.__P === e && (n.__c.__P = t), n.__c.__e = !0, n.__c = null), n.__k = n.__k && n.__k.map(function(n) {
        return V(n, t, e);
    })), n;
}
function W(n, t, e) {
    return n && e && (n.__v = null, n.__k = n.__k && n.__k.map(function(n) {
        return W(n, t, e);
    }), n.__c && n.__c.__P === t && (n.__e && e.appendChild(n.__e), n.__c.__e = !0, n.__c.__P = e)), n;
}
function P() {
    this.__u = 0, this.o = null, this.__b = null;
}
function j(n) {
    var t = n.__ && n.__.__c;
    return t && t.__a && t.__a(n);
}
function z(n) {
    var e, r, u, o = null;
    function i(i) {
        if (e || (e = n()).then(function(n) {
            n && (o = n.default || n), u = !0;
        }, function(n) {
            r = n, u = !0;
        }), r) throw r;
        if (!u) throw e;
        return o ? (0, _preact.createElement)(o, i) : null;
    }
    return i.displayName = "Lazy", i.__f = !0, i;
}
function B() {
    this.i = null, this.l = null;
}
(0, _preact.options).unmount = function(n) {
    var t = n.__c;
    t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & n.__u && (n.type = null), U && U(n);
}, (P.prototype = new (0, _preact.Component)).__c = function(n, t) {
    var e = t.__c, r = this;
    null == r.o && (r.o = []), r.o.push(e);
    var u = j(r.__v), o = !1, i = function() {
        o || r.__z || (o = !0, e.__R = null, u ? u(c) : c());
    };
    e.__R = i;
    var l = e.__P;
    e.__P = null;
    var c = function() {
        if (!--r.__u) {
            if (r.state.__a) {
                var n = r.state.__a;
                r.__v.__k[0] = W(n, n.__c.__P, n.__c.__O);
            }
            var t;
            for(r.setState({
                __a: r.__b = null
            }); t = r.o.pop();)t.__P = l, t.forceUpdate();
        }
    };
    r.__u++ || 32 & t.__u || r.setState({
        __a: r.__b = r.__v.__k[0]
    }), n.then(i, i);
}, P.prototype.componentWillUnmount = function() {
    this.o = [];
}, P.prototype.render = function(n, e) {
    if (this.__b) {
        if (this.__v.__k) {
            var r = document.createElement("div"), o = this.__v.__k[0].__c;
            this.__v.__k[0] = V(this.__b, r, o.__O = o.__P);
        }
        this.__b = null;
    }
    var i = e.__a && (0, _preact.createElement)((0, _preact.Fragment), null, n.fallback);
    return i && (i.__u &= -33), [
        (0, _preact.createElement)((0, _preact.Fragment), null, e.__a ? null : n.children),
        i
    ];
};
var H = function(n, t, e) {
    if (++e[1] === e[0] && n.l.delete(t), n.props.revealOrder && ("t" !== n.props.revealOrder[0] || !n.l.size)) for(e = n.i; e;){
        for(; e.length > 3;)e.pop()();
        if (e[1] < e[0]) break;
        n.i = e = e[2];
    }
};
function Z(n) {
    return this.getChildContext = function() {
        return n.context;
    }, n.children;
}
function Y(n) {
    var e = this, r = n.h;
    if (e.componentWillUnmount = function() {
        (0, _preact.render)(null, e.v), e.v = null, e.h = null;
    }, e.h && e.h !== r && e.componentWillUnmount(), !e.v) {
        for(var u = e.__v; null !== u && !u.__m && null !== u.__;)u = u.__;
        e.h = r, e.v = {
            nodeType: 1,
            parentNode: r,
            childNodes: [],
            __k: {
                __m: u.__m
            },
            contains: function() {
                return !0;
            },
            namespaceURI: r.namespaceURI,
            insertBefore: function(n, t) {
                this.childNodes.push(n), e.h.insertBefore(n, t);
            },
            removeChild: function(n) {
                this.childNodes.splice(this.childNodes.indexOf(n) >>> 1, 1), e.h.removeChild(n);
            }
        };
    }
    (0, _preact.render)((0, _preact.createElement)(Z, {
        context: e.context
    }, n.__v), e.v);
}
function $(n, e) {
    var r = (0, _preact.createElement)(Y, {
        __v: n,
        h: e
    });
    return r.containerInfo = e, r;
}
(B.prototype = new (0, _preact.Component)).__a = function(n) {
    var t = this, e = j(t.__v), r = t.l.get(n);
    return r[0]++, function(u) {
        var o = function() {
            t.props.revealOrder ? (r.push(u), H(t, n, r)) : u();
        };
        e ? e(o) : o();
    };
}, B.prototype.render = function(n) {
    this.i = null, this.l = new Map;
    var t = (0, _preact.toChildArray)(n.children);
    n.revealOrder && "b" === n.revealOrder[0] && t.reverse();
    for(var e = t.length; e--;)this.l.set(t[e], this.i = [
        1,
        0,
        this.i
    ]);
    return n.children;
}, B.prototype.componentDidUpdate = B.prototype.componentDidMount = function() {
    var n = this;
    this.l.forEach(function(t, e) {
        H(n, e, t);
    });
};
var q = "undefined" != typeof Symbol && Symbol.for && Symbol.for("react.element") || 60103, G = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, J = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, K = /[A-Z0-9]/g, Q = "undefined" != typeof document, X = function(n) {
    return ("undefined" != typeof Symbol && "symbol" == typeof Symbol() ? /fil|che|rad/ : /fil|che|ra/).test(n);
};
function nn(n, t, e) {
    return null == t.__k && (t.textContent = ""), (0, _preact.render)(n, t), "function" == typeof e && e(), n ? n.__c : null;
}
function tn(n, t, e) {
    return (0, _preact.hydrate)(n, t), "function" == typeof e && e(), n ? n.__c : null;
}
(0, _preact.Component).prototype.isReactComponent = !0, [
    "componentWillMount",
    "componentWillReceiveProps",
    "componentWillUpdate"
].forEach(function(t) {
    Object.defineProperty((0, _preact.Component).prototype, t, {
        configurable: !0,
        get: function() {
            return this["UNSAFE_" + t];
        },
        set: function(n) {
            Object.defineProperty(this, t, {
                configurable: !0,
                writable: !0,
                value: n
            });
        }
    });
});
var en = (0, _preact.options).event;
(0, _preact.options).event = function(n) {
    return en && (n = en(n)), n.persist = function() {}, n.isPropagationStopped = function() {
        return this.cancelBubble;
    }, n.isDefaultPrevented = function() {
        return this.defaultPrevented;
    }, n.nativeEvent = n;
};
var rn, un = {
    configurable: !0,
    get: function() {
        return this.class;
    }
}, on = (0, _preact.options).vnode;
(0, _preact.options).vnode = function(n) {
    "string" == typeof n.type && function(n) {
        var t = n.props, e = n.type, u = {}, o = -1 == e.indexOf("-");
        for(var i in t){
            var l = t[i];
            if (!("value" === i && "defaultValue" in t && null == l || Q && "children" === i && "noscript" === e || "class" === i || "className" === i)) {
                var c = i.toLowerCase();
                "defaultValue" === i && "value" in t && null == t.value ? i = "value" : "download" === i && !0 === l ? l = "" : "translate" === c && "no" === l ? l = !1 : "o" === c[0] && "n" === c[1] ? "ondoubleclick" === c ? i = "ondblclick" : "onchange" !== c || "input" !== e && "textarea" !== e || X(t.type) ? "onfocus" === c ? i = "onfocusin" : "onblur" === c ? i = "onfocusout" : J.test(i) && (i = c) : c = i = "oninput" : o && G.test(i) ? i = i.replace(K, "-$&").toLowerCase() : null === l && (l = void 0), "oninput" === c && u[i = c] && (i = "oninputCapture"), u[i] = l;
            }
        }
        "select" == e && (u.multiple && Array.isArray(u.value) && (u.value = (0, _preact.toChildArray)(t.children).forEach(function(n) {
            n.props.selected = -1 != u.value.indexOf(n.props.value);
        })), null != u.defaultValue && (u.value = (0, _preact.toChildArray)(t.children).forEach(function(n) {
            n.props.selected = u.multiple ? -1 != u.defaultValue.indexOf(n.props.value) : u.defaultValue == n.props.value;
        }))), t.class && !t.className ? (u.class = t.class, Object.defineProperty(u, "className", un)) : t.className && (u.class = u.className = t.className), n.props = u;
    }(n), n.$$typeof = q, on && on(n);
};
var ln = (0, _preact.options).__r;
(0, _preact.options).__r = function(n) {
    ln && ln(n), rn = n.__c;
};
var cn = (0, _preact.options).diffed;
(0, _preact.options).diffed = function(n) {
    cn && cn(n);
    var t = n.props, e = n.__e;
    null != e && "textarea" === n.type && "value" in t && t.value !== e.value && (e.value = null == t.value ? "" : t.value), rn = null;
};
var fn = {
    ReactCurrentDispatcher: {
        current: {
            readContext: function(n) {
                return rn.__n[n.__c].props.value;
            },
            useCallback: (0, _hooks.useCallback),
            useContext: (0, _hooks.useContext),
            useDebugValue: (0, _hooks.useDebugValue),
            useDeferredValue: w,
            useEffect: (0, _hooks.useEffect),
            useId: (0, _hooks.useId),
            useImperativeHandle: (0, _hooks.useImperativeHandle),
            useInsertionEffect: I,
            useLayoutEffect: (0, _hooks.useLayoutEffect),
            useMemo: (0, _hooks.useMemo),
            useReducer: (0, _hooks.useReducer),
            useRef: (0, _hooks.useRef),
            useState: (0, _hooks.useState),
            useSyncExternalStore: C,
            useTransition: k
        }
    }
}, an = "18.3.1";
function sn(n) {
    return (0, _preact.createElement).bind(null, n);
}
function hn(n) {
    return !!n && n.$$typeof === q;
}
function vn(n) {
    return hn(n) && n.type === (0, _preact.Fragment);
}
function dn(n) {
    return !!n && "string" == typeof n.displayName && 0 == n.displayName.indexOf("Memo(");
}
function mn(n) {
    return hn(n) ? (0, _preact.cloneElement).apply(null, arguments) : n;
}
function pn(n) {
    return !!n.__k && ((0, _preact.render)(null, n), !0);
}
function yn(n) {
    return n && (n.base || 1 === n.nodeType && n) || null;
}
var _n = function(n, t) {
    return n(t);
}, bn = function(n, t) {
    var r = (0, _preact.options).debounceRendering;
    (0, _preact.options).debounceRendering = function(n) {
        return n();
    };
    var u = n(t);
    return (0, _preact.options).debounceRendering = r, u;
}, Sn = hn, gn = {
    useState: (0, _hooks.useState),
    useId: (0, _hooks.useId),
    useReducer: (0, _hooks.useReducer),
    useEffect: (0, _hooks.useEffect),
    useLayoutEffect: (0, _hooks.useLayoutEffect),
    useInsertionEffect: I,
    useTransition: k,
    useDeferredValue: w,
    useSyncExternalStore: C,
    startTransition: x,
    useRef: (0, _hooks.useRef),
    useImperativeHandle: (0, _hooks.useImperativeHandle),
    useMemo: (0, _hooks.useMemo),
    useCallback: (0, _hooks.useCallback),
    useContext: (0, _hooks.useContext),
    useDebugValue: (0, _hooks.useDebugValue),
    version: "18.3.1",
    Children: L,
    render: nn,
    hydrate: tn,
    unmountComponentAtNode: pn,
    createPortal: $,
    createElement: (0, _preact.createElement),
    createContext: (0, _preact.createContext),
    createFactory: sn,
    cloneElement: mn,
    createRef: (0, _preact.createRef),
    Fragment: (0, _preact.Fragment),
    isValidElement: hn,
    isElement: Sn,
    isFragment: vn,
    isMemo: dn,
    findDOMNode: yn,
    Component: (0, _preact.Component),
    PureComponent: M,
    memo: N,
    forwardRef: D,
    flushSync: bn,
    unstable_batchedUpdates: _n,
    StrictMode: (0, _preact.Fragment),
    Suspense: P,
    SuspenseList: B,
    lazy: z,
    __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: fn
};

},{"preact":"agj7k","preact/hooks":"83L4j","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9Kynq":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Signal", ()=>(0, _signalsCore.Signal));
parcelHelpers.export(exports, "action", ()=>(0, _signalsCore.action));
parcelHelpers.export(exports, "batch", ()=>(0, _signalsCore.batch));
parcelHelpers.export(exports, "computed", ()=>(0, _signalsCore.computed));
parcelHelpers.export(exports, "createModel", ()=>(0, _signalsCore.createModel));
parcelHelpers.export(exports, "effect", ()=>(0, _signalsCore.effect));
parcelHelpers.export(exports, "signal", ()=>(0, _signalsCore.signal));
parcelHelpers.export(exports, "untracked", ()=>(0, _signalsCore.untracked));
parcelHelpers.export(exports, "useComputed", ()=>useComputed);
parcelHelpers.export(exports, "useModel", ()=>M);
parcelHelpers.export(exports, "useSignal", ()=>useSignal);
parcelHelpers.export(exports, "useSignalEffect", ()=>useSignalEffect);
var _preact = require("preact");
var _hooks = require("preact/hooks");
var _signalsCore = require("@preact/signals-core");
var l, d, h, p = "undefined" != typeof window && !!window.__PREACT_SIGNALS_DEVTOOLS__, m = [], _ = [];
(0, _signalsCore.effect)(function() {
    l = this.N;
})();
function g(i, r) {
    (0, _preact.options)[i] = r.bind(null, (0, _preact.options)[i] || function() {});
}
function b(i) {
    if (h) {
        var n = h;
        h = void 0;
        n();
    }
    h = i && i.S();
}
function y(i) {
    var n = this, t = i.data, e = useSignal(t);
    e.value = t;
    var f = (0, _hooks.useMemo)(function() {
        var i = n, t = n.__v;
        while(t = t.__)if (t.__c) {
            t.__c.__$f |= 4;
            break;
        }
        var o = (0, _signalsCore.computed)(function() {
            var i = e.value.value;
            return 0 === i ? 0 : !0 === i ? "" : i || "";
        }), f = (0, _signalsCore.computed)(function() {
            return !Array.isArray(o.value) && !(0, _preact.isValidElement)(o.value);
        }), a = (0, _signalsCore.effect)(function() {
            this.N = F;
            if (f.value) {
                var n = o.value;
                if (i.__v && i.__v.__e && 3 === i.__v.__e.nodeType) i.__v.__e.data = n;
            }
        }), v = n.__$u.d;
        n.__$u.d = function() {
            a();
            v.call(this);
        };
        return [
            f,
            o
        ];
    }, []), a = f[0], v = f[1];
    return a.value ? v.peek() : v.value;
}
y.displayName = "ReactiveTextNode";
Object.defineProperties((0, _signalsCore.Signal).prototype, {
    constructor: {
        configurable: !0,
        value: void 0
    },
    type: {
        configurable: !0,
        value: y
    },
    props: {
        configurable: !0,
        get: function() {
            var i = this;
            return {
                data: {
                    get value () {
                        return i.value;
                    }
                }
            };
        }
    },
    __b: {
        configurable: !0,
        value: 1
    }
});
g("__b", function(i, n) {
    if ("string" == typeof n.type) {
        var r, t = n.props;
        for(var o in t)if ("children" !== o) {
            var e = t[o];
            if (e instanceof (0, _signalsCore.Signal)) {
                if (!r) n.__np = r = {};
                r[o] = e;
                t[o] = e.peek();
            }
        }
    }
    i(n);
});
g("__r", function(i, n) {
    i(n);
    if (n.type !== (0, _preact.Fragment)) {
        b();
        var r, o = n.__c;
        if (o) {
            o.__$f &= -2;
            if (void 0 === (r = o.__$u)) o.__$u = r = function(i, n) {
                var r;
                (0, _signalsCore.effect)(function() {
                    r = this;
                }, {
                    name: n
                });
                r.c = i;
                return r;
            }(function() {
                var i;
                if (p) null == (i = r.y) || i.call(r);
                o.__$f |= 1;
                o.setState({});
            }, "function" == typeof n.type ? n.type.displayName || n.type.name : "");
        }
        d = o;
        b(r);
    }
});
g("__e", function(i, n, r, t) {
    b();
    d = void 0;
    i(n, r, t);
});
g("diffed", function(i, n) {
    b();
    d = void 0;
    var r;
    if ("string" == typeof n.type && (r = n.__e)) {
        var t = n.__np, o = n.props;
        if (t) {
            var e = r.U;
            if (e) for(var f in e){
                var u = e[f];
                if (void 0 !== u && !(f in t)) {
                    u.d();
                    e[f] = void 0;
                }
            }
            else {
                e = {};
                r.U = e;
            }
            for(var a in t){
                var c = e[a], v = t[a];
                if (void 0 === c) {
                    c = w(r, a, v);
                    e[a] = c;
                } else c.o(v, o);
            }
        }
    }
    i(n);
});
function w(i, n, r, t) {
    var o = n in i && void 0 === i.ownerSVGElement, e = (0, _signalsCore.signal)(r), f = r.peek();
    return {
        o: function(i, n) {
            e.value = i;
            f = i.peek();
        },
        d: (0, _signalsCore.effect)(function() {
            this.N = F;
            var r = e.value.value;
            if (f !== r) {
                f = void 0;
                if (o) i[n] = r;
                else if (null != r && (!1 !== r || "-" === n[4])) i.setAttribute(n, r);
                else i.removeAttribute(n);
            } else f = void 0;
        })
    };
}
g("unmount", function(i, n) {
    if ("string" == typeof n.type) {
        var r = n.__e;
        if (r) {
            var t = r.U;
            if (t) {
                r.U = void 0;
                for(var o in t){
                    var e = t[o];
                    if (e) e.d();
                }
            }
        }
        var f = n.__np;
        if (f) {
            var u = n.props;
            for(var a in f)u[a] = f[a];
        }
        n.__np = void 0;
    } else {
        var c = n.__c;
        if (c) {
            var v = c.__$u;
            if (v) {
                c.__$u = void 0;
                v.d();
            }
        }
    }
    i(n);
});
g("__h", function(i, n, r, t) {
    if (t < 3 || 9 === t) n.__$f |= 2;
    i(n, r, t);
});
(0, _preact.Component).prototype.shouldComponentUpdate = function(i, n) {
    if (this.__R) return !0;
    var r = this.__$u, t = r && void 0 !== r.s;
    for(var o in n)return !0;
    if (this.__f || "boolean" == typeof this.u && !0 === this.u) {
        var e = 2 & this.__$f;
        if (!(t || e || 4 & this.__$f)) return !0;
        if (1 & this.__$f) return !0;
    } else {
        if (!(t || 4 & this.__$f)) return !0;
        if (3 & this.__$f) return !0;
    }
    for(var f in i)if ("__source" !== f && i[f] !== this.props[f]) return !0;
    for(var u in this.props)if (!(u in i)) return !0;
    return !1;
};
function useSignal(i, n) {
    return (0, _hooks.useMemo)(function() {
        return (0, _signalsCore.signal)(i, n);
    }, []);
}
function useComputed(i, n) {
    var r = (0, _hooks.useRef)(i);
    r.current = i;
    d.__$f |= 4;
    return (0, _hooks.useMemo)(function() {
        return (0, _signalsCore.computed)(function() {
            return r.current();
        }, n);
    }, []);
}
var k = "undefined" == typeof requestAnimationFrame ? setTimeout : function(i) {
    var n = function() {
        clearTimeout(r);
        cancelAnimationFrame(t);
        i();
    }, r = setTimeout(n, 35), t = requestAnimationFrame(n);
}, q = function(i) {
    queueMicrotask(function() {
        queueMicrotask(i);
    });
};
function A() {
    (0, _signalsCore.batch)(function() {
        var i;
        while(i = m.shift())l.call(i);
    });
}
function T() {
    if (1 === m.push(this)) ((0, _preact.options).requestAnimationFrame || k)(A);
}
function x() {
    (0, _signalsCore.batch)(function() {
        var i;
        while(i = _.shift())l.call(i);
    });
}
function F() {
    if (1 === _.push(this)) ((0, _preact.options).requestAnimationFrame || q)(x);
}
function useSignalEffect(i, n) {
    var r = (0, _hooks.useRef)(i);
    r.current = i;
    (0, _hooks.useEffect)(function() {
        return (0, _signalsCore.effect)(function() {
            this.N = T;
            return r.current();
        }, n);
    }, []);
}
function M(i) {
    var n = (0, _hooks.useMemo)(function() {
        return i();
    }, []);
    (0, _hooks.useEffect)(function() {
        return n[Symbol.dispose];
    }, [
        n
    ]);
    return n;
}

},{"preact":"agj7k","preact/hooks":"83L4j","@preact/signals-core":"kM6Nd","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"kM6Nd":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Computed", ()=>p);
parcelHelpers.export(exports, "Effect", ()=>E);
parcelHelpers.export(exports, "Signal", ()=>l);
parcelHelpers.export(exports, "action", ()=>C);
parcelHelpers.export(exports, "batch", ()=>n);
parcelHelpers.export(exports, "computed", ()=>g);
parcelHelpers.export(exports, "createModel", ()=>T);
parcelHelpers.export(exports, "effect", ()=>j);
parcelHelpers.export(exports, "signal", ()=>y);
parcelHelpers.export(exports, "untracked", ()=>o);
var i = Symbol.for("preact-signals");
function t() {
    if (!(s > 1)) {
        var i, t = !1;
        !function() {
            var i = c;
            c = void 0;
            while(void 0 !== i){
                if (i.S.v === i.v) i.S.i = i.i;
                i = i.o;
            }
        }();
        while(void 0 !== h){
            var n = h;
            h = void 0;
            v++;
            while(void 0 !== n){
                var r = n.u;
                n.u = void 0;
                n.f &= -3;
                if (!(8 & n.f) && w(n)) try {
                    n.c();
                } catch (n) {
                    if (!t) {
                        i = n;
                        t = !0;
                    }
                }
                n = r;
            }
        }
        v = 0;
        s--;
        if (t) throw i;
    } else s--;
}
function n(i) {
    if (s > 0) return i();
    e = ++u;
    s++;
    try {
        return i();
    } finally{
        t();
    }
}
var r = void 0;
function o(i) {
    var t = r;
    r = void 0;
    try {
        return i();
    } finally{
        r = t;
    }
}
var f, h = void 0, s = 0, v = 0, u = 0, e = 0, c = void 0, d = 0;
function a(i) {
    if (void 0 !== r) {
        var t = i.n;
        if (void 0 === t || t.t !== r) {
            t = {
                i: 0,
                S: i,
                p: r.s,
                n: void 0,
                t: r,
                e: void 0,
                x: void 0,
                r: t
            };
            if (void 0 !== r.s) r.s.n = t;
            r.s = t;
            i.n = t;
            if (32 & r.f) i.S(t);
            return t;
        } else if (-1 === t.i) {
            t.i = 0;
            if (void 0 !== t.n) {
                t.n.p = t.p;
                if (void 0 !== t.p) t.p.n = t.n;
                t.p = r.s;
                t.n = void 0;
                r.s.n = t;
                r.s = t;
            }
            return t;
        }
    }
}
function l(i, t) {
    this.v = i;
    this.i = 0;
    this.n = void 0;
    this.t = void 0;
    this.l = 0;
    this.W = null == t ? void 0 : t.watched;
    this.Z = null == t ? void 0 : t.unwatched;
    this.name = null == t ? void 0 : t.name;
}
l.prototype.brand = i;
l.prototype.h = function() {
    return !0;
};
l.prototype.S = function(i) {
    var t = this, n = this.t;
    if (n !== i && void 0 === i.e) {
        i.x = n;
        this.t = i;
        if (void 0 !== n) n.e = i;
        else o(function() {
            var i;
            null == (i = t.W) || i.call(t);
        });
    }
};
l.prototype.U = function(i) {
    var t = this;
    if (void 0 !== this.t) {
        var n = i.e, r = i.x;
        if (void 0 !== n) {
            n.x = r;
            i.e = void 0;
        }
        if (void 0 !== r) {
            r.e = n;
            i.x = void 0;
        }
        if (i === this.t) {
            this.t = r;
            if (void 0 === r) o(function() {
                var i;
                null == (i = t.Z) || i.call(t);
            });
        }
    }
};
l.prototype.subscribe = function(i) {
    var t = this;
    return j(function() {
        var n = t.value, o = r;
        r = void 0;
        try {
            i(n);
        } finally{
            r = o;
        }
    }, {
        name: "sub"
    });
};
l.prototype.valueOf = function() {
    return this.value;
};
l.prototype.toString = function() {
    return this.value + "";
};
l.prototype.toJSON = function() {
    return this.value;
};
l.prototype.peek = function() {
    var i = this;
    return o(function() {
        return i.value;
    });
};
Object.defineProperty(l.prototype, "value", {
    get: function() {
        var i = a(this);
        if (void 0 !== i) i.i = this.i;
        return this.v;
    },
    set: function(i) {
        if (i !== this.v) {
            if (v > 100) throw new Error("Cycle detected");
            !function(i) {
                if (0 !== s && 0 === v) {
                    if (i.l !== e) {
                        i.l = e;
                        c = {
                            S: i,
                            v: i.v,
                            i: i.i,
                            o: c
                        };
                    }
                }
            }(this);
            this.v = i;
            this.i++;
            d++;
            s++;
            try {
                for(var n = this.t; void 0 !== n; n = n.x)n.t.N();
            } finally{
                t();
            }
        }
    }
});
function y(i, t) {
    return new l(i, t);
}
function w(i) {
    for(var t = i.s; void 0 !== t; t = t.n)if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
    return !1;
}
function _(i) {
    for(var t = i.s; void 0 !== t; t = t.n){
        var n = t.S.n;
        if (void 0 !== n) t.r = n;
        t.S.n = t;
        t.i = -1;
        if (void 0 === t.n) {
            i.s = t;
            break;
        }
    }
}
function b(i) {
    var t = i.s, n = void 0;
    while(void 0 !== t){
        var r = t.p;
        if (-1 === t.i) {
            t.S.U(t);
            if (void 0 !== r) r.n = t.n;
            if (void 0 !== t.n) t.n.p = r;
        } else n = t;
        t.S.n = t.r;
        if (void 0 !== t.r) t.r = void 0;
        t = r;
    }
    i.s = n;
}
function p(i, t) {
    l.call(this, void 0);
    this.x = i;
    this.s = void 0;
    this.g = d - 1;
    this.f = 4;
    this.W = null == t ? void 0 : t.watched;
    this.Z = null == t ? void 0 : t.unwatched;
    this.name = null == t ? void 0 : t.name;
}
p.prototype = new l;
p.prototype.h = function() {
    this.f &= -3;
    if (1 & this.f) return !1;
    if (32 == (36 & this.f)) return !0;
    this.f &= -5;
    if (this.g === d) return !0;
    this.g = d;
    this.f |= 1;
    if (this.i > 0 && !w(this)) {
        this.f &= -2;
        return !0;
    }
    var i = r;
    try {
        _(this);
        r = this;
        var t = this.x();
        if (16 & this.f || this.v !== t || 0 === this.i) {
            this.v = t;
            this.f &= -17;
            this.i++;
        }
    } catch (i) {
        this.v = i;
        this.f |= 16;
        this.i++;
    }
    r = i;
    b(this);
    this.f &= -2;
    return !0;
};
p.prototype.S = function(i) {
    if (void 0 === this.t) {
        this.f |= 36;
        for(var t = this.s; void 0 !== t; t = t.n)t.S.S(t);
    }
    l.prototype.S.call(this, i);
};
p.prototype.U = function(i) {
    if (void 0 !== this.t) {
        l.prototype.U.call(this, i);
        if (void 0 === this.t) {
            this.f &= -33;
            for(var t = this.s; void 0 !== t; t = t.n)t.S.U(t);
        }
    }
};
p.prototype.N = function() {
    if (!(2 & this.f)) {
        this.f |= 6;
        for(var i = this.t; void 0 !== i; i = i.x)i.t.N();
    }
};
Object.defineProperty(p.prototype, "value", {
    get: function() {
        if (1 & this.f) throw new Error("Cycle detected");
        var i = a(this);
        this.h();
        if (void 0 !== i) i.i = this.i;
        if (16 & this.f) throw this.v;
        return this.v;
    }
});
function g(i, t) {
    return new p(i, t);
}
function S(i) {
    var n = i.m;
    i.m = void 0;
    if ("function" == typeof n) {
        s++;
        var o = r;
        r = void 0;
        try {
            n();
        } catch (t) {
            i.f &= -2;
            i.f |= 8;
            m(i);
            throw t;
        } finally{
            r = o;
            t();
        }
    }
}
function m(i) {
    for(var t = i.s; void 0 !== t; t = t.n)t.S.U(t);
    i.x = void 0;
    i.s = void 0;
    S(i);
}
function x(i) {
    if (r !== this) throw new Error("Out-of-order effect");
    b(this);
    r = i;
    this.f &= -2;
    if (8 & this.f) m(this);
    t();
}
function E(i, t) {
    this.x = i;
    this.m = void 0;
    this.s = void 0;
    this.u = void 0;
    this.f = 32;
    this.name = null == t ? void 0 : t.name;
    if (f) f.push(this);
}
E.prototype.c = function() {
    var i = this.S();
    try {
        if (8 & this.f) return;
        if (void 0 === this.x) return;
        var t = this.x();
        if ("function" == typeof t) this.m = t;
    } finally{
        i();
    }
};
E.prototype.S = function() {
    if (1 & this.f) throw new Error("Cycle detected");
    this.f |= 1;
    this.f &= -9;
    S(this);
    _(this);
    s++;
    var i = r;
    r = this;
    return x.bind(this, i);
};
E.prototype.N = function() {
    if (!(2 & this.f)) {
        this.f |= 2;
        this.u = h;
        h = this;
    }
};
E.prototype.d = function() {
    this.f |= 8;
    if (!(1 & this.f)) m(this);
};
E.prototype.dispose = function() {
    this.d();
};
function j(i, t) {
    var n = new E(i, t);
    try {
        n.c();
    } catch (i) {
        n.d();
        throw i;
    }
    var r = n.d.bind(n);
    r[Symbol.dispose] = r;
    return r;
}
function C(i) {
    return function() {
        var t = arguments, r = this;
        return n(function() {
            return o(function() {
                return i.apply(r, [].slice.call(t));
            });
        });
    };
}
function O() {
    var i = f;
    f = [];
    return function() {
        var t = f;
        if (f && i) i = i.concat(f);
        f = i;
        return t;
    };
}
var k = function(i) {
    for(var t in i){
        var n = i[t];
        if ("function" == typeof n) i[t] = C(n);
        else if ("object" == typeof n && null !== n && !("brand" in n)) k(n);
    }
};
function T(i) {
    return function() {
        var t, n, r = O();
        try {
            n = i.apply(void 0, [].slice.call(arguments));
        } catch (i) {
            f = void 0;
            throw i;
        } finally{
            t = r();
        }
        k(n);
        n[Symbol.dispose] = C(function() {
            if (t) for(var i = 0; i < t.length; i++)t[i].dispose();
            t = void 0;
        });
        return n;
    };
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"2uLzW":[function(require,module,exports,__globalThis) {
!function() {
    "use strict";
    function clampProp(props, propName, min, max, overflow) {
        return clampEntity(propName, ((props, propName)=>{
            const propVal = props[propName];
            if (void 0 === propVal) throw new TypeError(missingField(propName));
            return propVal;
        })(props, propName), min, max, overflow);
    }
    function clampEntity(entityName, num, min, max, overflow, choices) {
        const clamped = clampNumber(num, min, max);
        if (overflow && num !== clamped) throw new RangeError(numberOutOfRange(entityName, num, min, max, choices));
        return clamped;
    }
    function isObjectLike(arg) {
        return null !== arg && /object|function/.test(typeof arg);
    }
    function memoize(generator, MapClass = Map) {
        const map = new MapClass;
        return (key, ...otherArgs)=>{
            if (map.has(key)) return map.get(key);
            const val = generator(key, ...otherArgs);
            return map.set(key, val), val;
        };
    }
    function createNameDescriptors(name) {
        return createPropDescriptors({
            name: name
        }, 1);
    }
    function createPropDescriptors(propVals, readonly) {
        return mapProps((value)=>({
                value: value,
                configurable: 1,
                writable: !readonly
            }), propVals);
    }
    function createGetterDescriptors(getters) {
        return mapProps((getter)=>({
                get: getter,
                configurable: 1
            }), getters);
    }
    function createStringTagDescriptors(value) {
        return {
            [Symbol.toStringTag]: {
                value: value,
                configurable: 1
            }
        };
    }
    function zipProps(propNamesRev, args) {
        const res = {};
        let i = propNamesRev.length;
        for (const arg of args)res[propNamesRev[--i]] = arg;
        return res;
    }
    function mapProps(transformer, props, extraArg) {
        const res = {};
        for(const propName in props)res[propName] = transformer(props[propName], propName, extraArg);
        return res;
    }
    function mapPropNames(generator, propNames, extraArg) {
        const props = {};
        for(let i = 0; i < propNames.length; i++){
            const propName = propNames[i];
            props[propName] = generator(propName, i, extraArg);
        }
        return props;
    }
    function remapProps(oldNames, newNames, oldProps) {
        const newProps = {};
        for(let i = 0; i < oldNames.length; i++)newProps[newNames[i]] = oldProps[oldNames[i]];
        return newProps;
    }
    function pluckProps(propNames, props) {
        const res = Object.create(null);
        for (const propName of propNames)res[propName] = props[propName];
        return res;
    }
    function hasAnyPropsByName(props, names) {
        for (const name of names){
            if (name in props) return 1;
        }
        return 0;
    }
    function allPropsEqual(propNames, props0, props1) {
        for (const propName of propNames){
            if (props0[propName] !== props1[propName]) return 0;
        }
        return 1;
    }
    function zeroOutProps(propNames, clearUntilI, props) {
        const copy = {
            ...props
        };
        for(let i = 0; i < clearUntilI; i++)copy[propNames[i]] = 0;
        return copy;
    }
    function bindArgs(f, ...boundArgs) {
        return (...dynamicArgs)=>f(...boundArgs, ...dynamicArgs);
    }
    function capitalize(s) {
        return s[0].toUpperCase() + s.substring(1);
    }
    function sortStrings(strs) {
        return strs.slice().sort();
    }
    function padNumber(digits, num) {
        return String(num).padStart(digits, "0");
    }
    function compareNumbers(a, b) {
        return Math.sign(a - b);
    }
    function clampNumber(num, min, max) {
        return Math.min(Math.max(num, min), max);
    }
    function divModFloor(num, divisor) {
        return [
            Math.floor(num / divisor),
            modFloor(num, divisor)
        ];
    }
    function modFloor(num, divisor) {
        return (num % divisor + divisor) % divisor;
    }
    function divModTrunc(num, divisor) {
        return [
            divTrunc(num, divisor),
            modTrunc(num, divisor)
        ];
    }
    function divTrunc(num, divisor) {
        return Math.trunc(num / divisor) || 0;
    }
    function modTrunc(num, divisor) {
        return num % divisor || 0;
    }
    function hasHalf(num) {
        return .5 === Math.abs(num % 1);
    }
    function givenFieldsToBigNano(fields, largestUnit, fieldNames) {
        let timeNano = 0, days = 0;
        for(let unit = 0; unit <= largestUnit; unit++){
            const fieldVal = fields[fieldNames[unit]], unitNano = unitNanoMap[unit], unitInDay = nanoInUtcDay / unitNano, [unitDays, leftoverUnits] = divModTrunc(fieldVal, unitInDay);
            timeNano += leftoverUnits * unitNano, days += unitDays;
        }
        const [timeDays, leftoverNano] = divModTrunc(timeNano, nanoInUtcDay);
        return [
            days + timeDays,
            leftoverNano
        ];
    }
    function nanoToGivenFields(nano, largestUnit, fieldNames) {
        const fields = {};
        for(let unit = largestUnit; unit >= 0; unit--){
            const divisor = unitNanoMap[unit];
            fields[fieldNames[unit]] = divTrunc(nano, divisor), nano = modTrunc(nano, divisor);
        }
        return fields;
    }
    function createBigNano(days, timeNano) {
        let [extraDays, newTimeNano] = divModTrunc(timeNano, nanoInUtcDay), newDays = days + extraDays;
        const newDaysSign = Math.sign(newDays);
        return newDaysSign && newDaysSign === -Math.sign(newTimeNano) && (newDays -= newDaysSign, newTimeNano += newDaysSign * nanoInUtcDay), [
            newDays,
            newTimeNano
        ];
    }
    function addBigNanos(a, b, sign = 1) {
        return createBigNano(a[0] + b[0] * sign, a[1] + b[1] * sign);
    }
    function moveBigNano(a, b) {
        return createBigNano(a[0], a[1] + b);
    }
    function diffBigNanos(a, b) {
        return addBigNanos(b, a, -1);
    }
    function compareBigNanos(a, b) {
        return compareNumbers(a[0], b[0]) || compareNumbers(a[1], b[1]);
    }
    function bigNanoOutside(subject, rangeStart, rangeEndExcl) {
        return -1 === compareBigNanos(subject, rangeStart) || 1 === compareBigNanos(subject, rangeEndExcl);
    }
    function bigIntToBigNano(num, multiplierNano = 1) {
        const wholeInDay = BigInt(nanoInUtcDay / multiplierNano);
        return [
            Number(num / wholeInDay),
            Number(num % wholeInDay) * multiplierNano
        ];
    }
    function numberToBigNano(num, multiplierNano = 1) {
        const wholeInDay = nanoInUtcDay / multiplierNano, [days, remainder] = divModTrunc(num, wholeInDay);
        return [
            days,
            remainder * multiplierNano
        ];
    }
    function bigNanoToNumber(bigNano, divisorNano = 1, exact) {
        const [days, timeNano] = bigNano, [whole, remainderNano] = divModTrunc(timeNano, divisorNano);
        return days * (nanoInUtcDay / divisorNano) + (whole + (exact ? remainderNano / divisorNano : 0));
    }
    function divModBigNano(bigNano, divisorNano, divModFunc = divModFloor) {
        const [days, timeNano] = bigNano, [whole, remainderNano] = divModFunc(timeNano, divisorNano);
        return [
            days * (nanoInUtcDay / divisorNano) + whole,
            remainderNano
        ];
    }
    function requireIntegerOrUndefined(input) {
        if (void 0 !== input) return requireInteger(input);
    }
    function requirePositiveInteger(arg) {
        return requireNumberIsPositive(requireInteger(arg));
    }
    function requireInteger(arg) {
        return requireNumberIsInteger(requireNumber(arg));
    }
    function requirePropDefined(optionName, optionVal) {
        if (null == optionVal) throw new RangeError(missingField(optionName));
        return optionVal;
    }
    function requireObjectLike(arg) {
        if (!isObjectLike(arg)) throw new TypeError(invalidObject);
        return arg;
    }
    function requireType(typeName, arg, entityName = typeName) {
        if (typeof arg !== typeName) throw new TypeError(invalidEntity(entityName, arg));
        return arg;
    }
    function requireNumberIsInteger(num, entityName = "number") {
        if (!Number.isInteger(num)) throw new RangeError(expectedInteger(entityName, num));
        return num || 0;
    }
    function requireNumberIsPositive(num, entityName = "number") {
        if (num <= 0) throw new RangeError(expectedPositive(entityName, num));
        return num;
    }
    function toString(arg) {
        if ("symbol" == typeof arg) throw new TypeError(forbiddenSymbolToString);
        return String(arg);
    }
    function toStringViaPrimitive(arg, entityName) {
        return isObjectLike(arg) ? String(arg) : requireString(arg, entityName);
    }
    function toBigInt(bi) {
        if ("string" == typeof bi) return BigInt(bi);
        if ("bigint" != typeof bi) throw new TypeError(invalidBigInt(bi));
        return bi;
    }
    function toNumber(arg, entityName = "number") {
        if ("bigint" == typeof arg) throw new TypeError(forbiddenBigIntToNumber(entityName));
        if (arg = Number(arg), !Number.isFinite(arg)) throw new RangeError(expectedFinite(entityName, arg));
        return arg;
    }
    function toInteger(arg, entityName) {
        return Math.trunc(toNumber(arg, entityName)) || 0;
    }
    function toStrictInteger(arg, entityName) {
        return requireNumberIsInteger(toNumber(arg, entityName), entityName);
    }
    function toPositiveInteger(arg, entityName) {
        return requireNumberIsPositive(toInteger(arg, entityName), entityName);
    }
    function checkIsoYearMonthInBounds(isoFields) {
        return clampProp(isoFields, "isoYear", isoYearMin, isoYearMax, 1), isoFields.isoYear === isoYearMin ? clampProp(isoFields, "isoMonth", 4, 12, 1) : isoFields.isoYear === isoYearMax && clampProp(isoFields, "isoMonth", 1, 9, 1), isoFields;
    }
    function checkIsoDateInBounds(isoFields) {
        return checkIsoDateTimeInBounds({
            ...isoFields,
            ...isoTimeFieldDefaults,
            isoHour: 12
        }), isoFields;
    }
    function checkIsoDateTimeInBounds(isoFields) {
        const isoYear = clampProp(isoFields, "isoYear", isoYearMin, isoYearMax, 1), nudge = isoYear === isoYearMin ? 1 : isoYear === isoYearMax ? -1 : 0;
        return nudge && checkEpochNanoInBounds(isoToEpochNano({
            ...isoFields,
            isoDay: isoFields.isoDay + nudge,
            isoNanosecond: isoFields.isoNanosecond - nudge
        })), isoFields;
    }
    function checkEpochNanoInBounds(epochNano) {
        if (!epochNano || bigNanoOutside(epochNano, epochNanoMin, epochNanoMax)) throw new RangeError(outOfBoundsDate);
        return epochNano;
    }
    function isoTimeFieldsToNano(isoTimeFields) {
        return givenFieldsToBigNano(isoTimeFields, 5, isoTimeFieldNamesAsc)[1];
    }
    function nanoToIsoTimeAndDay(nano) {
        const [dayDelta, timeNano] = divModFloor(nano, nanoInUtcDay);
        return [
            nanoToGivenFields(timeNano, 5, isoTimeFieldNamesAsc),
            dayDelta
        ];
    }
    function epochNanoToSecMod(epochNano) {
        return divModBigNano(epochNano, nanoInSec);
    }
    function isoToEpochMilli(isoDateTimeFields) {
        return isoArgsToEpochMilli(isoDateTimeFields.isoYear, isoDateTimeFields.isoMonth, isoDateTimeFields.isoDay, isoDateTimeFields.isoHour, isoDateTimeFields.isoMinute, isoDateTimeFields.isoSecond, isoDateTimeFields.isoMillisecond);
    }
    function isoToEpochNano(isoFields) {
        const epochMilli = isoToEpochMilli(isoFields);
        if (void 0 !== epochMilli) {
            const [days, milliRemainder] = divModTrunc(epochMilli, milliInDay);
            return [
                days,
                milliRemainder * nanoInMilli + (isoFields.isoMicrosecond || 0) * nanoInMicro + (isoFields.isoNanosecond || 0)
            ];
        }
    }
    function isoToEpochNanoWithOffset(isoFields, offsetNano) {
        const [newIsoTimeFields, dayDelta] = nanoToIsoTimeAndDay(isoTimeFieldsToNano(isoFields) - offsetNano);
        return checkEpochNanoInBounds(isoToEpochNano({
            ...isoFields,
            isoDay: isoFields.isoDay + dayDelta,
            ...newIsoTimeFields
        }));
    }
    function isoArgsToEpochSec(...args) {
        return isoArgsToEpochMilli(...args) / milliInSec;
    }
    function isoArgsToEpochMilli(...args) {
        const [legacyDate, daysNudged] = isoToLegacyDate(...args), epochMilli = legacyDate.valueOf();
        if (!isNaN(epochMilli)) return epochMilli - daysNudged * milliInDay;
    }
    function isoToLegacyDate(isoYear, isoMonth = 1, isoDay = 1, isoHour = 0, isoMinute = 0, isoSec = 0, isoMilli = 0) {
        const daysNudged = isoYear === isoYearMin ? 1 : isoYear === isoYearMax ? -1 : 0, legacyDate = new Date;
        return legacyDate.setUTCHours(isoHour, isoMinute, isoSec, isoMilli), legacyDate.setUTCFullYear(isoYear, isoMonth - 1, isoDay + daysNudged), [
            legacyDate,
            daysNudged
        ];
    }
    function epochNanoToIso(epochNano, offsetNano) {
        let [days, timeNano] = moveBigNano(epochNano, offsetNano);
        timeNano < 0 && (timeNano += nanoInUtcDay, days -= 1);
        const [timeMilli, nanoRemainder] = divModFloor(timeNano, nanoInMilli), [isoMicrosecond, isoNanosecond] = divModFloor(nanoRemainder, nanoInMicro);
        return epochMilliToIso(days * milliInDay + timeMilli, isoMicrosecond, isoNanosecond);
    }
    function epochMilliToIso(epochMilli, isoMicrosecond = 0, isoNanosecond = 0) {
        const daysOver = Math.ceil(Math.max(0, Math.abs(epochMilli) - maxMilli) / milliInDay) * Math.sign(epochMilli), legacyDate = new Date(epochMilli - daysOver * milliInDay);
        return zipProps(isoDateTimeFieldNamesAsc, [
            legacyDate.getUTCFullYear(),
            legacyDate.getUTCMonth() + 1,
            legacyDate.getUTCDate() + daysOver,
            legacyDate.getUTCHours(),
            legacyDate.getUTCMinutes(),
            legacyDate.getUTCSeconds(),
            legacyDate.getUTCMilliseconds(),
            isoMicrosecond,
            isoNanosecond
        ]);
    }
    function hashIntlFormatParts(intlFormat, epochMilli) {
        if (epochMilli < -maxMilli) throw new RangeError(outOfBoundsDate);
        const parts = intlFormat.formatToParts(epochMilli), hash = {};
        for (const part of parts)hash[part.type] = part.value;
        return hash;
    }
    function computeIsoDateParts(isoFields) {
        return [
            isoFields.isoYear,
            isoFields.isoMonth,
            isoFields.isoDay
        ];
    }
    function computeIsoMonthCodeParts(_isoYear, isoMonth) {
        return [
            isoMonth,
            0
        ];
    }
    function computeIsoMonthsInYear() {
        return isoMonthsInYear;
    }
    function computeIsoDaysInMonth(isoYear, isoMonth) {
        switch(isoMonth){
            case 2:
                return computeIsoInLeapYear(isoYear) ? 29 : 28;
            case 4:
            case 6:
            case 9:
            case 11:
                return 30;
        }
        return 31;
    }
    function computeIsoDaysInYear(isoYear) {
        return computeIsoInLeapYear(isoYear) ? 366 : 365;
    }
    function computeIsoInLeapYear(isoYear) {
        return isoYear % 4 == 0 && (isoYear % 100 != 0 || isoYear % 400 == 0);
    }
    function computeIsoDayOfWeek(isoDateFields) {
        const [legacyDate, daysNudged] = isoToLegacyDate(isoDateFields.isoYear, isoDateFields.isoMonth, isoDateFields.isoDay);
        return modFloor(legacyDate.getUTCDay() - daysNudged, 7) || 7;
    }
    function computeIsoEraParts(isoFields) {
        return this.id === gregoryCalendarId ? (({ isoYear: isoYear })=>isoYear < 1 ? [
                "gregory-inverse",
                1 - isoYear
            ] : [
                "gregory",
                isoYear
            ])(isoFields) : "japanese" === this.id ? queryJapaneseEraParts(isoFields) : [];
    }
    function checkIsoDateTimeFields(isoDateTimeFields) {
        return checkIsoDateFields(isoDateTimeFields), constrainIsoTimeFields(isoDateTimeFields, 1), isoDateTimeFields;
    }
    function checkIsoDateFields(isoInternals) {
        return constrainIsoDateFields(isoInternals, 1), isoInternals;
    }
    function isIsoDateFieldsValid(isoFields) {
        return allPropsEqual(isoDateFieldNamesAsc, isoFields, constrainIsoDateFields(isoFields));
    }
    function constrainIsoDateFields(isoFields, overflow) {
        const { isoYear: isoYear } = isoFields, isoMonth = clampProp(isoFields, "isoMonth", 1, computeIsoMonthsInYear(), overflow);
        return {
            isoYear: isoYear,
            isoMonth: isoMonth,
            isoDay: clampProp(isoFields, "isoDay", 1, computeIsoDaysInMonth(isoYear, isoMonth), overflow)
        };
    }
    function constrainIsoTimeFields(isoTimeFields, overflow) {
        return zipProps(isoTimeFieldNamesAsc, [
            clampProp(isoTimeFields, "isoHour", 0, 23, overflow),
            clampProp(isoTimeFields, "isoMinute", 0, 59, overflow),
            clampProp(isoTimeFields, "isoSecond", 0, 59, overflow),
            clampProp(isoTimeFields, "isoMillisecond", 0, 999, overflow),
            clampProp(isoTimeFields, "isoMicrosecond", 0, 999, overflow),
            clampProp(isoTimeFields, "isoNanosecond", 0, 999, overflow)
        ]);
    }
    function createIntlFieldCache(epochMilliToIntlFields) {
        return memoize((isoDateFields)=>{
            const epochMilli = isoToEpochMilli(isoDateFields);
            return epochMilliToIntlFields(epochMilli);
        }, WeakMap);
    }
    function createIntlYearDataCache(epochMilliToIntlFields) {
        const yearCorrection = epochMilliToIntlFields(0).year - isoEpochOriginYear;
        return memoize((year)=>{
            let intlFields, epochMilli = isoArgsToEpochMilli(year - yearCorrection), iterations = 0;
            const millisReversed = [], monthStringsReversed = [];
            do epochMilli += 400 * milliInDay;
            while ((intlFields = epochMilliToIntlFields(epochMilli)).year <= year);
            do {
                if (epochMilli += (1 - intlFields.day) * milliInDay, intlFields.year === year && (millisReversed.push(epochMilli), monthStringsReversed.push(intlFields.monthString)), epochMilli -= milliInDay, ++iterations > 100 || epochMilli < -maxMilli) throw new RangeError(invalidProtocolResults);
            }while ((intlFields = epochMilliToIntlFields(epochMilli)).year >= year);
            return {
                monthEpochMillis: millisReversed.reverse(),
                monthStringToIndex: mapPropNamesToIndex(monthStringsReversed.reverse())
            };
        });
    }
    function parseIntlYear(intlParts, calendarIdBase) {
        let era, eraYear, year = parseIntlPartsYear(intlParts);
        if (intlParts.era) {
            const eraOrigins = eraOriginsByCalendarId[calendarIdBase], eraRemaps = eraRemapsByCalendarId[calendarIdBase] || {};
            void 0 !== eraOrigins && (era = "islamic" === calendarIdBase ? "ah" : intlParts.era.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, ""), "bc" === era || "b" === era ? era = "bce" : "ad" === era || "a" === era ? era = "ce" : "beforeroc" === era && (era = "broc"), era = eraRemaps[era] || era, eraYear = year, year = eraYearToYear(eraYear, eraOrigins[era] || 0));
        }
        return {
            era: era,
            eraYear: eraYear,
            year: year
        };
    }
    function parseIntlPartsYear(intlParts) {
        return parseInt(intlParts.relatedYear || intlParts.year);
    }
    function computeIntlDateParts(isoFields) {
        const { year: year, monthString: monthString, day: day } = this.queryFields(isoFields), { monthStringToIndex: monthStringToIndex } = this.queryYearData(year);
        return [
            year,
            monthStringToIndex[monthString] + 1,
            day
        ];
    }
    function computeIntlEpochMilli(year, month = 1, day = 1) {
        return this.queryYearData(year).monthEpochMillis[month - 1] + (day - 1) * milliInDay;
    }
    function computeIntlMonthCodeParts(year, month) {
        const leapMonth = computeIntlLeapMonth.call(this, year);
        return [
            monthToMonthCodeNumber(month, leapMonth),
            leapMonth === month
        ];
    }
    function computeIntlLeapMonth(year) {
        const currentMonthStrings = queryMonthStrings(this, year), prevMonthStrings = queryMonthStrings(this, year - 1), currentLength = currentMonthStrings.length;
        if (currentLength > prevMonthStrings.length) {
            const leapMonthMeta = getCalendarLeapMonthMeta(this);
            if (leapMonthMeta < 0) return -leapMonthMeta;
            for(let i = 0; i < currentLength; i++){
                if (currentMonthStrings[i] !== prevMonthStrings[i]) return i + 1;
            }
        }
    }
    function computeIntlDaysInYear(year) {
        return diffEpochMilliByDay(computeIntlEpochMilli.call(this, year), computeIntlEpochMilli.call(this, year + 1));
    }
    function computeIntlDaysInMonth(year, month) {
        const { monthEpochMillis: monthEpochMillis } = this.queryYearData(year);
        let nextMonth = month + 1, nextMonthEpochMilli = monthEpochMillis;
        return nextMonth > monthEpochMillis.length && (nextMonth = 1, nextMonthEpochMilli = this.queryYearData(year + 1).monthEpochMillis), diffEpochMilliByDay(monthEpochMillis[month - 1], nextMonthEpochMilli[nextMonth - 1]);
    }
    function computeIntlMonthsInYear(year) {
        return this.queryYearData(year).monthEpochMillis.length;
    }
    function computeIntlEraParts(isoFields) {
        const intlFields = this.queryFields(isoFields);
        return [
            intlFields.era,
            intlFields.eraYear
        ];
    }
    function queryMonthStrings(intlCalendar, year) {
        return Object.keys(intlCalendar.queryYearData(year).monthStringToIndex);
    }
    function refineCalendarId(id) {
        return resolveCalendarId(requireString(id));
    }
    function resolveCalendarId(id) {
        if ((id = id.toLowerCase()) !== isoCalendarId && id !== gregoryCalendarId) {
            const canonId = queryCalendarIntlFormat(id).resolvedOptions().calendar;
            if (computeCalendarIdBase(id) !== computeCalendarIdBase(canonId)) throw new RangeError(invalidCalendar(id));
            return canonId;
        }
        return id;
    }
    function computeCalendarIdBase(id) {
        return "islamicc" === id && (id = "islamic"), id.split("-")[0];
    }
    function computeNativeWeekOfYear(isoFields) {
        return this.weekParts(isoFields)[0];
    }
    function computeNativeYearOfWeek(isoFields) {
        return this.weekParts(isoFields)[1];
    }
    function computeNativeDayOfYear(isoFields) {
        const [year] = this.dateParts(isoFields);
        return diffEpochMilliByDay(this.epochMilli(year), isoToEpochMilli(isoFields)) + 1;
    }
    function parseMonthCode(monthCode) {
        const m = monthCodeRegExp.exec(monthCode);
        if (!m) throw new RangeError(invalidMonthCode(monthCode));
        return [
            parseInt(m[1]),
            Boolean(m[2])
        ];
    }
    function formatMonthCode(monthCodeNumber, isLeapMonth) {
        return "M" + padNumber2(monthCodeNumber) + (isLeapMonth ? "L" : "");
    }
    function monthCodeNumberToMonth(monthCodeNumber, isLeapMonth, leapMonth) {
        return monthCodeNumber + (isLeapMonth || leapMonth && monthCodeNumber >= leapMonth ? 1 : 0);
    }
    function monthToMonthCodeNumber(month, leapMonth) {
        return month - (leapMonth && month >= leapMonth ? 1 : 0);
    }
    function eraYearToYear(eraYear, eraOrigin) {
        return (eraOrigin + eraYear) * (Math.sign(eraOrigin) || 1) || 0;
    }
    function getCalendarEraOrigins(native) {
        return eraOriginsByCalendarId[getCalendarIdBase(native)];
    }
    function getCalendarLeapMonthMeta(native) {
        return leapMonthMetas[getCalendarIdBase(native)];
    }
    function getCalendarIdBase(native) {
        return computeCalendarIdBase(native.id || isoCalendarId);
    }
    function refineOverflowOptions(options) {
        return void 0 === options ? 0 : refineOverflow(requireObjectLike(options));
    }
    function refineZonedFieldOptions(options, defaultOffsetDisambig = 0) {
        options = normalizeOptions(options);
        const epochDisambig = refineEpochDisambig(options), offsetDisambig = refineOffsetDisambig(options, defaultOffsetDisambig);
        return [
            refineOverflow(options),
            offsetDisambig,
            epochDisambig
        ];
    }
    function refineDiffOptions(roundingModeInvert, options, defaultLargestUnit, maxUnit = 9, minUnit = 0, defaultRoundingMode = 4) {
        options = normalizeOptions(options);
        let largestUnit = refineLargestUnit(options, maxUnit, minUnit), roundingInc = parseRoundingIncInteger(options), roundingMode = refineRoundingMode(options, defaultRoundingMode);
        const smallestUnit = refineSmallestUnit(options, maxUnit, minUnit, 1);
        return null == largestUnit ? largestUnit = Math.max(defaultLargestUnit, smallestUnit) : checkLargestSmallestUnit(largestUnit, smallestUnit), roundingInc = refineRoundingInc(roundingInc, smallestUnit, 1), roundingModeInvert && (roundingMode = ((roundingMode)=>roundingMode < 4 ? (roundingMode + 2) % 4 : roundingMode)(roundingMode)), [
            largestUnit,
            smallestUnit,
            roundingInc,
            roundingMode
        ];
    }
    function refineRoundingOptions(options, maxUnit = 6, solarMode) {
        let roundingInc = parseRoundingIncInteger(options = normalizeOptionsOrString(options, smallestUnitStr));
        const roundingMode = refineRoundingMode(options, 7);
        let smallestUnit = refineSmallestUnit(options, maxUnit);
        return smallestUnit = requirePropDefined(smallestUnitStr, smallestUnit), roundingInc = refineRoundingInc(roundingInc, smallestUnit, void 0, solarMode), [
            smallestUnit,
            roundingInc,
            roundingMode
        ];
    }
    function refineDateDisplayOptions(options) {
        return refineCalendarDisplay(normalizeOptions(options));
    }
    function refineTimeDisplayOptions(options, maxSmallestUnit) {
        return refineTimeDisplayTuple(normalizeOptions(options), maxSmallestUnit);
    }
    function refineTimeDisplayTuple(options, maxSmallestUnit = 4) {
        const subsecDigits = refineSubsecDigits(options);
        return [
            refineRoundingMode(options, 4),
            ...refineSmallestUnitAndSubsecDigits(refineSmallestUnit(options, maxSmallestUnit), subsecDigits)
        ];
    }
    function refineSmallestUnitAndSubsecDigits(smallestUnit, subsecDigits) {
        return null != smallestUnit ? [
            unitNanoMap[smallestUnit],
            smallestUnit < 4 ? 9 - 3 * smallestUnit : -1
        ] : [
            void 0 === subsecDigits ? 1 : 10 ** (9 - subsecDigits),
            subsecDigits
        ];
    }
    function parseRoundingIncInteger(options) {
        const roundingInc = options[roundingIncName];
        return void 0 === roundingInc ? 1 : toInteger(roundingInc, roundingIncName);
    }
    function refineRoundingInc(roundingInc, smallestUnit, allowManyLargeUnits, solarMode) {
        const upUnitNano = solarMode ? nanoInUtcDay : unitNanoMap[smallestUnit + 1];
        if (upUnitNano) {
            const unitNano = unitNanoMap[smallestUnit];
            if (upUnitNano % ((roundingInc = clampEntity(roundingIncName, roundingInc, 1, upUnitNano / unitNano - (solarMode ? 0 : 1), 1)) * unitNano)) throw new RangeError(invalidEntity(roundingIncName, roundingInc));
        } else roundingInc = clampEntity(roundingIncName, roundingInc, 1, allowManyLargeUnits ? 10 ** 9 : 1, 1);
        return roundingInc;
    }
    function refineSubsecDigits(options) {
        let subsecDigits = options[subsecDigitsName];
        if (void 0 !== subsecDigits) {
            if ("number" != typeof subsecDigits) {
                if ("auto" === toString(subsecDigits)) return;
                throw new RangeError(invalidEntity(subsecDigitsName, subsecDigits));
            }
            subsecDigits = clampEntity(subsecDigitsName, Math.floor(subsecDigits), 0, 9, 1);
        }
        return subsecDigits;
    }
    function normalizeOptions(options) {
        return void 0 === options ? {} : requireObjectLike(options);
    }
    function normalizeOptionsOrString(options, optionName) {
        return "string" == typeof options ? {
            [optionName]: options
        } : requireObjectLike(options);
    }
    function fabricateOverflowOptions(overflow) {
        return {
            overflow: overflowMapNames[overflow]
        };
    }
    function refineUnitOption(optionName, options, maxUnit = 9, minUnit = 0, ensureDefined) {
        let unitStr = options[optionName];
        if (void 0 === unitStr) return ensureDefined ? minUnit : void 0;
        if (unitStr = toString(unitStr), "auto" === unitStr) return ensureDefined ? minUnit : null;
        let unit = unitNameMap[unitStr];
        if (void 0 === unit && (unit = durationFieldIndexes[unitStr]), void 0 === unit) throw new RangeError(invalidChoice(optionName, unitStr, unitNameMap));
        return clampEntity(optionName, unit, minUnit, maxUnit, 1, unitNamesAsc), unit;
    }
    function refineChoiceOption(optionName, enumNameMap, options, defaultChoice = 0) {
        const enumArg = options[optionName];
        if (void 0 === enumArg) return defaultChoice;
        const enumStr = toString(enumArg), enumNum = enumNameMap[enumStr];
        if (void 0 === enumNum) throw new RangeError(invalidChoice(optionName, enumStr, enumNameMap));
        return enumNum;
    }
    function checkLargestSmallestUnit(largestUnit, smallestUnit) {
        if (smallestUnit > largestUnit) throw new RangeError(flippedSmallestLargestUnit);
    }
    function createInstantSlots(epochNano) {
        return {
            branding: InstantBranding,
            epochNanoseconds: epochNano
        };
    }
    function createZonedDateTimeSlots(epochNano, timeZoneId, calendarId) {
        return {
            branding: ZonedDateTimeBranding,
            calendar: calendarId,
            timeZone: timeZoneId,
            epochNanoseconds: epochNano
        };
    }
    function createPlainDateTimeSlots(isoFields, calendar = isoFields.calendar) {
        return {
            branding: PlainDateTimeBranding,
            calendar: calendar,
            ...pluckProps(isoDateTimeFieldNamesAlpha, isoFields)
        };
    }
    function createPlainDateSlots(isoFields, calendar = isoFields.calendar) {
        return {
            branding: PlainDateBranding,
            calendar: calendar,
            ...pluckProps(isoDateFieldNamesAlpha, isoFields)
        };
    }
    function createPlainYearMonthSlots(isoFields, calendar = isoFields.calendar) {
        return {
            branding: PlainYearMonthBranding,
            calendar: calendar,
            ...pluckProps(isoDateFieldNamesAlpha, isoFields)
        };
    }
    function createPlainMonthDaySlots(isoFields, calendar = isoFields.calendar) {
        return {
            branding: PlainMonthDayBranding,
            calendar: calendar,
            ...pluckProps(isoDateFieldNamesAlpha, isoFields)
        };
    }
    function createPlainTimeSlots(isoFields) {
        return {
            branding: PlainTimeBranding,
            ...pluckProps(isoTimeFieldNamesAlpha, isoFields)
        };
    }
    function createDurationSlots(durationFields) {
        return {
            branding: DurationBranding,
            sign: computeDurationSign(durationFields),
            ...pluckProps(durationFieldNamesAlpha, durationFields)
        };
    }
    function getEpochMilli(slots) {
        return divModBigNano(slots.epochNanoseconds, nanoInMilli)[0];
    }
    function extractEpochNano(slots) {
        return slots.epochNanoseconds;
    }
    function totalDayTimeDuration(durationFields, totalUnit) {
        return bigNanoToNumber(durationFieldsToBigNano(durationFields), unitNanoMap[totalUnit], 1);
    }
    function clampRelativeDuration(calendarOps, durationFields, clampUnit, clampDistance, marker, markerToEpochNano, moveMarker) {
        const unitName = durationFieldNamesAsc[clampUnit], durationPlusDistance = {
            ...durationFields,
            [unitName]: durationFields[unitName] + clampDistance
        }, marker0 = moveMarker(calendarOps, marker, durationFields), marker1 = moveMarker(calendarOps, marker, durationPlusDistance);
        return [
            markerToEpochNano(marker0),
            markerToEpochNano(marker1)
        ];
    }
    function computeEpochNanoFrac(epochNanoProgress, epochNano0, epochNano1) {
        const denom = bigNanoToNumber(diffBigNanos(epochNano0, epochNano1));
        if (!denom) throw new RangeError(invalidProtocolResults);
        return bigNanoToNumber(diffBigNanos(epochNano0, epochNanoProgress)) / denom;
    }
    function roundDateTime(isoFields, smallestUnit, roundingInc, roundingMode) {
        return roundDateTimeToNano(isoFields, computeNanoInc(smallestUnit, roundingInc), roundingMode);
    }
    function roundDateTimeToNano(isoFields, nanoInc, roundingMode) {
        const [roundedIsoFields, dayDelta] = roundTimeToNano(isoFields, nanoInc, roundingMode);
        return checkIsoDateTimeInBounds({
            ...moveByDays(isoFields, dayDelta),
            ...roundedIsoFields
        });
    }
    function roundTimeToNano(isoFields, nanoInc, roundingMode) {
        return nanoToIsoTimeAndDay(roundByInc(isoTimeFieldsToNano(isoFields), nanoInc, roundingMode));
    }
    function roundToMinute(offsetNano) {
        return roundByInc(offsetNano, nanoInMinute, 7);
    }
    function computeNanoInc(smallestUnit, roundingInc) {
        return unitNanoMap[smallestUnit] * roundingInc;
    }
    function computeDayInterval(isoFields) {
        const isoFields0 = computeDayFloor(isoFields);
        return [
            isoFields0,
            moveByDays(isoFields0, 1)
        ];
    }
    function computeDayFloor(isoFields) {
        return clearIsoFields(6, isoFields);
    }
    function roundDayTimeDurationByInc(durationFields, nanoInc, roundingMode) {
        const maxUnit = Math.min(getMaxDurationUnit(durationFields), 6);
        return nanoToDurationDayTimeFields(roundBigNanoByInc(durationFieldsToBigNano(durationFields, maxUnit), nanoInc, roundingMode), maxUnit);
    }
    function roundRelativeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, marker, markerToEpochNano, moveMarker) {
        if (0 === smallestUnit && 1 === roundingInc) return durationFields;
        const nudgeFunc = isUniformUnit(smallestUnit, marker) ? isZonedEpochSlots(marker) && smallestUnit < 6 && largestUnit >= 6 ? nudgeZonedTimeDuration : nudgeDayTimeDuration : nudgeRelativeDuration;
        let [roundedDurationFields, roundedEpochNano, grewBigUnit] = nudgeFunc(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, marker, markerToEpochNano, moveMarker);
        return grewBigUnit && 7 !== smallestUnit && (roundedDurationFields = ((durationFields, endEpochNano, largestUnit, smallestUnit, calendarOps, marker, markerToEpochNano, moveMarker)=>{
            const sign = computeDurationSign(durationFields);
            for(let currentUnit = smallestUnit + 1; currentUnit <= largestUnit; currentUnit++){
                if (7 === currentUnit && 7 !== largestUnit) continue;
                const baseDurationFields = clearDurationFields(currentUnit, durationFields);
                baseDurationFields[durationFieldNamesAsc[currentUnit]] += sign;
                const beyondThresholdNano = bigNanoToNumber(diffBigNanos(markerToEpochNano(moveMarker(calendarOps, marker, baseDurationFields)), endEpochNano));
                if (beyondThresholdNano && Math.sign(beyondThresholdNano) !== sign) break;
                durationFields = baseDurationFields;
            }
            return durationFields;
        })(roundedDurationFields, roundedEpochNano, largestUnit, Math.max(6, smallestUnit), calendarOps, marker, markerToEpochNano, moveMarker)), roundedDurationFields;
    }
    function roundBigNano(bigNano, smallestUnit, roundingInc, roundingMode, useDayOrigin) {
        if (6 === smallestUnit) {
            const daysExact = ((bigNano)=>bigNano[0] + bigNano[1] / nanoInUtcDay)(bigNano);
            return [
                roundByInc(daysExact, roundingInc, roundingMode),
                0
            ];
        }
        return roundBigNanoByInc(bigNano, computeNanoInc(smallestUnit, roundingInc), roundingMode, useDayOrigin);
    }
    function roundBigNanoByInc(bigNano, nanoInc, roundingMode, useDayOrigin) {
        let [days, timeNano] = bigNano;
        useDayOrigin && timeNano < 0 && (timeNano += nanoInUtcDay, days -= 1);
        const [dayDelta, roundedTimeNano] = divModFloor(roundByInc(timeNano, nanoInc, roundingMode), nanoInUtcDay);
        return createBigNano(days + dayDelta, roundedTimeNano);
    }
    function roundByInc(num, inc, roundingMode) {
        return roundWithMode(num / inc, roundingMode) * inc;
    }
    function roundWithMode(num, roundingMode) {
        return roundingModeFuncs[roundingMode](num);
    }
    function nudgeDayTimeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode) {
        const sign = computeDurationSign(durationFields), bigNano = durationFieldsToBigNano(durationFields), roundedBigNano = roundBigNano(bigNano, smallestUnit, roundingInc, roundingMode), nanoDiff = diffBigNanos(bigNano, roundedBigNano), expandedBigUnit = Math.sign(roundedBigNano[0] - bigNano[0]) === sign, roundedDayTimeFields = nanoToDurationDayTimeFields(roundedBigNano, Math.min(largestUnit, 6));
        return [
            {
                ...durationFields,
                ...roundedDayTimeFields
            },
            addBigNanos(endEpochNano, nanoDiff),
            expandedBigUnit
        ];
    }
    function nudgeZonedTimeDuration(durationFields, endEpochNano, _largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, marker, markerToEpochNano, moveMarker) {
        const sign = computeDurationSign(durationFields) || 1, timeNano = bigNanoToNumber(durationFieldsToBigNano(durationFields, 5)), nanoInc = computeNanoInc(smallestUnit, roundingInc);
        let roundedTimeNano = roundByInc(timeNano, nanoInc, roundingMode);
        const [dayEpochNano0, dayEpochNano1] = clampRelativeDuration(calendarOps, {
            ...durationFields,
            ...durationTimeFieldDefaults
        }, 6, sign, marker, markerToEpochNano, moveMarker), beyondDayNano = roundedTimeNano - bigNanoToNumber(diffBigNanos(dayEpochNano0, dayEpochNano1));
        let dayDelta = 0;
        beyondDayNano && Math.sign(beyondDayNano) !== sign ? endEpochNano = moveBigNano(dayEpochNano0, roundedTimeNano) : (dayDelta += sign, roundedTimeNano = roundByInc(beyondDayNano, nanoInc, roundingMode), endEpochNano = moveBigNano(dayEpochNano1, roundedTimeNano));
        const durationTimeFields = nanoToDurationTimeFields(roundedTimeNano);
        return [
            {
                ...durationFields,
                ...durationTimeFields,
                days: durationFields.days + dayDelta
            },
            endEpochNano,
            Boolean(dayDelta)
        ];
    }
    function nudgeRelativeDuration(durationFields, endEpochNano, _largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, marker, markerToEpochNano, moveMarker) {
        const sign = computeDurationSign(durationFields), smallestUnitFieldName = durationFieldNamesAsc[smallestUnit], baseDurationFields = clearDurationFields(smallestUnit, durationFields);
        7 === smallestUnit && (durationFields = {
            ...durationFields,
            weeks: durationFields.weeks + Math.trunc(durationFields.days / 7)
        });
        const truncedVal = divTrunc(durationFields[smallestUnitFieldName], roundingInc) * roundingInc;
        baseDurationFields[smallestUnitFieldName] = truncedVal;
        const [epochNano0, epochNano1] = clampRelativeDuration(calendarOps, baseDurationFields, smallestUnit, roundingInc * sign, marker, markerToEpochNano, moveMarker), exactVal = truncedVal + computeEpochNanoFrac(endEpochNano, epochNano0, epochNano1) * sign * roundingInc, roundedVal = roundByInc(exactVal, roundingInc, roundingMode), expanded = Math.sign(roundedVal - exactVal) === sign;
        return baseDurationFields[smallestUnitFieldName] = roundedVal, [
            baseDurationFields,
            expanded ? epochNano1 : epochNano0,
            expanded
        ];
    }
    function formatInstantIso(refineTimeZoneString, getTimeZoneOps, instantSlots, options) {
        const [timeZoneArg, roundingMode, nanoInc, subsecDigits] = ((options)=>{
            const timeDisplayTuple = refineTimeDisplayTuple(options = normalizeOptions(options));
            return [
                options.timeZone,
                ...timeDisplayTuple
            ];
        })(options), providedTimeZone = void 0 !== timeZoneArg;
        return ((providedTimeZone, timeZoneOps, epochNano, roundingMode, nanoInc, subsecDigits)=>{
            epochNano = roundBigNanoByInc(epochNano, nanoInc, roundingMode, 1);
            const offsetNano = timeZoneOps.getOffsetNanosecondsFor(epochNano);
            return formatIsoDateTimeFields(epochNanoToIso(epochNano, offsetNano), subsecDigits) + (providedTimeZone ? formatOffsetNano(roundToMinute(offsetNano)) : "Z");
        })(providedTimeZone, getTimeZoneOps(providedTimeZone ? refineTimeZoneString(timeZoneArg) : utcTimeZoneId), instantSlots.epochNanoseconds, roundingMode, nanoInc, subsecDigits);
    }
    function formatZonedDateTimeIso(getTimeZoneOps, zonedDateTimeSlots0, options) {
        const [a, b, c, d, e, f] = ((options)=>{
            options = normalizeOptions(options);
            const calendarDisplay = refineCalendarDisplay(options), subsecDigits = refineSubsecDigits(options), offsetDisplay = refineOffsetDisplay(options), roundingMode = refineRoundingMode(options, 4), smallestUnit = refineSmallestUnit(options, 4);
            return [
                calendarDisplay,
                refineTimeZoneDisplay(options),
                offsetDisplay,
                roundingMode,
                ...refineSmallestUnitAndSubsecDigits(smallestUnit, subsecDigits)
            ];
        })(options);
        return ((getTimeZoneOps, calendarId, timeZoneId, epochNano, calendarDisplay, timeZoneDisplay, offsetDisplay, roundingMode, nanoInc, subsecDigits)=>{
            epochNano = roundBigNanoByInc(epochNano, nanoInc, roundingMode, 1);
            const offsetNano = getTimeZoneOps(timeZoneId).getOffsetNanosecondsFor(epochNano);
            return formatIsoDateTimeFields(epochNanoToIso(epochNano, offsetNano), subsecDigits) + formatOffsetNano(roundToMinute(offsetNano), offsetDisplay) + ((timeZoneId, timeZoneDisplay)=>1 !== timeZoneDisplay ? "[" + (2 === timeZoneDisplay ? "!" : "") + timeZoneId + "]" : "")(timeZoneId, timeZoneDisplay) + formatCalendar(calendarId, calendarDisplay);
        })(getTimeZoneOps, zonedDateTimeSlots0.calendar, zonedDateTimeSlots0.timeZone, zonedDateTimeSlots0.epochNanoseconds, a, b, c, d, e, f);
    }
    function formatPlainDateTimeIso(plainDateTimeSlots0, options) {
        const [a, b, c, d] = ((options)=>(options = normalizeOptions(options), [
                refineCalendarDisplay(options),
                ...refineTimeDisplayTuple(options)
            ]))(options);
        var calendarId, calendarDisplay, subsecDigits;
        return calendarId = plainDateTimeSlots0.calendar, calendarDisplay = a, subsecDigits = d, formatIsoDateTimeFields(roundDateTimeToNano(plainDateTimeSlots0, c, b), subsecDigits) + formatCalendar(calendarId, calendarDisplay);
    }
    function formatPlainDateIso(plainDateSlots, options) {
        var calendarId, isoFields, calendarDisplay;
        return calendarId = plainDateSlots.calendar, isoFields = plainDateSlots, calendarDisplay = refineDateDisplayOptions(options), formatIsoDateFields(isoFields) + formatCalendar(calendarId, calendarDisplay);
    }
    function formatPlainYearMonthIso(plainYearMonthSlots, options) {
        return formatDateLikeIso(plainYearMonthSlots.calendar, formatIsoYearMonthFields, plainYearMonthSlots, refineDateDisplayOptions(options));
    }
    function formatPlainMonthDayIso(plainMonthDaySlots, options) {
        return formatDateLikeIso(plainMonthDaySlots.calendar, formatIsoMonthDayFields, plainMonthDaySlots, refineDateDisplayOptions(options));
    }
    function formatPlainTimeIso(slots, options) {
        const [a, b, c] = refineTimeDisplayOptions(options);
        var subsecDigits;
        return subsecDigits = c, formatIsoTimeFields(roundTimeToNano(slots, b, a)[0], subsecDigits);
    }
    function formatDurationIso(slots, options) {
        const [roundingMode, nanoInc, subsecDigits] = refineTimeDisplayOptions(options, 3);
        return nanoInc > 1 && checkDurationUnits(slots = {
            ...slots,
            ...roundDayTimeDurationByInc(slots, nanoInc, roundingMode)
        }), ((durationSlots, subsecDigits)=>{
            const { sign: sign } = durationSlots, abs = -1 === sign ? negateDurationFields(durationSlots) : durationSlots, { hours: hours, minutes: minutes } = abs, [wholeSec, subsecNano] = divModBigNano(durationFieldsToBigNano(abs, 3), nanoInSec, divModTrunc);
            checkDurationTimeUnit(wholeSec);
            const subsecNanoString = formatSubsecNano(subsecNano, subsecDigits), forceSec = subsecDigits >= 0 || !sign || subsecNanoString;
            return (sign < 0 ? "-" : "") + "P" + formatDurationFragments({
                Y: formatDurationNumber(abs.years),
                M: formatDurationNumber(abs.months),
                W: formatDurationNumber(abs.weeks),
                D: formatDurationNumber(abs.days)
            }) + (hours || minutes || wholeSec || forceSec ? "T" + formatDurationFragments({
                H: formatDurationNumber(hours),
                M: formatDurationNumber(minutes),
                S: formatDurationNumber(wholeSec, forceSec) + subsecNanoString
            }) : "");
        })(slots, subsecDigits);
    }
    function formatDateLikeIso(calendarId, formatSimple, isoFields, calendarDisplay) {
        const showCalendar = calendarDisplay > 1 || 0 === calendarDisplay && calendarId !== isoCalendarId;
        return 1 === calendarDisplay ? calendarId === isoCalendarId ? formatSimple(isoFields) : formatIsoDateFields(isoFields) : showCalendar ? formatIsoDateFields(isoFields) + formatCalendarId(calendarId, 2 === calendarDisplay) : formatSimple(isoFields);
    }
    function formatDurationFragments(fragObj) {
        const parts = [];
        for(const fragName in fragObj){
            const fragVal = fragObj[fragName];
            fragVal && parts.push(fragVal, fragName);
        }
        return parts.join("");
    }
    function formatIsoDateTimeFields(isoDateTimeFields, subsecDigits) {
        return formatIsoDateFields(isoDateTimeFields) + "T" + formatIsoTimeFields(isoDateTimeFields, subsecDigits);
    }
    function formatIsoDateFields(isoDateFields) {
        return formatIsoYearMonthFields(isoDateFields) + "-" + padNumber2(isoDateFields.isoDay);
    }
    function formatIsoYearMonthFields(isoDateFields) {
        const { isoYear: isoYear } = isoDateFields;
        return (isoYear < 0 || isoYear > 9999 ? getSignStr(isoYear) + padNumber(6, Math.abs(isoYear)) : padNumber(4, isoYear)) + "-" + padNumber2(isoDateFields.isoMonth);
    }
    function formatIsoMonthDayFields(isoDateFields) {
        return padNumber2(isoDateFields.isoMonth) + "-" + padNumber2(isoDateFields.isoDay);
    }
    function formatIsoTimeFields(isoTimeFields, subsecDigits) {
        const parts = [
            padNumber2(isoTimeFields.isoHour),
            padNumber2(isoTimeFields.isoMinute)
        ];
        return -1 !== subsecDigits && parts.push(padNumber2(isoTimeFields.isoSecond) + ((isoMillisecond, isoMicrosecond, isoNanosecond, subsecDigits)=>formatSubsecNano(isoMillisecond * nanoInMilli + isoMicrosecond * nanoInMicro + isoNanosecond, subsecDigits))(isoTimeFields.isoMillisecond, isoTimeFields.isoMicrosecond, isoTimeFields.isoNanosecond, subsecDigits)), parts.join(":");
    }
    function formatOffsetNano(offsetNano, offsetDisplay = 0) {
        if (1 === offsetDisplay) return "";
        const [hour, nanoRemainder0] = divModFloor(Math.abs(offsetNano), nanoInHour), [minute, nanoRemainder1] = divModFloor(nanoRemainder0, nanoInMinute), [second, nanoRemainder2] = divModFloor(nanoRemainder1, nanoInSec);
        return getSignStr(offsetNano) + padNumber2(hour) + ":" + padNumber2(minute) + (second || nanoRemainder2 ? ":" + padNumber2(second) + formatSubsecNano(nanoRemainder2) : "");
    }
    function formatCalendar(calendarId, calendarDisplay) {
        return 1 !== calendarDisplay && (calendarDisplay > 1 || 0 === calendarDisplay && calendarId !== isoCalendarId) ? formatCalendarId(calendarId, 2 === calendarDisplay) : "";
    }
    function formatCalendarId(calendarId, isCritical) {
        return "[" + (isCritical ? "!" : "") + "u-ca=" + calendarId + "]";
    }
    function formatSubsecNano(totalNano, subsecDigits) {
        let s = padNumber(9, totalNano);
        return s = void 0 === subsecDigits ? s.replace(trailingZerosRE, "") : s.slice(0, subsecDigits), s ? "." + s : "";
    }
    function getSignStr(num) {
        return num < 0 ? "-" : "+";
    }
    function formatDurationNumber(n, force) {
        return n || force ? n.toLocaleString("fullwide", {
            useGrouping: 0
        }) : "";
    }
    function getMatchingInstantFor(timeZoneOps, isoFields, offsetNano, offsetDisambig = 0, epochDisambig = 0, epochFuzzy, hasZ) {
        if (void 0 !== offsetNano && 1 === offsetDisambig && (1 === offsetDisambig || hasZ)) return isoToEpochNanoWithOffset(isoFields, offsetNano);
        const possibleEpochNanos = timeZoneOps.getPossibleInstantsFor(isoFields);
        if (void 0 !== offsetNano && 3 !== offsetDisambig) {
            const matchingEpochNano = ((possibleEpochNanos, isoDateTimeFields, offsetNano, fuzzy)=>{
                const zonedEpochNano = isoToEpochNano(isoDateTimeFields);
                fuzzy && (offsetNano = roundToMinute(offsetNano));
                for (const possibleEpochNano of possibleEpochNanos){
                    let possibleOffsetNano = bigNanoToNumber(diffBigNanos(possibleEpochNano, zonedEpochNano));
                    if (fuzzy && (possibleOffsetNano = roundToMinute(possibleOffsetNano)), possibleOffsetNano === offsetNano) return possibleEpochNano;
                }
            })(possibleEpochNanos, isoFields, offsetNano, epochFuzzy);
            if (void 0 !== matchingEpochNano) return matchingEpochNano;
            if (0 === offsetDisambig) throw new RangeError(invalidOffsetForTimeZone);
        }
        return hasZ ? isoToEpochNano(isoFields) : getSingleInstantFor(timeZoneOps, isoFields, epochDisambig, possibleEpochNanos);
    }
    function getSingleInstantFor(timeZoneOps, isoFields, disambig = 0, possibleEpochNanos = timeZoneOps.getPossibleInstantsFor(isoFields)) {
        if (1 === possibleEpochNanos.length) return possibleEpochNanos[0];
        if (1 === disambig) throw new RangeError(ambigOffset);
        if (possibleEpochNanos.length) return possibleEpochNanos[3 === disambig ? 1 : 0];
        const zonedEpochNano = isoToEpochNano(isoFields), gapNano = ((timeZoneOps, zonedEpochNano)=>{
            const startOffsetNano = timeZoneOps.getOffsetNanosecondsFor(moveBigNano(zonedEpochNano, -nanoInUtcDay));
            return ((gapNano)=>{
                if (gapNano > nanoInUtcDay) throw new RangeError(outOfBoundsDstGap);
                return gapNano;
            })(timeZoneOps.getOffsetNanosecondsFor(moveBigNano(zonedEpochNano, nanoInUtcDay)) - startOffsetNano);
        })(timeZoneOps, zonedEpochNano), shiftNano = gapNano * (2 === disambig ? -1 : 1);
        return (possibleEpochNanos = timeZoneOps.getPossibleInstantsFor(epochNanoToIso(zonedEpochNano, shiftNano)))[2 === disambig ? 0 : possibleEpochNanos.length - 1];
    }
    function getStartOfDayInstantFor(timeZoneOps, isoFields) {
        const possibleEpochNanos = timeZoneOps.getPossibleInstantsFor(isoFields);
        if (possibleEpochNanos.length) return possibleEpochNanos[0];
        const zonedEpochNanoDayBefore = moveBigNano(isoToEpochNano(isoFields), -nanoInUtcDay);
        return timeZoneOps.getTransition(zonedEpochNanoDayBefore, 1);
    }
    function moveInstant(doSubtract, instantSlots, durationSlots) {
        return createInstantSlots(checkEpochNanoInBounds(addBigNanos(instantSlots.epochNanoseconds, ((fields)=>{
            if (durationHasDateParts(fields)) throw new RangeError(invalidLargeUnits);
            return durationFieldsToBigNano(fields, 5);
        })(doSubtract ? negateDurationFields(durationSlots) : durationSlots))));
    }
    function moveZonedDateTime(getCalendarOps, getTimeZoneOps, doSubtract, zonedDateTimeSlots, durationSlots, options = Object.create(null)) {
        const timeZoneOps = getTimeZoneOps(zonedDateTimeSlots.timeZone), calendarOps = getCalendarOps(zonedDateTimeSlots.calendar);
        return {
            ...zonedDateTimeSlots,
            ...moveZonedEpochs(timeZoneOps, calendarOps, zonedDateTimeSlots, doSubtract ? negateDurationFields(durationSlots) : durationSlots, options)
        };
    }
    function movePlainDateTime(getCalendarOps, doSubtract, plainDateTimeSlots, durationSlots, options = Object.create(null)) {
        const { calendar: calendar } = plainDateTimeSlots;
        return createPlainDateTimeSlots(moveDateTime(getCalendarOps(calendar), plainDateTimeSlots, doSubtract ? negateDurationFields(durationSlots) : durationSlots, options), calendar);
    }
    function movePlainDate(getCalendarOps, doSubtract, plainDateSlots, durationSlots, options) {
        const { calendar: calendar } = plainDateSlots;
        return createPlainDateSlots(moveDate(getCalendarOps(calendar), plainDateSlots, doSubtract ? negateDurationFields(durationSlots) : durationSlots, options), calendar);
    }
    function movePlainYearMonth(getCalendarOps, doSubtract, plainYearMonthSlots, durationSlots, options) {
        const calendarId = plainYearMonthSlots.calendar, calendarOps = getCalendarOps(calendarId);
        let isoDateFields = checkIsoDateInBounds(moveToDayOfMonthUnsafe(calendarOps, plainYearMonthSlots));
        doSubtract && (durationSlots = negateDuration(durationSlots)), durationSlots.sign < 0 && (isoDateFields = calendarOps.dateAdd(isoDateFields, {
            ...durationFieldDefaults,
            months: 1
        }), isoDateFields = moveByDays(isoDateFields, -1));
        const movedIsoDateFields = calendarOps.dateAdd(isoDateFields, durationSlots, options);
        return createPlainYearMonthSlots(moveToDayOfMonthUnsafe(calendarOps, movedIsoDateFields), calendarId);
    }
    function movePlainTime(doSubtract, slots, durationSlots) {
        return createPlainTimeSlots(moveTime(slots, doSubtract ? negateDurationFields(durationSlots) : durationSlots)[0]);
    }
    function moveZonedEpochs(timeZoneOps, calendarOps, slots, durationFields, options) {
        const timeOnlyNano = durationFieldsToBigNano(durationFields, 5);
        let epochNano = slots.epochNanoseconds;
        if (durationHasDateParts(durationFields)) {
            const isoDateTimeFields = zonedEpochSlotsToIso(slots, timeZoneOps);
            epochNano = addBigNanos(getSingleInstantFor(timeZoneOps, {
                ...moveDate(calendarOps, isoDateTimeFields, {
                    ...durationFields,
                    ...durationTimeFieldDefaults
                }, options),
                ...pluckProps(isoTimeFieldNamesAsc, isoDateTimeFields)
            }), timeOnlyNano);
        } else epochNano = addBigNanos(epochNano, timeOnlyNano), refineOverflowOptions(options);
        return {
            epochNanoseconds: checkEpochNanoInBounds(epochNano)
        };
    }
    function moveDateTime(calendarOps, isoDateTimeFields, durationFields, options) {
        const [movedIsoTimeFields, dayDelta] = moveTime(isoDateTimeFields, durationFields);
        return checkIsoDateTimeInBounds({
            ...moveDate(calendarOps, isoDateTimeFields, {
                ...durationFields,
                ...durationTimeFieldDefaults,
                days: durationFields.days + dayDelta
            }, options),
            ...movedIsoTimeFields
        });
    }
    function moveDate(calendarOps, isoDateFields, durationFields, options) {
        if (durationFields.years || durationFields.months || durationFields.weeks) return calendarOps.dateAdd(isoDateFields, durationFields, options);
        refineOverflowOptions(options);
        const days = durationFields.days + durationFieldsToBigNano(durationFields, 5)[0];
        return days ? checkIsoDateInBounds(moveByDays(isoDateFields, days)) : isoDateFields;
    }
    function moveToDayOfMonthUnsafe(calendarOps, isoFields, dayOfMonth = 1) {
        return moveByDays(isoFields, dayOfMonth - calendarOps.day(isoFields));
    }
    function moveTime(isoFields, durationFields) {
        const [durDays, durTimeNano] = durationFieldsToBigNano(durationFields, 5), [newIsoFields, overflowDays] = nanoToIsoTimeAndDay(isoTimeFieldsToNano(isoFields) + durTimeNano);
        return [
            newIsoFields,
            durDays + overflowDays
        ];
    }
    function moveByDays(isoFields, days) {
        return days ? {
            ...isoFields,
            ...epochMilliToIso(isoToEpochMilli(isoFields) + days * milliInDay)
        } : isoFields;
    }
    function diffInstants(invert, instantSlots0, instantSlots1, options) {
        const optionsTuple = refineDiffOptions(invert, options, 3, 5), durationFields = diffEpochNanos(instantSlots0.epochNanoseconds, instantSlots1.epochNanoseconds, ...optionsTuple);
        return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
    }
    function diffZonedDateTimes(getCalendarOps, getTimeZoneOps, invert, slots0, slots1, options) {
        const calendarId = getCommonCalendarId(slots0.calendar, slots1.calendar), [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 5), epochNano0 = slots0.epochNanoseconds, epochNano1 = slots1.epochNanoseconds, sign = compareBigNanos(epochNano1, epochNano0);
        let durationFields;
        if (sign) {
            if (largestUnit < 6) durationFields = diffEpochNanos(epochNano0, epochNano1, largestUnit, smallestUnit, roundingInc, roundingMode);
            else {
                const timeZoneOps = getTimeZoneOps(((a, b)=>{
                    if (!isTimeZoneIdsEqual(a, b)) throw new RangeError(mismatchingTimeZones);
                    return a;
                })(slots0.timeZone, slots1.timeZone)), calendarOps = getCalendarOps(calendarId);
                durationFields = diffZonedEpochsBig(calendarOps, timeZoneOps, slots0, slots1, sign, largestUnit, options), durationFields = roundRelativeDuration(durationFields, epochNano1, largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, slots0, extractEpochNano, bindArgs(moveZonedEpochs, timeZoneOps));
            }
        } else durationFields = durationFieldDefaults;
        return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
    }
    function diffPlainDateTimes(getCalendarOps, invert, plainDateTimeSlots0, plainDateTimeSlots1, options) {
        const calendarId = getCommonCalendarId(plainDateTimeSlots0.calendar, plainDateTimeSlots1.calendar), [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 6), startEpochNano = isoToEpochNano(plainDateTimeSlots0), endEpochNano = isoToEpochNano(plainDateTimeSlots1), sign = compareBigNanos(endEpochNano, startEpochNano);
        let durationFields;
        if (sign) {
            if (largestUnit <= 6) durationFields = diffEpochNanos(startEpochNano, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode);
            else {
                const calendarOps = getCalendarOps(calendarId);
                durationFields = diffDateTimesBig(calendarOps, plainDateTimeSlots0, plainDateTimeSlots1, sign, largestUnit, options), durationFields = roundRelativeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, plainDateTimeSlots0, isoToEpochNano, moveDateTime);
            }
        } else durationFields = durationFieldDefaults;
        return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
    }
    function diffPlainDates(getCalendarOps, invert, plainDateSlots0, plainDateSlots1, options) {
        const calendarId = getCommonCalendarId(plainDateSlots0.calendar, plainDateSlots1.calendar);
        return diffDateLike(invert, ()=>getCalendarOps(calendarId), plainDateSlots0, plainDateSlots1, ...refineDiffOptions(invert, options, 6, 9, 6));
    }
    function diffPlainYearMonth(getCalendarOps, invert, plainYearMonthSlots0, plainYearMonthSlots1, options) {
        const calendarId = getCommonCalendarId(plainYearMonthSlots0.calendar, plainYearMonthSlots1.calendar), optionsTuple = refineDiffOptions(invert, options, 9, 9, 8), calendarOps = getCalendarOps(calendarId), firstOfMonth0 = moveToDayOfMonthUnsafe(calendarOps, plainYearMonthSlots0), firstOfMonth1 = moveToDayOfMonthUnsafe(calendarOps, plainYearMonthSlots1);
        return firstOfMonth0.isoYear === firstOfMonth1.isoYear && firstOfMonth0.isoMonth === firstOfMonth1.isoMonth && firstOfMonth0.isoDay === firstOfMonth1.isoDay ? createDurationSlots(durationFieldDefaults) : diffDateLike(invert, ()=>calendarOps, checkIsoDateInBounds(firstOfMonth0), checkIsoDateInBounds(firstOfMonth1), ...optionsTuple, 8);
    }
    function diffDateLike(invert, getCalendarOps, startIsoFields, endIsoFields, largestUnit, smallestUnit, roundingInc, roundingMode, smallestPrecision = 6) {
        const startEpochNano = isoToEpochNano(startIsoFields), endEpochNano = isoToEpochNano(endIsoFields);
        if (void 0 === startEpochNano || void 0 === endEpochNano) throw new RangeError(outOfBoundsDate);
        let durationFields;
        if (compareBigNanos(endEpochNano, startEpochNano)) {
            if (6 === largestUnit) durationFields = diffEpochNanos(startEpochNano, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode);
            else {
                const calendarOps = getCalendarOps();
                durationFields = calendarOps.dateUntil(startIsoFields, endIsoFields, largestUnit), smallestUnit === smallestPrecision && 1 === roundingInc || (durationFields = roundRelativeDuration(durationFields, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, startIsoFields, isoToEpochNano, moveDate));
            }
        } else durationFields = durationFieldDefaults;
        return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
    }
    function diffPlainTimes(invert, plainTimeSlots0, plainTimeSlots1, options) {
        const [largestUnit, smallestUnit, roundingInc, roundingMode] = refineDiffOptions(invert, options, 5, 5), timeDiffNano = roundByInc(diffTimes(plainTimeSlots0, plainTimeSlots1), computeNanoInc(smallestUnit, roundingInc), roundingMode), durationFields = {
            ...durationFieldDefaults,
            ...nanoToDurationTimeFields(timeDiffNano, largestUnit)
        };
        return createDurationSlots(invert ? negateDurationFields(durationFields) : durationFields);
    }
    function diffZonedEpochsExact(timeZoneOps, calendarOps, slots0, slots1, largestUnit, origOptions) {
        const sign = compareBigNanos(slots1.epochNanoseconds, slots0.epochNanoseconds);
        return sign ? largestUnit < 6 ? diffEpochNanosExact(slots0.epochNanoseconds, slots1.epochNanoseconds, largestUnit) : diffZonedEpochsBig(calendarOps, timeZoneOps, slots0, slots1, sign, largestUnit, origOptions) : durationFieldDefaults;
    }
    function diffDateTimesExact(calendarOps, startIsoFields, endIsoFields, largestUnit, origOptions) {
        const startEpochNano = isoToEpochNano(startIsoFields), endEpochNano = isoToEpochNano(endIsoFields), sign = compareBigNanos(endEpochNano, startEpochNano);
        return sign ? largestUnit <= 6 ? diffEpochNanosExact(startEpochNano, endEpochNano, largestUnit) : diffDateTimesBig(calendarOps, startIsoFields, endIsoFields, sign, largestUnit, origOptions) : durationFieldDefaults;
    }
    function diffZonedEpochsBig(calendarOps, timeZoneOps, slots0, slots1, sign, largestUnit, origOptions) {
        const [isoFields0, isoFields1, remainderNano] = ((timeZoneOps, slots0, slots1, sign)=>{
            function updateMid() {
                return midIsoFields = {
                    ...moveByDays(endIsoFields, dayCorrection++ * -sign),
                    ...startIsoTimeFields
                }, midEpochNano = getSingleInstantFor(timeZoneOps, midIsoFields), compareBigNanos(endEpochNano, midEpochNano) === -sign;
            }
            const startIsoFields = zonedEpochSlotsToIso(slots0, timeZoneOps), startIsoTimeFields = pluckProps(isoTimeFieldNamesAsc, startIsoFields), endIsoFields = zonedEpochSlotsToIso(slots1, timeZoneOps), endEpochNano = slots1.epochNanoseconds;
            let dayCorrection = 0;
            const timeDiffNano = diffTimes(startIsoFields, endIsoFields);
            let midIsoFields, midEpochNano;
            if (Math.sign(timeDiffNano) === -sign && dayCorrection++, updateMid() && (-1 === sign || updateMid())) throw new RangeError(invalidProtocolResults);
            const remainderNano = bigNanoToNumber(diffBigNanos(midEpochNano, endEpochNano));
            return [
                startIsoFields,
                midIsoFields,
                remainderNano
            ];
        })(timeZoneOps, slots0, slots1, sign);
        var startIsoFields, endIsoFields;
        return {
            ...6 === largestUnit ? (startIsoFields = isoFields0, endIsoFields = isoFields1, {
                ...durationFieldDefaults,
                days: diffDays(startIsoFields, endIsoFields)
            }) : calendarOps.dateUntil(isoFields0, isoFields1, largestUnit, origOptions),
            ...nanoToDurationTimeFields(remainderNano)
        };
    }
    function diffDateTimesBig(calendarOps, startIsoFields, endIsoFields, sign, largestUnit, origOptions) {
        const [startIsoDate, endIsoDate, timeNano] = ((startIsoDateTime, endIsoDateTime, sign)=>{
            let endIsoDate = endIsoDateTime, timeDiffNano = diffTimes(startIsoDateTime, endIsoDateTime);
            return Math.sign(timeDiffNano) === -sign && (endIsoDate = moveByDays(endIsoDateTime, -sign), timeDiffNano += nanoInUtcDay * sign), [
                startIsoDateTime,
                endIsoDate,
                timeDiffNano
            ];
        })(startIsoFields, endIsoFields, sign);
        return {
            ...calendarOps.dateUntil(startIsoDate, endIsoDate, largestUnit, origOptions),
            ...nanoToDurationTimeFields(timeNano)
        };
    }
    function diffEpochNanos(startEpochNano, endEpochNano, largestUnit, smallestUnit, roundingInc, roundingMode) {
        return {
            ...durationFieldDefaults,
            ...nanoToDurationDayTimeFields(roundBigNano(diffBigNanos(startEpochNano, endEpochNano), smallestUnit, roundingInc, roundingMode), largestUnit)
        };
    }
    function diffEpochNanosExact(startEpochNano, endEpochNano, largestUnit) {
        return {
            ...durationFieldDefaults,
            ...nanoToDurationDayTimeFields(diffBigNanos(startEpochNano, endEpochNano), largestUnit)
        };
    }
    function diffDays(startIsoFields, endIsoFields) {
        return diffEpochMilliByDay(isoToEpochMilli(startIsoFields), isoToEpochMilli(endIsoFields));
    }
    function diffEpochMilliByDay(epochMilli0, epochMilli1) {
        return Math.trunc((epochMilli1 - epochMilli0) / milliInDay);
    }
    function diffTimes(isoTime0, isoTime1) {
        return isoTimeFieldsToNano(isoTime1) - isoTimeFieldsToNano(isoTime0);
    }
    function getCommonCalendarId(a, b) {
        if (a !== b) throw new RangeError(mismatchingCalendars);
        return a;
    }
    function createMarkerSystem(getCalendarOps, getTimeZoneOps, relativeToSlots) {
        const calendarOps = getCalendarOps(relativeToSlots.calendar);
        return isZonedEpochSlots(relativeToSlots) ? [
            relativeToSlots,
            calendarOps,
            getTimeZoneOps(relativeToSlots.timeZone)
        ] : [
            {
                ...relativeToSlots,
                ...isoTimeFieldDefaults
            },
            calendarOps
        ];
    }
    function createMarkerToEpochNano(timeZoneOps) {
        return timeZoneOps ? extractEpochNano : isoToEpochNano;
    }
    function createMoveMarker(timeZoneOps) {
        return timeZoneOps ? bindArgs(moveZonedEpochs, timeZoneOps) : moveDateTime;
    }
    function createDiffMarkers(timeZoneOps) {
        return timeZoneOps ? bindArgs(diffZonedEpochsExact, timeZoneOps) : diffDateTimesExact;
    }
    function isZonedEpochSlots(marker) {
        return marker && marker.epochNanoseconds;
    }
    function isUniformUnit(unit, marker) {
        return unit <= 6 - (isZonedEpochSlots(marker) ? 1 : 0);
    }
    function addDurations(refineRelativeTo, getCalendarOps, getTimeZoneOps, doSubtract, slots, otherSlots, options) {
        const relativeToSlots = refineRelativeTo(normalizeOptions(options).relativeTo), maxUnit = Math.max(getMaxDurationUnit(slots), getMaxDurationUnit(otherSlots));
        if (isUniformUnit(maxUnit, relativeToSlots)) return createDurationSlots(checkDurationUnits(((a, b, largestUnit, doSubtract)=>{
            const combined = addBigNanos(durationFieldsToBigNano(a), durationFieldsToBigNano(b), doSubtract ? -1 : 1);
            if (!Number.isFinite(combined[0])) throw new RangeError(outOfBoundsDate);
            return {
                ...durationFieldDefaults,
                ...nanoToDurationDayTimeFields(combined, largestUnit)
            };
        })(slots, otherSlots, maxUnit, doSubtract)));
        if (!relativeToSlots) throw new RangeError("Missing relativeTo");
        doSubtract && (otherSlots = negateDurationFields(otherSlots));
        const [marker, calendarOps, timeZoneOps] = createMarkerSystem(getCalendarOps, getTimeZoneOps, relativeToSlots), moveMarker = createMoveMarker(timeZoneOps), diffMarkers = createDiffMarkers(timeZoneOps), midMarker = moveMarker(calendarOps, marker, slots);
        return createDurationSlots(diffMarkers(calendarOps, marker, moveMarker(calendarOps, midMarker, otherSlots), maxUnit));
    }
    function negateDuration(slots) {
        return createDurationSlots(negateDurationFields(slots));
    }
    function negateDurationFields(fields) {
        const res = {};
        for (const fieldName of durationFieldNamesAsc)res[fieldName] = -1 * fields[fieldName] || 0;
        return res;
    }
    function computeDurationSign(fields, fieldNames = durationFieldNamesAsc) {
        let sign = 0;
        for (const fieldName of fieldNames){
            const fieldSign = Math.sign(fields[fieldName]);
            if (fieldSign) {
                if (sign && sign !== fieldSign) throw new RangeError(forbiddenDurationSigns);
                sign = fieldSign;
            }
        }
        return sign;
    }
    function checkDurationUnits(fields) {
        for (const calendarUnit of durationCalendarFieldNamesAsc)clampEntity(calendarUnit, fields[calendarUnit], -maxCalendarUnit, maxCalendarUnit, 1);
        return checkDurationTimeUnit(bigNanoToNumber(durationFieldsToBigNano(fields), nanoInSec)), fields;
    }
    function checkDurationTimeUnit(n) {
        if (!Number.isSafeInteger(n)) throw new RangeError(outOfBoundsDuration);
    }
    function durationFieldsToBigNano(fields, largestUnit = 6) {
        return givenFieldsToBigNano(fields, largestUnit, durationFieldNamesAsc);
    }
    function nanoToDurationDayTimeFields(bigNano, largestUnit = 6) {
        const [days, timeNano] = bigNano, dayTimeFields = nanoToGivenFields(timeNano, largestUnit, durationFieldNamesAsc);
        if (dayTimeFields[durationFieldNamesAsc[largestUnit]] += days * (nanoInUtcDay / unitNanoMap[largestUnit]), !Number.isFinite(dayTimeFields[durationFieldNamesAsc[largestUnit]])) throw new RangeError(outOfBoundsDate);
        return dayTimeFields;
    }
    function nanoToDurationTimeFields(nano, largestUnit = 5) {
        return nanoToGivenFields(nano, largestUnit, durationFieldNamesAsc);
    }
    function durationHasDateParts(fields) {
        return Boolean(computeDurationSign(fields, durationDateFieldNamesAsc));
    }
    function getMaxDurationUnit(fields) {
        let unit = 9;
        for(; unit > 0 && !fields[durationFieldNamesAsc[unit]]; unit--);
        return unit;
    }
    function createSplitTuple(startEpochSec, endEpochSec) {
        return [
            startEpochSec,
            endEpochSec
        ];
    }
    function computePeriod(epochSec) {
        const startEpochSec = Math.floor(epochSec / periodDur) * periodDur;
        return [
            startEpochSec,
            startEpochSec + periodDur
        ];
    }
    function parseOffsetNano(s) {
        const offsetNano = parseOffsetNanoMaybe(s);
        if (void 0 === offsetNano) throw new RangeError(failedParse(s));
        return offsetNano;
    }
    function parsePlainDate(s, isPlainYearMonth, isPlainMonthDay) {
        let organized = parseDateTimeLike(requireString(s));
        if (!organized || organized.hasZ) throw new RangeError(failedParse(s));
        return isPlainYearMonth ? organized.calendar === isoCalendarId && (organized = -271821 === organized.isoYear && 4 === organized.isoMonth ? {
            ...organized,
            isoDay: 20,
            ...isoTimeFieldDefaults
        } : {
            ...organized,
            isoDay: 1,
            ...isoTimeFieldDefaults
        }) : isPlainMonthDay && organized.calendar === isoCalendarId && (organized = {
            ...organized,
            isoYear: isoEpochFirstLeapYear
        }), createPlainDateSlots(organized.hasTime ? finalizeDateTime(organized) : finalizeDate(organized));
    }
    function requireIsoCalendar(organized) {
        if (organized.calendar !== isoCalendarId) throw new RangeError(invalidSubstring(organized.calendar));
    }
    function finalizeZonedDateTime(organized, offsetNano, offsetDisambig = 0, epochDisambig = 0) {
        const timeZoneId = resolveTimeZoneId(organized.timeZone), timeZoneImpl = queryNativeTimeZone(timeZoneId);
        let epochNano;
        return checkIsoDateTimeFields(organized), epochNano = organized.hasTime ? getMatchingInstantFor(timeZoneImpl, organized, offsetNano, offsetDisambig, epochDisambig, !timeZoneImpl.offsetNano, organized.hasZ) : getStartOfDayInstantFor(timeZoneImpl, organized), createZonedDateTimeSlots(epochNano, timeZoneId, resolveCalendarId(organized.calendar));
    }
    function finalizeDateTime(organized) {
        return resolveSlotsCalendar(checkIsoDateTimeInBounds(checkIsoDateTimeFields(organized)));
    }
    function finalizeDate(organized) {
        return resolveSlotsCalendar(checkIsoDateInBounds(checkIsoDateFields(organized)));
    }
    function resolveSlotsCalendar(organized) {
        return {
            ...organized,
            calendar: resolveCalendarId(organized.calendar)
        };
    }
    function parseDateTimeLike(s) {
        const parts = dateTimeRegExp.exec(s);
        return parts ? ((parts)=>{
            const zOrOffset = parts[10], hasZ = "Z" === (zOrOffset || "").toUpperCase();
            return {
                isoYear: organizeIsoYearParts(parts),
                isoMonth: parseInt(parts[4]),
                isoDay: parseInt(parts[5]),
                ...organizeTimeParts(parts.slice(5)),
                ...organizeAnnotationParts(parts[16]),
                hasTime: Boolean(parts[6]),
                hasZ: hasZ,
                offset: hasZ ? void 0 : zOrOffset
            };
        })(parts) : void 0;
    }
    function parseYearMonthOnly(s) {
        const parts = yearMonthRegExp.exec(s);
        return parts ? ((parts)=>({
                isoYear: organizeIsoYearParts(parts),
                isoMonth: parseInt(parts[4]),
                isoDay: 1,
                ...organizeAnnotationParts(parts[5])
            }))(parts) : void 0;
    }
    function parseMonthDayOnly(s) {
        const parts = monthDayRegExp.exec(s);
        return parts ? ((parts)=>({
                isoYear: isoEpochFirstLeapYear,
                isoMonth: parseInt(parts[1]),
                isoDay: parseInt(parts[2]),
                ...organizeAnnotationParts(parts[3])
            }))(parts) : void 0;
    }
    function parseOffsetNanoMaybe(s, onlyHourMinute) {
        const parts = offsetRegExp.exec(s);
        return parts ? ((parts, onlyHourMinute)=>{
            const firstSubMinutePart = parts[4] || parts[5];
            if (onlyHourMinute && firstSubMinutePart) throw new RangeError(invalidSubstring(firstSubMinutePart));
            return ((offsetNano)=>{
                if (Math.abs(offsetNano) >= nanoInUtcDay) throw new RangeError(outOfBoundsOffset);
                return offsetNano;
            })((parseInt0(parts[2]) * nanoInHour + parseInt0(parts[3]) * nanoInMinute + parseInt0(parts[4]) * nanoInSec + parseSubsecNano(parts[5] || "")) * parseSign(parts[1]));
        })(parts, onlyHourMinute) : void 0;
    }
    function organizeIsoYearParts(parts) {
        const yearSign = parseSign(parts[1]), year = parseInt(parts[2] || parts[3]);
        if (yearSign < 0 && !year) throw new RangeError(invalidSubstring(-0));
        return yearSign * year;
    }
    function organizeTimeParts(parts) {
        const isoSecond = parseInt0(parts[3]);
        return {
            ...nanoToIsoTimeAndDay(parseSubsecNano(parts[4] || ""))[0],
            isoHour: parseInt0(parts[1]),
            isoMinute: parseInt0(parts[2]),
            isoSecond: 60 === isoSecond ? 59 : isoSecond
        };
    }
    function organizeAnnotationParts(s) {
        let calendarIsCritical, timeZoneId;
        const calendarIds = [];
        if (s.replace(annotationRegExp, (whole, criticalStr, mainStr)=>{
            const isCritical = Boolean(criticalStr), [val, name] = mainStr.split("=").reverse();
            if (name) {
                if ("u-ca" === name) calendarIds.push(val), calendarIsCritical || (calendarIsCritical = isCritical);
                else if (isCritical || /[A-Z]/.test(name)) throw new RangeError(invalidSubstring(whole));
            } else {
                if (timeZoneId) throw new RangeError(invalidSubstring(whole));
                timeZoneId = val;
            }
            return "";
        }), calendarIds.length > 1 && calendarIsCritical) throw new RangeError(invalidSubstring(s));
        return {
            timeZone: timeZoneId,
            calendar: calendarIds[0] || isoCalendarId
        };
    }
    function parseSubsecNano(fracStr) {
        return parseInt(fracStr.padEnd(9, "0"));
    }
    function createRegExp(meat) {
        return new RegExp(`^${meat}$`, "i");
    }
    function parseSign(s) {
        return s && "+" !== s ? -1 : 1;
    }
    function parseInt0(s) {
        return void 0 === s ? 0 : parseInt(s);
    }
    function resolveTimeZoneId(id) {
        const essence = getTimeZoneEssence(id);
        return "number" == typeof essence ? formatOffsetNano(essence) : essence ? ((id)=>{
            if (badCharactersRegExp.test(id)) throw new RangeError(invalidTimeZone(id));
            if (icuRegExp.test(id)) throw new RangeError(forbiddenIcuTimeZone);
            return id.toLowerCase().split("/").map((part, partI)=>(part.length <= 3 || /\d/.test(part)) && !/etc|yap/.test(part) ? part.toUpperCase() : part.replace(/baja|dumont|[a-z]+/g, (a, i)=>a.length <= 2 && !partI || "in" === a || "chat" === a ? a.toUpperCase() : a.length > 2 || !i ? capitalize(a).replace(/island|noronha|murdo|rivadavia|urville/, capitalize) : a)).join("/");
        })(id) : utcTimeZoneId;
    }
    function getTimeZoneAtomic(id) {
        const essence = getTimeZoneEssence(id);
        return "number" == typeof essence ? essence : essence ? essence.resolvedOptions().timeZone : utcTimeZoneId;
    }
    function getTimeZoneEssence(id) {
        const offsetNano = parseOffsetNanoMaybe(id = id.toUpperCase(), 1);
        return void 0 !== offsetNano ? offsetNano : id !== utcTimeZoneId ? queryTimeZoneIntlFormat(id) : void 0;
    }
    function compareInstants(instantSlots0, instantSlots1) {
        return compareBigNanos(instantSlots0.epochNanoseconds, instantSlots1.epochNanoseconds);
    }
    function compareZonedDateTimes(zonedDateTimeSlots0, zonedDateTimeSlots1) {
        return compareBigNanos(zonedDateTimeSlots0.epochNanoseconds, zonedDateTimeSlots1.epochNanoseconds);
    }
    function compareIsoDateTimeFields(isoFields0, isoFields1) {
        return compareIsoDateFields(isoFields0, isoFields1) || compareIsoTimeFields(isoFields0, isoFields1);
    }
    function compareIsoDateFields(isoFields0, isoFields1) {
        return compareNumbers(isoToEpochMilli(isoFields0), isoToEpochMilli(isoFields1));
    }
    function compareIsoTimeFields(isoFields0, isoFields1) {
        return compareNumbers(isoTimeFieldsToNano(isoFields0), isoTimeFieldsToNano(isoFields1));
    }
    function isTimeZoneIdsEqual(a, b) {
        if (a === b) return 1;
        try {
            return getTimeZoneAtomic(a) === getTimeZoneAtomic(b);
        } catch (_a) {}
    }
    function createNativeOpsCreator(isoOps, intlOps) {
        return (calendarId)=>calendarId === isoCalendarId ? isoOps : calendarId === gregoryCalendarId || "japanese" === calendarId ? Object.assign(Object.create(isoOps), {
                id: calendarId
            }) : Object.assign(Object.create(intlOps), queryIntlCalendar(calendarId));
    }
    function refineCalendarFields(calendarOps, bag, validFieldNames, requiredFieldNames = [], forcedValidFieldNames = []) {
        return refineFields(bag, [
            ...calendarOps.fields(validFieldNames),
            ...forcedValidFieldNames
        ].sort(), requiredFieldNames);
    }
    function refineFields(bag, validFieldNames, requiredFieldNames, disallowEmpty = !requiredFieldNames) {
        const res = {};
        let prevFieldName, anyMatching = 0;
        for (const fieldName of validFieldNames){
            if (fieldName === prevFieldName) throw new RangeError(duplicateFields(fieldName));
            if ("constructor" === fieldName || "__proto__" === fieldName) throw new RangeError(forbiddenField(fieldName));
            let fieldVal = bag[fieldName];
            if (void 0 !== fieldVal) anyMatching = 1, builtinRefiners[fieldName] && (fieldVal = builtinRefiners[fieldName](fieldVal, fieldName)), res[fieldName] = fieldVal;
            else if (requiredFieldNames) {
                if (requiredFieldNames.includes(fieldName)) throw new TypeError(missingField(fieldName));
                res[fieldName] = timeFieldDefaults[fieldName];
            }
            prevFieldName = fieldName;
        }
        if (disallowEmpty && !anyMatching) throw new TypeError(noValidFields(validFieldNames));
        return res;
    }
    function refineTimeBag(fields, overflow) {
        return constrainIsoTimeFields(timeFieldsToIso({
            ...timeFieldDefaults,
            ...fields
        }), overflow);
    }
    function convertToIso(calendarOps, input, inputFieldNames, extra, extraFieldNames) {
        input = pluckProps(inputFieldNames = calendarOps.fields(inputFieldNames), input), extra = refineFields(extra, extraFieldNames = calendarOps.fields(extraFieldNames), []);
        let mergedFields = calendarOps.mergeFields(input, extra);
        return mergedFields = refineFields(mergedFields, [
            ...inputFieldNames,
            ...extraFieldNames
        ].sort(), []), calendarOps.dateFromFields(mergedFields);
    }
    function refineYear(calendarNative, fields) {
        const eraOrigins = getCalendarEraOrigins(calendarNative), eraRemaps = eraRemapsByCalendarId[calendarNative.id || ""] || {};
        let { era: era, eraYear: eraYear, year: year } = fields;
        if (void 0 !== era || void 0 !== eraYear) {
            if (void 0 === era || void 0 === eraYear) throw new TypeError(mismatchingEraParts);
            if (!eraOrigins) throw new RangeError(forbiddenEraParts);
            const eraOrigin = eraOrigins[eraRemaps[era] || era];
            if (void 0 === eraOrigin) throw new RangeError(invalidEra(era));
            const yearByEra = eraYearToYear(eraYear, eraOrigin);
            if (void 0 !== year && year !== yearByEra) throw new RangeError(mismatchingYearAndEra);
            year = yearByEra;
        } else if (void 0 === year) throw new TypeError(missingYear(eraOrigins));
        return year;
    }
    function refineMonth(calendarNative, fields, year, overflow) {
        let { month: month, monthCode: monthCode } = fields;
        if (void 0 !== monthCode) {
            const monthByCode = ((calendarNative, monthCode, year, overflow)=>{
                const leapMonth = calendarNative.leapMonth(year), [monthCodeNumber, wantsLeapMonth] = parseMonthCode(monthCode);
                let month = monthCodeNumberToMonth(monthCodeNumber, wantsLeapMonth, leapMonth);
                if (wantsLeapMonth) {
                    const leapMonthMeta = getCalendarLeapMonthMeta(calendarNative);
                    if (void 0 === leapMonthMeta) throw new RangeError(invalidLeapMonth);
                    if (leapMonthMeta > 0) {
                        if (month > leapMonthMeta) throw new RangeError(invalidLeapMonth);
                        if (void 0 === leapMonth) {
                            if (1 === overflow) throw new RangeError(invalidLeapMonth);
                            month--;
                        }
                    } else {
                        if (month !== -leapMonthMeta) throw new RangeError(invalidLeapMonth);
                        if (void 0 === leapMonth && 1 === overflow) throw new RangeError(invalidLeapMonth);
                    }
                }
                return month;
            })(calendarNative, monthCode, year, overflow);
            if (void 0 !== month && month !== monthByCode) throw new RangeError(mismatchingMonthAndCode);
            month = monthByCode, overflow = 1;
        } else if (void 0 === month) throw new TypeError(missingMonth);
        return clampEntity("month", month, 1, calendarNative.monthsInYearPart(year), overflow);
    }
    function refineDay(calendarNative, fields, month, year, overflow) {
        return clampProp(fields, "day", 1, calendarNative.daysInMonthParts(year, month), overflow);
    }
    function spliceFields(dest, additional, allPropNames, deletablePropNames) {
        let anyMatching = 0;
        const nonMatchingPropNames = [];
        for (const propName of allPropNames)void 0 !== additional[propName] ? anyMatching = 1 : nonMatchingPropNames.push(propName);
        if (Object.assign(dest, additional), anyMatching) for (const deletablePropName of deletablePropNames || nonMatchingPropNames)delete dest[deletablePropName];
    }
    function computeDateEssentials(slots) {
        const calendarOps = createNativePartOps(slots.calendar), [year, month, day] = calendarOps.dateParts(slots), [monthCodeNumber, isLeapMonth] = calendarOps.monthCodeParts(year, month);
        return {
            year: year,
            monthCode: formatMonthCode(monthCodeNumber, isLeapMonth),
            day: day
        };
    }
    function zonedDateTimeToPlainDateTime(getTimeZoneOps, zonedDateTimeSlots0) {
        return createPlainDateTimeSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0, getTimeZoneOps));
    }
    function zonedDateTimeToPlainDate(getTimeZoneOps, zonedDateTimeSlots0) {
        return createPlainDateSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0, getTimeZoneOps));
    }
    function zonedDateTimeToPlainTime(getTimeZoneOps, zonedDateTimeSlots0) {
        return createPlainTimeSlots(zonedEpochSlotsToIso(zonedDateTimeSlots0, getTimeZoneOps));
    }
    function createSlotClass(branding, construct, getters, methods, staticMethods) {
        function Class(...args) {
            if (!(this instanceof Class)) throw new TypeError("Invalid calling context");
            setSlots(this, construct(...args));
        }
        function bindMethod(method, methodName) {
            return Object.defineProperties(function(...args) {
                return method.call(this, getSpecificSlots(this), ...args);
            }, createNameDescriptors(methodName));
        }
        function getSpecificSlots(obj) {
            const slots = getSlots(obj);
            if (!slots || slots.branding !== branding) throw new TypeError("Invalid calling context");
            return slots;
        }
        return Object.defineProperties(Class.prototype, {
            ...createGetterDescriptors(mapProps(bindMethod, getters)),
            ...createPropDescriptors(mapProps(bindMethod, methods)),
            ...createStringTagDescriptors("Temporal." + branding)
        }), Object.defineProperties(Class, {
            ...createPropDescriptors(staticMethods),
            ...createNameDescriptors(branding)
        }), [
            Class,
            (slots)=>{
                const instance = Object.create(Class.prototype);
                return setSlots(instance, slots), instance;
            },
            getSpecificSlots
        ];
    }
    function rejectInvalidBag(bag) {
        if (getSlots(bag) || void 0 !== bag.calendar || void 0 !== bag.timeZone) throw new TypeError("Invalid bag");
        return bag;
    }
    function getCalendarIdFromBag(bag) {
        return extractCalendarIdFromBag(bag) || isoCalendarId;
    }
    function extractCalendarIdFromBag(bag) {
        const { calendar: calendarArg } = bag;
        if (void 0 !== calendarArg) return refineCalendarArg(calendarArg);
    }
    function refineCalendarArg(arg) {
        if (isObjectLike(arg)) {
            const { calendar: calendar } = getSlots(arg) || {};
            if (!calendar) throw new TypeError(invalidCalendar(arg));
            return calendar;
        }
        return ((arg)=>resolveCalendarId(((s)=>{
                const res = parseDateTimeLike(s) || parseYearMonthOnly(s) || parseMonthDayOnly(s);
                return res ? res.calendar : s;
            })(requireString(arg))))(arg);
    }
    function createCalendarGetters(methodNameMap) {
        const methods = {};
        for(const methodName in methodNameMap)methods[methodName] = (slots)=>{
            const { calendar: calendar } = slots;
            return createNativeStandardOps(calendar)[methodName](slots);
        };
        return methods;
    }
    function neverValueOf() {
        throw new TypeError("Cannot use valueOf");
    }
    function refineTimeZoneArg(arg) {
        if (isObjectLike(arg)) {
            const { timeZone: timeZone } = getSlots(arg) || {};
            if (!timeZone) throw new TypeError(invalidTimeZone(arg));
            return timeZone;
        }
        return ((arg)=>resolveTimeZoneId(((s)=>{
                const parsed = parseDateTimeLike(s);
                return parsed && (parsed.timeZone || parsed.hasZ && utcTimeZoneId || parsed.offset) || s;
            })(requireString(arg))))(arg);
    }
    function toDurationSlots(arg) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg);
            return slots && slots.branding === DurationBranding ? slots : ((bag)=>{
                const durationFields = refineFields(bag, durationFieldNamesAlpha);
                return createDurationSlots(checkDurationUnits({
                    ...durationFieldDefaults,
                    ...durationFields
                }));
            })(arg);
        }
        return ((s)=>{
            const parsed = ((s)=>{
                const parts = durationRegExp.exec(s);
                return parts ? ((parts)=>{
                    function parseUnit(wholeStr, fracStr, timeUnit) {
                        let leftoverUnits = 0, wholeUnits = 0;
                        if (timeUnit && ([leftoverUnits, leftoverNano] = divModFloor(leftoverNano, unitNanoMap[timeUnit])), void 0 !== wholeStr) {
                            if (hasAnyFrac) throw new RangeError(invalidSubstring(wholeStr));
                            wholeUnits = ((s)=>{
                                const n = parseInt(s);
                                if (!Number.isFinite(n)) throw new RangeError(invalidSubstring(s));
                                return n;
                            })(wholeStr), hasAny = 1, fracStr && (leftoverNano = parseSubsecNano(fracStr) * (unitNanoMap[timeUnit] / nanoInSec), hasAnyFrac = 1);
                        }
                        return leftoverUnits + wholeUnits;
                    }
                    let hasAny = 0, hasAnyFrac = 0, leftoverNano = 0, durationFields = {
                        ...zipProps(durationFieldNamesAsc, [
                            parseUnit(parts[2]),
                            parseUnit(parts[3]),
                            parseUnit(parts[4]),
                            parseUnit(parts[5]),
                            parseUnit(parts[6], parts[7], 5),
                            parseUnit(parts[8], parts[9], 4),
                            parseUnit(parts[10], parts[11], 3)
                        ]),
                        ...nanoToGivenFields(leftoverNano, 2, durationFieldNamesAsc)
                    };
                    if (!hasAny) throw new RangeError(noValidFields(durationFieldNamesAsc));
                    return parseSign(parts[1]) < 0 && (durationFields = negateDurationFields(durationFields)), durationFields;
                })(parts) : void 0;
            })(requireString(s));
            if (!parsed) throw new RangeError(failedParse(s));
            return createDurationSlots(checkDurationUnits(parsed));
        })(arg);
    }
    function refinePublicRelativeTo(relativeTo) {
        if (void 0 !== relativeTo) {
            if (isObjectLike(relativeTo)) {
                const slots = getSlots(relativeTo) || {};
                switch(slots.branding){
                    case ZonedDateTimeBranding:
                    case PlainDateBranding:
                        return slots;
                    case PlainDateTimeBranding:
                        return createPlainDateSlots(slots);
                }
                const calendarId = getCalendarIdFromBag(relativeTo);
                return {
                    ...((refineTimeZoneString, getTimeZoneOps, calendarOps, bag)=>{
                        const fields = refineCalendarFields(calendarOps, bag, dateFieldNamesAlpha, [], timeAndZoneFieldNames);
                        if (void 0 !== fields.timeZone) {
                            const isoDateFields = calendarOps.dateFromFields(fields), isoTimeFields = refineTimeBag(fields), timeZoneId = refineTimeZoneString(fields.timeZone);
                            return {
                                epochNanoseconds: getMatchingInstantFor(getTimeZoneOps(timeZoneId), {
                                    ...isoDateFields,
                                    ...isoTimeFields
                                }, void 0 !== fields.offset ? parseOffsetNano(fields.offset) : void 0),
                                timeZone: timeZoneId
                            };
                        }
                        return {
                            ...calendarOps.dateFromFields(fields),
                            ...isoTimeFieldDefaults
                        };
                    })(refineTimeZoneArg, queryNativeTimeZone, createNativeStandardOps(calendarId), relativeTo),
                    calendar: calendarId
                };
            }
            return ((s)=>{
                const organized = parseDateTimeLike(requireString(s));
                if (!organized) throw new RangeError(failedParse(s));
                if (organized.timeZone) return finalizeZonedDateTime(organized, organized.offset ? parseOffsetNano(organized.offset) : void 0);
                if (organized.hasZ) throw new RangeError(failedParse(s));
                return finalizeDate(organized);
            })(relativeTo);
        }
    }
    function createOptionsTransformer(standardNames, fallbacks, exclusions) {
        const excludedNameSet = new Set(exclusions);
        return (options, strictOptions)=>{
            const hasAnyExclusions = exclusions && hasAnyPropsByName(options, exclusions);
            if (!hasAnyPropsByName(options = ((propNames, props)=>{
                const filteredProps = {};
                for(const propName in props)propNames.has(propName) || (filteredProps[propName] = props[propName]);
                return filteredProps;
            })(excludedNameSet, options), standardNames)) {
                if (strictOptions && hasAnyExclusions) throw new TypeError("Invalid formatting options");
                options = {
                    ...fallbacks,
                    ...options
                };
            }
            return exclusions && (options.timeZone = utcTimeZoneId, [
                "full",
                "long"
            ].includes(options.timeStyle) && (options.timeStyle = "medium")), options;
        };
    }
    function createFormatPrepper(config, queryFormat = createFormatForPrep, strictOptions = 0) {
        const [transformOptions, , , getForcedTimeZoneId] = config;
        return (locales, options = emptyOptions, ...slotsList)=>{
            const subformat = queryFormat(getForcedTimeZoneId && getForcedTimeZoneId(...slotsList), locales, options, transformOptions, strictOptions), resolvedOptions = subformat.resolvedOptions();
            return [
                subformat,
                ...toEpochMillis(config, resolvedOptions, slotsList)
            ];
        };
    }
    function createFormatForPrep(forcedTimeZoneId, locales, options, transformOptions, strictOptions) {
        if (options = transformOptions(options, strictOptions), forcedTimeZoneId) {
            if (void 0 !== options.timeZone) throw new TypeError(forbiddenFormatTimeZone);
            options.timeZone = forcedTimeZoneId;
        }
        return new RawDateTimeFormat(locales, options);
    }
    function toEpochMillis(config, resolvedOptions, slotsList) {
        const [, slotsToEpochMilli, strictCalendarCheck] = config;
        return slotsList.map((slots)=>(slots.calendar && ((internalCalendarId, resolvedCalendarId, strictCalendarCheck)=>{
                if ((strictCalendarCheck || internalCalendarId !== isoCalendarId) && internalCalendarId !== resolvedCalendarId) throw new RangeError(mismatchingCalendars);
            })(slots.calendar, resolvedOptions.calendar, strictCalendarCheck), slotsToEpochMilli(slots, resolvedOptions)));
    }
    function slotsWithCalendarId(slots, calendarId) {
        return {
            ...slots,
            calendar: calendarId
        };
    }
    function toPlainTimeSlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg) || {};
            switch(slots.branding){
                case PlainTimeBranding:
                    return refineOverflowOptions(options), slots;
                case PlainDateTimeBranding:
                    return refineOverflowOptions(options), createPlainTimeSlots(slots);
                case ZonedDateTimeBranding:
                    return refineOverflowOptions(options), zonedDateTimeToPlainTime(queryNativeTimeZone, slots);
            }
            return ((bag, options)=>createPlainTimeSlots(refineTimeBag(refineFields(bag, timeFieldNamesAlpha, [], 1), refineOverflowOptions(options))))(arg, options);
        }
        const timeSlots = ((s)=>{
            let altParsed, organized = ((s)=>{
                const parts = timeRegExp.exec(s);
                return parts ? (organizeAnnotationParts(parts[10]), organizeTimeParts(parts)) : void 0;
            })(requireString(s));
            if (!organized) {
                if (organized = parseDateTimeLike(s), !organized) throw new RangeError(failedParse(s));
                if (!organized.hasTime) throw new RangeError(failedParse(s));
                if (organized.hasZ) throw new RangeError(invalidSubstring("Z"));
                requireIsoCalendar(organized);
            }
            if ((altParsed = parseYearMonthOnly(s)) && isIsoDateFieldsValid(altParsed)) throw new RangeError(failedParse(s));
            if ((altParsed = parseMonthDayOnly(s)) && isIsoDateFieldsValid(altParsed)) throw new RangeError(failedParse(s));
            return createPlainTimeSlots(constrainIsoTimeFields(organized, 1));
        })(arg);
        return refineOverflowOptions(options), timeSlots;
    }
    function optionalToPlainTimeFields(timeArg) {
        return void 0 === timeArg ? void 0 : toPlainTimeSlots(timeArg);
    }
    function toPlainDateTimeSlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg) || {};
            switch(slots.branding){
                case PlainDateTimeBranding:
                    return refineOverflowOptions(options), slots;
                case PlainDateBranding:
                    return refineOverflowOptions(options), createPlainDateTimeSlots({
                        ...slots,
                        ...isoTimeFieldDefaults
                    });
                case ZonedDateTimeBranding:
                    return refineOverflowOptions(options), zonedDateTimeToPlainDateTime(queryNativeTimeZone, slots);
            }
            return ((calendarOps, bag, options)=>{
                const fields = refineCalendarFields(calendarOps, bag, dateFieldNamesAlpha, [], timeFieldNamesAsc), overflow = refineOverflowOptions(options);
                return createPlainDateTimeSlots(checkIsoDateTimeInBounds({
                    ...calendarOps.dateFromFields(fields, fabricateOverflowOptions(overflow)),
                    ...refineTimeBag(fields, overflow)
                }));
            })(createNativeStandardOps(getCalendarIdFromBag(arg)), arg, options);
        }
        const res = ((s)=>{
            const organized = parseDateTimeLike(requireString(s));
            if (!organized || organized.hasZ) throw new RangeError(failedParse(s));
            return createPlainDateTimeSlots(finalizeDateTime(organized));
        })(arg);
        return refineOverflowOptions(options), res;
    }
    function toPlainMonthDaySlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg);
            if (slots && slots.branding === PlainMonthDayBranding) return refineOverflowOptions(options), slots;
            const calendarIdMaybe = extractCalendarIdFromBag(arg);
            return ((calendarOps, calendarAbsent, bag, options)=>{
                const fields = refineCalendarFields(calendarOps, bag, dateFieldNamesAlpha, dayFieldNames);
                return calendarAbsent && void 0 !== fields.month && void 0 === fields.monthCode && void 0 === fields.year && (fields.year = isoEpochFirstLeapYear), calendarOps.monthDayFromFields(fields, options);
            })(createNativeStandardOps(calendarIdMaybe || isoCalendarId), !calendarIdMaybe, arg, options);
        }
        const res = ((getCalendarOps, s)=>{
            const organized = parseMonthDayOnly(requireString(s));
            if (organized) return requireIsoCalendar(organized), createPlainMonthDaySlots(checkIsoDateFields(organized));
            const dateSlots = parsePlainDate(s, 0, 1), { calendar: calendar } = dateSlots, calendarOps = getCalendarOps(calendar), [origYear, origMonth, day] = calendarOps.dateParts(dateSlots), [monthCodeNumber, isLeapMonth] = calendarOps.monthCodeParts(origYear, origMonth), [year, month] = calendarOps.yearMonthForMonthDay(monthCodeNumber, isLeapMonth, day);
            return createPlainMonthDaySlots(checkIsoDateInBounds(calendarOps.isoFields(year, month, day)), calendar);
        })(createNativeStandardOps, arg);
        return refineOverflowOptions(options), res;
    }
    function toPlainYearMonthSlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg);
            return slots && slots.branding === PlainYearMonthBranding ? (refineOverflowOptions(options), slots) : ((calendarOps, bag, options)=>{
                const fields = refineCalendarFields(calendarOps, bag, yearMonthFieldNames, void 0);
                return calendarOps.yearMonthFromFields(fields, options);
            })(createNativeStandardOps(getCalendarIdFromBag(arg)), arg, options);
        }
        const res = ((getCalendarOps, s)=>{
            const organized = parseYearMonthOnly(requireString(s));
            if (organized) return requireIsoCalendar(organized), createPlainYearMonthSlots(checkIsoYearMonthInBounds(checkIsoDateFields(organized)));
            const isoSlots = parsePlainDate(s, 1);
            return createPlainYearMonthSlots(moveToDayOfMonthUnsafe(getCalendarOps(isoSlots.calendar), isoSlots));
        })(createNativeStandardOps, arg);
        return refineOverflowOptions(options), res;
    }
    function toPlainDateSlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg) || {};
            switch(slots.branding){
                case PlainDateBranding:
                    return refineOverflowOptions(options), slots;
                case PlainDateTimeBranding:
                    return refineOverflowOptions(options), createPlainDateSlots(slots);
                case ZonedDateTimeBranding:
                    return refineOverflowOptions(options), zonedDateTimeToPlainDate(queryNativeTimeZone, slots);
            }
            return ((calendarOps, bag, options, requireFields = [])=>{
                const fields = refineCalendarFields(calendarOps, bag, dateFieldNamesAlpha, requireFields);
                return calendarOps.dateFromFields(fields, options);
            })(createNativeStandardOps(getCalendarIdFromBag(arg)), arg, options);
        }
        const res = parsePlainDate(arg);
        return refineOverflowOptions(options), res;
    }
    function toZonedDateTimeSlots(arg, options) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg);
            if (slots && slots.branding === ZonedDateTimeBranding) return refineZonedFieldOptions(options), slots;
            const calendarId = getCalendarIdFromBag(arg);
            return ((refineTimeZoneString, getTimeZoneOps, calendarOps, calendarId, bag, options)=>{
                const fields = refineCalendarFields(calendarOps, bag, dateFieldNamesAlpha, timeZoneFieldNames, timeAndZoneFieldNames), timeZoneId = refineTimeZoneString(fields.timeZone), [overflow, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options), isoDateFields = calendarOps.dateFromFields(fields, fabricateOverflowOptions(overflow)), isoTimeFields = refineTimeBag(fields, overflow);
                return createZonedDateTimeSlots(getMatchingInstantFor(getTimeZoneOps(timeZoneId), {
                    ...isoDateFields,
                    ...isoTimeFields
                }, void 0 !== fields.offset ? parseOffsetNano(fields.offset) : void 0, offsetDisambig, epochDisambig), timeZoneId, calendarId);
            })(refineTimeZoneArg, queryNativeTimeZone, createNativeStandardOps(calendarId), calendarId, arg, options);
        }
        return ((s, options)=>{
            const organized = parseDateTimeLike(requireString(s));
            if (!organized || !organized.timeZone) throw new RangeError(failedParse(s));
            const { offset: offset } = organized, offsetNano = offset ? parseOffsetNano(offset) : void 0, [, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options);
            return finalizeZonedDateTime(organized, offsetNano, offsetDisambig, epochDisambig);
        })(arg, options);
    }
    function adaptDateMethods(methods) {
        return mapProps((method)=>(slots)=>method(slotsToIso(slots)), methods);
    }
    function slotsToIso(slots) {
        return zonedEpochSlotsToIso(slots, queryNativeTimeZone);
    }
    function toInstantSlots(arg) {
        if (isObjectLike(arg)) {
            const slots = getSlots(arg);
            if (slots) switch(slots.branding){
                case InstantBranding:
                    return slots;
                case ZonedDateTimeBranding:
                    return createInstantSlots(slots.epochNanoseconds);
            }
        }
        return ((s)=>{
            const organized = parseDateTimeLike(s = toStringViaPrimitive(s));
            if (!organized) throw new RangeError(failedParse(s));
            let offsetNano;
            if (organized.hasZ) offsetNano = 0;
            else {
                if (!organized.offset) throw new RangeError(failedParse(s));
                offsetNano = parseOffsetNano(organized.offset);
            }
            return organized.timeZone && parseOffsetNanoMaybe(organized.timeZone, 1), createInstantSlots(isoToEpochNanoWithOffset(checkIsoDateTimeFields(organized), offsetNano));
        })(arg);
    }
    function createFormatMethod(methodName) {
        return Object.defineProperties(function(...formattables) {
            const prepFormat = internalsMap.get(this), [format, ...rawFormattables] = prepFormat(methodName.includes("Range"), ...formattables);
            return format[methodName](...rawFormattables);
        }, createNameDescriptors(methodName));
    }
    function createProxiedMethod(methodName) {
        return Object.defineProperties(function(...args) {
            return internalsMap.get(this).rawFormat[methodName](...args);
        }, createNameDescriptors(methodName));
    }
    function createFormatPrepperForBranding(branding) {
        const config = classFormatConfigs[branding];
        if (!config) throw new TypeError(invalidFormatType(branding));
        return createFormatPrepper(config, memoize(createFormatForPrep), 1);
    }
    function getCurrentIsoDateTime(timeZoneOps) {
        const epochNano = getCurrentEpochNano();
        return epochNanoToIso(epochNano, timeZoneOps.getOffsetNanosecondsFor(epochNano));
    }
    function getCurrentEpochNano() {
        return numberToBigNano(Date.now(), nanoInMilli);
    }
    function getCurrentTimeZoneId() {
        return currentTimeZoneId || (currentTimeZoneId = (new RawDateTimeFormat).resolvedOptions().timeZone);
    }
    const expectedInteger = (entityName, num)=>`Non-integer ${entityName}: ${num}`, expectedPositive = (entityName, num)=>`Non-positive ${entityName}: ${num}`, expectedFinite = (entityName, num)=>`Non-finite ${entityName}: ${num}`, forbiddenBigIntToNumber = (entityName)=>`Cannot convert bigint to ${entityName}`, invalidBigInt = (arg)=>`Invalid bigint: ${arg}`, forbiddenSymbolToString = "Cannot convert Symbol to string", invalidObject = "Invalid object", numberOutOfRange = (entityName, val, min, max, choices)=>choices ? numberOutOfRange(entityName, choices[val], choices[min], choices[max]) : invalidEntity(entityName, val) + `; must be between ${min}-${max}`, invalidEntity = (fieldName, val)=>`Invalid ${fieldName}: ${val}`, missingField = (fieldName)=>`Missing ${fieldName}`, forbiddenField = (fieldName)=>`Invalid field ${fieldName}`, duplicateFields = (fieldName)=>`Duplicate field ${fieldName}`, noValidFields = (validFields)=>"No valid fields: " + validFields.join(), invalidChoice = (fieldName, val, choiceMap)=>invalidEntity(fieldName, val) + "; must be " + Object.keys(choiceMap).join(), forbiddenEraParts = "Forbidden era/eraYear", mismatchingEraParts = "Mismatching era/eraYear", mismatchingYearAndEra = "Mismatching year/eraYear", invalidEra = (era)=>`Invalid era: ${era}`, missingYear = (allowEra)=>"Missing year" + (allowEra ? "/era/eraYear" : ""), invalidMonthCode = (monthCode)=>`Invalid monthCode: ${monthCode}`, mismatchingMonthAndCode = "Mismatching month/monthCode", missingMonth = "Missing month/monthCode", invalidLeapMonth = "Invalid leap month", invalidProtocolResults = "Invalid protocol results", invalidCalendar = (calendarId)=>invalidEntity("Calendar", calendarId), mismatchingCalendars = "Mismatching Calendars", invalidTimeZone = (calendarId)=>invalidEntity("TimeZone", calendarId), mismatchingTimeZones = "Mismatching TimeZones", forbiddenIcuTimeZone = "Forbidden ICU TimeZone", outOfBoundsOffset = "Out-of-bounds offset", outOfBoundsDstGap = "Out-of-bounds TimeZone gap", invalidOffsetForTimeZone = "Invalid TimeZone offset", ambigOffset = "Ambiguous offset", outOfBoundsDate = "Out-of-bounds date", outOfBoundsDuration = "Out-of-bounds duration", forbiddenDurationSigns = "Cannot mix duration signs", invalidLargeUnits = "Cannot use large units", flippedSmallestLargestUnit = "smallestUnit > largestUnit", failedParse = (s)=>`Cannot parse: ${s}`, invalidSubstring = (substring)=>`Invalid substring: ${substring}`, invalidFormatType = (branding)=>`Cannot format ${branding}`, forbiddenFormatTimeZone = "Cannot specify TimeZone", mapPropNamesToIndex = bindArgs(mapPropNames, (_propVal, i)=>i), mapPropNamesToConstant = bindArgs(mapPropNames, (_propVal, _i, constant)=>constant), padNumber2 = bindArgs(padNumber, 2), unitNameMap = {
        nanosecond: 0,
        microsecond: 1,
        millisecond: 2,
        second: 3,
        minute: 4,
        hour: 5,
        day: 6,
        week: 7,
        month: 8,
        year: 9
    }, unitNamesAsc = Object.keys(unitNameMap), milliInDay = 864e5, milliInSec = 1e3, nanoInMicro = 1e3, nanoInMilli = 1e6, nanoInSec = 1e9, nanoInMinute = 6e10, nanoInHour = 36e11, nanoInUtcDay = 864e11, unitNanoMap = [
        1,
        nanoInMicro,
        nanoInMilli,
        nanoInSec,
        nanoInMinute,
        nanoInHour,
        nanoInUtcDay
    ], requireString = bindArgs(requireType, "string"), requireBoolean = bindArgs(requireType, "boolean"), requireNumber = bindArgs(requireType, "number"), durationFieldNamesAsc = unitNamesAsc.map((unitName)=>unitName + "s"), durationFieldNamesAlpha = sortStrings(durationFieldNamesAsc), durationTimeFieldNamesAsc = durationFieldNamesAsc.slice(0, 6), durationDateFieldNamesAsc = durationFieldNamesAsc.slice(6), durationCalendarFieldNamesAsc = durationDateFieldNamesAsc.slice(1), durationFieldIndexes = mapPropNamesToIndex(durationFieldNamesAsc), durationFieldDefaults = mapPropNamesToConstant(durationFieldNamesAsc, 0), durationTimeFieldDefaults = mapPropNamesToConstant(durationTimeFieldNamesAsc, 0), clearDurationFields = bindArgs(zeroOutProps, durationFieldNamesAsc), timeFieldNamesAsc = unitNamesAsc.slice(0, 6), timeFieldNamesAlpha = sortStrings(timeFieldNamesAsc), timeZoneFieldNames = [
        "timeZone"
    ], timeAndOffsetFieldNames = [
        ...timeFieldNamesAsc,
        "offset"
    ], timeAndZoneFieldNames = [
        ...timeAndOffsetFieldNames,
        ...timeZoneFieldNames
    ], eraYearFieldNames = [
        "era",
        "eraYear"
    ], allYearFieldNames = [
        ...eraYearFieldNames,
        "year"
    ], yearFieldNames = [
        "year"
    ], monthCodeFieldNames = [
        "monthCode"
    ], monthFieldNames = [
        "month",
        ...monthCodeFieldNames
    ], dayFieldNames = [
        "day"
    ], yearMonthFieldNames = [
        ...monthFieldNames,
        ...yearFieldNames
    ], yearMonthCodeFieldNames = [
        ...monthCodeFieldNames,
        ...yearFieldNames
    ], dateFieldNamesAlpha = [
        ...dayFieldNames,
        ...yearMonthFieldNames
    ], monthDayFieldNames = [
        ...dayFieldNames,
        ...monthFieldNames
    ], monthCodeDayFieldNames = [
        ...dayFieldNames,
        ...monthCodeFieldNames
    ], timeFieldDefaults = mapPropNamesToConstant(timeFieldNamesAsc, 0), isoCalendarId = "iso8601", gregoryCalendarId = "gregory", eraOriginsByCalendarId = {
        [gregoryCalendarId]: {
            "gregory-inverse": -1,
            gregory: 0
        },
        japanese: {
            "japanese-inverse": -1,
            japanese: 0,
            meiji: 1867,
            taisho: 1911,
            showa: 1925,
            heisei: 1988,
            reiwa: 2018
        },
        ethiopic: {
            ethioaa: 0,
            ethiopic: 5500
        },
        coptic: {
            "coptic-inverse": -1,
            coptic: 0
        },
        roc: {
            "roc-inverse": -1,
            roc: 0
        },
        buddhist: {
            be: 0
        },
        islamic: {
            ah: 0
        },
        indian: {
            saka: 0
        },
        persian: {
            ap: 0
        }
    }, eraRemapsByCalendarId = {
        [gregoryCalendarId]: {
            bce: "gregory-inverse",
            ce: "gregory"
        },
        japanese: {
            bce: "japanese-inverse",
            ce: "japanese"
        },
        ethiopic: {
            era0: "ethioaa",
            era1: "ethiopic"
        },
        coptic: {
            era0: "coptic-inverse",
            era1: "coptic"
        },
        roc: {
            broc: "roc-inverse",
            minguo: "roc"
        }
    }, leapMonthMetas = {
        chinese: 13,
        dangi: 13,
        hebrew: -6
    }, isoTimeFieldNamesAsc = [
        "isoNanosecond",
        "isoMicrosecond",
        "isoMillisecond",
        "isoSecond",
        "isoMinute",
        "isoHour"
    ], isoDateFieldNamesAsc = [
        "isoDay",
        "isoMonth",
        "isoYear"
    ], isoDateTimeFieldNamesAsc = [
        ...isoTimeFieldNamesAsc,
        ...isoDateFieldNamesAsc
    ], isoDateFieldNamesAlpha = sortStrings(isoDateFieldNamesAsc), isoTimeFieldNamesAlpha = sortStrings(isoTimeFieldNamesAsc), isoDateTimeFieldNamesAlpha = sortStrings(isoDateTimeFieldNamesAsc), isoTimeFieldDefaults = mapPropNamesToConstant(isoTimeFieldNamesAlpha, 0), clearIsoFields = bindArgs(zeroOutProps, isoDateTimeFieldNamesAsc), maxMilli = 1e8 * milliInDay, epochNanoMax = [
        1e8,
        0
    ], epochNanoMin = [
        -100000000,
        0
    ], isoYearMax = 275760, isoYearMin = -271821, RawDateTimeFormat = Intl.DateTimeFormat, isoEpochOriginYear = 1970, isoEpochFirstLeapYear = 1972, isoMonthsInYear = 12, primaryJapaneseEraMilli = isoArgsToEpochMilli(1868, 9, 8), queryJapaneseEraParts = memoize((isoFields)=>{
        const epochMilli = isoToEpochMilli(isoFields);
        if (epochMilli < primaryJapaneseEraMilli) {
            const { isoYear: isoYear } = isoFields;
            return isoYear < 1 ? [
                "japanese-inverse",
                1 - isoYear
            ] : [
                "japanese",
                isoYear
            ];
        }
        const intlParts = hashIntlFormatParts(queryCalendarIntlFormat("japanese"), epochMilli), { era: era, eraYear: eraYear } = parseIntlYear(intlParts, "japanese");
        return [
            era,
            eraYear
        ];
    }, WeakMap), utcTimeZoneId = "UTC", periodDur = 5184e3, minPossibleTransition = isoArgsToEpochSec(1847), maxPossibleTransition = isoArgsToEpochSec((new Date).getUTCFullYear() + 10), queryIntlCalendar = memoize((calendarId)=>{
        function epochMilliToIntlFields(epochMilli) {
            return ((intlParts, calendarIdBase)=>({
                    ...parseIntlYear(intlParts, calendarIdBase),
                    monthString: intlParts.month,
                    day: parseInt(intlParts.day)
                }))(hashIntlFormatParts(intlFormat, epochMilli), calendarIdBase);
        }
        const intlFormat = queryCalendarIntlFormat(calendarId), calendarIdBase = computeCalendarIdBase(calendarId);
        return {
            id: calendarId,
            queryFields: createIntlFieldCache(epochMilliToIntlFields),
            queryYearData: createIntlYearDataCache(epochMilliToIntlFields)
        };
    }), queryCalendarIntlFormat = memoize((id)=>new RawDateTimeFormat("en-GB", {
            calendar: id,
            timeZone: utcTimeZoneId,
            era: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
        })), monthCodeRegExp = /^M(\d{2})(L?)$/, smallestUnitStr = "smallestUnit", roundingIncName = "roundingIncrement", subsecDigitsName = "fractionalSecondDigits", overflowMap = {
        constrain: 0,
        reject: 1
    }, overflowMapNames = Object.keys(overflowMap), directionMap = {
        previous: -1,
        next: 1
    }, refineSmallestUnit = bindArgs(refineUnitOption, smallestUnitStr), refineLargestUnit = bindArgs(refineUnitOption, "largestUnit"), refineTotalUnit = bindArgs(refineUnitOption, "unit"), refineOverflow = bindArgs(refineChoiceOption, "overflow", overflowMap), refineEpochDisambig = bindArgs(refineChoiceOption, "disambiguation", {
        compatible: 0,
        reject: 1,
        earlier: 2,
        later: 3
    }), refineOffsetDisambig = bindArgs(refineChoiceOption, "offset", {
        reject: 0,
        use: 1,
        prefer: 2,
        ignore: 3
    }), refineCalendarDisplay = bindArgs(refineChoiceOption, "calendarName", {
        auto: 0,
        never: 1,
        critical: 2,
        always: 3
    }), refineTimeZoneDisplay = bindArgs(refineChoiceOption, "timeZoneName", {
        auto: 0,
        never: 1,
        critical: 2
    }), refineOffsetDisplay = bindArgs(refineChoiceOption, "offset", {
        auto: 0,
        never: 1
    }), refineRoundingMode = bindArgs(refineChoiceOption, "roundingMode", {
        floor: 0,
        halfFloor: 1,
        ceil: 2,
        halfCeil: 3,
        trunc: 4,
        halfTrunc: 5,
        expand: 6,
        halfExpand: 7,
        halfEven: 8
    }), PlainYearMonthBranding = "PlainYearMonth", PlainMonthDayBranding = "PlainMonthDay", PlainDateBranding = "PlainDate", PlainDateTimeBranding = "PlainDateTime", PlainTimeBranding = "PlainTime", ZonedDateTimeBranding = "ZonedDateTime", InstantBranding = "Instant", DurationBranding = "Duration", roundingModeFuncs = [
        Math.floor,
        (num)=>hasHalf(num) ? Math.floor(num) : Math.round(num),
        Math.ceil,
        (num)=>hasHalf(num) ? Math.ceil(num) : Math.round(num),
        Math.trunc,
        (num)=>hasHalf(num) ? Math.trunc(num) || 0 : Math.round(num),
        (num)=>num < 0 ? Math.floor(num) : Math.ceil(num),
        (num)=>Math.sign(num) * Math.round(Math.abs(num)) || 0,
        (num)=>hasHalf(num) ? (num = Math.trunc(num) || 0) + num % 2 : Math.round(num)
    ], trailingZerosRE = /0+$/, zonedEpochSlotsToIso = memoize((slots, getTimeZoneOps)=>{
        const { epochNanoseconds: epochNanoseconds } = slots, offsetNanoseconds = (getTimeZoneOps.getOffsetNanosecondsFor ? getTimeZoneOps : getTimeZoneOps(slots.timeZone)).getOffsetNanosecondsFor(epochNanoseconds), isoDateTimeFields = epochNanoToIso(epochNanoseconds, offsetNanoseconds);
        return {
            calendar: slots.calendar,
            ...isoDateTimeFields,
            offsetNanoseconds: offsetNanoseconds
        };
    }, WeakMap), maxCalendarUnit = 2 ** 32 - 1, queryNativeTimeZone = memoize((timeZoneId)=>{
        const essence = getTimeZoneEssence(timeZoneId);
        return "object" == typeof essence ? new IntlTimeZone(essence) : new FixedTimeZone(essence || 0);
    });
    class FixedTimeZone {
        constructor(offsetNano){
            this.offsetNano = offsetNano;
        }
        getOffsetNanosecondsFor() {
            return this.offsetNano;
        }
        getPossibleInstantsFor(isoDateTimeFields) {
            return ((isoFields)=>{
                const bigNano = isoToEpochNano({
                    ...isoFields,
                    ...isoTimeFieldDefaults
                });
                if (!bigNano || Math.abs(bigNano[0]) > 1e8) throw new RangeError(outOfBoundsDate);
            })(isoDateTimeFields), [
                isoToEpochNanoWithOffset(isoDateTimeFields, this.offsetNano)
            ];
        }
        getTransition() {}
    }
    class IntlTimeZone {
        constructor(format){
            this.tzStore = ((computeOffsetSec)=>{
                function getOffsetSec(epochSec) {
                    const clampedEpochSec = clampNumber(epochSec, minTransition, maxTransition), [startEpochSec, endEpochSec] = computePeriod(clampedEpochSec), startOffsetSec = getSample(startEpochSec), endOffsetSec = getSample(endEpochSec);
                    return startOffsetSec === endOffsetSec ? startOffsetSec : pinch(getSplit(startEpochSec, endEpochSec), startOffsetSec, endOffsetSec, epochSec);
                }
                function pinch(split, startOffsetSec, endOffsetSec, forEpochSec) {
                    let offsetSec, splitDurSec;
                    for(; (void 0 === forEpochSec || void 0 === (offsetSec = forEpochSec < split[0] ? startOffsetSec : forEpochSec >= split[1] ? endOffsetSec : void 0)) && (splitDurSec = split[1] - split[0]);){
                        const middleEpochSec = split[0] + Math.floor(splitDurSec / 2);
                        computeOffsetSec(middleEpochSec) === endOffsetSec ? split[1] = middleEpochSec : split[0] = middleEpochSec + 1;
                    }
                    return offsetSec;
                }
                const getSample = memoize(computeOffsetSec), getSplit = memoize(createSplitTuple);
                let minTransition = minPossibleTransition, maxTransition = maxPossibleTransition;
                return {
                    getPossibleEpochSec (zonedEpochSec) {
                        const wideOffsetSec0 = getOffsetSec(zonedEpochSec - 86400), wideOffsetSec1 = getOffsetSec(zonedEpochSec + 86400), wideUtcEpochSec0 = zonedEpochSec - wideOffsetSec0, wideUtcEpochSec1 = zonedEpochSec - wideOffsetSec1;
                        if (wideOffsetSec0 === wideOffsetSec1) return [
                            wideUtcEpochSec0
                        ];
                        const narrowOffsetSec0 = getOffsetSec(wideUtcEpochSec0);
                        return narrowOffsetSec0 === getOffsetSec(wideUtcEpochSec1) ? [
                            zonedEpochSec - narrowOffsetSec0
                        ] : wideOffsetSec0 > wideOffsetSec1 ? [
                            wideUtcEpochSec0,
                            wideUtcEpochSec1
                        ] : [];
                    },
                    getOffsetSec: getOffsetSec,
                    getTransition (epochSec, direction) {
                        const clampedEpochSec = clampNumber(epochSec, minTransition, maxTransition);
                        let [startEpochSec, endEpochSec] = computePeriod(clampedEpochSec);
                        const inc = periodDur * direction, inBounds = direction < 0 ? ()=>endEpochSec > minTransition || (minTransition = clampedEpochSec, 0) : ()=>startEpochSec < maxTransition || (maxTransition = clampedEpochSec, 0);
                        for(; inBounds();){
                            const startOffsetSec = getSample(startEpochSec), endOffsetSec = getSample(endEpochSec);
                            if (startOffsetSec !== endOffsetSec) {
                                const split = getSplit(startEpochSec, endEpochSec);
                                pinch(split, startOffsetSec, endOffsetSec);
                                const transitionEpochSec = split[0];
                                if ((compareNumbers(transitionEpochSec, epochSec) || 1) === direction) return transitionEpochSec;
                            }
                            startEpochSec += inc, endEpochSec += inc;
                        }
                    }
                };
            })(((format)=>(epochSec)=>{
                    const intlParts = hashIntlFormatParts(format, epochSec * milliInSec);
                    return isoArgsToEpochSec(parseIntlPartsYear(intlParts), parseInt(intlParts.month), parseInt(intlParts.day), parseInt(intlParts.hour), parseInt(intlParts.minute), parseInt(intlParts.second)) - epochSec;
                })(format));
        }
        getOffsetNanosecondsFor(epochNano) {
            return this.tzStore.getOffsetSec(((epochNano)=>epochNanoToSecMod(epochNano)[0])(epochNano)) * nanoInSec;
        }
        getPossibleInstantsFor(isoFields) {
            const [zonedEpochSec, subsecNano] = [
                isoArgsToEpochSec((isoDateTimeFields = isoFields).isoYear, isoDateTimeFields.isoMonth, isoDateTimeFields.isoDay, isoDateTimeFields.isoHour, isoDateTimeFields.isoMinute, isoDateTimeFields.isoSecond),
                isoDateTimeFields.isoMillisecond * nanoInMilli + isoDateTimeFields.isoMicrosecond * nanoInMicro + isoDateTimeFields.isoNanosecond
            ];
            var isoDateTimeFields;
            return this.tzStore.getPossibleEpochSec(zonedEpochSec).map((epochSec)=>checkEpochNanoInBounds(moveBigNano(numberToBigNano(epochSec, nanoInSec), subsecNano)));
        }
        getTransition(epochNano, direction) {
            const [epochSec, subsecNano] = epochNanoToSecMod(epochNano), resEpochSec = this.tzStore.getTransition(epochSec + (direction > 0 || subsecNano ? 1 : 0), direction);
            if (void 0 !== resEpochSec) return numberToBigNano(resEpochSec, nanoInSec);
        }
    }
    const timeRegExpStr = "(\\d{2})(?::?(\\d{2})(?::?(\\d{2})(?:[.,](\\d{1,9}))?)?)?", offsetRegExpStr = "([+-])" + timeRegExpStr, dateTimeRegExpStr = "(?:(?:([+-])(\\d{6}))|(\\d{4}))-?(\\d{2})-?(\\d{2})(?:[T ]" + timeRegExpStr + "(Z|" + offsetRegExpStr + ")?)?", yearMonthRegExp = createRegExp("(?:(?:([+-])(\\d{6}))|(\\d{4}))-?(\\d{2})((?:\\[(!?)([^\\]]*)\\]){0,9})"), monthDayRegExp = createRegExp("(?:--)?(\\d{2})-?(\\d{2})((?:\\[(!?)([^\\]]*)\\]){0,9})"), dateTimeRegExp = createRegExp(dateTimeRegExpStr + "((?:\\[(!?)([^\\]]*)\\]){0,9})"), timeRegExp = createRegExp("T?" + timeRegExpStr + "(?:" + offsetRegExpStr + ")?((?:\\[(!?)([^\\]]*)\\]){0,9})"), offsetRegExp = createRegExp(offsetRegExpStr), annotationRegExp = new RegExp("\\[(!?)([^\\]]*)\\]", "g"), durationRegExp = createRegExp("([+-])?P(\\d+Y)?(\\d+M)?(\\d+W)?(\\d+D)?(?:T(?:(\\d+)(?:[.,](\\d{1,9}))?H)?(?:(\\d+)(?:[.,](\\d{1,9}))?M)?(?:(\\d+)(?:[.,](\\d{1,9}))?S)?)?"), queryTimeZoneIntlFormat = memoize((id)=>new RawDateTimeFormat("en-GB", {
            timeZone: id,
            era: "short",
            year: "numeric",
            month: "numeric",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
            second: "numeric"
        })), icuRegExp = /^(AC|AE|AG|AR|AS|BE|BS|CA|CN|CS|CT|EA|EC|IE|IS|JS|MI|NE|NS|PL|PN|PR|PS|SS|VS)T$/, badCharactersRegExp = /[^\w\/:+-]+/, nativeStandardBase = {
        dateAdd (isoDateFields, durationFields, options) {
            const overflow = refineOverflowOptions(options);
            let epochMilli, { years: years, months: months, weeks: weeks, days: days } = durationFields;
            if (days += durationFieldsToBigNano(durationFields, 5)[0], years || months) epochMilli = ((moveOps, isoDateFields, years, months, overflow)=>{
                let [year, month, day] = moveOps.dateParts(isoDateFields);
                if (years) {
                    const [monthCodeNumber, isLeapMonth] = moveOps.monthCodeParts(year, month);
                    year += years, month = monthCodeNumberToMonth(monthCodeNumber, isLeapMonth, moveOps.leapMonth(year)), month = clampEntity("month", month, 1, moveOps.monthsInYearPart(year), overflow);
                }
                return months && ([year, month] = moveOps.monthAdd(year, month, months)), day = clampEntity("day", day, 1, moveOps.daysInMonthParts(year, month), overflow), moveOps.epochMilli(year, month, day);
            })(this, isoDateFields, years, months, overflow);
            else {
                if (!weeks && !days) return isoDateFields;
                epochMilli = isoToEpochMilli(isoDateFields);
            }
            if (void 0 === epochMilli) throw new RangeError(outOfBoundsDate);
            return epochMilli += (7 * weeks + days) * milliInDay, checkIsoDateInBounds(epochMilliToIso(epochMilli));
        },
        dateUntil (startIsoFields, endIsoFields, largestUnit) {
            if (largestUnit <= 7) {
                let weeks = 0, days = diffDays({
                    ...startIsoFields,
                    ...isoTimeFieldDefaults
                }, {
                    ...endIsoFields,
                    ...isoTimeFieldDefaults
                });
                return 7 === largestUnit && ([weeks, days] = divModTrunc(days, 7)), {
                    ...durationFieldDefaults,
                    weeks: weeks,
                    days: days
                };
            }
            const yearMonthDayStart = this.dateParts(startIsoFields), yearMonthDayEnd = this.dateParts(endIsoFields);
            let [years, months, days] = ((calendarNative, year0, month0, day0, year1, month1, day1)=>{
                let yearDiff = year1 - year0, monthDiff = month1 - month0, dayDiff = day1 - day0;
                if (yearDiff || monthDiff) {
                    const sign = Math.sign(yearDiff || monthDiff);
                    let daysInMonth1 = calendarNative.daysInMonthParts(year1, month1), dayCorrect = 0;
                    if (Math.sign(dayDiff) === -sign) {
                        const origDaysInMonth1 = daysInMonth1;
                        [year1, month1] = calendarNative.monthAdd(year1, month1, -sign), yearDiff = year1 - year0, monthDiff = month1 - month0, daysInMonth1 = calendarNative.daysInMonthParts(year1, month1), dayCorrect = sign < 0 ? -origDaysInMonth1 : daysInMonth1;
                    }
                    if (dayDiff = day1 - Math.min(day0, daysInMonth1) + dayCorrect, yearDiff) {
                        const [monthCodeNumber0, isLeapYear0] = calendarNative.monthCodeParts(year0, month0), [monthCodeNumber1, isLeapYear1] = calendarNative.monthCodeParts(year1, month1);
                        if (monthDiff = monthCodeNumber1 - monthCodeNumber0 || Number(isLeapYear1) - Number(isLeapYear0), Math.sign(monthDiff) === -sign) {
                            const monthCorrect = sign < 0 && -calendarNative.monthsInYearPart(year1);
                            yearDiff = (year1 -= sign) - year0, monthDiff = month1 - monthCodeNumberToMonth(monthCodeNumber0, isLeapYear0, calendarNative.leapMonth(year1)) + (monthCorrect || calendarNative.monthsInYearPart(year1));
                        }
                    }
                }
                return [
                    yearDiff,
                    monthDiff,
                    dayDiff
                ];
            })(this, ...yearMonthDayStart, ...yearMonthDayEnd);
            return 8 === largestUnit && (months += this.monthsInYearSpan(years, yearMonthDayStart[0]), years = 0), {
                ...durationFieldDefaults,
                years: years,
                months: months,
                days: days
            };
        },
        dateFromFields (fields, options) {
            const overflow = refineOverflowOptions(options), year = refineYear(this, fields), month = refineMonth(this, fields, year, overflow), day = refineDay(this, fields, month, year, overflow);
            return createPlainDateSlots(checkIsoDateInBounds(this.isoFields(year, month, day)), this.id || isoCalendarId);
        },
        yearMonthFromFields (fields, options) {
            const overflow = refineOverflowOptions(options), year = refineYear(this, fields), month = refineMonth(this, fields, year, overflow);
            return createPlainYearMonthSlots(checkIsoYearMonthInBounds(this.isoFields(year, month, 1)), this.id || isoCalendarId);
        },
        monthDayFromFields (fields, options) {
            const overflow = refineOverflowOptions(options);
            let day, monthCodeNumber, isLeapMonth, yearMaybe = void 0 !== fields.eraYear || void 0 !== fields.year ? refineYear(this, fields) : void 0;
            const isIso = !this.id;
            if (void 0 === yearMaybe && isIso && (yearMaybe = isoEpochFirstLeapYear), void 0 !== yearMaybe) {
                const month = refineMonth(this, fields, yearMaybe, overflow);
                day = refineDay(this, fields, month, yearMaybe, overflow);
                const leapMonth = this.leapMonth(yearMaybe);
                monthCodeNumber = monthToMonthCodeNumber(month, leapMonth), isLeapMonth = month === leapMonth;
            } else {
                if (void 0 === fields.monthCode) throw new TypeError(missingMonth);
                if ([monthCodeNumber, isLeapMonth] = parseMonthCode(fields.monthCode), this.id && this.id !== gregoryCalendarId && "japanese" !== this.id) {
                    if (this.id && "coptic" === computeCalendarIdBase(this.id) && 0 === overflow) {
                        const maxLengthOfMonthCodeInAnyYear = isLeapMonth || 13 !== monthCodeNumber ? 30 : 6;
                        day = fields.day, day = clampNumber(day, 1, maxLengthOfMonthCodeInAnyYear);
                    } else if (this.id && "chinese" === computeCalendarIdBase(this.id) && 0 === overflow) {
                        const maxLengthOfMonthCodeInAnyYear = !isLeapMonth || 1 !== monthCodeNumber && 9 !== monthCodeNumber && 10 !== monthCodeNumber && 11 !== monthCodeNumber && 12 !== monthCodeNumber ? 30 : 29;
                        day = fields.day, day = clampNumber(day, 1, maxLengthOfMonthCodeInAnyYear);
                    } else day = fields.day;
                } else day = refineDay(this, fields, refineMonth(this, fields, isoEpochFirstLeapYear, overflow), isoEpochFirstLeapYear, overflow);
            }
            const res = this.yearMonthForMonthDay(monthCodeNumber, isLeapMonth, day);
            if (!res) throw new RangeError("Cannot guess year");
            const [finalYear, finalMonth] = res;
            return createPlainMonthDaySlots(checkIsoDateInBounds(this.isoFields(finalYear, finalMonth, day)), this.id || isoCalendarId);
        },
        fields (fieldNames) {
            return getCalendarEraOrigins(this) && fieldNames.includes("year") ? [
                ...fieldNames,
                ...eraYearFieldNames
            ] : fieldNames;
        },
        mergeFields (baseFields, additionalFields) {
            const merged = Object.assign(Object.create(null), baseFields);
            return spliceFields(merged, additionalFields, monthFieldNames), getCalendarEraOrigins(this) && (spliceFields(merged, additionalFields, allYearFieldNames), "japanese" === this.id && spliceFields(merged, additionalFields, monthDayFieldNames, eraYearFieldNames)), merged;
        },
        inLeapYear (isoFields) {
            const [year] = this.dateParts(isoFields);
            return this.inLeapYearPart(year);
        },
        monthsInYear (isoFields) {
            const [year] = this.dateParts(isoFields);
            return this.monthsInYearPart(year);
        },
        daysInMonth (isoFields) {
            const [year, month] = this.dateParts(isoFields);
            return this.daysInMonthParts(year, month);
        },
        daysInYear (isoFields) {
            const [year] = this.dateParts(isoFields);
            return this.daysInYearPart(year);
        },
        dayOfYear: computeNativeDayOfYear,
        era (isoFields) {
            return this.eraParts(isoFields)[0];
        },
        eraYear (isoFields) {
            return this.eraParts(isoFields)[1];
        },
        monthCode (isoFields) {
            const [year, month] = this.dateParts(isoFields), [monthCodeNumber, isLeapMonth] = this.monthCodeParts(year, month);
            return formatMonthCode(monthCodeNumber, isLeapMonth);
        },
        dayOfWeek: computeIsoDayOfWeek,
        daysInWeek () {
            return 7;
        }
    }, isoPartOps = {
        dateParts: computeIsoDateParts,
        eraParts: computeIsoEraParts,
        monthCodeParts: computeIsoMonthCodeParts
    }, isoWeekOps = {
        dayOfYear: computeNativeDayOfYear,
        dateParts: computeIsoDateParts,
        epochMilli: isoArgsToEpochMilli,
        weekOfYear: computeNativeWeekOfYear,
        yearOfWeek: computeNativeYearOfWeek,
        weekParts (isoDateFields) {
            function computeWeekShift(yDayOfWeek) {
                return (7 - yDayOfWeek < minDaysInWeek ? 7 : 0) - yDayOfWeek;
            }
            function computeWeeksInYear(delta) {
                const daysInYear = computeIsoDaysInYear(yearOfWeek + delta), sign = delta || 1, y1WeekShift = computeWeekShift(modFloor(y0DayOfWeek + daysInYear * sign, 7));
                return weeksInYear = (daysInYear + (y1WeekShift - y0WeekShift) * sign) / 7;
            }
            const minDaysInWeek = this.id ? 1 : 4, isoDayOfWeek = computeIsoDayOfWeek(isoDateFields), isoDayOfYear = this.dayOfYear(isoDateFields), dayOfWeek = modFloor(isoDayOfWeek - 1, 7), dayOfYear = isoDayOfYear - 1, y0DayOfWeek = modFloor(dayOfWeek - dayOfYear, 7), y0WeekShift = computeWeekShift(y0DayOfWeek);
            let weeksInYear, weekOfYear = Math.floor((dayOfYear - y0WeekShift) / 7) + 1, yearOfWeek = isoDateFields.isoYear;
            return weekOfYear ? weekOfYear > computeWeeksInYear(0) && (weekOfYear = 1, yearOfWeek++) : (weekOfYear = computeWeeksInYear(-1), yearOfWeek--), [
                weekOfYear,
                yearOfWeek,
                weeksInYear
            ];
        }
    }, isoStandardOps = {
        ...nativeStandardBase,
        ...isoWeekOps,
        dateParts: computeIsoDateParts,
        eraParts: computeIsoEraParts,
        monthCodeParts: computeIsoMonthCodeParts,
        yearMonthForMonthDay (monthCodeNumber, isLeapMonth) {
            if (!isLeapMonth) return [
                isoEpochFirstLeapYear,
                monthCodeNumber
            ];
        },
        inLeapYearPart: computeIsoInLeapYear,
        leapMonth () {},
        monthsInYearPart: computeIsoMonthsInYear,
        monthsInYearSpan: (yearDelta)=>yearDelta * isoMonthsInYear,
        daysInMonthParts: computeIsoDaysInMonth,
        daysInYearPart: computeIsoDaysInYear,
        isoFields (year, month, day) {
            return {
                isoYear: year,
                isoMonth: month,
                isoDay: day
            };
        },
        epochMilli: isoArgsToEpochMilli,
        monthAdd (year, month, monthDelta) {
            return year += divTrunc(monthDelta, isoMonthsInYear), (month += modTrunc(monthDelta, isoMonthsInYear)) < 1 ? (year--, month += isoMonthsInYear) : month > isoMonthsInYear && (year++, month -= isoMonthsInYear), [
                year,
                month
            ];
        },
        year (isoFields) {
            return isoFields.isoYear;
        },
        month (isoFields) {
            return isoFields.isoMonth;
        },
        day: (isoFields)=>isoFields.isoDay
    }, intlPartOps = {
        dateParts: computeIntlDateParts,
        eraParts: computeIntlEraParts,
        monthCodeParts: computeIntlMonthCodeParts
    }, intlWeekOps = {
        dayOfYear: computeNativeDayOfYear,
        dateParts: computeIntlDateParts,
        epochMilli: computeIntlEpochMilli,
        weekOfYear: computeNativeWeekOfYear,
        yearOfWeek: computeNativeYearOfWeek,
        weekParts () {
            return [];
        }
    }, intlStandardOps = {
        ...nativeStandardBase,
        ...intlWeekOps,
        dateParts: computeIntlDateParts,
        eraParts: computeIntlEraParts,
        monthCodeParts: computeIntlMonthCodeParts,
        yearMonthForMonthDay (monthCodeNumber, isLeapMonth, day) {
            const startIsoYear = this.id && "chinese" === computeCalendarIdBase(this.id) ? ((monthCodeNumber, isLeapMonth, day)=>{
                if (isLeapMonth) switch(monthCodeNumber){
                    case 1:
                        return 1651;
                    case 2:
                        return day < 30 ? 1947 : 1765;
                    case 3:
                        return day < 30 ? 1966 : 1955;
                    case 4:
                        return day < 30 ? 1963 : 1944;
                    case 5:
                        return day < 30 ? 1971 : 1952;
                    case 6:
                        return day < 30 ? 1960 : 1941;
                    case 7:
                        return day < 30 ? 1968 : 1938;
                    case 8:
                        return day < 30 ? 1957 : 1718;
                    case 9:
                        return 1832;
                    case 10:
                        return 1870;
                    case 11:
                        return 1814;
                    case 12:
                        return 1890;
                }
                return 1972;
            })(monthCodeNumber, isLeapMonth, day) : isoEpochFirstLeapYear;
            let [startYear, startMonth, startDay] = computeIntlDateParts.call(this, {
                isoYear: startIsoYear,
                isoMonth: isoMonthsInYear,
                isoDay: 31
            });
            const startYearLeapMonth = computeIntlLeapMonth.call(this, startYear), startMonthIsLeap = startMonth === startYearLeapMonth;
            1 === (compareNumbers(monthCodeNumber, monthToMonthCodeNumber(startMonth, startYearLeapMonth)) || compareNumbers(Number(isLeapMonth), Number(startMonthIsLeap)) || compareNumbers(day, startDay)) && startYear--;
            for(let yearMove = 0; yearMove < 100; yearMove++){
                const tryYear = startYear - yearMove, tryLeapMonth = computeIntlLeapMonth.call(this, tryYear), tryMonth = monthCodeNumberToMonth(monthCodeNumber, isLeapMonth, tryLeapMonth);
                if (isLeapMonth === (tryMonth === tryLeapMonth) && day <= computeIntlDaysInMonth.call(this, tryYear, tryMonth)) return [
                    tryYear,
                    tryMonth
                ];
            }
        },
        inLeapYearPart (year) {
            const days = computeIntlDaysInYear.call(this, year);
            return days > computeIntlDaysInYear.call(this, year - 1) && days > computeIntlDaysInYear.call(this, year + 1);
        },
        leapMonth: computeIntlLeapMonth,
        monthsInYearPart: computeIntlMonthsInYear,
        monthsInYearSpan (yearDelta, yearStart) {
            const yearEnd = yearStart + yearDelta, yearSign = Math.sign(yearDelta), yearCorrection = yearSign < 0 ? -1 : 0;
            let months = 0;
            for(let year = yearStart; year !== yearEnd; year += yearSign)months += computeIntlMonthsInYear.call(this, year + yearCorrection);
            return months;
        },
        daysInMonthParts: computeIntlDaysInMonth,
        daysInYearPart: computeIntlDaysInYear,
        isoFields (year, month, day) {
            return epochMilliToIso(computeIntlEpochMilli.call(this, year, month, day));
        },
        epochMilli: computeIntlEpochMilli,
        monthAdd (year, month, monthDelta) {
            if (monthDelta) {
                if (month += monthDelta, !Number.isSafeInteger(month)) throw new RangeError(outOfBoundsDate);
                if (monthDelta < 0) for(; month < 1;)month += computeIntlMonthsInYear.call(this, --year);
                else {
                    let monthsInYear;
                    for(; month > (monthsInYear = computeIntlMonthsInYear.call(this, year));)month -= monthsInYear, year++;
                }
            }
            return [
                year,
                month
            ];
        },
        year (isoFields) {
            return this.queryFields(isoFields).year;
        },
        month (isoFields) {
            const { year: year, monthString: monthString } = this.queryFields(isoFields), { monthStringToIndex: monthStringToIndex } = this.queryYearData(year);
            return monthStringToIndex[monthString] + 1;
        },
        day (isoFields) {
            return this.queryFields(isoFields).day;
        }
    }, createNativePartOps = createNativeOpsCreator(isoPartOps, intlPartOps), createNativeStandardOps = createNativeOpsCreator(isoStandardOps, intlStandardOps), builtinRefiners = {
        era: toStringViaPrimitive,
        eraYear: toInteger,
        year: toInteger,
        month: toPositiveInteger,
        monthCode (monthCode) {
            const s = toStringViaPrimitive(monthCode);
            return parseMonthCode(s), s;
        },
        day: toPositiveInteger,
        ...mapPropNamesToConstant(timeFieldNamesAsc, toInteger),
        ...mapPropNamesToConstant(durationFieldNamesAsc, toStrictInteger),
        offset (offsetString) {
            const s = toStringViaPrimitive(offsetString);
            return parseOffsetNano(s), s;
        }
    }, timeFieldsToIso = bindArgs(remapProps, timeFieldNamesAsc, isoTimeFieldNamesAsc), isoTimeFieldsToCal = bindArgs(remapProps, isoTimeFieldNamesAsc, timeFieldNamesAsc), slotsMap = new WeakMap, getSlots = slotsMap.get.bind(slotsMap), setSlots = slotsMap.set.bind(slotsMap), yearMonthOnlyRefiners = {
        era (input) {
            if (void 0 !== input) return requireString(input);
        },
        eraYear: requireIntegerOrUndefined,
        year: requireInteger,
        month: requirePositiveInteger,
        daysInMonth: requirePositiveInteger,
        daysInYear: requirePositiveInteger,
        inLeapYear: requireBoolean,
        monthsInYear: requirePositiveInteger
    }, monthOnlyRefiners = {
        monthCode: requireString
    }, dayOnlyRefiners = {
        day: requirePositiveInteger
    }, dateOnlyRefiners = {
        dayOfWeek: requirePositiveInteger,
        dayOfYear: requirePositiveInteger,
        weekOfYear (input) {
            if (void 0 !== input) return requirePositiveInteger(input);
        },
        yearOfWeek: requireIntegerOrUndefined,
        daysInWeek: requirePositiveInteger
    }, dateGetters = createCalendarGetters({
        ...yearMonthOnlyRefiners,
        ...monthOnlyRefiners,
        ...dayOnlyRefiners,
        ...dateOnlyRefiners
    }), yearMonthGetters = createCalendarGetters({
        ...yearMonthOnlyRefiners,
        ...monthOnlyRefiners
    }), monthDayGetters = createCalendarGetters({
        ...monthOnlyRefiners,
        ...dayOnlyRefiners
    }), calendarIdGetters = {
        calendarId: (slots)=>slots.calendar
    }, durationGetters = mapPropNames((propName)=>(slots)=>slots[propName], durationFieldNamesAsc.concat("sign")), timeGetters = mapPropNames((_name, i)=>(slots)=>slots[isoTimeFieldNamesAsc[i]], timeFieldNamesAsc), epochGetters = {
        epochMilliseconds: getEpochMilli,
        epochNanoseconds (slots) {
            return ((bigNano, divisorNano = 1)=>{
                const [days, timeNano] = bigNano, whole = Math.floor(timeNano / divisorNano), wholeInDay = nanoInUtcDay / divisorNano;
                return BigInt(days) * BigInt(wholeInDay) + BigInt(whole);
            })(slots.epochNanoseconds);
        }
    }, [Duration, createDuration, getDurationSlots] = createSlotClass(DurationBranding, (years = 0, months = 0, weeks = 0, days = 0, hours = 0, minutes = 0, seconds = 0, milliseconds = 0, microseconds = 0, nanoseconds = 0)=>createDurationSlots(checkDurationUnits(mapProps(toStrictInteger, zipProps(durationFieldNamesAsc, [
            years,
            months,
            weeks,
            days,
            hours,
            minutes,
            seconds,
            milliseconds,
            microseconds,
            nanoseconds
        ])))), {
        ...durationGetters,
        blank (slots) {
            return !slots.sign;
        }
    }, {
        with: (slots, mod)=>createDuration(((slots, fields)=>{
                var initialFields, modFields;
                return createDurationSlots((initialFields = slots, modFields = fields, checkDurationUnits({
                    ...initialFields,
                    ...refineFields(modFields, durationFieldNamesAlpha)
                })));
            })(slots, mod)),
        negated: (slots)=>createDuration(negateDuration(slots)),
        abs: (slots)=>createDuration(((slots)=>-1 === slots.sign ? negateDuration(slots) : slots)(slots)),
        add: (slots, otherArg, options)=>createDuration(addDurations(refinePublicRelativeTo, createNativeStandardOps, queryNativeTimeZone, 0, slots, toDurationSlots(otherArg), options)),
        subtract: (slots, otherArg, options)=>createDuration(addDurations(refinePublicRelativeTo, createNativeStandardOps, queryNativeTimeZone, 1, slots, toDurationSlots(otherArg), options)),
        round: (slots, options)=>createDuration(((refineRelativeTo, getCalendarOps, getTimeZoneOps, slots, options)=>{
                const durationLargestUnit = getMaxDurationUnit(slots), [largestUnit, smallestUnit, roundingInc, roundingMode, relativeToSlots] = ((options, defaultLargestUnit, refineRelativeTo)=>{
                    options = normalizeOptionsOrString(options, smallestUnitStr);
                    let largestUnit = refineLargestUnit(options);
                    const relativeToInternals = refineRelativeTo(options.relativeTo);
                    let roundingInc = parseRoundingIncInteger(options);
                    const roundingMode = refineRoundingMode(options, 7);
                    let smallestUnit = refineSmallestUnit(options);
                    if (void 0 === largestUnit && void 0 === smallestUnit) throw new RangeError("Required smallestUnit or largestUnit");
                    if (null == smallestUnit && (smallestUnit = 0), null == largestUnit && (largestUnit = Math.max(smallestUnit, defaultLargestUnit)), checkLargestSmallestUnit(largestUnit, smallestUnit), roundingInc = refineRoundingInc(roundingInc, smallestUnit, 1), roundingInc > 1 && smallestUnit > 5 && largestUnit !== smallestUnit) throw new RangeError("For calendar units with roundingIncrement > 1, use largestUnit = smallestUnit");
                    return [
                        largestUnit,
                        smallestUnit,
                        roundingInc,
                        roundingMode,
                        relativeToInternals
                    ];
                })(options, durationLargestUnit, refineRelativeTo), maxUnit = Math.max(durationLargestUnit, largestUnit);
                if (!relativeToSlots && maxUnit <= 6) return createDurationSlots(checkDurationUnits(((durationFields, largestUnit, smallestUnit, roundingInc, roundingMode)=>{
                    const roundedBigNano = roundBigNano(durationFieldsToBigNano(durationFields), smallestUnit, roundingInc, roundingMode);
                    return {
                        ...durationFieldDefaults,
                        ...nanoToDurationDayTimeFields(roundedBigNano, largestUnit)
                    };
                })(slots, largestUnit, smallestUnit, roundingInc, roundingMode)));
                if (!isZonedEpochSlots(relativeToSlots) && !slots.sign) return slots;
                if (!relativeToSlots) throw new RangeError("Missing relativeTo");
                const [marker, calendarOps, timeZoneOps] = createMarkerSystem(getCalendarOps, getTimeZoneOps, relativeToSlots), markerToEpochNano = createMarkerToEpochNano(timeZoneOps), moveMarker = createMoveMarker(timeZoneOps), diffMarkers = createDiffMarkers(timeZoneOps), endMarker = moveMarker(calendarOps, marker, slots);
                isZonedEpochSlots(relativeToSlots) || (checkIsoDateTimeInBounds(marker), checkIsoDateTimeInBounds(endMarker));
                let balancedDuration = diffMarkers(calendarOps, marker, endMarker, largestUnit);
                const origSign = slots.sign, balancedSign = computeDurationSign(balancedDuration);
                if (origSign && balancedSign && origSign !== balancedSign) throw new RangeError(invalidProtocolResults);
                return balancedDuration = roundRelativeDuration(balancedDuration, markerToEpochNano(endMarker), largestUnit, smallestUnit, roundingInc, roundingMode, calendarOps, marker, markerToEpochNano, moveMarker), createDurationSlots(balancedDuration);
            })(refinePublicRelativeTo, createNativeStandardOps, queryNativeTimeZone, slots, options)),
        total: (slots, options)=>((refineRelativeTo, getCalendarOps, getTimeZoneOps, slots, options)=>{
                const maxDurationUnit = getMaxDurationUnit(slots), [totalUnit, relativeToSlots] = ((options, refineRelativeTo)=>{
                    const relativeToInternals = refineRelativeTo((options = normalizeOptionsOrString(options, "unit")).relativeTo);
                    let totalUnit = refineTotalUnit(options);
                    return totalUnit = requirePropDefined("unit", totalUnit), [
                        totalUnit,
                        relativeToInternals
                    ];
                })(options, refineRelativeTo), maxUnit = Math.max(totalUnit, maxDurationUnit);
                if (!relativeToSlots && isUniformUnit(maxUnit, relativeToSlots)) return totalDayTimeDuration(slots, totalUnit);
                if (!relativeToSlots) throw new RangeError("Missing relativeTo");
                if (!slots.sign) return 0;
                const [marker, calendarOps, timeZoneOps] = createMarkerSystem(getCalendarOps, getTimeZoneOps, relativeToSlots), markerToEpochNano = createMarkerToEpochNano(timeZoneOps), moveMarker = createMoveMarker(timeZoneOps), diffMarkers = createDiffMarkers(timeZoneOps), endMarker = moveMarker(calendarOps, marker, slots);
                isZonedEpochSlots(relativeToSlots) || (checkIsoDateTimeInBounds(marker), checkIsoDateTimeInBounds(endMarker));
                const balancedDuration = diffMarkers(calendarOps, marker, endMarker, totalUnit);
                return isUniformUnit(totalUnit, relativeToSlots) ? totalDayTimeDuration(balancedDuration, totalUnit) : ((durationFields, endEpochNano, totalUnit, calendarOps, marker, markerToEpochNano, moveMarker)=>{
                    const sign = computeDurationSign(durationFields), [epochNano0, epochNano1] = clampRelativeDuration(calendarOps, clearDurationFields(totalUnit, durationFields), totalUnit, sign, marker, markerToEpochNano, moveMarker), frac = computeEpochNanoFrac(endEpochNano, epochNano0, epochNano1);
                    return durationFields[durationFieldNamesAsc[totalUnit]] + frac * sign;
                })(balancedDuration, markerToEpochNano(endMarker), totalUnit, calendarOps, marker, markerToEpochNano, moveMarker);
            })(refinePublicRelativeTo, createNativeStandardOps, queryNativeTimeZone, slots, options),
        toLocaleString (slots, locales, options) {
            return Intl.DurationFormat ? new Intl.DurationFormat(locales, options).format(this) : formatDurationIso(slots);
        },
        toString: formatDurationIso,
        toJSON: (slots)=>formatDurationIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg)=>createDuration(toDurationSlots(arg)),
        compare: (durationArg0, durationArg1, options)=>((refineRelativeTo, getCalendarOps, getTimeZoneOps, durationSlots0, durationSlots1, options)=>{
                const relativeToSlots = refineRelativeTo(normalizeOptions(options).relativeTo), maxUnit = Math.max(getMaxDurationUnit(durationSlots0), getMaxDurationUnit(durationSlots1));
                if (allPropsEqual(durationFieldNamesAsc, durationSlots0, durationSlots1)) return 0;
                if (isUniformUnit(maxUnit, relativeToSlots)) return compareBigNanos(durationFieldsToBigNano(durationSlots0), durationFieldsToBigNano(durationSlots1));
                if (!relativeToSlots) throw new RangeError("Missing relativeTo");
                const [marker, calendarOps, timeZoneOps] = createMarkerSystem(getCalendarOps, getTimeZoneOps, relativeToSlots), markerToEpochNano = createMarkerToEpochNano(timeZoneOps), moveMarker = createMoveMarker(timeZoneOps);
                return compareBigNanos(markerToEpochNano(moveMarker(calendarOps, marker, durationSlots0)), markerToEpochNano(moveMarker(calendarOps, marker, durationSlots1)));
            })(refinePublicRelativeTo, createNativeStandardOps, queryNativeTimeZone, toDurationSlots(durationArg0), toDurationSlots(durationArg1), options)
    }), timeZoneNameStrs = [
        "timeZoneName"
    ], monthDayFallbacks = {
        month: "numeric",
        day: "numeric"
    }, yearMonthFallbacks = {
        year: "numeric",
        month: "numeric"
    }, dateFallbacks = {
        ...yearMonthFallbacks,
        day: "numeric"
    }, timeFallbacks = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
    }, dateTimeFallbacks = {
        ...dateFallbacks,
        ...timeFallbacks
    }, zonedFallbacks = {
        ...dateTimeFallbacks,
        timeZoneName: "short"
    }, yearMonthFallbackNames = Object.keys(yearMonthFallbacks), monthDayFallbackNames = Object.keys(monthDayFallbacks), dateFallbackNames = Object.keys(dateFallbacks), timeFallbackNames = Object.keys(timeFallbacks), dateStyleNames = [
        "dateStyle"
    ], yearMonthStandardNames = [
        ...yearMonthFallbackNames,
        ...dateStyleNames
    ], monthDayStandardNames = [
        ...monthDayFallbackNames,
        ...dateStyleNames
    ], dateStandardNames = [
        ...dateFallbackNames,
        ...dateStyleNames,
        "weekday"
    ], timeStandardNames = [
        ...timeFallbackNames,
        "dayPeriod",
        "timeStyle",
        "fractionalSecondDigits"
    ], dateTimeStandardNames = [
        ...dateStandardNames,
        ...timeStandardNames
    ], dateExclusions = [
        ...timeZoneNameStrs,
        ...timeStandardNames
    ], timeExclusions = [
        ...timeZoneNameStrs,
        ...dateStandardNames
    ], yearMonthExclusions = [
        ...timeZoneNameStrs,
        "day",
        "weekday",
        ...timeStandardNames
    ], monthDayExclusions = [
        ...timeZoneNameStrs,
        "year",
        "weekday",
        ...timeStandardNames
    ], transformInstantOptions = createOptionsTransformer(dateTimeStandardNames, dateTimeFallbacks), transformZonedOptions = createOptionsTransformer(dateTimeStandardNames, zonedFallbacks), transformDateTimeOptions = createOptionsTransformer(dateTimeStandardNames, dateTimeFallbacks, timeZoneNameStrs), transformDateOptions = createOptionsTransformer(dateStandardNames, dateFallbacks, dateExclusions), transformTimeOptions = createOptionsTransformer(timeStandardNames, timeFallbacks, timeExclusions), transformYearMonthOptions = createOptionsTransformer(yearMonthStandardNames, yearMonthFallbacks, yearMonthExclusions), transformMonthDayOptions = createOptionsTransformer(monthDayStandardNames, monthDayFallbacks, monthDayExclusions), emptyOptions = {}, nonBuggyIsoResolve = new RawDateTimeFormat(void 0, {
        calendar: isoCalendarId
    }).resolvedOptions().calendar === isoCalendarId, instantConfig = [
        transformInstantOptions,
        getEpochMilli
    ], zonedConfig = [
        transformZonedOptions,
        getEpochMilli,
        0,
        (slots0, slots1)=>{
            const timeZoneId = slots0.timeZone;
            if (slots1 && slots1.timeZone !== timeZoneId) throw new RangeError(mismatchingTimeZones);
            return timeZoneId;
        }
    ], dateTimeConfig = [
        transformDateTimeOptions,
        isoToEpochMilli
    ], dateConfig = [
        transformDateOptions,
        isoToEpochMilli
    ], timeConfig = [
        transformTimeOptions,
        (isoFields)=>isoTimeFieldsToNano(isoFields) / nanoInMilli
    ], yearMonthConfig = [
        transformYearMonthOptions,
        isoToEpochMilli,
        nonBuggyIsoResolve
    ], monthDayConfig = [
        transformMonthDayOptions,
        isoToEpochMilli,
        nonBuggyIsoResolve
    ], classFormatConfigs = {
        Instant: instantConfig,
        PlainDateTime: dateTimeConfig,
        PlainDate: dateConfig,
        PlainTime: timeConfig,
        PlainYearMonth: yearMonthConfig,
        PlainMonthDay: monthDayConfig
    }, prepInstantFormat = createFormatPrepper(instantConfig), prepZonedDateTimeFormat = createFormatPrepper(zonedConfig), prepPlainDateTimeFormat = createFormatPrepper(dateTimeConfig), prepPlainDateFormat = createFormatPrepper(dateConfig), prepPlainTimeFormat = createFormatPrepper(timeConfig), prepPlainYearMonthFormat = createFormatPrepper(yearMonthConfig), prepPlainMonthDayFormat = createFormatPrepper(monthDayConfig), [PlainTime, createPlainTime] = createSlotClass(PlainTimeBranding, (isoHour = 0, isoMinute = 0, isoSecond = 0, isoMillisecond = 0, isoMicrosecond = 0, isoNanosecond = 0)=>createPlainTimeSlots(constrainIsoTimeFields(mapProps(toInteger, zipProps(isoTimeFieldNamesAsc, [
            isoHour,
            isoMinute,
            isoSecond,
            isoMillisecond,
            isoMicrosecond,
            isoNanosecond
        ])), 1)), timeGetters, {
        with (_slots, mod, options) {
            return createPlainTime(((initialFields, mod, options)=>createPlainTimeSlots(((initialFields, modFields, options)=>refineTimeBag({
                        ...pluckProps(timeFieldNamesAlpha, initialFields),
                        ...refineFields(modFields, timeFieldNamesAlpha)
                    }, refineOverflowOptions(options)))(initialFields, mod, options)))(this, rejectInvalidBag(mod), options));
        },
        add: (slots, durationArg)=>createPlainTime(movePlainTime(0, slots, toDurationSlots(durationArg))),
        subtract: (slots, durationArg)=>createPlainTime(movePlainTime(1, slots, toDurationSlots(durationArg))),
        until: (slots, otherArg, options)=>createDuration(diffPlainTimes(0, slots, toPlainTimeSlots(otherArg), options)),
        since: (slots, otherArg, options)=>createDuration(diffPlainTimes(1, slots, toPlainTimeSlots(otherArg), options)),
        round: (slots, options)=>createPlainTime(((slots, options)=>{
                const [a, b, c] = refineRoundingOptions(options, 5);
                var roundingMode;
                return createPlainTimeSlots((roundingMode = c, roundTimeToNano(slots, computeNanoInc(a, b), roundingMode)[0]));
            })(slots, options)),
        equals (slots, other) {
            return !compareIsoTimeFields(slots, toPlainTimeSlots(other));
        },
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepPlainTimeFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: formatPlainTimeIso,
        toJSON: (slots)=>formatPlainTimeIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg, options)=>createPlainTime(toPlainTimeSlots(arg, options)),
        compare: (arg0, arg1)=>compareIsoTimeFields(toPlainTimeSlots(arg0), toPlainTimeSlots(arg1))
    }), [PlainDateTime, createPlainDateTime] = createSlotClass(PlainDateTimeBranding, bindArgs((refineCalendarArg, isoYear, isoMonth, isoDay, isoHour = 0, isoMinute = 0, isoSecond = 0, isoMillisecond = 0, isoMicrosecond = 0, isoNanosecond = 0, calendarArg = isoCalendarId)=>createPlainDateTimeSlots(checkIsoDateTimeInBounds(checkIsoDateTimeFields(mapProps(toInteger, zipProps(isoDateTimeFieldNamesAsc, [
            isoYear,
            isoMonth,
            isoDay,
            isoHour,
            isoMinute,
            isoSecond,
            isoMillisecond,
            isoMicrosecond,
            isoNanosecond
        ])))), refineCalendarArg(calendarArg)), refineCalendarId), {
        ...calendarIdGetters,
        ...dateGetters,
        ...timeGetters
    }, {
        with: (slots, mod, options)=>createPlainDateTime(((getCalendarOps, plainDateTimeSlots, modFields, options)=>{
                const calendarOps = getCalendarOps(plainDateTimeSlots.calendar), validFieldNames = [
                    ...calendarOps.fields(dateFieldNamesAlpha),
                    ...timeFieldNamesAsc
                ].sort(), origFields = {
                    ...computeDateEssentials(slots = plainDateTimeSlots),
                    hour: slots.isoHour,
                    minute: slots.isoMinute,
                    second: slots.isoSecond,
                    millisecond: slots.isoMillisecond,
                    microsecond: slots.isoMicrosecond,
                    nanosecond: slots.isoNanosecond
                };
                var slots;
                const partialFields = refineFields(modFields, validFieldNames), overflow = refineOverflowOptions(options), mergedCalendarFields = calendarOps.mergeFields(origFields, partialFields), mergedAllFields = {
                    ...origFields,
                    ...partialFields
                };
                return createPlainDateTimeSlots(checkIsoDateTimeInBounds({
                    ...calendarOps.dateFromFields(mergedCalendarFields, fabricateOverflowOptions(overflow)),
                    ...constrainIsoTimeFields(timeFieldsToIso(mergedAllFields), overflow)
                }));
            })(createNativeStandardOps, slots, rejectInvalidBag(mod), options)),
        withCalendar: (slots, calendarArg)=>createPlainDateTime(slotsWithCalendarId(slots, refineCalendarArg(calendarArg))),
        withPlainTime: (slots, plainTimeArg)=>createPlainDateTime(((plainDateTimeSlots, plainTimeSlots = isoTimeFieldDefaults)=>createPlainDateTimeSlots(checkIsoDateTimeInBounds({
                    ...plainDateTimeSlots,
                    ...plainTimeSlots
                })))(slots, optionalToPlainTimeFields(plainTimeArg))),
        add: (slots, durationArg, options)=>createPlainDateTime(movePlainDateTime(createNativeStandardOps, 0, slots, toDurationSlots(durationArg), options)),
        subtract: (slots, durationArg, options)=>createPlainDateTime(movePlainDateTime(createNativeStandardOps, 1, slots, toDurationSlots(durationArg), options)),
        until: (slots, otherArg, options)=>createDuration(diffPlainDateTimes(createNativeStandardOps, 0, slots, toPlainDateTimeSlots(otherArg), options)),
        since: (slots, otherArg, options)=>createDuration(diffPlainDateTimes(createNativeStandardOps, 1, slots, toPlainDateTimeSlots(otherArg), options)),
        round: (slots, options)=>createPlainDateTime(((slots, options)=>createPlainDateTimeSlots(roundDateTime(slots, ...refineRoundingOptions(options)), slots.calendar))(slots, options)),
        equals (slots, otherArg) {
            var plainDateTimeSlots0, plainDateTimeSlots1;
            return !compareIsoDateTimeFields(plainDateTimeSlots0 = slots, plainDateTimeSlots1 = toPlainDateTimeSlots(otherArg)) && plainDateTimeSlots0.calendar === plainDateTimeSlots1.calendar;
        },
        toZonedDateTime: (slots, timeZoneArg, options)=>createZonedDateTime(((getTimeZoneOps, plainDateTimeSlots, timeZoneId, options)=>{
                const epochNano = ((getTimeZoneOps, timeZoneId, isoFields, options)=>{
                    const epochDisambig = ((options)=>refineEpochDisambig(normalizeOptions(options)))(options);
                    return getSingleInstantFor(getTimeZoneOps(timeZoneId), isoFields, epochDisambig);
                })(getTimeZoneOps, timeZoneId, plainDateTimeSlots, options);
                return createZonedDateTimeSlots(checkEpochNanoInBounds(epochNano), timeZoneId, plainDateTimeSlots.calendar);
            })(queryNativeTimeZone, slots, refineTimeZoneArg(timeZoneArg), options)),
        toPlainDate: (slots)=>createPlainDate(createPlainDateSlots(slots)),
        toPlainTime: (slots)=>createPlainTime(createPlainTimeSlots(slots)),
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepPlainDateTimeFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: formatPlainDateTimeIso,
        toJSON: (slots)=>formatPlainDateTimeIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg, options)=>createPlainDateTime(toPlainDateTimeSlots(arg, options)),
        compare: (arg0, arg1)=>compareIsoDateTimeFields(toPlainDateTimeSlots(arg0), toPlainDateTimeSlots(arg1))
    }), [PlainMonthDay, createPlainMonthDay, getPlainMonthDaySlots] = createSlotClass(PlainMonthDayBranding, bindArgs((refineCalendarArg, isoMonth, isoDay, calendarArg = isoCalendarId, referenceIsoYear = isoEpochFirstLeapYear)=>{
        const isoMonthInt = toInteger(isoMonth), isoDayInt = toInteger(isoDay), calendarId = refineCalendarArg(calendarArg);
        return createPlainMonthDaySlots(checkIsoDateInBounds(checkIsoDateFields({
            isoYear: toInteger(referenceIsoYear),
            isoMonth: isoMonthInt,
            isoDay: isoDayInt
        })), calendarId);
    }, refineCalendarId), {
        ...calendarIdGetters,
        ...monthDayGetters
    }, {
        with: (slots, mod, options)=>createPlainMonthDay(((getCalendarOps, plainMonthDaySlots, modFields, options)=>{
                const calendarOps = getCalendarOps(plainMonthDaySlots.calendar), validFieldNames = calendarOps.fields(dateFieldNamesAlpha).sort(), origFields = ((slots)=>{
                    const calendarOps = createNativePartOps(slots.calendar), [year, month, day] = calendarOps.dateParts(slots), [monthCodeNumber, isLeapMonth] = calendarOps.monthCodeParts(year, month);
                    return {
                        monthCode: formatMonthCode(monthCodeNumber, isLeapMonth),
                        day: day
                    };
                })(plainMonthDaySlots), partialFields = refineFields(modFields, validFieldNames), mergedFields = calendarOps.mergeFields(origFields, partialFields);
                return calendarOps.monthDayFromFields(mergedFields, options);
            })(createNativeStandardOps, slots, rejectInvalidBag(mod), options)),
        equals (slots, otherArg) {
            var plainMonthDaySlots0, plainMonthDaySlots1;
            return !compareIsoDateFields(plainMonthDaySlots0 = slots, plainMonthDaySlots1 = toPlainMonthDaySlots(otherArg)) && plainMonthDaySlots0.calendar === plainMonthDaySlots1.calendar;
        },
        toPlainDate (slots, bag) {
            return createPlainDate(((getCalendarOps, plainMonthDaySlots, plainMonthDayFields, bag)=>((calendarOps, input, bag)=>convertToIso(calendarOps, input, monthCodeDayFieldNames, requireObjectLike(bag), yearFieldNames))(getCalendarOps(plainMonthDaySlots.calendar), plainMonthDayFields, bag))(createNativeStandardOps, slots, this, bag));
        },
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepPlainMonthDayFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: formatPlainMonthDayIso,
        toJSON: (slots)=>formatPlainMonthDayIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg, options)=>createPlainMonthDay(toPlainMonthDaySlots(arg, options))
    }), [PlainYearMonth, createPlainYearMonth, getPlainYearMonthSlots] = createSlotClass(PlainYearMonthBranding, bindArgs((refineCalendarArg, isoYear, isoMonth, calendarArg = isoCalendarId, referenceIsoDay = 1)=>{
        const isoYearInt = toInteger(isoYear), isoMonthInt = toInteger(isoMonth), calendarId = refineCalendarArg(calendarArg);
        return createPlainYearMonthSlots(checkIsoYearMonthInBounds(checkIsoDateFields({
            isoYear: isoYearInt,
            isoMonth: isoMonthInt,
            isoDay: toInteger(referenceIsoDay)
        })), calendarId);
    }, refineCalendarId), {
        ...calendarIdGetters,
        ...yearMonthGetters
    }, {
        with: (slots, mod, options)=>createPlainYearMonth(((getCalendarOps, plainYearMonthSlots, modFields, options)=>{
                const calendarOps = getCalendarOps(plainYearMonthSlots.calendar), validFieldNames = calendarOps.fields(yearMonthFieldNames).sort(), origFields = ((slots)=>{
                    const calendarOps = createNativePartOps(slots.calendar), [year, month] = calendarOps.dateParts(slots), [monthCodeNumber, isLeapMonth] = calendarOps.monthCodeParts(year, month);
                    return {
                        year: year,
                        monthCode: formatMonthCode(monthCodeNumber, isLeapMonth)
                    };
                })(plainYearMonthSlots), partialFields = refineFields(modFields, validFieldNames), mergedFields = calendarOps.mergeFields(origFields, partialFields);
                return calendarOps.yearMonthFromFields(mergedFields, options);
            })(createNativeStandardOps, slots, rejectInvalidBag(mod), options)),
        add: (slots, durationArg, options)=>createPlainYearMonth(movePlainYearMonth(createNativeStandardOps, 0, slots, toDurationSlots(durationArg), options)),
        subtract: (slots, durationArg, options)=>createPlainYearMonth(movePlainYearMonth(createNativeStandardOps, 1, slots, toDurationSlots(durationArg), options)),
        until: (slots, otherArg, options)=>createDuration(diffPlainYearMonth(createNativeStandardOps, 0, slots, toPlainYearMonthSlots(otherArg), options)),
        since: (slots, otherArg, options)=>createDuration(diffPlainYearMonth(createNativeStandardOps, 1, slots, toPlainYearMonthSlots(otherArg), options)),
        equals (slots, otherArg) {
            var plainYearMonthSlots0, plainYearMonthSlots1;
            return !compareIsoDateFields(plainYearMonthSlots0 = slots, plainYearMonthSlots1 = toPlainYearMonthSlots(otherArg)) && plainYearMonthSlots0.calendar === plainYearMonthSlots1.calendar;
        },
        toPlainDate (slots, bag) {
            return createPlainDate(((getCalendarOps, plainYearMonthSlots, plainYearMonthFields, bag)=>((calendarOps, input, bag)=>convertToIso(calendarOps, input, yearMonthCodeFieldNames, requireObjectLike(bag), dayFieldNames))(getCalendarOps(plainYearMonthSlots.calendar), plainYearMonthFields, bag))(createNativeStandardOps, slots, this, bag));
        },
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepPlainYearMonthFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: formatPlainYearMonthIso,
        toJSON: (slots)=>formatPlainYearMonthIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg, options)=>createPlainYearMonth(toPlainYearMonthSlots(arg, options)),
        compare: (arg0, arg1)=>compareIsoDateFields(toPlainYearMonthSlots(arg0), toPlainYearMonthSlots(arg1))
    }), [PlainDate, createPlainDate, getPlainDateSlots] = createSlotClass(PlainDateBranding, bindArgs((refineCalendarArg, isoYear, isoMonth, isoDay, calendarArg = isoCalendarId)=>createPlainDateSlots(checkIsoDateInBounds(checkIsoDateFields(mapProps(toInteger, {
            isoYear: isoYear,
            isoMonth: isoMonth,
            isoDay: isoDay
        }))), refineCalendarArg(calendarArg)), refineCalendarId), {
        ...calendarIdGetters,
        ...dateGetters
    }, {
        with: (slots, mod, options)=>createPlainDate(((getCalendarOps, plainDateSlots, modFields, options)=>{
                const calendarOps = getCalendarOps(plainDateSlots.calendar), validFieldNames = calendarOps.fields(dateFieldNamesAlpha).sort(), origFields = computeDateEssentials(plainDateSlots), partialFields = refineFields(modFields, validFieldNames), mergedFields = calendarOps.mergeFields(origFields, partialFields);
                return calendarOps.dateFromFields(mergedFields, options);
            })(createNativeStandardOps, slots, rejectInvalidBag(mod), options)),
        withCalendar: (slots, calendarArg)=>createPlainDate(slotsWithCalendarId(slots, refineCalendarArg(calendarArg))),
        add: (slots, durationArg, options)=>createPlainDate(movePlainDate(createNativeStandardOps, 0, slots, toDurationSlots(durationArg), options)),
        subtract: (slots, durationArg, options)=>createPlainDate(movePlainDate(createNativeStandardOps, 1, slots, toDurationSlots(durationArg), options)),
        until: (slots, otherArg, options)=>createDuration(diffPlainDates(createNativeStandardOps, 0, slots, toPlainDateSlots(otherArg), options)),
        since: (slots, otherArg, options)=>createDuration(diffPlainDates(createNativeStandardOps, 1, slots, toPlainDateSlots(otherArg), options)),
        equals (slots, otherArg) {
            var plainDateSlots0, plainDateSlots1;
            return !compareIsoDateFields(plainDateSlots0 = slots, plainDateSlots1 = toPlainDateSlots(otherArg)) && plainDateSlots0.calendar === plainDateSlots1.calendar;
        },
        toZonedDateTime (slots, options) {
            const optionsObj = isObjectLike(options) ? options : {
                timeZone: options
            };
            return createZonedDateTime(((refineTimeZoneString, refinePlainTimeArg, getTimeZoneOps, plainDateSlots, options)=>{
                const timeZoneId = refineTimeZoneString(options.timeZone), plainTimeArg = options.plainTime, isoTimeFields = void 0 !== plainTimeArg ? refinePlainTimeArg(plainTimeArg) : void 0, timeZoneOps = getTimeZoneOps(timeZoneId);
                let epochNano;
                return epochNano = isoTimeFields ? getSingleInstantFor(timeZoneOps, {
                    ...plainDateSlots,
                    ...isoTimeFields
                }) : getStartOfDayInstantFor(timeZoneOps, {
                    ...plainDateSlots,
                    ...isoTimeFieldDefaults
                }), createZonedDateTimeSlots(epochNano, timeZoneId, plainDateSlots.calendar);
            })(refineTimeZoneArg, toPlainTimeSlots, queryNativeTimeZone, slots, optionsObj));
        },
        toPlainDateTime: (slots, plainTimeArg)=>createPlainDateTime(((plainDateSlots, plainTimeFields = isoTimeFieldDefaults)=>createPlainDateTimeSlots(checkIsoDateTimeInBounds({
                    ...plainDateSlots,
                    ...plainTimeFields
                })))(slots, optionalToPlainTimeFields(plainTimeArg))),
        toPlainYearMonth (slots) {
            return createPlainYearMonth((this, ((calendarOps, input)=>{
                const fields = refineCalendarFields(calendarOps, input, yearMonthCodeFieldNames);
                return calendarOps.yearMonthFromFields(fields, void 0);
            })(createNativeStandardOps(slots.calendar), this)));
        },
        toPlainMonthDay (slots) {
            return createPlainMonthDay((this, ((calendarOps, input)=>{
                const fields = refineCalendarFields(calendarOps, input, monthCodeDayFieldNames);
                return calendarOps.monthDayFromFields(fields);
            })(createNativeStandardOps(slots.calendar), this)));
        },
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepPlainDateFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: formatPlainDateIso,
        toJSON: (slots)=>formatPlainDateIso(slots),
        valueOf: neverValueOf
    }, {
        from: (arg, options)=>createPlainDate(toPlainDateSlots(arg, options)),
        compare: (arg0, arg1)=>compareIsoDateFields(toPlainDateSlots(arg0), toPlainDateSlots(arg1))
    }), [ZonedDateTime, createZonedDateTime] = createSlotClass(ZonedDateTimeBranding, bindArgs((refineCalendarArg, refineTimeZoneArg, epochNano, timeZoneArg, calendarArg = isoCalendarId)=>createZonedDateTimeSlots(checkEpochNanoInBounds(bigIntToBigNano(toBigInt(epochNano))), refineTimeZoneArg(timeZoneArg), refineCalendarArg(calendarArg)), refineCalendarId, (id)=>resolveTimeZoneId(requireString(id))), {
        ...epochGetters,
        ...calendarIdGetters,
        ...adaptDateMethods(dateGetters),
        ...adaptDateMethods(timeGetters),
        offset: (slots)=>formatOffsetNano(slotsToIso(slots).offsetNanoseconds),
        offsetNanoseconds: (slots)=>slotsToIso(slots).offsetNanoseconds,
        timeZoneId: (slots)=>slots.timeZone,
        hoursInDay: (slots)=>((getTimeZoneOps, slots)=>{
                const timeZoneOps = getTimeZoneOps(slots.timeZone), isoFields = zonedEpochSlotsToIso(slots, timeZoneOps), [isoFields0, isoFields1] = computeDayInterval(isoFields), hoursExact = bigNanoToNumber(diffBigNanos(getStartOfDayInstantFor(timeZoneOps, isoFields0), getStartOfDayInstantFor(timeZoneOps, isoFields1)), nanoInHour, 1);
                if (hoursExact <= 0) throw new RangeError(invalidProtocolResults);
                return hoursExact;
            })(queryNativeTimeZone, slots)
    }, {
        with: (slots, mod, options)=>createZonedDateTime(((getCalendarOps, getTimeZoneOps, zonedDateTimeSlots, modFields, options)=>{
                const { calendar: calendar, timeZone: timeZone } = zonedDateTimeSlots, calendarOps = getCalendarOps(calendar), timeZoneOps = getTimeZoneOps(timeZone), validFieldNames = [
                    ...calendarOps.fields(dateFieldNamesAlpha),
                    ...timeAndOffsetFieldNames
                ].sort(), origFields = ((slots)=>{
                    const isoFields = zonedEpochSlotsToIso(slots, queryNativeTimeZone), offsetString = formatOffsetNano(isoFields.offsetNanoseconds), calendarOps = createNativePartOps(slots.calendar), [year, month, day] = calendarOps.dateParts(isoFields), [monthCodeNumber, isLeapMonth] = calendarOps.monthCodeParts(year, month), monthCode = formatMonthCode(monthCodeNumber, isLeapMonth);
                    return {
                        ...isoTimeFieldsToCal(isoFields),
                        year: year,
                        monthCode: monthCode,
                        day: day,
                        offset: offsetString
                    };
                })(zonedDateTimeSlots), partialFields = refineFields(modFields, validFieldNames), mergedCalendarFields = calendarOps.mergeFields(origFields, partialFields), mergedAllFields = {
                    ...origFields,
                    ...partialFields
                }, [overflow, offsetDisambig, epochDisambig] = refineZonedFieldOptions(options, 2);
                return createZonedDateTimeSlots(getMatchingInstantFor(timeZoneOps, {
                    ...calendarOps.dateFromFields(mergedCalendarFields, fabricateOverflowOptions(overflow)),
                    ...constrainIsoTimeFields(timeFieldsToIso(mergedAllFields), overflow)
                }, parseOffsetNano(mergedAllFields.offset), offsetDisambig, epochDisambig), timeZone, calendar);
            })(createNativeStandardOps, queryNativeTimeZone, slots, rejectInvalidBag(mod), options)),
        withCalendar: (slots, calendarArg)=>createZonedDateTime(slotsWithCalendarId(slots, refineCalendarArg(calendarArg))),
        withTimeZone: (slots, timeZoneArg)=>createZonedDateTime(((slots, timeZoneId)=>({
                    ...slots,
                    timeZone: timeZoneId
                }))(slots, refineTimeZoneArg(timeZoneArg))),
        withPlainTime: (slots, plainTimeArg)=>createZonedDateTime(((getTimeZoneOps, zonedDateTimeSlots, plainTimeSlots)=>{
                const timeZoneId = zonedDateTimeSlots.timeZone, timeZoneOps = getTimeZoneOps(timeZoneId), isoFields = {
                    ...zonedEpochSlotsToIso(zonedDateTimeSlots, timeZoneOps),
                    ...plainTimeSlots || isoTimeFieldDefaults
                };
                let epochNano;
                return epochNano = plainTimeSlots ? getMatchingInstantFor(timeZoneOps, isoFields, isoFields.offsetNanoseconds, 2) : getStartOfDayInstantFor(timeZoneOps, isoFields), createZonedDateTimeSlots(epochNano, timeZoneId, zonedDateTimeSlots.calendar);
            })(queryNativeTimeZone, slots, optionalToPlainTimeFields(plainTimeArg))),
        add: (slots, durationArg, options)=>createZonedDateTime(moveZonedDateTime(createNativeStandardOps, queryNativeTimeZone, 0, slots, toDurationSlots(durationArg), options)),
        subtract: (slots, durationArg, options)=>createZonedDateTime(moveZonedDateTime(createNativeStandardOps, queryNativeTimeZone, 1, slots, toDurationSlots(durationArg), options)),
        until: (slots, otherArg, options)=>createDuration(createDurationSlots(diffZonedDateTimes(createNativeStandardOps, queryNativeTimeZone, 0, slots, toZonedDateTimeSlots(otherArg), options))),
        since: (slots, otherArg, options)=>createDuration(createDurationSlots(diffZonedDateTimes(createNativeStandardOps, queryNativeTimeZone, 1, slots, toZonedDateTimeSlots(otherArg), options))),
        round: (slots, options)=>createZonedDateTime(((getTimeZoneOps, slots, options)=>{
                let { epochNanoseconds: epochNanoseconds, timeZone: timeZone, calendar: calendar } = slots;
                const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options);
                if (0 === smallestUnit && 1 === roundingInc) return slots;
                const timeZoneOps = getTimeZoneOps(timeZone);
                if (6 === smallestUnit) epochNanoseconds = ((computeInterval, timeZoneOps, slots, roundingMode)=>{
                    const isoSlots = zonedEpochSlotsToIso(slots, timeZoneOps), [isoFields0, isoFields1] = computeInterval(isoSlots), epochNano = slots.epochNanoseconds, epochNano0 = getStartOfDayInstantFor(timeZoneOps, isoFields0), epochNano1 = getStartOfDayInstantFor(timeZoneOps, isoFields1);
                    if (bigNanoOutside(epochNano, epochNano0, epochNano1)) throw new RangeError(invalidProtocolResults);
                    return roundWithMode(computeEpochNanoFrac(epochNano, epochNano0, epochNano1), roundingMode) ? epochNano1 : epochNano0;
                })(computeDayInterval, timeZoneOps, slots, roundingMode);
                else {
                    const offsetNano = timeZoneOps.getOffsetNanosecondsFor(epochNanoseconds);
                    epochNanoseconds = getMatchingInstantFor(timeZoneOps, roundDateTime(epochNanoToIso(epochNanoseconds, offsetNano), smallestUnit, roundingInc, roundingMode), offsetNano, 2, 0, 1);
                }
                return createZonedDateTimeSlots(epochNanoseconds, timeZone, calendar);
            })(queryNativeTimeZone, slots, options)),
        startOfDay: (slots)=>createZonedDateTime(((getTimeZoneOps, slots)=>{
                const { timeZone: timeZone, calendar: calendar } = slots, epochNano1 = ((computeAlignment, timeZoneOps, slots)=>getStartOfDayInstantFor(timeZoneOps, computeAlignment(zonedEpochSlotsToIso(slots, timeZoneOps))))(computeDayFloor, getTimeZoneOps(timeZone), slots);
                return createZonedDateTimeSlots(epochNano1, timeZone, calendar);
            })(queryNativeTimeZone, slots)),
        equals (slots, otherArg) {
            var zonedDateTimeSlots0, zonedDateTimeSlots1;
            return !compareZonedDateTimes(zonedDateTimeSlots0 = slots, zonedDateTimeSlots1 = toZonedDateTimeSlots(otherArg)) && !!isTimeZoneIdsEqual(zonedDateTimeSlots0.timeZone, zonedDateTimeSlots1.timeZone) && zonedDateTimeSlots0.calendar === zonedDateTimeSlots1.calendar;
        },
        toInstant: (slots)=>createInstant(createInstantSlots(slots.epochNanoseconds)),
        toPlainDateTime: (slots)=>createPlainDateTime(zonedDateTimeToPlainDateTime(queryNativeTimeZone, slots)),
        toPlainDate: (slots)=>createPlainDate(zonedDateTimeToPlainDate(queryNativeTimeZone, slots)),
        toPlainTime: (slots)=>createPlainTime(zonedDateTimeToPlainTime(queryNativeTimeZone, slots)),
        toLocaleString (slots, locales, options = {}) {
            const [format, epochMilli] = prepZonedDateTimeFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: (slots, options)=>formatZonedDateTimeIso(queryNativeTimeZone, slots, options),
        toJSON: (slots)=>formatZonedDateTimeIso(queryNativeTimeZone, slots),
        valueOf: neverValueOf,
        getTimeZoneTransition (slots, options) {
            const { timeZone: timeZoneId, epochNanoseconds: epochNano } = slots, direction = ((options)=>{
                const normalizedOptions = normalizeOptionsOrString(options, "direction"), res = refineChoiceOption("direction", directionMap, normalizedOptions, 0);
                if (!res) throw new RangeError(invalidEntity("direction", res));
                return res;
            })(options), newEpochNano = queryNativeTimeZone(timeZoneId).getTransition(epochNano, direction);
            return newEpochNano ? createZonedDateTime({
                ...slots,
                epochNanoseconds: newEpochNano
            }) : null;
        }
    }, {
        from: (arg, options)=>createZonedDateTime(toZonedDateTimeSlots(arg, options)),
        compare: (arg0, arg1)=>compareZonedDateTimes(toZonedDateTimeSlots(arg0), toZonedDateTimeSlots(arg1))
    }), [Instant, createInstant, getInstantSlots] = createSlotClass(InstantBranding, (epochNano)=>createInstantSlots(checkEpochNanoInBounds(bigIntToBigNano(toBigInt(epochNano)))), epochGetters, {
        add: (slots, durationArg)=>createInstant(moveInstant(0, slots, toDurationSlots(durationArg))),
        subtract: (slots, durationArg)=>createInstant(moveInstant(1, slots, toDurationSlots(durationArg))),
        until: (slots, otherArg, options)=>createDuration(diffInstants(0, slots, toInstantSlots(otherArg), options)),
        since: (slots, otherArg, options)=>createDuration(diffInstants(1, slots, toInstantSlots(otherArg), options)),
        round: (slots, options)=>createInstant(((instantSlots, options)=>{
                const [smallestUnit, roundingInc, roundingMode] = refineRoundingOptions(options, 5, 1);
                return createInstantSlots(roundBigNano(instantSlots.epochNanoseconds, smallestUnit, roundingInc, roundingMode, 1));
            })(slots, options)),
        equals (slots, otherArg) {
            return !compareInstants(slots, toInstantSlots(otherArg));
        },
        toZonedDateTimeISO: (slots, timeZoneArg)=>createZonedDateTime(((instantSlots, timeZoneId, calendarId = isoCalendarId)=>createZonedDateTimeSlots(instantSlots.epochNanoseconds, timeZoneId, calendarId))(slots, refineTimeZoneArg(timeZoneArg))),
        toLocaleString (slots, locales, options) {
            const [format, epochMilli] = prepInstantFormat(locales, options, slots);
            return format.format(epochMilli);
        },
        toString: (slots, options)=>formatInstantIso(refineTimeZoneArg, queryNativeTimeZone, slots, options),
        toJSON: (slots)=>formatInstantIso(refineTimeZoneArg, queryNativeTimeZone, slots),
        valueOf: neverValueOf
    }, {
        from: (arg)=>createInstant(toInstantSlots(arg)),
        fromEpochMilliseconds: (epochMilli)=>createInstant(((epochMilli)=>createInstantSlots(checkEpochNanoInBounds(numberToBigNano(toStrictInteger(epochMilli), nanoInMilli))))(epochMilli)),
        fromEpochNanoseconds: (epochNano)=>createInstant(((epochNano)=>createInstantSlots(checkEpochNanoInBounds(bigIntToBigNano(toBigInt(epochNano)))))(epochNano)),
        compare: (a, b)=>compareInstants(toInstantSlots(a), toInstantSlots(b))
    }), DateTimeFormat = function() {
        function DateTimeFormatFunc(locales, options) {
            return new DateTimeFormatNew(locales, options);
        }
        function DateTimeFormatNew(locales, options = Object.create(null)) {
            internalsMap.set(this, ((locales, options)=>{
                const rawFormat = new RawDateTimeFormat(locales, options), resolveOptions = rawFormat.resolvedOptions(), resolvedLocale = resolveOptions.locale, copiedOptions = pluckProps(Object.keys(options), resolveOptions), queryFormatPrepperForBranding = memoize(createFormatPrepperForBranding), prepFormat = (isRange, ...formattables)=>{
                    if (isRange) {
                        if (2 !== formattables.length) throw new TypeError("Mismatching types for formatting");
                        for (const formattable of formattables){
                            if (void 0 === formattable) throw new TypeError("Mismatching types for formatting");
                        }
                    }
                    isRange || void 0 !== formattables[0] || (formattables = []);
                    const formattableEssences = formattables.map((formattable)=>getSlots(formattable) || Number(formattable));
                    let overallBranding, i = 0;
                    for (const formattableEssence of formattableEssences){
                        const slotsBranding = "object" == typeof formattableEssence ? formattableEssence.branding : void 0;
                        if (i++ && slotsBranding !== overallBranding) throw new TypeError("Mismatching types for formatting");
                        overallBranding = slotsBranding;
                    }
                    return overallBranding ? queryFormatPrepperForBranding(overallBranding)(resolvedLocale, copiedOptions, ...formattableEssences) : [
                        rawFormat,
                        ...formattableEssences
                    ];
                };
                return prepFormat.rawFormat = rawFormat, prepFormat;
            })(locales, options));
        }
        const members = RawDateTimeFormat.prototype, memberDescriptors = Object.getOwnPropertyDescriptors(members), classDescriptors = Object.getOwnPropertyDescriptors(RawDateTimeFormat);
        for(const memberName in memberDescriptors){
            const memberDescriptor = memberDescriptors[memberName], formatLikeMethod = memberName.startsWith("format") && createFormatMethod(memberName);
            "function" == typeof memberDescriptor.value ? memberDescriptor.value = "constructor" === memberName ? DateTimeFormatFunc : formatLikeMethod || createProxiedMethod(memberName) : formatLikeMethod && (memberDescriptor.get = function() {
                if (!internalsMap.has(this)) throw new TypeError("Invalid calling context");
                return (...args)=>formatLikeMethod.apply(this, args);
            }, Object.defineProperties(memberDescriptor.get, createNameDescriptors(`get ${memberName}`)));
        }
        return classDescriptors.prototype.value = DateTimeFormatNew.prototype = Object.create({}, memberDescriptors), Object.defineProperties(DateTimeFormatFunc, classDescriptors), DateTimeFormatFunc;
    }(), internalsMap = new WeakMap;
    let currentTimeZoneId;
    const Now = Object.defineProperties({}, {
        ...createStringTagDescriptors("Temporal.Now"),
        ...createPropDescriptors({
            timeZoneId: ()=>getCurrentTimeZoneId(),
            instant: ()=>createInstant(createInstantSlots(getCurrentEpochNano())),
            zonedDateTimeISO: (timeZoneArg = getCurrentTimeZoneId())=>createZonedDateTime(createZonedDateTimeSlots(getCurrentEpochNano(), refineTimeZoneArg(timeZoneArg), isoCalendarId)),
            plainDateTimeISO: (timeZoneArg = getCurrentTimeZoneId())=>createPlainDateTime(createPlainDateTimeSlots(getCurrentIsoDateTime(queryNativeTimeZone(refineTimeZoneArg(timeZoneArg))), isoCalendarId)),
            plainDateISO: (timeZoneArg = getCurrentTimeZoneId())=>createPlainDate(createPlainDateSlots(getCurrentIsoDateTime(queryNativeTimeZone(refineTimeZoneArg(timeZoneArg))), isoCalendarId)),
            plainTimeISO: (timeZoneArg = getCurrentTimeZoneId())=>createPlainTime(createPlainTimeSlots(getCurrentIsoDateTime(queryNativeTimeZone(refineTimeZoneArg(timeZoneArg)))))
        })
    }), Temporal = Object.defineProperties({}, {
        ...createStringTagDescriptors("Temporal"),
        ...createPropDescriptors({
            PlainYearMonth: PlainYearMonth,
            PlainMonthDay: PlainMonthDay,
            PlainDate: PlainDate,
            PlainTime: PlainTime,
            PlainDateTime: PlainDateTime,
            ZonedDateTime: ZonedDateTime,
            Instant: Instant,
            Duration: Duration,
            Now: Now
        })
    });
    Object.defineProperties(globalThis, createPropDescriptors({
        Temporal: Temporal
    })), Object.defineProperties(Intl, createPropDescriptors({
        DateTimeFormat: DateTimeFormat
    })), Object.defineProperties(Date.prototype, createPropDescriptors({
        toTemporalInstant () {
            const epochMilli = Date.prototype.valueOf.call(this);
            return createInstant(createInstantSlots(numberToBigNano(requireNumberIsInteger(epochMilli), nanoInMilli)));
        }
    }));
}();

},{}]},["1aVOA","2R06K"], "2R06K", "parcelRequire2497", {})

//# sourceMappingURL=codespaces-blank.0f77c784.js.map
