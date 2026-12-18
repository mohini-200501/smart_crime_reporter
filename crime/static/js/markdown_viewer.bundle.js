(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/dompurify/dist/purify.es.mjs
  function _OverloadYield(e, d) {
    this.v = e, this.k = d;
  }
  function _arrayLikeToArray(r, a3) {
    (null == a3 || a3 > r.length) && (a3 = r.length);
    for (var e = 0, n = Array(a3); e < a3; e++) n[e] = r[e];
    return n;
  }
  function _iterableToArrayLimit(r, t) {
    var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
    if (null != e) {
      var l, n, i, a3, u = [], o = true, f = false;
      try {
        if (i = (e = e.call(r)).next, 0 === t) {
          if (Object(e) !== e) return;
          o = false;
        } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = true) ;
      } catch (r2) {
        f = true, n = r2;
      } finally {
        try {
          if (!o && null != e.return && (a3 = e.return(), Object(a3) !== a3)) return;
        } finally {
          if (f) throw n;
        }
      }
      return u;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _slicedToArray(r, e) {
    return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _unsupportedIterableToArray(r, a3) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a3);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a3) : void 0;
    }
  }
  function AsyncGenerator(e) {
    var t, n;
    function resume(t2, n2) {
      try {
        var r = e[t2](n2), o = r.value, u = o instanceof _OverloadYield;
        Promise.resolve(u ? o.v : o).then(function(n3) {
          if (u) {
            var i = "return" === t2 && o.k ? t2 : "next";
            if (!o.k || n3.done) return resume(i, n3);
            n3 = e[i](n3).value;
          }
          settle(!!r.done, n3);
        }, function(e2) {
          resume("throw", e2);
        });
      } catch (e2) {
        settle(2, e2);
      }
    }
    function settle(e2, r) {
      2 === e2 ? t.reject(r) : t.resolve({
        value: r,
        done: e2
      }), (t = t.next) ? resume(t.key, t.arg) : n = null;
    }
    this._invoke = function(e2, r) {
      return new Promise(function(o, u) {
        var i = {
          key: e2,
          arg: r,
          resolve: o,
          reject: u,
          next: null
        };
        n ? n = n.next = i : (t = n = i, resume(e2, r));
      });
    }, "function" != typeof e.return && (this.return = void 0);
  }
  function unapply(func) {
    return function(thisArg) {
      for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
      return apply(func, thisArg, args);
    };
  }
  function unconstruct(Func) {
    return function() {
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
      return construct(Func, args);
    };
  }
  function addToSet(set, array) {
    let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
    if (setPrototypeOf) setPrototypeOf(set, null);
    if (!arrayIsArray(array)) return set;
    let l = array.length;
    while (l--) {
      let element = array[l];
      if (typeof element === "string") {
        const lcElement = transformCaseFunc(element);
        if (lcElement !== element) {
          if (!isFrozen(array)) array[l] = lcElement;
          element = lcElement;
        }
      }
      set[element] = true;
    }
    return set;
  }
  function cleanArray(array) {
    for (let index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
    return array;
  }
  function clone(object) {
    const newObject = create(null);
    for (const _ref2 of entries(object)) {
      var _ref3 = _slicedToArray(_ref2, 2);
      const property = _ref3[0];
      const value = _ref3[1];
      if (objectHasOwnProperty(object, property)) {
        if (arrayIsArray(value)) newObject[property] = cleanArray(value);
        else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
        else newObject[property] = value;
      }
    }
    return newObject;
  }
  function cloneSet(set) {
    const newSet = create(null);
    const keys = objectKeys(set);
    let l = keys.length;
    while (l--) newSet[keys[l]] = set[keys[l]];
    return newSet;
  }
  function stringifyValue(value) {
    switch (typeof value) {
      case "string":
        return value;
      case "number":
        return numberToString(value);
      case "boolean":
        return booleanToString(value);
      case "bigint":
        return bigintToString ? bigintToString(value) : "0";
      case "symbol":
        return symbolToString ? symbolToString(value) : "Symbol()";
      case "undefined":
        return objectToString(value);
      case "function":
      case "object": {
        if (value === null) return objectToString(value);
        const valueAsRecord = value;
        const valueToString = lookupGetter(valueAsRecord, "toString");
        if (typeof valueToString === "function") {
          const stringified = valueToString(valueAsRecord);
          return typeof stringified === "string" ? stringified : objectToString(stringified);
        }
        return objectToString(value);
      }
      default:
        return objectToString(value);
    }
  }
  function lookupGetter(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) {
        if (desc.get) return unapply(desc.get);
        if (typeof desc.value === "function") return unapply(desc.value);
      }
      object = getPrototypeOf(object);
    }
    function fallbackValue() {
      return null;
    }
    return fallbackValue;
  }
  function lookupAccessor(object, prop) {
    while (object !== null) {
      const desc = getOwnPropertyDescriptor(object, prop);
      if (desc) return desc.get ? unapply(desc.get) : null;
      object = getPrototypeOf(object);
    }
    return null;
  }
  function isRegex(value) {
    if (!value) return false;
    try {
      regExpTest(value, "");
      return true;
    } catch (_unused) {
      return false;
    }
  }
  function createDOMPurify() {
    let window2 = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
    const DOMPurify = (root) => createDOMPurify(root);
    DOMPurify.version = "3.5.1";
    DOMPurify.removed = [];
    if (!window2 || !window2.document || window2.document.nodeType !== NODE_TYPE.document || !window2.Element) {
      DOMPurify.isSupported = false;
      return DOMPurify;
    }
    let document2 = window2.document;
    const originalDocument = document2;
    const currentScript = originalDocument.currentScript;
    const HTMLTemplateElement = window2.HTMLTemplateElement, Node = window2.Node, Element = window2.Element, NodeFilter = window2.NodeFilter, DOMParser = window2.DOMParser, MutationObserver = window2.MutationObserver, trustedTypes = window2.trustedTypes;
    const ElementPrototype = Element.prototype;
    const remove = lookupGetter(ElementPrototype, "remove");
    const removeChild = lookupGetter(ElementPrototype, "removeChild");
    const removeAttributeNode = lookupGetter(ElementPrototype, "removeAttributeNode");
    const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
    const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
    const getParentNode = lookupGetter(ElementPrototype, "parentNode");
    const getShadowRoot = lookupGetter(ElementPrototype, "shadowRoot");
    const getAttributes = lookupGetter(ElementPrototype, "attributes");
    const getNodeType = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeType") : null;
    const getNodeName = Node && Node.prototype ? lookupGetter(Node.prototype, "nodeName") : null;
    const getOwnerDocument = Node && Node.prototype ? lookupGetter(Node.prototype, "ownerDocument") : null;
    const _readNodeType = function _readNodeType2(node) {
      return getNodeType ? getNodeType(node) : node.nodeType;
    };
    const _readNodeName = function _readNodeName2(node) {
      return getNodeName ? getNodeName(node) : node.nodeName;
    };
    const getNamespaceURI = lookupAccessor(ElementPrototype, "namespaceURI");
    const _readNamespaceURI = function _readNamespaceURI2(element) {
      return getNamespaceURI ? getNamespaceURI(element) : element.namespaceURI;
    };
    const _readAttributes = function _readAttributes2(node) {
      return _readNodeType(node) === NODE_TYPE.element ? getAttributes(node) : null;
    };
    if (typeof HTMLTemplateElement === "function") {
      const template = document2.createElement("template");
      if (template.content && template.content.ownerDocument) document2 = template.content.ownerDocument;
    }
    let trustedTypesPolicy;
    let emptyHTML = "";
    let defaultTrustedTypesPolicy;
    let defaultTrustedTypesPolicyResolved = false;
    let IN_TRUSTED_TYPES_POLICY = 0;
    const _assertNotInTrustedTypesPolicy = function _assertNotInTrustedTypesPolicy2() {
      if (IN_TRUSTED_TYPES_POLICY > 0) throw typeErrorCreate('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
    };
    const _createTrustedHTML = function _createTrustedHTML2(html2) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy.createHTML(html2);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _signOutput = function _signOutput2(html2) {
      return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? _createTrustedHTML(html2) : html2;
    };
    const _createTrustedScriptURL = function _createTrustedScriptURL2(scriptUrl) {
      _assertNotInTrustedTypesPolicy();
      IN_TRUSTED_TYPES_POLICY++;
      try {
        return trustedTypesPolicy.createScriptURL(scriptUrl);
      } finally {
        IN_TRUSTED_TYPES_POLICY--;
      }
    };
    const _getDefaultTrustedTypesPolicy = function _getDefaultTrustedTypesPolicy2() {
      if (!defaultTrustedTypesPolicyResolved) {
        defaultTrustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
        defaultTrustedTypesPolicyResolved = true;
      }
      return defaultTrustedTypesPolicy;
    };
    const _document = document2, implementation = _document.implementation, createNodeIterator = _document.createNodeIterator, createDocumentFragment = _document.createDocumentFragment, getElementsByTagName = _document.getElementsByTagName;
    const importNode = originalDocument.importNode;
    let hooks = _createHooksMap();
    DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
    const MUSTACHE_EXPR$1 = MUSTACHE_EXPR, ERB_EXPR$1 = ERB_EXPR, TMPLIT_EXPR$1 = TMPLIT_EXPR, DATA_ATTR$1 = DATA_ATTR, ARIA_ATTR$1 = ARIA_ATTR, IS_SCRIPT_OR_DATA$1 = IS_SCRIPT_OR_DATA, ATTR_WHITESPACE$1 = ATTR_WHITESPACE, CUSTOM_ELEMENT$1 = CUSTOM_ELEMENT;
    let IS_ALLOWED_URI$1 = IS_ALLOWED_URI;
    let ALLOWED_TAGS = null;
    const DEFAULT_ALLOWED_TAGS = addToSet({}, [
      ...html$1,
      ...svg$1,
      ...svgFilters,
      ...mathMl$1,
      ...text
    ]);
    let ALLOWED_ATTR = null;
    const DEFAULT_ALLOWED_ATTR = addToSet({}, [
      ...html,
      ...svg,
      ...mathMl,
      ...xml
    ]);
    let CUSTOM_ELEMENT_HANDLING = null;
    let FORBID_TAGS = null;
    let FORBID_ATTR = null;
    const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
      tagCheck: {
        writable: true,
        configurable: false,
        enumerable: true,
        value: null
      },
      attributeCheck: {
        writable: true,
        configurable: false,
        enumerable: true,
        value: null
      }
    }));
    let ALLOW_ARIA_ATTR = true;
    let ALLOW_DATA_ATTR = true;
    let ALLOW_UNKNOWN_PROTOCOLS = false;
    let ALLOW_SELF_CLOSE_IN_ATTR = true;
    let SAFE_FOR_TEMPLATES = false;
    let SAFE_FOR_XML = true;
    let WHOLE_DOCUMENT = false;
    let SET_CONFIG = false;
    let SET_CONFIG_ALLOWED_TAGS = null;
    let SET_CONFIG_ALLOWED_ATTR = null;
    let FORCE_BODY = false;
    let RETURN_DOM = false;
    let RETURN_DOM_FRAGMENT = false;
    let RETURN_TRUSTED_TYPE = false;
    let SANITIZE_DOM = true;
    let SANITIZE_NAMED_PROPS = false;
    const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
    let KEEP_CONTENT = true;
    let IN_PLACE = false;
    let IN_PLACE_VISITED = null;
    let IN_PLACE_RETURNS = null;
    let USE_PROFILES = false;
    let FORBID_CONTENTS = null;
    const DEFAULT_FORBID_CONTENTS = addToSet({}, [
      "annotation-xml",
      "audio",
      "colgroup",
      "desc",
      "foreignobject",
      "head",
      "iframe",
      "math",
      "mi",
      "mn",
      "mo",
      "ms",
      "mtext",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "script",
      "selectedcontent",
      "style",
      "svg",
      "template",
      "thead",
      "title",
      "video",
      "xmp"
    ]);
    let DATA_URI_TAGS = null;
    const DEFAULT_DATA_URI_TAGS = addToSet({}, [
      "audio",
      "video",
      "img",
      "source",
      "image",
      "track"
    ]);
    let URI_SAFE_ATTRIBUTES = null;
    const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns"
    ]);
    const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
    const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
    let NAMESPACE = HTML_NAMESPACE;
    let IS_EMPTY_INPUT = false;
    let ALLOWED_NAMESPACES = null;
    const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
      MATHML_NAMESPACE,
      SVG_NAMESPACE,
      HTML_NAMESPACE
    ], stringToString);
    const DEFAULT_MATHML_TEXT_INTEGRATION_POINTS = freeze(addToSet({}, [
      "mi",
      "mo",
      "mn",
      "ms",
      "mtext"
    ]));
    let MATHML_TEXT_INTEGRATION_POINTS = null;
    const DEFAULT_HTML_INTEGRATION_POINTS = freeze(addToSet({}, ["annotation-xml"]));
    let HTML_INTEGRATION_POINTS = null;
    const DEFAULT_CUSTOM_ELEMENT_HANDLING = freeze(create(null));
    const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
      "title",
      "style",
      "font",
      "a",
      "script"
    ]);
    let PARSER_MEDIA_TYPE = null;
    const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
    const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
    let transformCaseFunc = null;
    let CONFIG = null;
    let ACTIVE_CONFIG = null;
    const formElement = document2.createElement("form");
    const isRegexOrFunction = function isRegexOrFunction2(testValue) {
      return testValue instanceof RegExp || testValue instanceof Function;
    };
    const _parseConfig = function _parseConfig2() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!cfg || typeof cfg !== "object") cfg = {};
      cfg = clone(cfg);
      PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
      transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
      ALLOWED_TAGS = _resolveSetOption(cfg, "ALLOWED_TAGS", DEFAULT_ALLOWED_TAGS, { transform: transformCaseFunc });
      ALLOWED_ATTR = _resolveSetOption(cfg, "ALLOWED_ATTR", DEFAULT_ALLOWED_ATTR, { transform: transformCaseFunc });
      ALLOWED_NAMESPACES = _resolveSetOption(cfg, "ALLOWED_NAMESPACES", DEFAULT_ALLOWED_NAMESPACES, { transform: stringToString });
      URI_SAFE_ATTRIBUTES = _resolveSetOption(cfg, "ADD_URI_SAFE_ATTR", DEFAULT_URI_SAFE_ATTRIBUTES, {
        transform: transformCaseFunc,
        base: DEFAULT_URI_SAFE_ATTRIBUTES
      });
      DATA_URI_TAGS = _resolveSetOption(cfg, "ADD_DATA_URI_TAGS", DEFAULT_DATA_URI_TAGS, {
        transform: transformCaseFunc,
        base: DEFAULT_DATA_URI_TAGS
      });
      FORBID_CONTENTS = _resolveSetOption(cfg, "FORBID_CONTENTS", DEFAULT_FORBID_CONTENTS, { transform: transformCaseFunc });
      FORBID_TAGS = _resolveSetOption(cfg, "FORBID_TAGS", create(null), { transform: transformCaseFunc });
      FORBID_ATTR = _resolveSetOption(cfg, "FORBID_ATTR", create(null), { transform: transformCaseFunc });
      USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES && typeof cfg.USE_PROFILES === "object" ? clone(cfg.USE_PROFILES) : cfg.USE_PROFILES : false;
      ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
      ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
      ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
      ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
      SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
      SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
      WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
      RETURN_DOM = cfg.RETURN_DOM || false;
      RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
      RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
      FORCE_BODY = cfg.FORCE_BODY || false;
      SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
      SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
      KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
      IN_PLACE = cfg.IN_PLACE || false;
      IS_ALLOWED_URI$1 = isRegex(cfg.ALLOWED_URI_REGEXP) ? cfg.ALLOWED_URI_REGEXP : IS_ALLOWED_URI;
      NAMESPACE = typeof cfg.NAMESPACE === "string" ? cfg.NAMESPACE : HTML_NAMESPACE;
      MATHML_TEXT_INTEGRATION_POINTS = _resolveObjectOption(cfg, "MATHML_TEXT_INTEGRATION_POINTS", DEFAULT_MATHML_TEXT_INTEGRATION_POINTS);
      HTML_INTEGRATION_POINTS = _resolveObjectOption(cfg, "HTML_INTEGRATION_POINTS", DEFAULT_HTML_INTEGRATION_POINTS);
      const customElementHandling = _resolveObjectOption(cfg, "CUSTOM_ELEMENT_HANDLING", DEFAULT_CUSTOM_ELEMENT_HANDLING);
      CUSTOM_ELEMENT_HANDLING = create(null);
      if (objectHasOwnProperty(customElementHandling, "tagNameCheck") && isRegexOrFunction(customElementHandling.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = customElementHandling.tagNameCheck;
      if (objectHasOwnProperty(customElementHandling, "attributeNameCheck") && isRegexOrFunction(customElementHandling.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = customElementHandling.attributeNameCheck;
      if (objectHasOwnProperty(customElementHandling, "allowCustomizedBuiltInElements") && typeof customElementHandling.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = customElementHandling.allowCustomizedBuiltInElements;
      seal(CUSTOM_ELEMENT_HANDLING);
      if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
      if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
      if (USE_PROFILES) {
        if ((objectHasOwnProperty(cfg, "ALLOWED_TAGS") || objectHasOwnProperty(cfg, "ALLOWED_ATTR")) && typeof console !== "undefined" && typeof console.warn === "function") console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.");
        ALLOWED_TAGS = addToSet({}, text);
        ALLOWED_ATTR = create(null);
        if (USE_PROFILES.html === true) {
          addToSet(ALLOWED_TAGS, html$1);
          addToSet(ALLOWED_ATTR, html);
        }
        if (USE_PROFILES.svg === true) {
          addToSet(ALLOWED_TAGS, svg$1);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.svgFilters === true) {
          addToSet(ALLOWED_TAGS, svgFilters);
          addToSet(ALLOWED_ATTR, svg);
          addToSet(ALLOWED_ATTR, xml);
        }
        if (USE_PROFILES.mathMl === true) {
          addToSet(ALLOWED_TAGS, mathMl$1);
          addToSet(ALLOWED_ATTR, mathMl);
          addToSet(ALLOWED_ATTR, xml);
        }
      }
      EXTRA_ELEMENT_HANDLING.tagCheck = null;
      EXTRA_ELEMENT_HANDLING.attributeCheck = null;
      if (objectHasOwnProperty(cfg, "ADD_TAGS")) {
        if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
        else if (arrayIsArray(cfg.ADD_TAGS)) {
          if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = cloneSet(ALLOWED_TAGS);
          addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_ATTR")) {
        if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
        else if (arrayIsArray(cfg.ADD_ATTR)) {
          if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = cloneSet(ALLOWED_ATTR);
          addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
        }
      }
      if (objectHasOwnProperty(cfg, "ADD_FORBID_CONTENTS") && arrayIsArray(cfg.ADD_FORBID_CONTENTS)) {
        if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = cloneSet(FORBID_CONTENTS);
        addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
      }
      if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
      if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
        "html",
        "head",
        "body"
      ]);
      if (ALLOWED_TAGS.table) {
        ALLOWED_TAGS.tbody = true;
        delete FORBID_TAGS.tbody;
      }
      if (cfg.TRUSTED_TYPES_POLICY) {
        if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        const previousTrustedTypesPolicy = trustedTypesPolicy;
        trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
        try {
          emptyHTML = _createTrustedHTML("");
        } catch (error) {
          trustedTypesPolicy = previousTrustedTypesPolicy;
          throw error;
        }
      } else if (cfg.TRUSTED_TYPES_POLICY === null) {
        trustedTypesPolicy = void 0;
        emptyHTML = "";
      } else {
        if (trustedTypesPolicy === void 0) trustedTypesPolicy = _getDefaultTrustedTypesPolicy();
        if (trustedTypesPolicy && typeof emptyHTML === "string") emptyHTML = _createTrustedHTML("");
      }
      CONFIG = freeze(cfg);
    };
    const ALL_SVG_TAGS = addToSet({}, [
      ...svg$1,
      ...svgFilters,
      ...svgDisallowed
    ]);
    const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
    const _checkSvgNamespace = function _checkSvgNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "svg";
      if (parentNamespace === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
      return Boolean(ALL_SVG_TAGS[tagName]);
    };
    const _checkMathMlNamespace = function _checkMathMlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === HTML_NAMESPACE) return tagName === "math";
      if (parentNamespace === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
      return Boolean(ALL_MATHML_TAGS[tagName]);
    };
    const _checkHtmlNamespace = function _checkHtmlNamespace2(tagName, parentNamespace, parentTagName) {
      if (parentNamespace === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
      if (parentNamespace === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
      return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
    };
    const _checkValidNamespace = function _checkValidNamespace2(element) {
      const elementNamespace = _readNamespaceURI(element);
      const tagName = stringToLowerCase(_readNodeName(element));
      const parentNode = getParentNode(element);
      let parentNamespace = NAMESPACE;
      let parentTagName = "template";
      if (parentNode && _readNodeType(parentNode) === NODE_TYPE.element) {
        parentNamespace = _readNamespaceURI(parentNode);
        parentTagName = stringToLowerCase(_readNodeName(parentNode));
      }
      if (!ALLOWED_NAMESPACES[elementNamespace]) return false;
      if (elementNamespace === SVG_NAMESPACE) return _checkSvgNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === MATHML_NAMESPACE) return _checkMathMlNamespace(tagName, parentNamespace, parentTagName);
      if (elementNamespace === HTML_NAMESPACE) return _checkHtmlNamespace(tagName, parentNamespace, parentTagName);
      return PARSER_MEDIA_TYPE === "application/xhtml+xml";
    };
    const _forceRemove = function _forceRemove2(node) {
      arrayPush(DOMPurify.removed, { element: node });
      _unmarkVisited(node);
      try {
        getParentNode(node).removeChild(node);
      } catch (_2) {
        remove(node);
        if (!getParentNode(node)) throw typeErrorCreate("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
      }
    };
    const _stripAttributeNode = function _stripAttributeNode2(element, attribute, name) {
      try {
        removeAttributeNode(element, attribute);
      } catch (_2) {
        try {
          element.removeAttribute(name);
        } catch (_3) {
        }
      }
    };
    const _neutralizeRoot = function _neutralizeRoot2(root) {
      _neutralizeSubtree(root);
      const childNodes = getChildNodes(root);
      if (childNodes) arrayForEach(arraySlice(childNodes), (child) => {
        try {
          removeChild(root, child);
        } catch (_2) {
        }
      });
      if (_readNodeType(root) === NODE_TYPE.element) _stripAttributes(root, false);
    };
    const _removeAttribute = function _removeAttribute2(name, element, attr) {
      if (!attr) try {
        attr = element.getAttributeNode(name);
      } catch (_2) {
        attr = null;
      }
      arrayPush(DOMPurify.removed, {
        attribute: attr || null,
        from: element
      });
      if (attr) _stripAttributeNode(element, attr, name);
      else try {
        element.removeAttribute(name);
      } catch (_2) {
      }
      if (name === "is") {
        if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
          _forceRemove(element);
        } catch (_2) {
        }
        else try {
          element.setAttribute(name, "");
        } catch (_2) {
        }
      }
    };
    const _stripAttributes = function _stripAttributes2(element, keepAllowed) {
      const attributes = getAttributes(element);
      if (!attributes) return;
      for (let i = attributes.length - 1; i >= 0; --i) {
        const attribute = attributes[i];
        const name = attribute && attribute.name;
        if (typeof name === "string" && !(keepAllowed && ALLOWED_ATTR[transformCaseFunc(name)])) _stripAttributeNode(element, attribute, name);
      }
    };
    const _walkTree = function _walkTree2(root, visit) {
      let intoShadow = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
      const stack = [root];
      while (stack.length > 0) {
        const node = stack.pop();
        if (visit(node) === false) continue;
        if (intoShadow && _readNodeType(node) === NODE_TYPE.element) {
          const shadowRoot = getShadowRoot(node);
          if (_isDocumentFragment(shadowRoot)) stack.push(shadowRoot);
        }
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push(childNodes[i]);
      }
    };
    const _neutralizeSubtree = function _neutralizeSubtree2(root) {
      _walkTree(root, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element) _stripAttributes(node, true);
      });
    };
    const _collectLiveNodes = function _collectLiveNodes2(root) {
      const nodes = [];
      _walkTree(root, (node) => {
        nodes.push(node);
      }, true);
      return nodes;
    };
    const _observeMirrorTargets = function _observeMirrorTargets2(before) {
      let observer = null;
      if (!MutationObserver) return observer;
      arrayForEach(before, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element && transformCaseFunc(_readNodeName(node)) === "selectedcontent") {
          observer = observer || new MutationObserver(() => void 0);
          observer.observe(node, { childList: true });
        }
      });
      return observer;
    };
    const _neutralizeMirrorCopies = function _neutralizeMirrorCopies2(observer) {
      arrayForEach(observer.takeRecords(), (record) => {
        arrayForEach(record.addedNodes, _neutralizeSubtree);
        arrayForEach(record.removedNodes, _neutralizeSubtree);
      });
      observer.disconnect();
    };
    const _neutralizeEscapedElements = function _neutralizeEscapedElements2(root, before) {
      const reachable = setCreate();
      arrayForEach(_collectLiveNodes(root), (node) => {
        if (_readNodeType(node) === NODE_TYPE.element) setAdd(reachable, node);
      });
      arrayForEach(before, (node) => {
        if (_readNodeType(node) === NODE_TYPE.element && !setHas(reachable, node)) _stripAttributes(node, true);
      });
    };
    const _neutralizeDiscarded = function _neutralizeDiscarded2(root, before) {
      let rootRemoved = false;
      arrayForEach(DOMPurify.removed, (entry) => {
        if (entry.element) {
          rootRemoved = rootRemoved || entry.element === root;
          _neutralizeSubtree(entry.element);
        }
      });
      _neutralizeEscapedElements(root, before);
      return rootRemoved;
    };
    const _failClosed = function _failClosed2(root, before) {
      _neutralizeRoot(root);
      _neutralizeDiscarded(root, before);
    };
    const MAX_UNVISITED_ROUNDS = 8;
    const _sanitizeUnvisitedNodes = function _sanitizeUnvisitedNodes2(root, before) {
      const visited = IN_PLACE_VISITED;
      let original = null;
      const getOriginal = () => {
        if (!original) {
          original = setCreate();
          arrayForEach(before, (beforeNode) => {
            setAdd(original, beforeNode);
          });
        }
        return original;
      };
      for (let round = 0; ; round++) {
        const live = _collectLiveNodes(root);
        const containers = [root];
        let pending = false;
        arrayForEach(live, (node) => {
          if (_readNodeType(node) === NODE_TYPE.documentFragment) arrayPush(containers, node);
          else if (!pending && !setHas(visited, node)) pending = setHas(getOriginal(), node);
        });
        if (!pending) return;
        if (round >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
        arrayForEach(containers, (container, index) => {
          _sanitizeUnvisitedIn(container, index > 0, root, getOriginal());
        });
      }
    };
    const _sanitizeUnvisitedIn = function _sanitizeUnvisitedIn2(container, inShadow, root, original) {
      const iterator = _createNodeIterator(container);
      let node;
      while (node = iterator.nextNode()) {
        if (!setHas(original, node) || setHas(IN_PLACE_VISITED, node)) continue;
        if (inShadow) _executeHooks(hooks.uponSanitizeShadowNode, node, null);
        _sanitizeNode(node, root);
      }
    };
    const _markVisited = function _markVisited2(node) {
      if (!IN_PLACE_VISITED) return;
      setAdd(IN_PLACE_VISITED, node);
      const returns = mapGet(IN_PLACE_RETURNS, node);
      if (returns === void 0) return;
      if (returns >= MAX_UNVISITED_ROUNDS) throw typeErrorCreate("the tree kept changing during in-place sanitization; refusing to return it");
      mapSet(IN_PLACE_RETURNS, node, returns + 1);
    };
    const _unmarkVisited = function _unmarkVisited2(node) {
      if (!IN_PLACE_VISITED) return;
      setDelete(IN_PLACE_VISITED, node);
      if (mapGet(IN_PLACE_RETURNS, node) === void 0) mapSet(IN_PLACE_RETURNS, node, 0);
    };
    const _isPatchLinkageAttribute = function _isPatchLinkageAttribute2(lcName, lcTag) {
      if (!SAFE_FOR_XML) return false;
      if (lcName === "patchsrc") return true;
      return lcName === "for" && lcTag !== "label" && lcTag !== "output";
    };
    const _neutralizePatchLinkage = function _neutralizePatchLinkage2(root) {
      if (!SAFE_FOR_XML) return;
      _walkTree(root, (node) => {
        const nodeType = _readNodeType(node);
        if (nodeType === NODE_TYPE.processingInstruction || nodeType === NODE_TYPE.comment && regExpTest(COMMENT_MARKUP_PROBE, node.data)) {
          try {
            remove(node);
          } catch (_2) {
          }
          return false;
        }
        if (nodeType === NODE_TYPE.element) {
          const element = node;
          const lcTag = transformCaseFunc(_readNodeName(node));
          try {
            if (element.hasAttribute && element.hasAttribute("patchsrc")) element.removeAttribute("patchsrc");
            if (element.hasAttribute && element.hasAttribute("for") && _isPatchLinkageAttribute("for", lcTag)) element.removeAttribute("for");
          } catch (_2) {
          }
        }
        return true;
      });
    };
    const _initDocument = function _initDocument2(dirty) {
      let doc = null;
      let leadingWhitespace = null;
      if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
      else {
        const matches = stringMatch(dirty, LEADING_WHITESPACE);
        leadingWhitespace = matches && matches[0];
      }
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + dirty + "</body></html>";
      const dirtyPayload = trustedTypesPolicy ? _createTrustedHTML(dirty) : dirty;
      if (NAMESPACE === HTML_NAMESPACE) try {
        doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
      } catch (_2) {
      }
      if (!doc || !doc.documentElement) {
        doc = implementation.createDocument(NAMESPACE, "template", null);
        try {
          doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
        } catch (_2) {
        }
      }
      const body = doc.body || doc.documentElement;
      if (dirty && leadingWhitespace) body.insertBefore(document2.createTextNode(leadingWhitespace), body.childNodes[0] || null);
      if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
      return WHOLE_DOCUMENT ? doc.documentElement : body;
    };
    const _createNodeIterator = function _createNodeIterator2(root) {
      let characterDataOnly = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      const doc = getOwnerDocument ? getOwnerDocument(root) : root.ownerDocument;
      return createNodeIterator.call(doc || root, root, (characterDataOnly ? 0 : NodeFilter.SHOW_ELEMENT) | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
    };
    const _stripTemplateExpressions = function _stripTemplateExpressions2(value) {
      value = stringReplace(value, MUSTACHE_EXPR$1, " ");
      value = stringReplace(value, ERB_EXPR$1, " ");
      value = stringReplace(value, TMPLIT_EXPR$1, " ");
      return value;
    };
    const _scrubTemplateExpressions2 = function _scrubTemplateExpressions(node) {
      var _node$querySelectorAl;
      _scrubOwnCharacterData(node);
      const templates = (_node$querySelectorAl = node.querySelectorAll) === null || _node$querySelectorAl === void 0 ? void 0 : _node$querySelectorAl.call(node, "template");
      if (templates) arrayForEach(templates, (tmpl) => {
        if (_isDocumentFragment(tmpl.content)) _scrubTemplateExpressions2(tmpl.content);
      });
    };
    const TABLE_STRUCTURE = "table,tbody,thead,tfoot,tr,colgroup";
    const TABLE_CONTENT = addToSet({}, [
      "caption",
      "colgroup",
      "col",
      "thead",
      "tbody",
      "tfoot",
      "tr",
      "td",
      "th",
      "style",
      "script",
      "template"
    ]);
    const _fosterTableContent = function _fosterTableContent2(root) {
      var _root$querySelectorAl;
      if (PARSER_MEDIA_TYPE === "application/xhtml+xml") return;
      const structures = (_root$querySelectorAl = root.querySelectorAll) === null || _root$querySelectorAl === void 0 ? void 0 : _root$querySelectorAl.call(root, TABLE_STRUCTURE);
      if (!structures || structures.length === 0) return;
      arrayForEach(structures, (structure) => {
        arrayForEach(arraySlice(getChildNodes(structure)), (child) => {
          const nodeType = _readNodeType(child);
          if (!(nodeType === NODE_TYPE.text ? regExpTest(NON_WHITESPACE, child.data) : nodeType === NODE_TYPE.element && !TABLE_CONTENT[stringToLowerCase(_readNodeName(child))])) return;
          let table = structure;
          while (table && stringToLowerCase(_readNodeName(table)) !== "table") table = table === root ? null : getParentNode(table);
          const tableParent = table && table !== root ? getParentNode(table) : null;
          if (tableParent) try {
            tableParent.insertBefore(child, table);
          } catch (_2) {
          }
        });
      });
    };
    const _scrubOwnCharacterData = function _scrubOwnCharacterData2(node) {
      _fosterTableContent(node);
      node.normalize();
      const walker = _createNodeIterator(node, true);
      let previousText = null;
      let currentNode = walker.nextNode();
      while (currentNode) {
        let data = currentNode.data;
        if (regExpTest(NUL, data)) {
          data = stringReplace(data, NUL, "");
          currentNode.data = data;
        }
        if (regExpTest(TMPL_MARKER, data)) {
          data = _stripTemplateExpressions(data);
          currentNode.data = data;
        }
        if (data && _readNodeType(currentNode) === NODE_TYPE.text) {
          if (previousText) {
            const tail = previousText.data;
            const boundary = tail[tail.length - 1] + data[0];
            if (regExpTest(TMPL_MARKER, boundary)) previousText.data = _stripTemplateExpressions(tail + data[0]);
          }
          previousText = currentNode;
        }
        currentNode = walker.nextNode();
      }
    };
    const _isClobbered = function _isClobbered2(element) {
      const realTagName = getNodeName ? getNodeName(element) : null;
      if (typeof realTagName !== "string") return false;
      if (transformCaseFunc(realTagName) !== "form") return false;
      return typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || element.attributes !== getAttributes(element) || typeof element.removeAttribute !== "function" || typeof element.removeAttributeNode !== "function" || typeof element.getAttributeNode !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function" || element.nodeType !== getNodeType(element) || element.childNodes !== getChildNodes(element);
    };
    const _nodeTypeOf = function _nodeTypeOf2(value) {
      if (!getNodeType || typeof value !== "object" || value === null) return null;
      try {
        const nodeType = getNodeType(value);
        return typeof nodeType === "number" ? nodeType : null;
      } catch (_2) {
        return null;
      }
    };
    const _isDocumentFragment = function _isDocumentFragment2(value) {
      return _nodeTypeOf(value) === NODE_TYPE.documentFragment;
    };
    const _isNode = function _isNode2(value) {
      return _nodeTypeOf(value) !== null;
    };
    function _executeHooks(hooks2, currentNode, data) {
      if (hooks2.length === 0) return;
      arrayForEach(hooks2, (hook) => {
        hook.call(DOMPurify, currentNode, data, CONFIG);
      });
    }
    const _isMalformedElement = function _isMalformedElement2(currentNode, tagName) {
      const isVoid = Boolean(VOID_ELEMENTS[tagName]);
      const literal = Boolean(LITERAL_TEXT_ELEMENTS[tagName]);
      if (!isVoid && !literal && !ESCAPABLE_TEXT_ELEMENTS[tagName]) return false;
      if (_readNamespaceURI(currentNode) !== HTML_NAMESPACE) return false;
      if (isVoid) return currentNode.hasChildNodes();
      if (_isNode(currentNode.firstElementChild)) return true;
      return literal && typeof currentNode.textContent === "string" && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent);
    };
    const _isUnsafeNode = function _isUnsafeNode2(currentNode, tagName, nodeType, root) {
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && !(tagName === "body" && getParentNode(currentNode) === root) && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.textContent) && regExpTest(ELEMENT_MARKUP_PROBE, currentNode.innerHTML)) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.element && _isMalformedElement(currentNode, tagName)) return true;
      if (nodeType === NODE_TYPE.processingInstruction) return true;
      if (SAFE_FOR_XML && nodeType === NODE_TYPE.comment && regExpTest(COMMENT_UNSAFE, currentNode.data)) return true;
      return false;
    };
    const _matchesNameCheck = function _matchesNameCheck2(check, name) {
      if (check instanceof RegExp) return regExpTest(check, name);
      if (check instanceof Function) {
        for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
        return Boolean(check(name, ...args));
      }
      return false;
    };
    const _sanitizeDisallowedNode = function _sanitizeDisallowedNode2(currentNode, tagName, root) {
      if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
      if (KEEP_CONTENT && !FORBID_CONTENTS[tagName] && !FORBID_CONTENTS[stringToLowerCase(tagName)]) {
        const parentNode = getParentNode(currentNode);
        const childNodes = getChildNodes(currentNode);
        if (childNodes && parentNode && currentNode !== root) {
          const childCount = childNodes.length;
          for (let i = childCount - 1; i >= 0; --i) parentNode.insertBefore(childNodes[i], getNextSibling(currentNode));
        }
      }
      _forceRemove(currentNode);
      return true;
    };
    const _forkSharedAllowlist = function _forkSharedAllowlist2(hookList, set, defaultSet, setConfigSet) {
      if (hookList.length === 0) return set;
      return set === defaultSet || set === setConfigSet ? cloneSet(set) : set;
    };
    const _handleHookDetachedNode = function _handleHookDetachedNode2(currentNode, root) {
      if (currentNode === root || getParentNode(currentNode) !== null) return false;
      if (IN_PLACE) _neutralizeSubtree(currentNode);
      _unmarkVisited(currentNode);
      return true;
    };
    const _sanitizeElements = function _sanitizeElements2(currentNode, root) {
      _markVisited(currentNode);
      _executeHooks(hooks.beforeSanitizeElements, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isClobbered(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      const tagName = transformCaseFunc(_readNodeName(currentNode));
      const nodeType = _readNodeType(currentNode);
      ALLOWED_TAGS = _forkSharedAllowlist(hooks.uponSanitizeElement, ALLOWED_TAGS, DEFAULT_ALLOWED_TAGS, SET_CONFIG_ALLOWED_TAGS);
      _executeHooks(hooks.uponSanitizeElement, currentNode, {
        tagName,
        allowedTags: ALLOWED_TAGS
      });
      if (_handleHookDetachedNode(currentNode, root)) return true;
      if (_isUnsafeNode(currentNode, tagName, nodeType, root)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) && _sanitizeDisallowedNode(currentNode, tagName, root)) return true;
      if (nodeType === NODE_TYPE.element && !_checkValidNamespace(currentNode)) {
        _forceRemove(currentNode);
        return true;
      }
      if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(FALLBACK_TAG_CLOSE, currentNode.innerHTML)) {
        _forceRemove(currentNode);
        return true;
      }
      if (SAFE_FOR_TEMPLATES && nodeType === NODE_TYPE.text) {
        const text2 = currentNode.textContent;
        const content = _stripTemplateExpressions(text2);
        if (text2 !== content) {
          arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
          currentNode.textContent = content;
        }
      }
      _executeHooks(hooks.afterSanitizeElements, currentNode, null);
      return _handleHookDetachedNode(currentNode, root);
    };
    const _isValidAttribute = function _isValidAttribute2(lcTag, lcName, value) {
      if (FORBID_ATTR[lcName]) return false;
      if (_isPatchLinkageAttribute(lcName, lcTag)) return false;
      if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document2 || value in formElement)) return false;
      const nameIsPermitted = ALLOWED_ATTR[lcName] || EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag);
      if (ALLOW_DATA_ATTR && regExpTest(DATA_ATTR$1, lcName)) return true;
      if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR$1, lcName)) return true;
      if (!nameIsPermitted) return _isBasicCustomElement(lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName, lcTag) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && _matchesNameCheck(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value);
      if (URI_SAFE_ATTRIBUTES[lcName]) return true;
      const compactValue = stringReplace(value, ATTR_WHITESPACE$1, "");
      if (regExpTest(IS_ALLOWED_URI$1, compactValue)) return true;
      if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]) return true;
      if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA$1, compactValue)) return true;
      return !value;
    };
    const RESERVED_CUSTOM_ELEMENT_NAMES = addToSet({}, [
      "annotation-xml",
      "color-profile",
      "font-face",
      "font-face-format",
      "font-face-name",
      "font-face-src",
      "font-face-uri",
      "missing-glyph"
    ]);
    const _isBasicCustomElement = function _isBasicCustomElement2(tagName) {
      return !RESERVED_CUSTOM_ELEMENT_NAMES[stringToLowerCase(tagName)] && regExpTest(CUSTOM_ELEMENT$1, tagName);
    };
    const _applyTrustedTypesToAttribute = function _applyTrustedTypesToAttribute2(lcTag, lcName, namespaceURI, value) {
      if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function" && !namespaceURI) switch (trustedTypes.getAttributeType(lcTag, lcName)) {
        case "TrustedHTML":
          return _createTrustedHTML(value);
        case "TrustedScriptURL":
          return _createTrustedScriptURL(value);
      }
      return value;
    };
    const _setAttributeValue = function _setAttributeValue2(currentNode, name, namespaceURI, value) {
      try {
        if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
        else currentNode.setAttribute(name, value);
        if (_isClobbered(currentNode)) {
          _forceRemove(currentNode);
          return false;
        }
        return true;
      } catch (_2) {
        _removeAttribute(name, currentNode);
        return false;
      }
    };
    const _isUnsafeAttributeValue = function _isUnsafeAttributeValue2(name, value) {
      if (SAFE_FOR_XML && regExpTest(ATTR_VALUE_BREAKOUT, value)) return true;
      return stringToLowerCase(name) === "attributename" && stringIndexOf(value, "href") !== -1;
    };
    const _sanitizeAttributes = function _sanitizeAttributes2(currentNode, root) {
      _executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
      if (_handleHookDetachedNode(currentNode, root)) return;
      const attributes = _readAttributes(currentNode);
      if (!attributes || _isClobbered(currentNode)) return;
      ALLOWED_ATTR = _forkSharedAllowlist(hooks.uponSanitizeAttribute, ALLOWED_ATTR, DEFAULT_ALLOWED_ATTR, SET_CONFIG_ALLOWED_ATTR);
      const hookEvent = {
        attrName: "",
        attrValue: "",
        keepAttr: true,
        allowedAttributes: ALLOWED_ATTR,
        forceKeepAttr: void 0
      };
      let l = attributes.length;
      const lcTag = transformCaseFunc(_readNodeName(currentNode));
      while (l--) {
        const attr = attributes[l];
        if (!attr) continue;
        const name = attr.name, namespaceURI = attr.namespaceURI, attrValue = attr.value;
        const lcName = transformCaseFunc(name);
        const initValue = attrValue;
        let value = name === "value" ? initValue : stringTrim(initValue);
        let recreatedNamedProp = false;
        hookEvent.attrName = lcName;
        hookEvent.attrValue = value;
        hookEvent.keepAttr = true;
        hookEvent.forceKeepAttr = void 0;
        _executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
        value = hookEvent.attrValue;
        if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name") && stringIndexOf(value, SANITIZE_NAMED_PROPS_PREFIX) !== 0) {
          _removeAttribute(name, currentNode, attr);
          value = SANITIZE_NAMED_PROPS_PREFIX + value;
          recreatedNamedProp = true;
        }
        if (_isUnsafeAttributeValue(name, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (hookEvent.forceKeepAttr) continue;
        if (!hookEvent.keepAttr) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        if (SAFE_FOR_TEMPLATES) value = _stripTemplateExpressions(value);
        if (!_isValidAttribute(lcTag, lcName, value)) {
          _removeAttribute(name, currentNode, attr);
          continue;
        }
        value = _applyTrustedTypesToAttribute(lcTag, lcName, namespaceURI, value);
        if (value !== initValue) {
          if (_setAttributeValue(currentNode, name, namespaceURI, value) && recreatedNamedProp) arrayPop(DOMPurify.removed);
        }
      }
      _executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
      _handleHookDetachedNode(currentNode, root);
    };
    const _sanitizeNode = function _sanitizeNode2(node, root) {
      _sanitizeElements(node, root);
      _sanitizeAttributes(node, root);
      if (_isDocumentFragment(node.content)) _sanitizeShadowDOM2(node.content);
    };
    const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
      let shadowNode = null;
      const shadowIterator = _createNodeIterator(fragment);
      _executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
      while (shadowNode = shadowIterator.nextNode()) {
        _executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
        _sanitizeNode(shadowNode, fragment);
        if (_readNodeType(shadowNode) === NODE_TYPE.element) {
          const innerSr = getShadowRoot(shadowNode);
          if (_isDocumentFragment(innerSr)) {
            _sanitizeAttachedShadowRoots(innerSr);
            _sanitizeShadowDOM2(innerSr);
          }
        }
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(fragment);
      _executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
    };
    const _sanitizeAttachedShadowRoots = function _sanitizeAttachedShadowRoots2(root) {
      const stack = [{
        node: root,
        shadow: null
      }];
      while (stack.length > 0) {
        const item = stack.pop();
        if (item.shadow) {
          _sanitizeShadowDOM2(item.shadow);
          continue;
        }
        const node = item.node;
        const isElement = _readNodeType(node) === NODE_TYPE.element;
        const childNodes = getChildNodes(node);
        if (childNodes) for (let i = childNodes.length - 1; i >= 0; --i) stack.push({
          node: childNodes[i],
          shadow: null
        });
        if (isElement) {
          const rootName = getNodeName ? getNodeName(node) : null;
          if (typeof rootName === "string" && transformCaseFunc(rootName) === "template") {
            const content = node.content;
            if (_isDocumentFragment(content)) stack.push({
              node: content,
              shadow: null
            });
          }
        }
        if (isElement) {
          const sr = getShadowRoot(node);
          if (_isDocumentFragment(sr)) stack.push({
            node: null,
            shadow: sr
          }, {
            node: sr,
            shadow: null
          });
        }
      }
    };
    const _sanitize = function _sanitize2(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      let body = null;
      let importedNode = null;
      let currentNode = null;
      let returnNode = null;
      IS_EMPTY_INPUT = !dirty;
      if (IS_EMPTY_INPUT) dirty = "<!-->";
      if (typeof dirty !== "string" && !_isNode(dirty)) {
        dirty = stringifyValue(dirty);
        if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
      }
      if (!DOMPurify.isSupported) return dirty;
      if (SET_CONFIG) {
        ALLOWED_TAGS = SET_CONFIG_ALLOWED_TAGS;
        ALLOWED_ATTR = SET_CONFIG_ALLOWED_ATTR;
      } else _parseConfig(cfg);
      ACTIVE_CONFIG = CONFIG;
      DOMPurify.removed = [];
      const inPlace = IN_PLACE && typeof dirty !== "string" && _isNode(dirty);
      let inPlaceNodes = [];
      const outerVisited = IN_PLACE_VISITED;
      const outerReturns = IN_PLACE_RETURNS;
      if (inPlace) {
        _neutralizePatchLinkage(dirty);
        inPlaceNodes = _collectLiveNodes(dirty);
        const nn2 = _readNodeName(dirty);
        if (typeof nn2 === "string") {
          const tagName = transformCaseFunc(nn2);
          if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) {
            _failClosed(dirty, inPlaceNodes);
            throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
          }
        }
        if (_isClobbered(dirty)) {
          _failClosed(dirty, inPlaceNodes);
          throw typeErrorCreate("root node is clobbered and cannot be sanitized in-place");
        }
        IN_PLACE_VISITED = setCreate();
        IN_PLACE_RETURNS = mapCreate();
      } else if (_isNode(dirty)) {
        body = _initDocument("<!---->");
        const scratchDocument = body.ownerDocument;
        importedNode = scratchDocument.importNode(dirty, true);
        const isHtmlElement = importedNode.nodeType === NODE_TYPE.element && _readNamespaceURI(importedNode) === HTML_NAMESPACE;
        if (isHtmlElement && scratchDocument.body && importedNode.nodeName === "BODY") {
          scratchDocument.documentElement.replaceChild(importedNode, scratchDocument.body);
          body = importedNode;
        } else if (isHtmlElement && importedNode.nodeName === "HTML") {
          scratchDocument.replaceChild(importedNode, scratchDocument.documentElement);
          body = importedNode;
        } else body.appendChild(importedNode);
        _sanitizeAttachedShadowRoots(body);
      } else {
        if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return _signOutput(dirty);
        body = _initDocument(dirty);
        if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
      }
      if (body && FORCE_BODY) _forceRemove(body.firstChild);
      const walkRoot = inPlace ? dirty : body;
      let mirrorObserver = null;
      try {
        if (inPlace) {
          mirrorObserver = _observeMirrorTargets(inPlaceNodes);
          _sanitizeAttachedShadowRoots(dirty);
        }
        const nodeIterator = _createNodeIterator(walkRoot);
        while (currentNode = nodeIterator.nextNode()) _sanitizeNode(currentNode, walkRoot);
        if (inPlace) _sanitizeUnvisitedNodes(dirty, inPlaceNodes);
      } catch (error) {
        if (inPlace) _failClosed(dirty, inPlaceNodes);
        throw error;
      } finally {
        if (mirrorObserver) _neutralizeMirrorCopies(mirrorObserver);
        IN_PLACE_VISITED = outerVisited;
        IN_PLACE_RETURNS = outerReturns;
      }
      if (inPlace) {
        if (_neutralizeDiscarded(dirty, inPlaceNodes)) throw typeErrorCreate("a node selected for removal could not be safely returned; refusing to sanitize in place");
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(dirty);
        return dirty;
      }
      if (RETURN_DOM) {
        if (SAFE_FOR_TEMPLATES) _scrubTemplateExpressions2(body);
        if (RETURN_DOM_FRAGMENT) {
          returnNode = createDocumentFragment.call(body.ownerDocument);
          while (body.firstChild) returnNode.appendChild(body.firstChild);
        } else returnNode = body;
        if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
        return returnNode;
      }
      if (SAFE_FOR_TEMPLATES) _scrubOwnCharacterData(body);
      let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
      if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
      return _signOutput(serializedHTML);
    };
    DOMPurify.sanitize = function(dirty) {
      let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      const outerConfig = ACTIVE_CONFIG;
      const outerTags = ALLOWED_TAGS;
      const outerAttr = ALLOWED_ATTR;
      const outerRemoved = DOMPurify.removed;
      ACTIVE_CONFIG = null;
      try {
        return _sanitize(dirty, cfg);
      } finally {
        ACTIVE_CONFIG = outerConfig;
        if (outerConfig) {
          if (!SET_CONFIG) _parseConfig(outerConfig);
          ALLOWED_TAGS = outerTags;
          ALLOWED_ATTR = outerAttr;
          DOMPurify.removed = outerRemoved;
        }
      }
    };
    DOMPurify.setConfig = function() {
      let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      _parseConfig(cfg);
      SET_CONFIG = true;
      SET_CONFIG_ALLOWED_TAGS = ALLOWED_TAGS;
      SET_CONFIG_ALLOWED_ATTR = ALLOWED_ATTR;
    };
    DOMPurify.clearConfig = function() {
      CONFIG = null;
      SET_CONFIG = false;
      SET_CONFIG_ALLOWED_TAGS = null;
      SET_CONFIG_ALLOWED_ATTR = null;
      trustedTypesPolicy = defaultTrustedTypesPolicy;
      emptyHTML = "";
    };
    DOMPurify.isValidAttribute = function(tag, attr, value) {
      if (!CONFIG) _parseConfig({});
      const lcTag = transformCaseFunc(tag);
      const lcName = transformCaseFunc(attr);
      if (typeof value === "string" && (_isUnsafeAttributeValue(attr, value) || !ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(SELF_CLOSING_TAG, value))) return false;
      return _isValidAttribute(lcTag, lcName, value);
    };
    DOMPurify.addHook = function(entryPoint, hookFunction) {
      if (typeof hookFunction !== "function") return;
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      arrayPush(hooks[entryPoint], hookFunction);
    };
    DOMPurify.removeHook = function(entryPoint, hookFunction) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      if (hookFunction !== void 0) {
        const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
        return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
      }
      return arrayPop(hooks[entryPoint]);
    };
    DOMPurify.removeHooks = function(entryPoint) {
      if (!objectHasOwnProperty(hooks, entryPoint)) return;
      hooks[entryPoint] = [];
    };
    DOMPurify.removeAllHooks = function() {
      hooks = _createHooksMap();
    };
    return DOMPurify;
  }
  var entries, objectKeys, setPrototypeOf, isFrozen, getPrototypeOf, getOwnPropertyDescriptor, freeze, seal, create, _ref, apply, construct, arrayForEach, arrayLastIndexOf, arrayPop, arrayPush, arraySlice, arraySplice, arrayIsArray, setCreate, setAdd, setHas, setDelete, mapCreate, mapGet, mapSet, stringToLowerCase, stringToString, stringMatch, stringReplace, stringIndexOf, stringTrim, numberToString, booleanToString, bigintToString, symbolToString, objectHasOwnProperty, objectToString, regExpTestRaw, regExpTest, typeErrorCreate, html$1, svg$1, svgFilters, svgDisallowed, mathMl$1, mathMlDisallowed, text, html, svg, mathMl, xml, MUSTACHE_EXPR, ERB_EXPR, TMPLIT_EXPR, TMPL_MARKER, NON_WHITESPACE, NUL, DATA_ATTR, ARIA_ATTR, IS_ALLOWED_URI, IS_SCRIPT_OR_DATA, ATTR_WHITESPACE, DOCTYPE_NAME, CUSTOM_ELEMENT, ELEMENT_MARKUP_PROBE, COMMENT_MARKUP_PROBE, COMMENT_UNSAFE, FALLBACK_TAG_CLOSE, SELF_CLOSING_TAG, ATTR_VALUE_BREAKOUT, LEADING_WHITESPACE, NODE_TYPE, LITERAL_TEXT_ELEMENTS, ESCAPABLE_TEXT_ELEMENTS, VOID_ELEMENTS, getGlobal, _createTrustedTypesPolicy, _createHooksMap, _resolveSetOption, _resolveObjectOption, purify_default;
  var init_purify_es = __esm({
    "node_modules/dompurify/dist/purify.es.mjs"() {
      AsyncGenerator.prototype["function" == typeof Symbol && Symbol.asyncIterator || "@@asyncIterator"] = function() {
        return this;
      }, AsyncGenerator.prototype.next = function(e) {
        return this._invoke("next", e);
      }, AsyncGenerator.prototype.throw = function(e) {
        return this._invoke("throw", e);
      }, AsyncGenerator.prototype.return = function(e) {
        return this._invoke("return", e);
      };
      entries = Object.entries;
      objectKeys = Object.keys;
      setPrototypeOf = Object.setPrototypeOf;
      isFrozen = Object.isFrozen;
      getPrototypeOf = Object.getPrototypeOf;
      getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      freeze = Object.freeze;
      seal = Object.seal;
      create = Object.create;
      _ref = typeof Reflect !== "undefined" && Reflect;
      apply = _ref.apply;
      construct = _ref.construct;
      if (!freeze) freeze = function freeze2(x) {
        return x;
      };
      if (!seal) seal = function seal2(x) {
        return x;
      };
      if (!apply) apply = function apply2(func, thisArg) {
        for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
        return func.apply(thisArg, args);
      };
      if (!construct) construct = function construct2(Func) {
        for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
        return new Func(...args);
      };
      arrayForEach = unapply(Array.prototype.forEach);
      arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
      arrayPop = unapply(Array.prototype.pop);
      arrayPush = unapply(Array.prototype.push);
      arraySlice = unapply(Array.prototype.slice);
      arraySplice = unapply(Array.prototype.splice);
      arrayIsArray = Array.isArray;
      setCreate = unconstruct(Set);
      setAdd = unapply(Set.prototype.add);
      setHas = unapply(Set.prototype.has);
      setDelete = unapply(Set.prototype.delete);
      mapCreate = unconstruct(Map);
      mapGet = unapply(Map.prototype.get);
      mapSet = unapply(Map.prototype.set);
      stringToLowerCase = unapply(String.prototype.toLowerCase);
      stringToString = unapply(String.prototype.toString);
      stringMatch = unapply(String.prototype.match);
      stringReplace = unapply(String.prototype.replace);
      stringIndexOf = unapply(String.prototype.indexOf);
      stringTrim = unapply(String.prototype.trim);
      numberToString = unapply(Number.prototype.toString);
      booleanToString = unapply(Boolean.prototype.toString);
      bigintToString = typeof BigInt === "undefined" ? null : unapply(BigInt.prototype.toString);
      symbolToString = typeof Symbol === "undefined" ? null : unapply(Symbol.prototype.toString);
      objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
      objectToString = unapply(Object.prototype.toString);
      regExpTestRaw = RegExp.prototype.test;
      regExpTest = function regExpTest2(regExp, value) {
        if (regExp instanceof RegExp) regExp.lastIndex = 0;
        return apply(regExpTestRaw, regExp, [value]);
      };
      typeErrorCreate = unconstruct(TypeError);
      html$1 = freeze([
        "a",
        "abbr",
        "acronym",
        "address",
        "area",
        "article",
        "aside",
        "audio",
        "b",
        "bdi",
        "bdo",
        "big",
        "blink",
        "blockquote",
        "body",
        "br",
        "button",
        "canvas",
        "caption",
        "center",
        "cite",
        "code",
        "col",
        "colgroup",
        "content",
        "data",
        "datalist",
        "dd",
        "decorator",
        "del",
        "details",
        "dfn",
        "dialog",
        "dir",
        "div",
        "dl",
        "dt",
        "element",
        "em",
        "fieldset",
        "figcaption",
        "figure",
        "font",
        "footer",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "head",
        "header",
        "hgroup",
        "hr",
        "html",
        "i",
        "img",
        "input",
        "ins",
        "kbd",
        "label",
        "legend",
        "li",
        "main",
        "map",
        "mark",
        "marquee",
        "menu",
        "menuitem",
        "meter",
        "nav",
        "nobr",
        "ol",
        "optgroup",
        "option",
        "output",
        "p",
        "picture",
        "pre",
        "progress",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "search",
        "section",
        "select",
        "shadow",
        "slot",
        "small",
        "source",
        "spacer",
        "span",
        "strike",
        "strong",
        "style",
        "sub",
        "summary",
        "sup",
        "table",
        "tbody",
        "td",
        "template",
        "textarea",
        "tfoot",
        "th",
        "thead",
        "time",
        "tr",
        "track",
        "tt",
        "u",
        "ul",
        "var",
        "video",
        "wbr"
      ]);
      svg$1 = freeze([
        "svg",
        "a",
        "altglyph",
        "altglyphdef",
        "altglyphitem",
        "animatecolor",
        "animatemotion",
        "animatetransform",
        "circle",
        "clippath",
        "defs",
        "desc",
        "ellipse",
        "filter",
        "font",
        "g",
        "glyph",
        "glyphref",
        "hkern",
        "image",
        "line",
        "lineargradient",
        "marker",
        "mask",
        "metadata",
        "mpath",
        "path",
        "pattern",
        "polygon",
        "polyline",
        "radialgradient",
        "rect",
        "stop",
        "style",
        "switch",
        "symbol",
        "text",
        "textpath",
        "title",
        "tref",
        "tspan",
        "view",
        "vkern"
      ]);
      svgFilters = freeze([
        "feBlend",
        "feColorMatrix",
        "feComponentTransfer",
        "feComposite",
        "feConvolveMatrix",
        "feDiffuseLighting",
        "feDisplacementMap",
        "feDistantLight",
        "feDropShadow",
        "feFlood",
        "feFuncA",
        "feFuncB",
        "feFuncG",
        "feFuncR",
        "feGaussianBlur",
        "feImage",
        "feMerge",
        "feMergeNode",
        "feMorphology",
        "feOffset",
        "fePointLight",
        "feSpecularLighting",
        "feSpotLight",
        "feTile",
        "feTurbulence"
      ]);
      svgDisallowed = freeze([
        "animate",
        "color-profile",
        "cursor",
        "discard",
        "font-face",
        "font-face-format",
        "font-face-name",
        "font-face-src",
        "font-face-uri",
        "foreignobject",
        "hatch",
        "hatchpath",
        "mesh",
        "meshgradient",
        "meshpatch",
        "meshrow",
        "missing-glyph",
        "script",
        "set",
        "solidcolor",
        "unknown",
        "use"
      ]);
      mathMl$1 = freeze([
        "math",
        "menclose",
        "merror",
        "mfenced",
        "mfrac",
        "mglyph",
        "mi",
        "mlabeledtr",
        "mmultiscripts",
        "mn",
        "mo",
        "mover",
        "mpadded",
        "mphantom",
        "mroot",
        "mrow",
        "ms",
        "mspace",
        "msqrt",
        "mstyle",
        "msub",
        "msup",
        "msubsup",
        "mtable",
        "mtd",
        "mtext",
        "mtr",
        "munder",
        "munderover",
        "mprescripts"
      ]);
      mathMlDisallowed = freeze([
        "maction",
        "maligngroup",
        "malignmark",
        "mlongdiv",
        "mscarries",
        "mscarry",
        "msgroup",
        "mstack",
        "msline",
        "msrow",
        "semantics",
        "annotation",
        "annotation-xml",
        "mprescripts",
        "none"
      ]);
      text = freeze(["#text"]);
      html = freeze([
        "accept",
        "action",
        "align",
        "alt",
        "autocapitalize",
        "autocomplete",
        "autopictureinpicture",
        "autoplay",
        "background",
        "bgcolor",
        "border",
        "capture",
        "cellpadding",
        "cellspacing",
        "checked",
        "cite",
        "class",
        "clear",
        "color",
        "cols",
        "colspan",
        "command",
        "commandfor",
        "controls",
        "controlslist",
        "coords",
        "crossorigin",
        "datetime",
        "decoding",
        "default",
        "dir",
        "disabled",
        "disablepictureinpicture",
        "disableremoteplayback",
        "download",
        "draggable",
        "enctype",
        "enterkeyhint",
        "exportparts",
        "face",
        "for",
        "headers",
        "height",
        "hidden",
        "high",
        "href",
        "hreflang",
        "id",
        "inert",
        "inputmode",
        "integrity",
        "ismap",
        "kind",
        "label",
        "lang",
        "list",
        "loading",
        "loop",
        "low",
        "max",
        "maxlength",
        "media",
        "method",
        "min",
        "minlength",
        "multiple",
        "muted",
        "name",
        "nonce",
        "noshade",
        "novalidate",
        "nowrap",
        "open",
        "optimum",
        "part",
        "pattern",
        "placeholder",
        "playsinline",
        "popover",
        "popovertarget",
        "popovertargetaction",
        "poster",
        "preload",
        "pubdate",
        "radiogroup",
        "readonly",
        "rel",
        "required",
        "rev",
        "reversed",
        "role",
        "rows",
        "rowspan",
        "spellcheck",
        "scope",
        "selected",
        "shape",
        "size",
        "sizes",
        "slot",
        "span",
        "srclang",
        "start",
        "src",
        "srcset",
        "step",
        "style",
        "summary",
        "tabindex",
        "title",
        "translate",
        "type",
        "usemap",
        "valign",
        "value",
        "width",
        "wrap",
        "xmlns"
      ]);
      svg = freeze([
        "accent-height",
        "accumulate",
        "additive",
        "alignment-baseline",
        "amplitude",
        "ascent",
        "attributename",
        "attributetype",
        "azimuth",
        "basefrequency",
        "baseline-shift",
        "begin",
        "bias",
        "by",
        "class",
        "clip",
        "clippathunits",
        "clip-path",
        "clip-rule",
        "color",
        "color-interpolation",
        "color-interpolation-filters",
        "color-profile",
        "color-rendering",
        "cx",
        "cy",
        "d",
        "dx",
        "dy",
        "diffuseconstant",
        "direction",
        "display",
        "divisor",
        "dominant-baseline",
        "dur",
        "edgemode",
        "elevation",
        "end",
        "exponent",
        "fill",
        "fill-opacity",
        "fill-rule",
        "filter",
        "filterunits",
        "flood-color",
        "flood-opacity",
        "font-family",
        "font-size",
        "font-size-adjust",
        "font-stretch",
        "font-style",
        "font-variant",
        "font-weight",
        "fx",
        "fy",
        "g1",
        "g2",
        "glyph-name",
        "glyphref",
        "gradientunits",
        "gradienttransform",
        "height",
        "href",
        "id",
        "image-rendering",
        "in",
        "in2",
        "intercept",
        "k",
        "k1",
        "k2",
        "k3",
        "k4",
        "kerning",
        "keypoints",
        "keysplines",
        "keytimes",
        "lang",
        "lengthadjust",
        "letter-spacing",
        "kernelmatrix",
        "kernelunitlength",
        "lighting-color",
        "local",
        "marker-end",
        "marker-mid",
        "marker-start",
        "markerheight",
        "markerunits",
        "markerwidth",
        "maskcontentunits",
        "maskunits",
        "max",
        "mask",
        "mask-type",
        "media",
        "method",
        "mode",
        "min",
        "name",
        "numoctaves",
        "offset",
        "operator",
        "opacity",
        "order",
        "orient",
        "orientation",
        "origin",
        "overflow",
        "paint-order",
        "path",
        "pathlength",
        "patterncontentunits",
        "patterntransform",
        "patternunits",
        "pointer-events",
        "points",
        "preservealpha",
        "preserveaspectratio",
        "primitiveunits",
        "r",
        "rx",
        "ry",
        "radius",
        "refx",
        "refy",
        "repeatcount",
        "repeatdur",
        "restart",
        "result",
        "rotate",
        "scale",
        "seed",
        "shape-rendering",
        "slope",
        "specularconstant",
        "specularexponent",
        "spreadmethod",
        "startoffset",
        "stddeviation",
        "stitchtiles",
        "stop-color",
        "stop-opacity",
        "stroke-dasharray",
        "stroke-dashoffset",
        "stroke-linecap",
        "stroke-linejoin",
        "stroke-miterlimit",
        "stroke-opacity",
        "stroke",
        "stroke-width",
        "style",
        "surfacescale",
        "systemlanguage",
        "tabindex",
        "tablevalues",
        "targetx",
        "targety",
        "transform",
        "transform-origin",
        "text-anchor",
        "text-decoration",
        "text-orientation",
        "text-rendering",
        "textlength",
        "type",
        "u1",
        "u2",
        "unicode",
        "values",
        "vector-effect",
        "viewbox",
        "visibility",
        "version",
        "vert-adv-y",
        "vert-origin-x",
        "vert-origin-y",
        "width",
        "word-spacing",
        "wrap",
        "writing-mode",
        "xchannelselector",
        "ychannelselector",
        "x",
        "x1",
        "x2",
        "xmlns",
        "y",
        "y1",
        "y2",
        "z",
        "zoomandpan"
      ]);
      mathMl = freeze([
        "accent",
        "accentunder",
        "align",
        "bevelled",
        "close",
        "columnalign",
        "columnlines",
        "columnspacing",
        "columnspan",
        "denomalign",
        "depth",
        "dir",
        "display",
        "displaystyle",
        "encoding",
        "fence",
        "frame",
        "height",
        "href",
        "id",
        "largeop",
        "length",
        "linethickness",
        "lquote",
        "lspace",
        "mathbackground",
        "mathcolor",
        "mathsize",
        "mathvariant",
        "maxsize",
        "minsize",
        "movablelimits",
        "notation",
        "numalign",
        "open",
        "rowalign",
        "rowlines",
        "rowspacing",
        "rowspan",
        "rspace",
        "rquote",
        "scriptlevel",
        "scriptminsize",
        "scriptsizemultiplier",
        "selection",
        "separator",
        "separators",
        "stretchy",
        "subscriptshift",
        "supscriptshift",
        "symmetric",
        "voffset",
        "width",
        "xmlns"
      ]);
      xml = freeze([
        "xlink:href",
        "xml:id",
        "xlink:title",
        "xml:space",
        "xmlns:xlink"
      ]);
      MUSTACHE_EXPR = seal(/{{[\w\W]*|^[\w\W]*}}/g);
      ERB_EXPR = seal(/<%[\w\W]*|^[\w\W]*%>/g);
      TMPLIT_EXPR = seal(/\${[\w\W]*/g);
      TMPL_MARKER = seal(/{{|}}|\${|<%|%>/);
      NON_WHITESPACE = seal(/[^\t\n\f\r ]/);
      NUL = seal(/\u0000/g);
      DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
      ARIA_ATTR = seal(/^aria-[\-\w]+$/);
      IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
      IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
      ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
      DOCTYPE_NAME = seal(/^html$/i);
      CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
      ELEMENT_MARKUP_PROBE = seal(/<[/\w!]/g);
      COMMENT_MARKUP_PROBE = seal(/<[/\w]/g);
      COMMENT_UNSAFE = seal(/<[/\w]|^-?>|--!?>|<!-$/g);
      FALLBACK_TAG_CLOSE = seal(/<\/no(script|embed|frames)/i);
      SELF_CLOSING_TAG = seal(/\/>/i);
      ATTR_VALUE_BREAKOUT = seal(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i);
      LEADING_WHITESPACE = seal(/^[\r\n\t ]+/);
      NODE_TYPE = {
        element: 1,
        text: 3,
        processingInstruction: 7,
        comment: 8,
        document: 9,
        documentFragment: 11
      };
      LITERAL_TEXT_ELEMENTS = freeze(addToSet({}, [
        "style",
        "script",
        "xmp",
        "iframe",
        "noembed",
        "noframes",
        "plaintext",
        "noscript"
      ]));
      ESCAPABLE_TEXT_ELEMENTS = freeze(addToSet({}, ["textarea", "title"]));
      VOID_ELEMENTS = freeze(addToSet({}, [
        "area",
        "base",
        "basefont",
        "bgsound",
        "br",
        "col",
        "embed",
        "frame",
        "hr",
        "img",
        "input",
        "keygen",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr"
      ]));
      getGlobal = function getGlobal2() {
        return typeof window === "undefined" ? null : window;
      };
      _createTrustedTypesPolicy = function _createTrustedTypesPolicy2(trustedTypes, purifyHostElement) {
        if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
        let suffix = null;
        const ATTR_NAME = "data-tt-policy-suffix";
        if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
        const policyName = "dompurify" + (suffix ? "#" + suffix : "");
        try {
          return trustedTypes.createPolicy(policyName, {
            createHTML(html2) {
              return html2;
            },
            createScriptURL(scriptUrl) {
              return scriptUrl;
            }
          });
        } catch (_2) {
          console.warn("TrustedTypes policy " + policyName + " could not be created.");
          return null;
        }
      };
      _createHooksMap = function _createHooksMap2() {
        return {
          afterSanitizeAttributes: [],
          afterSanitizeElements: [],
          afterSanitizeShadowDOM: [],
          beforeSanitizeAttributes: [],
          beforeSanitizeElements: [],
          beforeSanitizeShadowDOM: [],
          uponSanitizeAttribute: [],
          uponSanitizeElement: [],
          uponSanitizeShadowNode: []
        };
      };
      _resolveSetOption = function _resolveSetOption2(cfg, key, fallback, options) {
        return objectHasOwnProperty(cfg, key) && arrayIsArray(cfg[key]) ? addToSet(options.base ? cloneSet(options.base) : {}, cfg[key], options.transform) : fallback;
      };
      _resolveObjectOption = function _resolveObjectOption2(cfg, key, fallback) {
        const value = objectHasOwnProperty(cfg, key) ? cfg[key] : void 0;
        return value && typeof value === "object" ? clone(value) : fallback;
      };
      purify_default = createDOMPurify();
    }
  });

  // node_modules/marked/lib/marked.esm.js
  function ne() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  function Se(a3) {
    E = a3;
  }
  function V(a3) {
    let e = [];
    return (t) => {
      let n = Math.max(0, Math.min(3, t - 1)), r = e[n];
      return r || (r = a3(n), e[n] = r), r;
    };
  }
  function g(a3, e = "") {
    let t = typeof a3 == "string" ? a3 : a3.source, n = { replace: (r, s) => {
      let i = typeof s == "string" ? s : s.source;
      return i = i.replace(O.caret, "$1"), t = t.replace(r, i), n;
    }, getRegex: () => new RegExp(t, e) };
    return n;
  }
  function ut(a3) {
    return g(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", a3 ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", a3 ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", a3 ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", _e ? "(?<![a-zA-Z])" : "").replace("protocol", De).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", _e ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
  }
  function pt(a3) {
    return g(a3).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex();
  }
  function ht(a3) {
    if (a3.url === pe.url) {
      if (a3.text === pe.text) return Ie;
      if (a3.text === ct.text) return Tn;
    }
  }
  function S(a3, e) {
    if (e) {
      if (O.escapeTest.test(a3)) return a3.replace(O.escapeReplace, dt);
    } else if (O.escapeTestNoEncode.test(a3)) return a3.replace(O.escapeReplaceNoEncode, dt);
    return a3;
  }
  function ft(a3) {
    return O.numericCharacterReference.test(a3) ? a3.replace(O.numericCharacterReferenceOrAmpersand, (e, t, n) => {
      if (t === void 0 && n === void 0) return "&amp;";
      let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
      return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "\uFFFD" : r === 38 ? "&amp;" : String.fromCodePoint(r);
    }) : a3;
  }
  function He(a3) {
    try {
      a3 = encodeURI(a3).replace(O.percentDecode, "%");
    } catch {
      return null;
    }
    return a3;
  }
  function me(a3, e) {
    let n = a3.replace(O.findPipe, (r, s, i) => {
      let o = false, l = s;
      for (; --l >= 0 && i[l] === "\\"; ) o = !o;
      return o ? "|" : " |";
    }).split(O.splitPipe);
    if (O.tableContent.test(n[0]) || n.shift(), n.length > 0 && !O.tableContent.test(n[n.length - 1]) && n.pop(), e) if (n.length > e) n.splice(e);
    else for (; n.length < e; ) n.push("");
    for (let r = 0; r < n.length; r++) {
      let s = n[r], i = s.search(O.tableContent);
      if (i === -1) {
        n[r] = "";
        continue;
      }
      let o = s.length;
      for (; !O.tableContent.test(s[o - 1]); ) o--;
      n[r] = s.slice(i, o).replace(O.slashPipe, "|");
    }
    return n;
  }
  function H(a3, e, t) {
    let n = a3.length;
    if (n === 0) return "";
    let r = 0;
    for (; r < n; ) {
      let s = a3.charAt(n - r - 1);
      if (s === e && !t) r++;
      else if (s !== e && t) r++;
      else break;
    }
    return a3.slice(0, n - r);
  }
  function be(a3) {
    let e = a3.length;
    for (; e > 0; ) {
      let t = a3.charCodeAt(e - 1);
      if (t !== 32 && t !== 9 && t !== 10) break;
      e--;
    }
    return a3.slice(0, e);
  }
  function je(a3) {
    let e = a3.split(`
`), t = e.length - 1;
    for (; t >= 0 && O.blankLine.test(e[t]); ) t--;
    return e.length - t <= 2 ? a3 : e.slice(0, t + 1).join(`
`);
  }
  function ae(a3, e = false) {
    let t = e ? O.multipleSpaceGlobal : O.multipleSpaceTabGlobal;
    return a3.trim().replace(t, " ").toLowerCase().toUpperCase().toLowerCase();
  }
  function Ne(a3, e) {
    if (a3.indexOf(e[0]) === -1 && a3.indexOf(e[1]) === -1) return -1;
    let t = 0;
    for (let n = 0; n < a3.length; n++) if (a3[n] === "\\") n++;
    else if (a3[n] === e[0]) t++;
    else if (a3[n] === e[1] && (t--, t < 0)) return n;
    return t > 0 ? -2 : -1;
  }
  function Ze(a3) {
    let e = { "*": -1, _: -1 }, t = -1, n = a3.length;
    for (let r = 0; r < n; r++) {
      let s = a3[r];
      if (s !== "*" && s !== "_" && s !== "~") continue;
      let i = r === 0 ? `
` : a3[r - 1], o = r + 1;
      for (; o < n && a3[o] === s; ) o++;
      i !== " " && i !== "	" && i !== `
` && i !== "\r" && i !== "\f" && (s === "~" ? t = r : e[s] = r), r = o - 1;
    }
    return { maskedSrc: a3, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: t };
  }
  function kt(a3, e) {
    let t = Ze(e), n = oe.get(a3);
    n ? n.push(t) : oe.set(a3, [t]);
  }
  function xt(a3) {
    let e = oe.get(a3);
    e && (e.pop(), e.length === 0 && oe.delete(a3));
  }
  function Re(a3, e, t) {
    let n = oe.get(a3)?.at(-1);
    return n && n.maskedSrc === e ? n.lastPossibleEmStrongCloserIndex[t] : Ze(e).lastPossibleEmStrongCloserIndex[t];
  }
  function Oe(a3, e) {
    let t = oe.get(a3)?.at(-1);
    return t && t.maskedSrc === e ? t.lastPossibleDelCloserIndex : Ze(e).lastPossibleDelCloserIndex;
  }
  function Y(a3, e = 0) {
    let t = e, n = "";
    for (let r of a3) if (r === "	") {
      let s = 4 - t % 4;
      n += " ".repeat(s), t += s;
    } else n += r, t++;
    return n;
  }
  function mt(a3) {
    let e, t = false;
    return a3.map((n) => {
      if (t) return n;
      let { depth: r, expanded: s, keptIndent: i, content: o } = Pn(n, e?.depth ?? 1 / 0);
      if (e?.depth !== r && (e = void 0), e) {
        let c = O.blockquoteFenceClose.exec(o)?.[1];
        return !c || c[0] !== e.marker[0] || c.length < e.marker.length ? i : (e = void 0, s);
      }
      if (t = O.blockquoteListItemStart.test(o), t) return n;
      let l = O.blockquoteFenceOpen.exec(o)?.[1];
      return l && (e = { marker: l, depth: r }), s;
    }).join(`
`);
  }
  function Pn(a3, e) {
    let t = 0, n = 0, r = 0, s = 0, i = "";
    for (; r < e; ) {
      let p = t, u = n;
      for (; a3[p] === " " || a3[p] === "	"; ) u += gt(a3[p], u), p++;
      if (a3[p] !== ">" || u - s > 3) break;
      i += " ".repeat(u - n) + ">", r++, t = p + 1, n = u + 1, s = a3[t] === " " || a3[t] === "	" ? n + 1 : n;
    }
    if (r === 0) return { depth: r, expanded: a3, keptIndent: a3, content: a3 };
    let o = "", l = "";
    for (; (a3[t] === " " || a3[t] === "	") && n < s + 4; ) {
      let p = gt(a3[t], n);
      o += " ".repeat(p), l += n < s && p > 1 ? " ".repeat(p) : a3[t], n += p, t++;
    }
    let c = a3.slice(t);
    return { depth: r, expanded: i + o + c, keptIndent: i + l + c, content: " ".repeat(Math.max(0, n - s)) + c };
  }
  function gt(a3, e) {
    return a3 === "	" ? 4 - e % 4 : 1;
  }
  function yn(a3, e) {
    let t = "";
    for (let n = 0; n < a3.length; n++) {
      if (a3[n] === "`") {
        let r = e.inline.code.exec(a3.slice(n));
        if (r) {
          t += r[0], n += r[0].length - 1;
          continue;
        }
      }
      if (a3[n] === "\\" && (a3[n + 1] === "[" || a3[n + 1] === "]")) {
        t += a3[n + 1], n++;
        continue;
      }
      t += a3[n];
    }
    return t;
  }
  function bt(a3, e, t, n, r) {
    let s = e.href, i = e.title || null, o = yn(a3[1], r), l = a3[0].charAt(0) === "!", c = n.state.inLink, p = n.state.linkEmitted, u = n.state.inRawBlock;
    n.state.inLink = true, n.state.linkEmitted = false;
    let x = n.inlineTokens(a3[1]), b = n.state.linkEmitted;
    if (n.state.linkEmitted = p, n.state.inLink = c, !l) {
      if (b) {
        n.state.inRawBlock = u;
        return;
      }
      n.state.linkEmitted = true;
    }
    return { type: l ? "image" : "link", raw: t, href: s, title: i, text: o, tokens: x };
  }
  function Sn(a3, e, t, n) {
    let r = t.other.indentCodeCompensation.exec(a3);
    if (r === null) return e;
    let s = r[1].length;
    return e.split(`
`).map((i) => {
      let o = t.other.beginningSpace.exec(i);
      if (o === null) return i;
      let [l] = o, c = l.indexOf("	");
      if (c !== -1 && c < s) {
        if (n) return " ".repeat(4 - s) + i.slice(c + 1);
        if (a3[s] === "~") return i;
      }
      return i.slice(Math.min(l.length, s));
    }).join(`
`);
  }
  function _n(a3, e, t) {
    if (a3 === "?") return a3;
    if (a3) {
      let r = t.other.blockquoteFenceClose.exec(e);
      return r && r[1][0] === a3[0] && r[1].length >= a3.length ? "" : a3;
    }
    let n = 0;
    for (; n < 3 && e[n] === " "; ) n++;
    return e[n] === "<" || t.other.blockquoteStart.test(e) || t.other.blockquoteListItemStart.test(e) ? "?" : e[n] !== "`" && e[n] !== "~" ? "" : t.other.blockquoteFenceOpen.exec(e)?.[1] ?? "";
  }
  function Rt(a3, e, t) {
    let n = a3, r;
    for (; !e.test(n) && (r = t.other.nestedBlockMarker.exec(n)); ) n = n.slice(r[0].length);
    return n;
  }
  function Ot(a3, e, t, n) {
    if (!e.includes("<")) return false;
    for (let r = 0; r < e.length; r++) {
      if (e[r] === "\\") {
        r++;
        continue;
      }
      if (e[r] === "`") {
        let o = n.inline.code.exec(e.slice(r));
        if (o) {
          r += o[0].length - 1;
          continue;
        }
      }
      if (e[r] !== "<") continue;
      let s = a3.slice(t + r), i = n.inline.tag.exec(s) || n.inline.autolink.exec(s);
      if (i) {
        if (i[0].length > e.length - r) return true;
        r += i[0].length - 1;
      }
    }
    return false;
  }
  function ve(a3, e, t) {
    let n = e.exec(a3);
    if (n) return { type: "text", raw: n[0], text: t ? n[0] : ft(n[0]), escaped: t };
  }
  function We(a3, e = false) {
    let t;
    for (let n = 0; n < a3.length; n++) {
      let r = a3[n], s = r;
      if (r.type === "codespan" || r.type === "escape" || e && r.type === "text") {
        let i = S(r.text, true);
        i !== r.text && (s = { ...r, text: i });
      } else if (r.type === "link" && r.autolink) {
        let i = S(r.text, true), o = r.tokens, l = o && (o.length === 1 && o[0].type === "text" && o[0].text === r.text ? i !== r.text ? [{ ...o[0], text: i }] : o : We(o, true));
        (i !== r.text || l !== o) && (s = l !== o ? { ...r, text: i, tokens: l } : { ...r, text: i });
      } else if ("tokens" in r && r.tokens) {
        let i = We(r.tokens, e);
        i !== r.tokens && (s = { ...r, tokens: i });
      }
      s !== r ? (t || (t = a3.slice(0, n)), t.push(s)) : t && t.push(r);
    }
    return t || a3;
  }
  function X(a3, e) {
    if (Array.isArray(e)) for (let t = 0; t < e.length; t++) a3.push(e[t]);
    else a3.push(e);
  }
  function P(a3, e) {
    return ee.parse(a3, e);
  }
  function Ln(a3, e) {
    return ee.parseInline(a3, e);
  }
  function An(...a3) {
    return ee.use(...a3), P.defaults = ee.defaults, Se(P.defaults), P;
  }
  var E, J, _e, Ve, O, Tt, wt, Pt, ce, yt, he, Ce, $e, de, Je, Ye, Qe, Ue, Le, St, Ae, _t, It, Ee, Ct, ze, $t, Me, Lt, Ke, et, At, Be, Et, zt, tt, Mt, Bt, Dt, qt, nt, Ht, W, re, se, jt, Nt, rt, Zt, vt, Wt, st, Ft, Gt, Qt, Ut, it, Kt, Xt, Vt, Jt, Yt, en, tn, nn, rn, sn, on, an, ln, un, pn, ot, ke, xe, cn, hn, dn, gn, fn, kn, xn, Xe, mn, bn, De, at, lt, Rn, qe, On, pe, ct, Ie, Tn, ge, ie, wn, dt, oe, L, _, j, F, I, B, In, Cn, $n, fe, ee, Tr, wr, Pr, yr, _r, Ir;
  var init_marked_esm = __esm({
    "node_modules/marked/lib/marked.esm.js"() {
      E = ne();
      J = { exec: () => null };
      _e = ((a3 = "") => {
        try {
          return !!new RegExp("(?<=1)(?<!1)" + a3);
        } catch {
          return false;
        }
      })();
      Ve = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)";
      O = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, leadingSpaceTabGlobal: /^[ \t]+/gm, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, setextContinuationIndent: /\n[ \t]+/g, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\][ \t]+\S/, listReplaceTask: /^\[[ xX]\][ \t]+/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: new RegExp(Ve + "(?:\\n|$)"), tableDelimiter: /[:|]/, tableContent: /[^ \t\r\n]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (a3) => new RegExp(`^( {0,3}${a3})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: V((a3) => new RegExp(`^ {0,${a3}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: V((a3) => new RegExp(`^ {0,${a3}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: V((a3) => new RegExp(`^ {0,${a3}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: V((a3) => new RegExp(`^ {0,${a3}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: V((a3) => new RegExp(`^ {0,${a3}}#`)), htmlBeginRegex: V((a3) => new RegExp(`^ {0,${a3}}(?:</?(?:${$e})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: V((a3) => new RegExp(`^ {0,${a3}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/ };
      Tt = /^(?:[ \t]*(?:\n|$))+/;
      wt = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
      Pt = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/;
      ce = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
      yt = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/;
      he = / {0,3}#{1,6}(?:[ \t\n]|$)/;
      Ce = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
      $e = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
      de = g(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", $e).getRegex();
      Je = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/;
      Ye = (a3, e = O.listInterruptsParagraph) => g(Je).replace("listInterrupt", e).replace(/bull/g, Ce).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, a3).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, de).getRegex();
      Qe = Ye(he);
      Ue = g(Je).replace("listInterrupt", O.listInterruptsParagraph).replace(/bull/g, Ce).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, he).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, de).getRegex();
      Le = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/;
      St = /^[^\n]+/;
      Ae = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/;
      _t = g(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Ae).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex();
      It = g(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, Ce).getRegex();
      Ee = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
      Ct = g("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", Ee).replace("tag", $e).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex();
      ze = (a3, e = he) => g(Le).replace("hr", ce).replace("heading", e).replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", a3).replace("html", de).getRegex();
      $t = ze(O.listInterruptsParagraph);
      Me = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/;
      Lt = ze(Me);
      Ke = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/;
      et = (a3) => g(/^(first)(?:next)*/).replace("first", g(Ke).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", g(Ke).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, a3).getRegex();
      At = et(Lt);
      Be = { blockquote: At, code: wt, def: _t, fences: Pt, heading: yt, hr: ce, html: Ct, lheading: Qe, lheadingAfterDef: g(Qe).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), list: It, newline: Tt, paragraph: $t, table: J, text: St };
      Et = g(Ve + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", ce).replace("heading", he).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", Me).replace("html", de).getRegex();
      zt = { ...Be, lheading: Ue, lheadingAfterDef: g(Ue).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), table: Et, paragraph: g(Le).replace("hr", ce).replace("heading", he).replace("|lheading", "").replace("table", O.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", O.listInterruptsParagraph).replace("html", de).getRegex() };
      tt = / {0,3}#{1,6}(?:\s|$)/;
      Mt = Ye(tt, /bull /);
      Bt = { ...Be, blockquote: et(ze(Me, tt)), html: g(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", Ee).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: J, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: g(Le).replace("hr", ce).replace("heading", ` *#{1,6} *[^
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", Mt).getRegex() };
      Dt = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
      qt = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
      nt = /^( {2,}|\\)\n(?!\s*$)[ \t]*/;
      Ht = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
      W = /[\p{P}\p{S}]/u;
      re = /[\s\p{P}\p{S}]/u;
      se = /[^\s\p{P}\p{S}]/u;
      jt = g(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, re).getRegex();
      Nt = /[\p{Pi}\p{Ps}"']/u;
      rt = /(?!~)[\p{P}\p{S}]/u;
      Zt = /(?!~)[\s\p{P}\p{S}]/u;
      vt = /(?:[^\s\p{P}\p{S}]|~)/u;
      Wt = g(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", _e ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex();
      st = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/;
      Ft = g(st, "u").replace(/punct/g, W).getRegex();
      Gt = g(st, "u").replace(/punct/g, rt).getRegex();
      Qt = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/;
      Ut = g(Qt, "u").replace(/openQuote/g, Nt).replace(/punct/g, W).getRegex();
      it = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
      Kt = g(it, "gu").replace(/notPunctSpace/g, se).replace(/punctSpace/g, re).replace(/punct/g, W).getRegex();
      Xt = g(it, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${se.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, vt).replace(/punctSpace/g, Zt).replace(/punct/g, rt).getRegex();
      Vt = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)";
      Jt = g(Vt, "gu").replace(/notPunctSpace/g, se).replace(/punctSpace/g, re).replace(/punct/g, W).getRegex();
      Yt = g("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, se).replace(/punctSpace/g, re).replace(/punct/g, W).getRegex();
      en = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)";
      tn = g(en, "gu").replace(/notPunctSpace/g, se).replace(/punctSpace/g, re).replace(/punct/g, W).getRegex();
      nn = g(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, W).getRegex();
      rn = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
      sn = g(rn, "gu").replace(/notPunctSpace/g, se).replace(/punctSpace/g, re).replace(/punct/g, W).getRegex();
      on = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g;
      an = g(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, W).getRegex();
      ln = g(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
      un = g(Ee).replace("(?:-->|$)", "-->").getRegex();
      pn = g("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", un).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
      ot = /\[(?:\\[\s\S]|[^\[\]\\])*\]/;
      ke = g(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", ot).getRegex();
      xe = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/;
      cn = g(/\((?:char)*\)/).replace("char", xe).getRegex();
      hn = g(/\((?:char|p1)*\)/).replace("char", xe).replace("p1", cn).getRegex();
      dn = g(/\((?:char|p2)*\)/).replace("char", xe).replace("p2", hn).getRegex();
      gn = g(/(?!<)(?:char|p3)+/).replace("char", xe).replace("p3", dn).getRegex();
      fn = g(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", ke).replace("href", g(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", gn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex();
      kn = g(/^!?\[(label)\]\[(ref)\]/).replace("label", ke).replace("ref", Ae).getRegex();
      xn = g(/^!?\[(ref)\](?:\[\])?/).replace("ref", Ae).getRegex();
      Xe = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/;
      mn = g(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", ot).getRegex();
      bn = g("reflink|nolink(?!\\()", "g").replace("reflink", g(/^!?\[(label)\]\[(ref)\]/).replace("label", mn).replace("ref", Xe).getRegex()).replace("nolink", g(/^!?\[(ref)\](?:\[\])?/).replace("ref", Xe).getRegex()).getRegex();
      De = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
      at = /[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/;
      lt = g(/[A-Za-z0-9._+-]+@domain/).replace("domain", at).getRegex();
      Rn = g(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, lt).getRegex();
      qe = { _backpedal: J, anyPunctuation: on, anyPunctuationOutsideCode: an, autolink: ln, blockSkip: Wt, br: nt, code: qt, del: J, delLDelim: J, delRDelim: J, emStrongLDelim: Ft, emStrongRDelimAst: Kt, emStrongRDelimUnd: Yt, escape: Dt, link: fn, nolink: xn, punctuation: jt, reflink: kn, reflinkSearch: bn, tag: pn, text: Ht, url: J };
      On = { ...qe, emStrongLDelim: Ut, emStrongRDelimAst: Jt, emStrongRDelimUnd: tn, link: g(/^!?\[(label)\]\((.*?)\)/).replace("label", ke).getRegex(), reflink: g(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ke).getRegex() };
      pe = { ...qe, emStrongRDelimAst: Xt, emStrongLDelim: Gt, delLDelim: nn, delRDelim: sn, url: g(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", Rn).replace("protocol", De).replace("email", g(lt).replace("@", "(@)").getRegex()).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: ut(true) };
      ct = { ...pe, br: g(nt).replace("{2,}", "*").getRegex(), text: pt(pe.text) };
      Ie = { bare: g(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/, "g").replace("domain", at).getRegex(), urlStart: g(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", De).getRegex(), text: ut(false) };
      Tn = { ...Ie, text: pt(Ie.text) };
      ge = { normal: Be, gfm: zt, pedantic: Bt };
      ie = { normal: qe, gfm: pe, breaks: ct, pedantic: On };
      wn = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      dt = (a3) => wn[a3];
      oe = /* @__PURE__ */ new WeakMap();
      L = class {
        options;
        rules;
        lexer;
        constructor(e) {
          this.options = e || E;
        }
        space(e) {
          let t = this.rules.block.newline.exec(e);
          if (t && t[0].length > 0) return { type: "space", raw: t[0] };
        }
        code(e) {
          if (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def") return;
          let t = this.rules.block.code.exec(e);
          if (t) {
            let n = this.options.pedantic ? t[0] : je(t[0]), r = n.replace(this.rules.other.codeRemoveIndent, "");
            return { type: "code", raw: n, codeBlockStyle: "indented", text: r };
          }
        }
        fences(e) {
          let t = this.rules.block.fences.exec(e);
          if (t) {
            let n = t[0], r = Sn(n, t[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
            t[3] !== void 0 && (r === "" || r.endsWith(`
`)) && (r += `
`);
            let s = t[2];
            if (s) {
              let i = 0, o = s.length;
              for (; i < o && (s[i] === " " || s[i] === "	"); ) i++;
              for (; o > i && (s[o - 1] === " " || s[o - 1] === "	"); ) o--;
              s = s.slice(i, o).replace(this.rules.inline.anyPunctuation, "$1");
            }
            return { type: "code", raw: n, lang: s, text: r };
          }
        }
        heading(e) {
          let t = this.rules.block.heading.exec(e);
          if (t) {
            let n = t[2].trim();
            if (this.rules.other.endingHash.test(n)) {
              let r = H(n, "#");
              (this.options.pedantic || !r || this.rules.other.endingSpaceTabChar.test(r)) && (n = r.trim());
            }
            return { type: "heading", raw: H(t[0], `
`), depth: t[1].length, text: n, tokens: this.lexer.inline(n) };
          }
        }
        hr(e) {
          let t = this.rules.block.hr.exec(e);
          if (t) return { type: "hr", raw: H(t[0], `
`) };
        }
        blockquote(e) {
          let t = this.rules.block.blockquote.exec(e);
          if (t) {
            let n = H(t[0], `
`).split(`
`), r = "", s = "", i = [];
            for (; n.length > 0; ) {
              let o = false, l = [], c;
              for (c = 0; c < n.length; c++) if (this.rules.other.blockquoteStart.test(n[c])) l.push(n[c]), o = true;
              else if (!o) l.push(n[c]);
              else break;
              n = n.slice(c);
              let p = l.join(`
`), x = (this.lexer.state.top && !this.lexer.state.inBlockquote && p.includes("	") ? mt(l) : p).replace(this.rules.other.blockquoteMarkerWhitespace, (m, w, T) => T.startsWith(" ") ? w + " " + T.slice(1) : w + Y(T, w.length)).replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
              r = r ? `${r}
${p}` : p, s = s ? `${s}
${x}` : x;
              let b = this.lexer.state.top, f = this.lexer.state.inBlockquote, k = this.lexer.state.lastToken;
              if (this.lexer.state.top = true, this.lexer.state.inBlockquote = true, this.lexer.blockTokens(x, i, true), this.lexer.state.top = b, this.lexer.state.inBlockquote = f, n.length === 0) break;
              let h = i.length - 1;
              for (; !this.options.pedantic && h >= 0 && i[h].type === "space"; ) h--;
              let R = i[h], d = i.slice(h + 1).map((m) => m.raw).join("");
              if (R?.type === "code" || R?.type === "heading" || R?.type === "hr" || R?.type === "html" || R?.type === "table") break;
              if (R?.type === "blockquote") {
                let m = R, w = n.join(`
`), T = m.raw + d + `
` + w.replace(this.rules.other.blockquoteSetextReplace2, "");
                this.lexer.state.inBlockquote = true, this.lexer.state.lastToken = i[h - 1];
                let z = this.blockquote(T);
                this.lexer.state.inBlockquote = f, this.lexer.state.lastToken = k, i.splice(h, i.length - h, z);
                let M = T.slice(z.raw.length), A = M.startsWith(`
`) ? M.slice(1) : M, $ = A ? A.split(`
`).length : 0, q = $ ? n.slice(0, -$) : n;
                if (q.length > 0 && (r = `${r}
${q.join(`
`)}`), s = s.substring(0, s.length - d.length - m.text.length) + z.text, n = n.slice(q.length), n.length > 0 && this.rules.other.blockquoteStart.test(n[0])) continue;
                break;
              } else if (R?.type === "list") {
                let m = R, w = ($) => ($.includes("	") ? $.replace(this.rules.other.blockquoteMarkerWhitespace, (le, G, C) => C.startsWith(" ") ? G + " " + C.slice(1) : G + Y(C, G.length)) : $).replace(this.rules.other.blockquoteSetextReplace2, ""), T = m.raw + d + `
` + w(n.join(`
`));
                this.lexer.state.inBlockquote = true, this.lexer.state.lastToken = i[h - 1];
                let z = this.list(T);
                this.lexer.state.top = b, this.lexer.state.inBlockquote = f, this.lexer.state.lastToken = k, i.splice(h, i.length - h, z);
                let M = m.raw.length + d.length, A = z.raw.length > M ? T.slice(M + 1, z.raw.length).split(`
`).length : 0;
                if (A > 0) {
                  let $ = n.slice(0, A).join(`
`);
                  r = `${r}
${$}`, s = `${s}
${w($)}`;
                }
                if (n = n.slice(A), n.length > 0 && !this.rules.other.blockquoteStart.test(n[0])) break;
                continue;
              }
            }
            return { type: "blockquote", raw: r, tokens: i, text: s };
          }
        }
        list(e) {
          let t = this.rules.block.list.exec(e);
          if (t) {
            if (!this.options.pedantic && this.lexer.state.lastToken?.type === "text" && !this.rules.other.listInterruptsParagraph.test(e)) return;
            let n = e, r = () => n.length - e.length, s = t[1].trim(), i = s.length > 1, o = { type: "list", raw: "", ordered: i, start: i ? +s.slice(0, -1) : "", loose: false, items: [] };
            s = i ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`, this.options.pedantic && (s = i ? s : "[*+-]");
            let l = this.rules.other.listItemRegex(s), c = false;
            for (; e; ) {
              let b = false, f = "";
              if (!(t = l.exec(e)) || this.rules.block.hr.test(e)) break;
              let k = r();
              e = e.substring(t[0].length);
              let h = t[2].split(`
`, 1)[0], R = t[1].length, d = this.options.pedantic ? Y(h, R) : h.replace(this.rules.other.leadingSpaceTab, (M) => Y(M, R)), m = e.split(`
`, 1)[0], w = this.rules.other.blankLine.test(d), T = 0;
              if (this.options.pedantic ? (T = 2, f = d.replace(this.rules.other.leadingSpaceTab, "")) : w ? T = R + 1 : (T = d.search(this.rules.other.nonSpaceChar), T = T > 4 ? 1 : T, f = d.slice(T), d = f, T += R), w && this.rules.other.blankLine.test(m)) {
                do
                  e = e.substring(m.length + 1), m = e.split(`
`, 1)[0];
                while (e && this.rules.other.blankLine.test(m));
                b = true;
              }
              if (!b) {
                let M = this.rules.other.nextBulletRegex(T), A = this.rules.other.hrRegex(T), $ = this.rules.other.fencesBeginRegex(T), q = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(T) : this.rules.other.headingBeginRegex(T), le = this.rules.other.htmlBeginRegex(T), G = this.rules.other.blockquoteBeginRegex(T), C = false, D = this.options.pedantic ? -2 : -1, Q = 0, U = 0, K = "", Te = 0;
                for (; e; ) {
                  let Fe = e.split(`
`, 1)[0], N;
                  if (m = Fe, this.options.pedantic ? (m = m.replace(this.rules.other.listReplaceNesting, "  "), N = m) : N = m.replace(this.rules.other.leadingSpaceTab, (Z) => Y(Z)), $.test(m) || q.test(m) || le.test(m) || G.test(m) || M.test(m) || A.test(m)) break;
                  if (N.search(this.rules.other.nonSpaceChar) >= T || this.rules.other.blankLine.test(m)) f += `
` + N.slice(T), C = false;
                  else {
                    if (w) break;
                    if (!this.options.pedantic && !C && K !== "?") {
                      for (let y of f.slice(Te).split(`
`)) K = _n(K, y, this.rules);
                      if (Te = f.length + 1, K && K !== "?") break;
                    }
                    if (D > -2 && U <= f.length) {
                      for (let y of f.slice(U).split(`
`)) {
                        let te = y.search(this.rules.other.nonSpaceChar);
                        if (D >= 0 && te >= 0 && (te >= D + 4 || !this.rules.other.listTextInterrupt.test(y.slice(te)))) continue;
                        D = -1;
                        let v = y.includes("	") ? y : Rt(y, A, this.rules), ue = v.search(this.rules.other.nonSpaceChar);
                        if (ue < 0 || ue > 3) continue;
                        let ye = v.slice(ue);
                        if (!this.rules.other.listTextInterrupt.test(ye)) D = y.length - ye.length, Q = v === y ? D + 4 : 0;
                        else if ("`~<".includes(ye[0])) {
                          D = -2;
                          break;
                        }
                      }
                      U = f.length + 1;
                    }
                    let Z = d;
                    if (!this.options.pedantic && !f.includes(`
`) && !d.includes("	") && (Z = Rt(d, A, this.rules), this.rules.other.blankLine.test(Z))) break;
                    let we = !C && Z.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4;
                    if (!C) {
                      if (we && D < 0 || $.test(Z) || q.test(Z) || le.test(Z) || A.test(Z)) break;
                      if (!this.options.pedantic) {
                        let y = d.replace(this.rules.other.nestedContainerMarkers, "");
                        if (this.rules.block.fences.test(y) || this.rules.block.heading.test(y) || this.rules.block.hr.test(y)) break;
                      }
                    }
                    let Ge = !this.options.pedantic && this.rules.other.listSetextUnderline.test(m) && (we || C || !m.includes("	") && this.rules.block.lheading.test(`${d}
${m}`)) ? " ".repeat(we ? Q : D >= 0 && !Q ? 0 : 4) + m.trimStart() : m, Pe = !this.options.pedantic && !C && N.startsWith("    ") ? this.rules.block.list.exec(d) : null;
                    if (Pe?.[2]) {
                      let y = Pe[1].length, te = Pe[2].replace(this.rules.other.leadingSpaceTab, (ue) => Y(ue, y)), v = te.search(this.rules.other.nonSpaceChar);
                      v > 0 && v <= 4 && !this.rules.other.nestedBlockMarker.test(te.slice(v)) && N.search(this.rules.other.nonSpaceChar) >= y + v && this.rules.other.listInterruptsParagraph.test(N.slice(y + v)) && (Ge = `    ${N}`);
                    }
                    f += `
` + Ge, U = f.length + 1, Te = U, C = true;
                  }
                  w = this.rules.other.blankLine.test(m), e = e.substring(Fe.length + 1), d = N.slice(T);
                }
              }
              let z = n.slice(k, r());
              o.loose || (c ? o.loose = true : this.rules.other.doubleBlankLine.test(z) && (c = true)), o.items.push({ type: "list_item", raw: z, task: !!this.options.gfm && this.rules.other.listIsTask.test(f), loose: false, text: f, tokens: [] });
            }
            let p = o.items.at(-1);
            if (p) p.raw = be(p.raw), p.text = be(p.text);
            else return;
            o.raw = be(n.slice(0, r()));
            let u = [], x = this.lexer.state.top;
            for (let b of o.items) if (this.lexer.state.top = false, u.push(this.lexer.inlineQueue.length), b.tokens = this.lexer.blockTokens(b.text, []), !o.loose) {
              let f = b.tokens.filter((h) => h.type === "space"), k = f.length > 0 && f.some((h) => this.rules.other.anyLine.test(h.raw));
              o.loose = k;
            }
            this.lexer.state.top = x;
            for (let b = 0; b < o.items.length; b++) {
              let f = o.items[b], k = f.tokens[0];
              if (f.task && (k?.type === "text" || k?.type === "paragraph")) {
                f.text = f.text.replace(this.rules.other.listReplaceTask, ""), k.raw = k.raw.replace(this.rules.other.listReplaceTask, ""), k.text = k.text.replace(this.rules.other.listReplaceTask, "");
                let h = this.lexer.inlineQueue;
                for (let d = u[b]; d < h.length; d++) if (h[d].tokens === k.tokens) {
                  h[d].src = h[d].src.replace(this.rules.other.listReplaceTask, "");
                  break;
                }
                let R = this.rules.other.listTaskCheckbox.exec(f.raw);
                if (R) {
                  let d = { type: "checkbox", raw: R[0] + " ", checked: R[0] !== "[ ]" };
                  f.checked = d.checked, o.loose ? k.tokens ? (k.raw = d.raw + k.raw, k.text = d.raw + k.text, k.tokens.unshift(d)) : f.tokens.unshift({ type: "paragraph", raw: d.raw, text: d.raw, tokens: [d] }) : f.tokens.unshift(d);
                }
              } else f.task && (f.task = false);
            }
            if (o.loose) for (let b of o.items) {
              b.loose = true;
              for (let f of b.tokens) f.type === "text" && (f.type = "paragraph");
            }
            return o;
          }
        }
        html(e) {
          let t = this.rules.block.html.exec(e);
          if (t) {
            let n = this.lexer.state.lastToken?.type;
            if (!this.options.pedantic && (n === "paragraph" || n === "text") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
            let r = je(t[0]);
            return { type: "html", block: true, raw: r, pre: t[1] === "pre" || t[1] === "script" || t[1] === "style", text: r };
          }
        }
        def(e) {
          let t = this.rules.block.def.exec(e);
          if (t) {
            if (!this.rules.other.startAngleBracket.test(t[2]) && Ne(t[2], "()") !== -1) return;
            let n = ae(t[1], this.options.pedantic), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", s = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
            return { type: "def", tag: n, raw: H(t[0], `
`), href: r, title: s };
          }
        }
        table(e) {
          let t, n;
          if (this.options.gfm && !this.options.pedantic) {
            let o = this.rules.other.tableHeader.exec(e);
            if (!o || !this.rules.other.tableDelimiter.test(o[2]) || (t = me(o[1]), n = o[2].replace(this.rules.other.tableAlignChars, "").split("|"), t.length !== n.length)) return;
          }
          let r = this.rules.block.table.exec(e);
          if (!r || !this.rules.other.tableDelimiter.test(r[2])) return;
          t ??= me(r[1]), n ??= r[2].replace(this.rules.other.tableAlignChars, "").split("|");
          let s = this.rules.other.tableContent.test(r[3] ?? "") ? r[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], i = { type: "table", raw: H(r[0], `
`), header: [], align: [], rows: [] };
          if (t.length === n.length) {
            for (let o of n) this.rules.other.tableAlignRight.test(o) ? i.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? i.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? i.align.push("left") : i.align.push(null);
            for (let o = 0; o < t.length; o++) i.header.push({ text: t[o], tokens: this.lexer.inline(t[o]), header: true, align: i.align[o] });
            for (let o of s) i.rows.push(me(o, i.header.length).map((l, c) => ({ text: l, tokens: this.lexer.inline(l), header: false, align: i.align[c] })));
            return i;
          }
        }
        lheading(e) {
          let n = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? this.rules.block.lheadingAfterDef : this.rules.block.lheading).exec(e);
          if (n) {
            let r = n[1].trim();
            return !this.options.pedantic && r.includes(`
`) && (r = r.replace(this.rules.other.setextContinuationIndent, `
`)), { type: "heading", raw: H(n[0], `
`), depth: n[2].charAt(0) === "=" ? 1 : 2, text: r, tokens: this.lexer.inline(r) };
          }
        }
        paragraph(e) {
          let t = this.rules.block.paragraph.exec(e);
          if (t) {
            let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1], r = n.indexOf(`
`) === -1 && n.charCodeAt(0) > 32 ? n : n.replace(this.rules.other.leadingSpaceTabGlobal, "");
            return { type: "paragraph", raw: t[0], text: r, tokens: this.lexer.inline(r) };
          }
        }
        text(e) {
          let t = this.rules.block.text.exec(e);
          if (t) {
            let n = t[0], r = t[0], s = this.rules.other.textIndentedContinuation.exec(e.slice(n.length));
            return s && (n += s[0], r += s[0].replace(this.rules.other.codeRemoveIndent, "")), { type: "text", raw: n, text: r, tokens: this.lexer.inline(r) };
          }
        }
        escape(e) {
          if (e.charCodeAt(0) !== 92) return;
          let t = this.rules.inline.escape.exec(e);
          if (t) return { type: "escape", raw: t[0], text: t[1] };
        }
        tag(e) {
          if (e.charCodeAt(0) !== 60) return;
          let t = this.rules.inline.tag.exec(e);
          if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t[0] };
        }
        link(e) {
          if (this.lexer.state.linkParenPossible === false) return;
          let t = e.charCodeAt(0);
          if (t !== 91 && t !== 33) return;
          let n = this.rules.inline.link.exec(e);
          if (n) {
            let r = n[0].charAt(0) === "!" ? 2 : 1;
            if (!this.options.pedantic && Ot(e, n[1], r, this.rules)) return;
            let s = n[2].trim();
            if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
              if (!this.rules.other.endAngleBracket.test(s)) return;
              let c = H(s.slice(0, -1), "\\");
              if ((s.length - c.length) % 2 === 0) return;
            } else {
              let c = Ne(n[2], "()");
              if (c === -2) return;
              if (c > -1) {
                let u = (n[0].charAt(0) === "!" ? 5 : 4) + n[1].length + c;
                n[2] = n[2].substring(0, c), n[0] = n[0].substring(0, u).trim(), n[3] = "";
              }
            }
            let i = H(n[0].slice(0, -1), "\\");
            if ((n[0].length - i.length) % 2 === 0) return;
            let o = n[2], l = "";
            if (this.options.pedantic) {
              let c = this.rules.other.pedanticHrefTitle.exec(o);
              c && (o = c[1], l = c[3]);
            } else l = n[3] ? n[3].slice(1, -1) : "";
            return this.options.pedantic && (o = o.trim()), this.rules.other.startAngleBracket.test(o) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s) ? o = o.slice(1) : o = o.slice(1, -1)), bt(n, { href: o && o.replace(this.rules.inline.anyPunctuation, "$1"), title: l && l.replace(this.rules.inline.anyPunctuation, "$1") }, n[0], this.lexer, this.rules);
          }
        }
        reflink(e, t) {
          let n = e.charCodeAt(0);
          if (n !== 91 && n !== 33) return;
          let r;
          if ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e))) {
            let s = r[0].charAt(0) === "!" ? 2 : 1;
            if (!this.options.pedantic && Ot(e, r[1], s, this.rules)) return;
            let i = t[ae(r[2] || r[1], this.options.pedantic)];
            if (!i) {
              let o = r[0].charAt(0);
              return { type: "text", raw: o, text: o };
            }
            return bt(r, i, r[0], this.lexer, this.rules);
          }
        }
        emStrong(e, t, n = "") {
          let r = this.rules.inline.emStrongLDelim.exec(e);
          if (!r || !r[1] && !r[2] && !r[3] && !r[4]) return;
          let s = r[0][0], i = n === s, o = t.length - e.length, l = o;
          for (; !this.options.pedantic && l > 0 && t[l - 1] === s; ) l--;
          let c = [...t.slice(Math.max(0, l - 2), l)].at(-1) ?? "", p = c === "*" || c === "_" || this.rules.inline.punctuation.test(c);
          l < o && (n = c);
          let u = l < o ? p : n === "*" || n === "_" || this.rules.inline.punctuation.test(n);
          if (r[4] && this.rules.other.unicodeAlphaNumeric.test(n)) return;
          let x = r[1] || r[3] || "";
          if (!x || !n || u) {
            let b = [...r[0]].length - 1, f, k, h = b, R = 0, d = 0, m = 0, w = 0, T = s === "*" ? "_" : "*", z = o - l + b, M = !this.options.pedantic && !!c.trim() && (!!x || s === "*" && !p);
            if (s !== "*" && s !== "_") return;
            let A = s === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, $ = Re(this, t, s), q = t.length - e.length + b;
            if ($ < q) return;
            t = t.slice(-1 * e.length + b);
            let le = $ - q;
            for (A.lastIndex = 0; (r = A.exec(t)) !== null && !(r.index > le); ) {
              if (f = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !f) continue;
              k = [...f].length;
              let G = k > h - b, C = k <= d && !!((m + k) % 3 || !(m % 3 || k % 3));
              if (C) {
                for (; w < r.index && t[w] !== T; ) w++;
                C = w >= r.index;
              }
              if (r[3] || r[4]) {
                h += k;
                continue;
              } else if ((r[5] || r[6] || M && G) && z % 3 && !((z + k) % 3)) {
                if (i && (r[5] || r[6])) break;
                C ? (R -= k, d -= k) : (R += k, !this.options.pedantic && (r[5] || r[6]) && (d += k, m = k));
                continue;
              }
              if (C && h <= k) break;
              if (h -= k, G && (d = 0), h > 0) continue;
              k = Math.min(k, k + h + R);
              let D = [...r[0]][0].length, Q = e.slice(0, b + r.index + D + k);
              if (Math.min(b, k) % 2) {
                let K = Q.slice(1, -1);
                return { type: "em", raw: Q, text: K, tokens: this.lexer.inlineTokens(K) };
              }
              let U = Q.slice(2, -2);
              return { type: "strong", raw: Q, text: U, tokens: this.lexer.inlineTokens(U) };
            }
          }
        }
        codespan(e) {
          if (e.charCodeAt(0) !== 96) return;
          let t = this.rules.inline.code.exec(e);
          if (t) {
            let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(n), s = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
            return r && s && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n };
          }
        }
        br(e) {
          let t = e.charCodeAt(0);
          if (t !== 32 && t !== 92 && t !== 10) return;
          let n = this.rules.inline.br.exec(e);
          if (n) return { type: "br", raw: n[0] };
        }
        del(e, t, n = "") {
          if (e.charCodeAt(0) !== 126) return;
          let r = this.rules.inline.delLDelim.exec(e);
          if (!r) return;
          if (!(r[1] || "") || !n || this.rules.inline.punctuation.test(n)) {
            let i = [...r[0]].length - 1, o, l, c = i, p = this.rules.inline.delRDelim, u = Oe(this, t), x = t.length - e.length + i;
            if (u < x) return;
            t = t.slice(-1 * e.length + i);
            let b = u - x;
            for (p.lastIndex = 0; (r = p.exec(t)) !== null && !(r.index > b); ) {
              if (o = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !o || (l = [...o].length, l !== i)) continue;
              if (r[3] || r[4]) {
                c += l;
                continue;
              }
              if (c -= l, c > 0) continue;
              l = Math.min(l, l + c);
              let f = [...r[0]][0].length, k = e.slice(0, i + r.index + f + l), h = k.slice(i, -i);
              return { type: "del", raw: k, text: h, tokens: this.lexer.inlineTokens(h) };
            }
          }
        }
        autolink(e) {
          if (e.charCodeAt(0) !== 60) return;
          let t = this.rules.inline.autolink.exec(e);
          if (t) {
            let n, r;
            return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), { type: "link", raw: t[0], text: n, href: r, autolink: true, tokens: [{ type: "text", raw: n, text: n }] };
          }
        }
        url(e) {
          let t;
          if (t = this.rules.inline.url.exec(e)) {
            let n, r;
            if (t[2] === "@") n = t[0], r = "mailto:" + n;
            else {
              let s;
              do
                s = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
              while (s !== t[0]);
              n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
            }
            return { type: "link", raw: t[0], text: n, href: r, autolink: true, tokens: [{ type: "text", raw: n, text: n }] };
          }
        }
        inlineText(e) {
          return ve(e, this.rules.inline.text, this.lexer.state.inRawBlock);
        }
      };
      _ = class a {
        tokens;
        options;
        state;
        inlineQueue;
        tokenizer;
        constructor(e) {
          this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || E, this.options.tokenizer = this.options.tokenizer || new L(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, linkEmitted: false, linkParenPossible: true, top: true, inBlockquote: false };
          let t = { other: O, block: ge.normal, inline: ie.normal };
          this.options.pedantic ? (t.block = ge.pedantic, t.inline = ie.pedantic) : this.options.gfm && (t.block = ge.gfm, this.options.breaks ? t.inline = ie.breaks : t.inline = ie.gfm), this.tokenizer.rules = t;
        }
        static get rules() {
          return { block: ge, inline: ie };
        }
        static lex(e, t) {
          return new a(t).lex(e);
        }
        static lexInline(e, t) {
          let n = new a(t);
          return e.includes("\r") && (e = e.replace(O.carriageReturn, `
`)), n.inlineTokens(e);
        }
        lex(e) {
          e = e.replace(O.carriageReturn, `
`), this.blockTokens(e, this.tokens);
          for (let t = 0; t < this.inlineQueue.length; t++) {
            let n = this.inlineQueue[t];
            this.state.inRawBlock = false, this.inlineTokens(n.src, n.tokens);
          }
          return this.inlineQueue = [], this.tokens;
        }
        blockTokens(e, t = [], n = false) {
          this.tokenizer.lexer = this;
          let r = this.state.lastToken;
          this.options.pedantic && (e = e.replace(O.tabCharGlobal, "    ").replace(O.spaceLine, ""));
          let s = 1 / 0, i, o = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === L.prototype.paragraph;
          for (; e; ) {
            if (e.length < s) s = e.length;
            else {
              this.#r(e.charCodeAt(0));
              break;
            }
            this.state.lastToken = t.at(-1);
            let l;
            if (this.options.extensions?.block?.some((p) => (l = p.call({ lexer: this }, e, t)) ? (e = e.substring(l.raw.length), t.push(l), true) : false)) continue;
            if (l = this.tokenizer.space(e)) {
              e = e.substring(l.raw.length);
              let p = t.at(-1);
              l.raw.length === 1 && p !== void 0 ? p.raw += `
` : t.push(l);
              continue;
            }
            if (l = this.tokenizer.code(e)) {
              e = e.substring(l.raw.length);
              let p = t.at(-1);
              p?.type === "paragraph" || p?.type === "text" ? (p.raw += (p.raw.endsWith(`
`) ? "" : `
`) + l.raw, p.text += `
` + l.text, this.inlineQueue.at(-1).src = p.text) : t.push(l);
              continue;
            }
            if (l = this.tokenizer.fences(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.heading(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.hr(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.blockquote(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.list(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.html(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.def(e)) {
              e = e.substring(l.raw.length);
              let p = t.at(-1);
              p?.type === "paragraph" || p?.type === "text" ? (p.raw += (p.raw.endsWith(`
`) ? "" : `
`) + l.raw, p.text += `
` + l.raw, this.inlineQueue.at(-1).src = p.text) : (this.tokens.links[l.tag] || (this.tokens.links[l.tag] = { href: l.href, title: l.title }), t.push(l));
              continue;
            }
            if (l = this.tokenizer.table(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            if (l = this.tokenizer.lheading(e)) {
              e = e.substring(l.raw.length), t.push(l);
              continue;
            }
            let c = e;
            if (this.options.extensions?.startBlock) {
              let p = 1 / 0, u = e.slice(1), x;
              this.options.extensions.startBlock.forEach((b) => {
                x = b.call({ lexer: this }, u), typeof x == "number" && x >= 0 && (p = Math.min(p, x));
              }), p < 1 / 0 && p >= 0 && (c = e.substring(0, p + 1));
            }
            if (this.state.top && (l = this.tokenizer.paragraph(c))) {
              let p = t.at(-1);
              (n || p === i && o) && p?.type === "paragraph" ? (p.raw += (p.raw.endsWith(`
`) ? "" : `
`) + l.raw, p.text += `
` + l.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p.text, i = p) : (t.push(l), i = l), n = c.length !== e.length, e = e.substring(l.raw.length);
              continue;
            }
            if (l = this.tokenizer.text(e)) {
              e = e.substring(l.raw.length);
              let p = t.at(-1);
              p?.type === "text" ? (p.raw += (p.raw.endsWith(`
`) ? "" : `
`) + l.raw, p.text += `
` + l.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = p.text) : t.push(l);
              continue;
            }
            if (e) {
              this.#r(e.charCodeAt(0));
              break;
            }
          }
          return this.state.top = true, this.state.lastToken = r, t;
        }
        inline(e, t = []) {
          return this.inlineQueue.push({ src: e, tokens: t }), t;
        }
        #e(e) {
          if (!e.includes("[")) return false;
          let t = this.tokenizer.rules.inline.link;
          for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return true;
          for (let n of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
            let r = n[0], s = r.lastIndexOf("[");
            if (!(r.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, ae(r.slice(s + 1, -1), this.options.pedantic))) && !(s > 1 && this.#e(r.slice(1, s - 1)))) return true;
          }
          return false;
        }
        inlineTokens(e, t = []) {
          this.tokenizer.lexer = this;
          let n = this.state.linkParenPossible;
          this.state.linkParenPossible = e.includes(")");
          try {
            return this.#t(e, t);
          } finally {
            this.state.linkParenPossible = n;
          }
        }
        #t(e, t) {
          let n = e.includes("*") || e.includes("_") || e.includes("~"), r = n || this.options.hooks?.emStrongMask || this.tokenizer.emStrong !== L.prototype.emStrong || this.tokenizer.del !== L.prototype.del ? this.#i(e) : e;
          if (!n) return this.#n(e, r, t);
          kt(this.tokenizer, r);
          try {
            return this.#n(e, r, t);
          } finally {
            xt(this.tokenizer);
          }
        }
        #n(e, t, n) {
          let r = this.tokenizer.url === L.prototype.url && this.tokenizer.inlineText === L.prototype.inlineText && ht(this.tokenizer.rules.inline), s = e.length, i = r && e.includes("@") ? e.matchAll(r.bare) : void 0, o = i?.next().value, l = false, c = "", p = 1 / 0;
          for (; e; ) {
            if (e.length < p) p = e.length;
            else {
              this.#r(e.charCodeAt(0));
              break;
            }
            l || (c = ""), l = false;
            let u;
            if (this.options.extensions?.inline?.some((h) => (u = h.call({ lexer: this }, e, n)) ? (e = e.substring(u.raw.length), n.push(u), true) : false)) continue;
            if (u = this.tokenizer.escape(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.tag(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.link(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.reflink(e, this.tokens.links)) {
              e = e.substring(u.raw.length);
              let h = n.at(-1);
              u.type === "text" && h?.type === "text" ? (h.raw += u.raw, h.text += u.text) : n.push(u);
              continue;
            }
            let x = e[0];
            if (x === "*" || x === "_") {
              let h = t.length - e.length;
              if (Re(this.tokenizer, t, x) <= h) {
                let d = 1;
                for (; d < e.length && e.charCodeAt(d) === x.charCodeAt(0); ) d++;
                let m = e.substring(0, d), w = n.at(-1);
                w?.type === "text" && !!w.escaped === this.state.inRawBlock ? (w.raw += m, w.text += m) : n.push({ type: "text", raw: m, text: m, escaped: this.state.inRawBlock }), e = e.substring(d), c = x, l = true;
                continue;
              }
            } else if (x === "~") {
              let h = t.length - e.length;
              if (Oe(this.tokenizer, t) <= h) {
                let d = 1;
                for (; d < e.length && e.charCodeAt(d) === 126; ) d++;
                let m = e.substring(0, d), w = n.at(-1);
                w?.type === "text" && !!w.escaped === this.state.inRawBlock ? (w.raw += m, w.text += m) : n.push({ type: "text", raw: m, text: m, escaped: this.state.inRawBlock }), e = e.substring(d), c = x, l = true;
                continue;
              }
            }
            if (u = this.tokenizer.emStrong(e, t, c)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.codespan(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.br(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.del(e, t, c)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            if (u = this.tokenizer.autolink(e)) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            let b = 1 / 0, f = 1 / 0;
            if (i && !this.state.inLink) {
              let h = s - e.length;
              for (; o && o.index + o[0].length <= h; ) o = i.next().value;
              o && (b = o.index + o[1].length - h, f = o.index + o[0].length - h);
            }
            if (!this.state.inLink && (!r || b <= 0 || r.urlStart.test(e)) && (u = this.tokenizer.url(e))) {
              e = e.substring(u.raw.length), n.push(u);
              continue;
            }
            let k = e;
            if (this.options.extensions?.startInline) {
              let h = 1 / 0, R = e.slice(1), d;
              this.options.extensions.startInline.forEach((m) => {
                d = m.call({ lexer: this }, R), typeof d == "number" && d >= 0 && (h = Math.min(h, d));
              }), h < 1 / 0 && h >= 0 && (k = e.substring(0, h + 1));
            }
            if (b > 0 && f < k.length && (k = k.slice(0, b)), u = r ? ve(k, r.text, this.state.inRawBlock) : this.tokenizer.inlineText(k), u) {
              if (e = e.substring(u.raw.length), u.raw.slice(-1) !== "_") {
                let R = u.raw, d = R.charCodeAt(R.length - 1);
                c = d >= 56320 && d <= 57343 && R.length >= 2 && R.charCodeAt(R.length - 2) >= 55296 && R.charCodeAt(R.length - 2) <= 56319 ? R.slice(-2) : R.slice(-1);
              }
              l = true;
              let h = n.at(-1);
              h?.type === "text" ? (h.raw += u.raw, h.text += u.text) : n.push(u);
              continue;
            }
            if (e) {
              this.#r(e.charCodeAt(0));
              break;
            }
          }
          return n;
        }
        #s(e, t) {
          let { blockSkip: n, tag: r, autolink: s } = this.tokenizer.rules.inline, i = "", o = 0, l, c = t.lastIndexOf(">"), p;
          for (n.lastIndex = 0; l = n.exec(e); ) {
            let u = l.index + (l[2] ? l[2].length : 0), x = l.index + l[0].length;
            if (e.charAt(u) === "<") {
              if (l[0] === "<" && (p ??= [t.lastIndexOf("-->"), t.lastIndexOf("?>"), t.lastIndexOf("]]>")]), u > c || p && l[0] === "<" && (t.startsWith("<!--", u) && p[0] < u || t.startsWith("<?", u) && p[1] < u || t.startsWith("<![CDATA[", u) && p[2] < u)) {
                n.lastIndex = u + 1;
                continue;
              }
              let b = t.slice(u), f = r.exec(b) || s.exec(b);
              if (!f) {
                n.lastIndex = u + 1;
                continue;
              }
              x = u + f[0].length, n.lastIndex = x;
            }
            i += e.slice(o, u) + "[" + "a".repeat(x - u - 2) + "]", o = x;
          }
          return i + e.slice(o);
        }
        #i(e) {
          let t = e;
          if (this.tokens.links && e.includes("[")) {
            let n = this.tokenizer.rules.inline.reflinkSearch, r = (s) => {
              let i = s.lastIndexOf("[");
              if (!Object.hasOwn(this.tokens.links, ae(s.slice(i + 1, -1), this.options.pedantic))) return s;
              if (i > 1 && s.charAt(0) !== "!") {
                let o = s.slice(1, i - 1);
                if (this.#e(o)) return "[" + o.replace(n, r) + "][" + "a".repeat(s.length - i - 2) + "]";
              }
              return "[" + "a".repeat(s.length - 2) + "]";
            };
            t = t.replace(n, r);
          }
          return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (n, r, s) => s ? "+".repeat(n.length) : r ? r + n.slice(r.length, -r.length).replaceAll("`", "+") + r : n), t = this.#s(t, e), t = this.options.hooks?.emStrongMask?.call({ lexer: this }, t) ?? t, t;
        }
        #r(e) {
          let t = "Infinite loop on byte: " + e;
          if (this.options.silent) console.error(t);
          else throw new Error(t);
        }
      };
      j = class {
        options;
        parser;
        constructor(e) {
          this.options = e || E;
        }
        space(e) {
          return "";
        }
        code({ text: e, lang: t, escaped: n }) {
          let r = (t || "").trim().match(O.notSpaceStart)?.[0], s = e ? e.replace(O.endingNewline, "") + `
` : "";
          return r ? '<pre><code class="language-' + S(r) + '">' + (n ? s : S(s, true)) + `</code></pre>
` : "<pre><code>" + (n ? s : S(s, true)) + `</code></pre>
`;
        }
        blockquote({ tokens: e }) {
          return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
        }
        html({ text: e }) {
          return e;
        }
        def(e) {
          return "";
        }
        heading({ tokens: e, depth: t }) {
          return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
        }
        hr(e) {
          return `<hr>
`;
        }
        list(e) {
          let t = e.ordered, n = e.start, r = "";
          for (let o = 0; o < e.items.length; o++) {
            let l = e.items[o];
            r += this.listitem(l);
          }
          let s = t ? "ol" : "ul", i = t && n !== 1 ? ' start="' + n + '"' : "";
          return "<" + s + i + `>
` + r + "</" + s + `>
`;
        }
        listitem(e) {
          return `<li>${this.parser.parse(e.tokens)}</li>
`;
        }
        checkbox({ checked: e }) {
          return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
        }
        paragraph({ tokens: e }) {
          return `<p>${this.parser.parseInline(e)}</p>
`;
        }
        table(e) {
          let t = "", n = "";
          for (let s = 0; s < e.header.length; s++) n += this.tablecell(e.header[s]);
          t += this.tablerow({ text: n });
          let r = "";
          for (let s = 0; s < e.rows.length; s++) {
            let i = e.rows[s];
            n = "";
            for (let o = 0; o < i.length; o++) n += this.tablecell(i[o]);
            r += this.tablerow({ text: n });
          }
          return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
`;
        }
        tablerow({ text: e }) {
          return `<tr>
${e}</tr>
`;
        }
        tablecell(e) {
          let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
          return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
        }
        strong({ tokens: e }) {
          return `<strong>${this.parser.parseInline(e)}</strong>`;
        }
        em({ tokens: e }) {
          return `<em>${this.parser.parseInline(e)}</em>`;
        }
        codespan({ text: e }) {
          return `<code>${S(e, true)}</code>`;
        }
        br(e) {
          return "<br>";
        }
        del({ tokens: e }) {
          return `<del>${this.parser.parseInline(e)}</del>`;
        }
        link({ href: e, title: t, text: n, tokens: r, autolink: s }) {
          let i = s ? S(n, true) : this.parser.parseInline(r), o = He(e);
          if (o === null) return i;
          e = S(o, s);
          let l = '<a href="' + e + '"';
          return t && (l += ' title="' + S(t) + '"'), l += ">" + i + "</a>", l;
        }
        image({ href: e, title: t, text: n, tokens: r }) {
          r && (n = this.parser.parseInline(We(r), this.parser.textRenderer));
          let s = He(e);
          if (s === null) return S(n);
          e = s;
          let i = `<img src="${S(e)}" alt="${S(n)}"`;
          return t && (i += ` title="${S(t)}"`), i += ">", i;
        }
        text(e) {
          return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : S(e.text);
        }
      };
      F = class {
        parser;
        strong({ text: e, tokens: t }) {
          return t ? this.parser.parseInline(t, this) : e;
        }
        em({ text: e, tokens: t }) {
          return t ? this.parser.parseInline(t, this) : e;
        }
        codespan({ text: e }) {
          return e;
        }
        del({ text: e, tokens: t }) {
          return t ? this.parser.parseInline(t, this) : e;
        }
        html({ text: e }) {
          return e;
        }
        text({ text: e }) {
          return e;
        }
        link({ text: e, tokens: t }) {
          return t ? this.parser.parseInline(t, this) : e;
        }
        image({ text: e, tokens: t }) {
          return t ? this.parser.parseInline(t, this) : e;
        }
        br() {
          return `
`;
        }
        checkbox({ raw: e }) {
          return e;
        }
      };
      I = class a2 {
        options;
        renderer;
        textRenderer;
        constructor(e) {
          this.options = e || E, this.options.renderer = this.options.renderer || new j(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new F(), this.textRenderer.parser = this;
        }
        static parse(e, t) {
          return new a2(t).parse(e);
        }
        static parseInline(e, t) {
          return new a2(t).parseInline(e);
        }
        parse(e) {
          this.renderer.parser = this;
          let t = "";
          for (let n = 0; n < e.length; n++) {
            let r = e[n], s = this.options.extensions?.renderers;
            if (s && Object.hasOwn(s, r.type) && s[r.type]) {
              let o = r, l = s[o.type].call({ parser: this }, o);
              if (l !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(o.type)) {
                t += l === false ? "" : l ?? "";
                continue;
              }
            }
            let i = r;
            switch (i.type) {
              case "space": {
                t += this.renderer.space(i);
                break;
              }
              case "hr": {
                t += this.renderer.hr(i);
                break;
              }
              case "heading": {
                t += this.renderer.heading(i);
                break;
              }
              case "code": {
                t += this.renderer.code(i);
                break;
              }
              case "table": {
                t += this.renderer.table(i);
                break;
              }
              case "blockquote": {
                t += this.renderer.blockquote(i);
                break;
              }
              case "list": {
                t += this.renderer.list(i);
                break;
              }
              case "checkbox": {
                t += this.renderer.checkbox(i);
                break;
              }
              case "html": {
                t += this.renderer.html(i);
                break;
              }
              case "def": {
                t += this.renderer.def(i);
                break;
              }
              case "paragraph": {
                t += this.renderer.paragraph(i);
                break;
              }
              case "text": {
                t += this.renderer.text(i);
                break;
              }
              default: {
                let o = 'Token with "' + i.type + '" type was not found.';
                if (this.options.silent) return console.error(o), "";
                throw new Error(o);
              }
            }
          }
          return t;
        }
        parseInline(e, t = this.renderer) {
          t.parser = this;
          let n = "";
          for (let r = 0; r < e.length; r++) {
            let s = e[r], i = this.options.extensions?.renderers;
            if (i && Object.hasOwn(i, s.type) && i[s.type]) {
              let l = i[s.type].call({ parser: this }, s);
              if (l !== false || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
                n += l === false ? "" : l ?? "";
                continue;
              }
            }
            let o = s;
            switch (o.type) {
              case "escape": {
                n += t.text(o);
                break;
              }
              case "html": {
                n += t.html(o);
                break;
              }
              case "link": {
                n += t.link(o);
                break;
              }
              case "image": {
                n += t.image(o);
                break;
              }
              case "checkbox": {
                n += t.checkbox(o);
                break;
              }
              case "strong": {
                n += t.strong(o);
                break;
              }
              case "em": {
                n += t.em(o);
                break;
              }
              case "codespan": {
                n += t.codespan(o);
                break;
              }
              case "br": {
                n += t.br(o);
                break;
              }
              case "del": {
                n += t.del(o);
                break;
              }
              case "text": {
                n += t.text(o);
                break;
              }
              default: {
                let l = 'Token with "' + o.type + '" type was not found.';
                if (this.options.silent) return console.error(l), "";
                throw new Error(l);
              }
            }
          }
          return n;
        }
      };
      B = class {
        options;
        block;
        constructor(e) {
          this.options = e || E;
        }
        static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
        static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
        preprocess(e) {
          return e;
        }
        postprocess(e) {
          return e;
        }
        processAllTokens(e) {
          return e;
        }
        emStrongMask(e) {
          return e;
        }
        provideLexer(e = this.block) {
          return e ? _.lex : _.lexInline;
        }
        provideParser(e = this.block) {
          return e ? I.parse : I.parseInline;
        }
      };
      In = /* @__PURE__ */ new Set(["options", "parser"]);
      Cn = /* @__PURE__ */ new Set(["options", "rules", "lexer"]);
      $n = /* @__PURE__ */ new Set(["options", "block"]);
      fe = class {
        #e = 0;
        defaults = ne();
        options = this.setOptions;
        parse = this.#t(true);
        parseInline = this.#t(false);
        Parser = I;
        Renderer = j;
        TextRenderer = F;
        Lexer = _;
        Tokenizer = L;
        Hooks = B;
        constructor(...e) {
          this.use(...e);
        }
        walkTokens(e, t) {
          return this.walkTokensWithExtensions(e, t, this.defaults.extensions);
        }
        walkTokensWithExtensions(e, t, n) {
          let r = [];
          for (let s of e) switch (X(r, t.call(this, s)), s.type) {
            case "table": {
              let i = s;
              for (let o of i.header) X(r, this.walkTokensWithExtensions(o.tokens, t, n));
              for (let o of i.rows) for (let l of o) X(r, this.walkTokensWithExtensions(l.tokens, t, n));
              break;
            }
            case "list": {
              let i = s;
              X(r, this.walkTokensWithExtensions(i.items, t, n));
              break;
            }
            default: {
              let i = s, o = n?.childTokens && Object.hasOwn(n.childTokens, i.type) ? n.childTokens[i.type] : void 0;
              o ? o.forEach((l) => {
                if (i[l]) {
                  let c = i[l].flat(1 / 0);
                  X(r, this.walkTokensWithExtensions(c, t, n));
                }
              }) : i.tokens && X(r, this.walkTokensWithExtensions(i.tokens, t, n));
            }
          }
          return r;
        }
        use(...e) {
          let t = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
          return e.forEach((n) => {
            let r = { ...n };
            if (r.async = this.defaults.async || r.async || false, n.extensions && (n.extensions.forEach((s) => {
              if (!s.name) throw new Error("extension name required");
              if ("renderer" in s && s.renderer) {
                let i = s.renderer, o = t.renderers[s.name];
                o ? t.renderers[s.name] = function(...l) {
                  let c = i.apply(this, l);
                  return c === false && (c = o.apply(this, l)), c;
                } : t.renderers[s.name] = i;
              }
              if ("tokenizer" in s && s.tokenizer) {
                if (!s.level || s.level !== "block" && s.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
                let i = t[s.level];
                i ? i.unshift(s.tokenizer) : t[s.level] = [s.tokenizer], s.start && (s.level === "block" ? t.startBlock ? t.startBlock.push(s.start) : t.startBlock = [s.start] : s.level === "inline" && (t.startInline ? t.startInline.push(s.start) : t.startInline = [s.start]));
              }
              "childTokens" in s && s.childTokens && (t.childTokens[s.name] = s.childTokens);
            }), r.extensions = t), n.renderer) {
              let s = this.defaults.renderer || new j(this.defaults);
              for (let i in n.renderer) {
                if (!(i in s) || i in Object.prototype) throw new Error(`renderer '${i}' does not exist`);
                if (In.has(i)) continue;
                let o = i, l = n.renderer[o];
                if (l === void 0) continue;
                let c = s[o];
                s[o] = (...p) => {
                  let u = l.apply(s, p);
                  return u === false && (u = c.apply(s, p)), u === false ? "" : u ?? "";
                };
              }
              r.renderer = s;
            }
            if (n.tokenizer) {
              let s = this.defaults.tokenizer || new L(this.defaults);
              for (let i in n.tokenizer) {
                if (!(i in s) || i in Object.prototype) throw new Error(`tokenizer '${i}' does not exist`);
                if (Cn.has(i)) continue;
                let o = i, l = n.tokenizer[o];
                if (l === void 0) continue;
                let c = s[o];
                s[o] = (...p) => {
                  let u = l.apply(s, p);
                  return u === false && (u = c.apply(s, p)), u;
                };
              }
              r.tokenizer = s;
            }
            if (n.hooks) {
              let s = this.defaults.hooks || new B();
              for (let i in n.hooks) {
                if (!(i in s) || i in Object.prototype) throw new Error(`hook '${i}' does not exist`);
                if ($n.has(i)) continue;
                let o = i, l = n.hooks[o];
                if (l === void 0) continue;
                let c = s[o];
                if (B.passThroughHooks.has(i)) {
                  let p = B.passThroughHooksRespectAsync.has(i);
                  s[o] = function(u) {
                    let x = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? s;
                    if (p && x.options.async) return (async () => {
                      let f = await l.call(x, u);
                      return c.call(x, f);
                    })();
                    let b = l.call(x, u);
                    return c.call(x, b);
                  };
                } else s[o] = function(...p) {
                  let u = this && typeof this == "object" && this.options ? this : s;
                  if (u.options.async) return (async () => {
                    let b = await l.apply(u, p);
                    return b === false && (b = await c.apply(u, p)), b;
                  })();
                  let x = l.apply(u, p);
                  return x === false && (x = c.apply(u, p)), x;
                };
              }
              r.hooks = s;
            }
            if (n.walkTokens) {
              let s = this.defaults.walkTokens, i = n.walkTokens;
              r.walkTokens = function(o) {
                let l = [];
                return X(l, i.call(this, o)), s && X(l, s.call(this, o)), l;
              };
            }
            this.defaults = { ...this.defaults, ...r };
          }), this;
        }
        setOptions(e) {
          return this.defaults = { ...this.defaults, ...e }, this;
        }
        lexer(e, t) {
          return _.lex(e, t ?? this.defaults);
        }
        parser(e, t) {
          return I.parse(e, t ?? this.defaults);
        }
        #t(e) {
          return (n, r) => {
            let s = { ...r }, i = { ...this.defaults, ...s }, o = this.#n(!!i.silent, !!i.async);
            if (this.defaults.async === true && s.async === false) return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
            if (typeof n > "u" || n === null) return o(new Error("marked(): input parameter is undefined or null"));
            if (typeof n != "string") return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
            if (i.hooks && ((i.async || this.#e || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === B.prototype && (i.hooks = Object.assign(Object.create(B.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
              let c = i.hooks ? await i.hooks.preprocess(n) : n, u = await (i.hooks ? await i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(c, i), x = i.hooks ? await i.hooks.processAllTokens(u) : u;
              i.walkTokens && await Promise.all(this.walkTokensWithExtensions(x, i.walkTokens, i.extensions));
              let f = await (i.hooks ? await i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(x, i);
              return i.hooks ? await i.hooks.postprocess(f) : f;
            })().catch(o);
            let l = i.hooks;
            try {
              l && (this.#e++, n = l.preprocess(n));
              let p = (i.hooks ? i.hooks.provideLexer(e) : e ? _.lex : _.lexInline)(n, i);
              i.hooks && (p = i.hooks.processAllTokens(p)), i.walkTokens && this.walkTokensWithExtensions(p, i.walkTokens, i.extensions);
              let x = (i.hooks ? i.hooks.provideParser(e) : e ? I.parse : I.parseInline)(p, i);
              return i.hooks && (x = i.hooks.postprocess(x)), x;
            } catch (c) {
              return o(c);
            } finally {
              l && this.#e--;
            }
          };
        }
        #n(e, t) {
          return (n) => {
            let r = n instanceof Error ? n : new Error(String(n)), s = r.message + `
Please report this to https://github.com/markedjs/marked.`;
            if (e) {
              let i = "<p>An error occurred:</p><pre>" + S(s, true) + "</pre>";
              return t ? Promise.resolve(i) : i;
            }
            try {
              r.message = s;
            } catch {
            }
            if (t) return Promise.reject(r);
            throw r;
          };
        }
      };
      ee = new fe();
      P.options = P.setOptions = function(a3) {
        return ee.setOptions(a3), P.defaults = ee.defaults, Se(P.defaults), P;
      };
      P.getDefaults = ne;
      P.defaults = E;
      P.use = An;
      P.walkTokens = function(a3, e) {
        return ee.walkTokens(a3, e);
      };
      P.parseInline = Ln;
      P.Parser = I;
      P.parser = I.parse;
      P.Renderer = j;
      P.TextRenderer = F;
      P.Lexer = _;
      P.lexer = _.lex;
      P.Tokenizer = L;
      P.Hooks = B;
      P.parse = P;
      Tr = P.options;
      wr = P.setOptions;
      Pr = P.walkTokens;
      yr = P.parseInline;
      _r = I.parse;
      Ir = _.lex;
    }
  });

  // crime/static/js/markdown_viewer.js
  var require_markdown_viewer = __commonJS({
    "crime/static/js/markdown_viewer.js"() {
      init_purify_es();
      init_marked_esm();
      P.setOptions({ gfm: true });
      function styleHeadings(viewer) {
        viewer.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
          const level = parseInt(heading.tagName.substring(1));
          const sizeClass = level === 1 ? "text-2xl font-bold tracking-tight sm:text-3xl" : level === 2 ? "text-xl font-semibold" : level === 3 ? "text-lg font-medium" : level === 4 ? "text-base font-semibold" : "text-sm font-semibold";
          heading.className = `mt-5 mb-2 ${sizeClass} text-slate-950`;
        });
      }
      function styleMarkdownElements(viewer) {
        viewer.querySelectorAll("p").forEach((paragraph) => {
          paragraph.className = "my-3 leading-7 text-slate-700 first:mt-0";
        });
        viewer.querySelectorAll("ul").forEach((list) => {
          list.className = "my-3 list-disc space-y-1 pl-6 marker:text-cyan-700";
        });
        viewer.querySelectorAll("ol").forEach((list) => {
          list.className = "my-3 list-decimal space-y-1 pl-6 marker:text-cyan-700";
        });
        viewer.querySelectorAll("li").forEach((item) => {
          item.className = "pl-1";
        });
        viewer.querySelectorAll("blockquote").forEach((quote) => {
          quote.className = "my-4 border-l-4 border-slate-300 pl-4 italic text-slate-600";
        });
        viewer.querySelectorAll("pre").forEach((block) => {
          block.className = "my-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100";
        });
        viewer.querySelectorAll("code").forEach((code) => {
          code.className = code.parentElement.tagName === "PRE" ? "font-mono" : "rounded bg-slate-200 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800";
        });
        viewer.querySelectorAll("a").forEach((link) => {
          link.className = "font-medium text-cyan-800 underline underline-offset-2";
        });
        viewer.querySelectorAll("hr").forEach((rule) => {
          rule.className = "my-4 border-slate-200";
        });
      }
      function styleTables(viewer) {
        viewer.querySelectorAll("table").forEach((table) => {
          const wrapper = document.createElement("div");
          wrapper.className = "mt-4 overflow-x-auto";
          table.className = "min-w-full border-collapse text-sm";
          table.querySelectorAll("th, td").forEach((cell) => {
            const alignment = cell.getAttribute("align");
            const alignmentClass = alignment === "center" ? "text-center" : alignment === "right" ? "text-right" : "text-left";
            cell.className = cell.tagName === "TH" ? `border border-slate-300 bg-slate-100 px-3 py-2 font-semibold text-slate-900 ${alignmentClass}` : `border border-slate-200 px-3 py-2 align-top ${alignmentClass}`;
            if (cell.tagName === "TH") cell.scope = "col";
          });
          table.parentNode.insertBefore(wrapper, table);
          wrapper.append(table);
        });
      }
      document.querySelectorAll("[data-markdown-viewer]").forEach((viewer) => {
        const markdown = viewer.textContent;
        viewer.innerHTML = purify_default.sanitize(P.parse(markdown));
        styleTables(viewer);
        styleHeadings(viewer);
        styleMarkdownElements(viewer);
      });
    }
  });
  require_markdown_viewer();
})();
/*! Bundled license information:

dompurify/dist/purify.es.mjs:
  (*! @license DOMPurify 3.5.1 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.1/LICENSE *)
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
